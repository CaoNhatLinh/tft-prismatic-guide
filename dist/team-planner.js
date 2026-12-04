"use strict";

const plannerCodes = window.TFT_PLANNER_CODES;
const plannerUnits = new Map(Object.entries(plannerCodes).map(([unit,code]) => [code,unit]));
const plannerCapacity = 10;

function encodeTeamPlanner(ids) {
  const unique = [...new Set(ids)];
  if (!unique.length || unique.some(id => !Object.hasOwn(plannerCodes,id))) return null;
  const codes = unique.slice(0,plannerCapacity).map(id => plannerCodes[id]);
  return {
    code:"02" + codes.join("").padEnd(plannerCapacity * 3,"0") + "TFTSet19",
    duplicates:ids.length - unique.length,
    overflow:Math.max(0,unique.length - plannerCapacity)
  };
}

function decodeTeamPlanner(input) {
  const code = input.trim();
  const match = /^02([\da-f]{30})TFTSet19$/i.exec(code);
  if (!match) throw new Error("Dán mã Team Planner Mùa 19 có dạng 02…TFTSet19.");
  const slots = match[1].toLowerCase().match(/.{3}/g).filter(slot => slot !== "000");
  if (!slots.length) throw new Error("Mã này chưa có tướng.");
  if (slots.some(slot => !plannerUnits.has(slot))) throw new Error("Mã chứa ID tướng chưa nhận diện được trong Mùa 19.");
  return [...new Set(slots.map(slot => plannerUnits.get(slot)))];
}

async function writeClipboard(text, button) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // Use selection when the browser denies clipboard API access.
    }
  }
  const field = document.createElement("textarea");
  field.value = text;
  field.className = "clipboard-proxy";
  (button.closest("dialog") || document.body).append(field);
  try {
    field.select();
    if (!document.execCommand("copy")) throw new Error("Clipboard is unavailable");
  } finally {
    field.remove();
    button.focus();
  }
}

function teamPlannerButton(ids, label = "Sao chép mã đội hình") {
  const result = encodeTeamPlanner(ids);
  if (!result) return "";
  const note = [
    result.duplicates && "Bày thêm bản sao trong trận.",
    result.overflow && "Mã chứa 10 tướng đầu."
  ].filter(Boolean).join(" ");
  return '<div class="planner-copy"><button type="button" class="btn planner-copy-button" data-team-code="' +
    result.code + '" data-planner-note="' + esc(note) + '">' + esc(label) + '</button>' +
    '<details class="planner-code"><summary>Xem mã</summary>' +
    '<input type="text" class="field planner-manual-copy" aria-label="Mã nhập đội hình" readonly spellcheck="false" value="' + result.code + '">' +
    '<small>Dán vào Chuẩn bị đội hình. Mã chỉ lưu danh sách tướng. Xem số sao trên bàn mẫu.</small></details>' +
    '<span class="planner-copy-status" role="status"></span></div>';
}

document.addEventListener("click", async event => {
  const button = event.target.closest("button[data-team-code]");
  if (!button) return;
  const status = button.parentElement.querySelector(".planner-copy-status");
  try {
    await writeClipboard(button.dataset.teamCode,button);
    status.textContent = ["Đã sao chép mã đội hình.",button.dataset.plannerNote].filter(Boolean).join(" ");
  } catch {
    const details = button.parentElement.querySelector(".planner-code");
    details.open = true;
    const field = details.querySelector("input");
    status.textContent = ["Sao chép thủ công bằng Ctrl+C.",button.dataset.plannerNote].filter(Boolean).join(" ");
    field.focus();
    field.select();
  }
});
