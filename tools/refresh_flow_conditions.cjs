// Run with Node 20+ and jsdom installed: node tools/refresh_flow_conditions.cjs [--cache DIR]
// A supplied cache directory reuses files from refresh_comp_details.py for the same patch.
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const path = require("node:path");
const { JSDOM, VirtualConsole } = require("jsdom");

const dist = path.resolve(__dirname,"../dist");
const source = "https://tftflow.com/conditions/set19";
const args = process.argv.slice(2);
if (args.length && (args.length !== 2 || args[0] !== "--cache")) throw Error("Expected --cache DIR");
const cache = args[1] && path.resolve(args[1]);
global.window = {};
require(path.join(dist,"data.js"));
require(path.join(dist,"catalog-data.js"));
const { units, entries:comps } = window.TFT_DATA;
const names = value => value.toLowerCase().replace(/[^a-z0-9+]/g,"");

// The December 11, 2026 19.1c changelog names the holder in the guide tip,
// while the condition tile itself has no champion overlay.
const confirmedConditionHolders = {
  "edm-jax": {"da_bodyguard19_emblem":"da_seraphine19_indie"},
  // December 13: the Renata guide gives the same level-6 emblem instruction.
  "renata-bodyguards": {"da_bodyguard19_emblem":"da_renataglasc19"},
};

async function page(url, file) {
  const local = cache && path.join(cache,file);
  let html;
  if (local) {
    try { html = await fs.readFile(local,"utf8"); }
    catch (error) { if (error.code !== "ENOENT") throw error; }
  }
  if (!html) {
    const response = await fetch(url,{signal:AbortSignal.timeout(30000)});
    if (!response.ok) throw Error(response.status + " " + url);
    html = await response.text();
    if (local) { await fs.mkdir(cache,{recursive:true}); await fs.writeFile(local,html); }
  }
  return new JSDOM(html,{virtualConsole:new VirtualConsole()}).window;
}

function slots(node,selector) {
  return [...node.querySelectorAll(selector + " img")].map(img => {
    const known = img.dataset.championApiname || img.dataset.traitApiname;
    const pool = img.parentElement.className.includes("--trait") ? window.TFT_DATA.traits : units;
    const alternatives = Object.keys(pool).filter(id => pool[id].name === img.alt);
    const id = known?.toLowerCase() || (alternatives.length === 1 && alternatives[0]);
    assert(units[id] || window.TFT_DATA.traits[id],"Unknown opener slot " + id);
    return id;
  });
}

function compositionInfo(doc) {
  const base = doc.querySelector(".tier-icon-button .tier-dropdown-label").textContent.trim();
  const details = new Map(), examples = new Map();
  for (const group of doc.querySelectorAll(".condition-tier-group")) {
    const [from,to] = group.querySelectorAll(".condition-tier-title [data-value]");
    assert.equal(from.dataset.value,base);
    for (const tile of group.querySelectorAll(".condition-item--static")) {
      const icon = tile.querySelector(".modal-item-icon");
      if (!icon) continue;
      const id = icon.dataset.itemApiname || icon.dataset.augmentApiname || icon.dataset.customConditionId;
      if (!id) continue;
      const holder = tile.querySelector(".condition-source-overlay img")?.alt;
      const matches = holder ? Object.keys(units).filter(key => units[key].name === holder) : [];
      const unit = icon.dataset.linkedEntityApiname?.toLowerCase() || (matches.length === 1 ? matches[0] : undefined);
      if (holder || unit) assert(units[unit],"Unknown champion " + holder);
      details.set(id.toLowerCase(),{tier:to.dataset.value,unit});
    }
  }
  for (const node of doc.querySelectorAll(".custom-openers-container .custom-opener-container")) {
    const title = node.querySelector(".custom-opener-name")?.textContent.trim();
    if (title) examples.set(title,slots(node,".custom-opener-example"));
  }
  return {base,details,examples,primary:slots(doc,".opener-display-container .opener-view--formula")};
}

function condition(node,category) {
  const id = node.dataset.identifier;
  if (category === "opener") return {id:id.split("::")[1],category,slots:slots(node,".custom-opener-formula")};
  if (category === "custom") {
    const key = {4:"gold",5:"orb"}[id];
    assert(key,"Localize new custom condition " + id);
    return {id:key,category};
  }
  const label = node.querySelector(".item-tooltip-title,.augment-title").textContent.trim();
  const pool = window.TFT_REFERENCE.entries.filter(([kind]) => category === "item" ? kind !== "augment" : kind === "augment");
  const ref = pool.find(row => row[1] === id.toLowerCase()) || pool.find(row => names(row[2]) === names(label));
  assert(ref,"Missing item or augment " + label);
  const row = {id:ref[1],category:ref[0]};
  if (node.dataset.stages) row.stages = node.dataset.stages.split(",");
  return row;
}

async function main() {
  const index = await page(source,"tftflow-conditions-set19.html");
  const patch = index.document.querySelector("#change-log-last-updated-link").dataset.patch;
  assert(patch.startsWith("19."),"Unexpected source patch " + patch);
  const info = new Map(), base = {}, primaryOpeners = {}, rows = [];
  for (const comp of comps) {
    const win = await page(comp.url,"tftflow-comp-19-" + comp.id + ".html");
    const value = compositionInfo(win.document);
    const slug = new URL(comp.url).pathname.split("/").filter(Boolean).pop();
    assert(!info.has(slug),"Duplicate TFT Flow source " + slug);
    info.set(slug,{...value,id:comp.id});
    base[comp.id] = value.base;
    win.close();
  }
  for (const group of index.document.querySelectorAll(".conditions-category")) {
    const category = group.dataset.category;
    for (const node of group.querySelectorAll("#list-grid-" + category + " > .condition-tooltip-container")) {
      const row = condition(node,category);
      row.teams = {};
      for (const link of node.querySelectorAll(".tooltip-comp-link")) {
        const slug = new URL(link.href).pathname.split("/").filter(Boolean).pop();
        const comp = info.get(slug);
        if (!comp) continue; // Only exact slugs represented in the local guide.
        const rank = link.querySelector("[data-value]").dataset.value;
        const detail = comp.details.get(node.dataset.identifier.toLowerCase());
        if (detail) assert.equal(rank,detail.tier,slug + " " + row.id);
        const holder = detail?.unit || (patch === "19.1c" && confirmedConditionHolders[comp.id]?.[row.id]);
        if (holder) assert(units[holder],"Unknown condition holder " + holder);
        row.teams[comp.id] = holder ? [rank,holder] : [rank];
        if (row.slots) {
          const sample = comp.examples.get(row.id);
          if (sample?.length && sample.join("|") !== row.slots.join("|")) (row.examples ??= {})[comp.id] = sample;
          if (comp.primary.join("|") === row.slots.join("|")) primaryOpeners[comp.id] = row.id;
        }
      }
      if (Object.keys(row.teams).length) rows.push(row);
    }
  }
  index.close();
  for (const type of ["artifact","augment","opener","custom"]) assert(rows.some(row=>row.category === type),"Missing " + type);
  const content = "// Generated with tools/refresh_flow_conditions.cjs from " + source + "\n" +
    "// teams maps an exact composition slug to its conditional rank and optional champion.\n" +
    "window.TFT_FLOW_CONDITIONS = {\n  patch: " + JSON.stringify(patch) + ",\n  base: " + JSON.stringify(base) +
    ",\n  primaryOpeners: " + JSON.stringify(primaryOpeners) + ",\n  rows: [\n" +
    rows.map(row=>"    " + JSON.stringify(row)).join(",\n") + "\n  ]\n};\n";
  await fs.writeFile(path.join(dist,"flow-conditions-data.js"),content);
  console.log("Set",patch,"·",rows.length,"conditions");
}
main().catch(error=>{console.error(error); process.exitCode = 1;});
