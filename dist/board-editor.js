"use strict";

const boardEditorFront = [3,2,4,1,5,0,6,10,9,11,8,12,7,13];
const boardEditorBack = [21,27,22,26,23,25,24,14,20,15,19,16,18,17];
const boardEditorKinds = [["gear","Đồ ghép"],["artifact","Tạo tác"],["emblem","Ấn"],["radiant","Ánh Sáng"]];
const boardEditorViews = new WeakMap();
const boardEditorSelections = new WeakMap();
const compEditorStates = new Map();
let boardEditorDrag;
let boardEditorMenu;
let boardEditorTooltip;
let boardEditorHoverTimer;

function editorEmblemRecord(id) {
  if (!traits[id]) return null;
  const record = referenceItem(traits[id].name + " Emblem");
  return record?.kind === "emblem" ? record : null;
}

function editorTraitForItem(id) {
  const record = referenceForBoardItem(id);
  return record?.kind === "emblem" ? traitForEmblem(record) : null;
}

function editorSyncEquipment(member) {
  const [emblem, ...extra] = [...new Set(member.items.map(editorTraitForItem).filter(Boolean))];
  member.emblem = emblem || "";
  member.extraEmblems = [...new Set([...(member.editorGrantedTraits || []),...extra])];
}

function editorPrepareRoster(state) {
  const taken = new Set();
  const validPosition = position => Number.isInteger(position) && position >= 0 && position < 28 && !taken.has(position);
  for (const member of state.board) {
    if (validPosition(member.position)) taken.add(member.position);
    else member.position = null;
  }
  const preset = catalogueById[state.preset]?.roster || [];
  for (const member of state.board) {
    if (member.position === null) {
      const match = preset.find(row => row.unit === member.id && validPosition(row.position));
      const range = window.CHAMPION_DETAILS.byId[member.id]?.stats?.range || 1;
      const defaults = range >= 3 ? [...boardEditorBack,...boardEditorFront] : [...boardEditorFront,...boardEditorBack];
      member.position = match?.position ?? defaults.find(validPosition);
      taken.add(member.position);
    }
    if (member.editorGrantedTraits) continue;
    member.items = [...(member.items || [])];
    member.editorGrantedTraits = [];
    for (const trait of new Set([member.emblem,...(member.extraEmblems || [])].filter(Boolean))) {
      const record = editorEmblemRecord(trait);
      if (!record) {
        member.editorGrantedTraits.push(trait);
        continue;
      }
      if (!member.items.some(item => editorTraitForItem(item) === trait)) member.items.push(boardItem(record.id));
    }
    editorSyncEquipment(member);
  }
}

function editorBoardMarkup(state,activeCell) {
  const roster = state.board.map(member => ({
    unit:member.id, position:member.position, items:member.items,
    star:member.star, requiredStar:member.star > 1
  }));
  const template = document.createElement("template");
  template.innerHTML = boardMarkup(roster,[],{});
  const byPosition = new Map(state.board.map(member => [member.position,member]));
  Array.from(template.content.querySelectorAll(".hex")).forEach((cell,position) => {
    const member = byPosition.get(position);
    const button = document.createElement("button");
    button.type = "button";
    button.className = cell.className;
    button.dataset.editorCell = position;
    button.tabIndex = position === activeCell ? 0 : -1;
    button.setAttribute("aria-label",member ? cell.getAttribute("aria-label") : "Ô trống, hàng " +
      (Math.floor(position / 7) + 1) + ", cột " + (position % 7 + 1));
    if (member) {
      button.draggable = true;
      button.setAttribute("aria-haspopup","menu");
      button.setAttribute("aria-expanded","false");
    }
    button.append(...cell.childNodes);
    button.querySelectorAll(".hex-items > img").forEach((icon,index) => {
      icon.draggable = true;
      icon.removeAttribute("title");
      icon.dataset.editorEquipped = index;
    });
    cell.replaceWith(button);
  });
  return template.content;
}

function editorPaletteMarkup(context) {
  const {paletteHost,selection} = context;
  if (!paletteHost.querySelector("[data-editor-palette-units]")) {
    paletteHost.innerHTML = '<div class="editor-pool-section"><div class="editor-pool-heading"><h3>Tướng</h3>' +
      '<select class="field" data-editor-cost aria-label="Giá tướng">' + option("","Mọi giá",selection.cost) +
      [...new Set(unitList.map(id => units[id].cost))].sort((a,b) => a-b).map(cost => option(cost,cost + " vàng",selection.cost)).join("") +
      '</select></div>' + searchInput("editor-unit-" + paletteHost.id,selection.unitQuery,"Tìm tướng theo tên hoặc tộc hệ") +
      '<div class="editor-pool-grid" data-editor-palette-units aria-label="Tướng để thêm vào bàn"></div></div>' +
      '<div class="editor-pool-section"><div class="editor-pool-heading"><h3>Trang bị</h3><select class="field" data-editor-kind aria-label="Loại trang bị">' +
      boardEditorKinds.map(([kind,label]) => option(kind,label,selection.kind)).join("") + '</select></div>' +
      searchInput("editor-item-" + paletteHost.id,selection.itemQuery,"Tìm tên trang bị") +
      '<div class="editor-pool-grid editor-item-grid" data-editor-palette-items aria-label="Trang bị có thể gắn"></div></div>';
    paletteHost.querySelector('[id^="editor-unit-"]').dataset.editorSearch = "unitQuery";
    paletteHost.querySelector('[id^="editor-item-"]').dataset.editorSearch = "itemQuery";
  }
  editorUpdatePool(context,"unitQuery");
  editorUpdatePool(context,"itemQuery");
}

function editorMatches(searchable, query) {
  return normalize(query.trim()).split(/\s+/).every(term => searchable.includes(term));
}

function editorUpdatePool(context,kind) {
  const {state,paletteHost,selection,allowUnit,allowCopies} = context;
  if (kind === "unitQuery") {
    const placed = new Set(state.board.map(member => member.id));
    const query = selection.unitQuery;
    const primary = query && teamSearchUnit(query);
    const members = unitList.filter(id => allowUnit(id) &&
      (!selection.cost || units[id].cost === Number(selection.cost)) &&
      (id === primary || editorMatches(normalize([unitLabel(id),units[id].name,...units[id].traits.map(traitName)].join(" ")),query)));
    const pool = paletteHost.querySelector("[data-editor-palette-units]");
    const scroll = pool.scrollTop;
    pool.innerHTML = members.map(id => {
      const unit = units[id];
      const onBoard = !allowCopies && placed.has(id);
      return '<button type="button" class="editor-source editor-unit cost-' + unit.cost + (onBoard ? ' on-board' : '') +
        '" data-editor-unit="' + esc(id) + '" aria-pressed="false"' + (onBoard ? ' aria-disabled="true"' : ' draggable="true"') +
        ' aria-label="' + esc(unitLabel(id) + ', ' + unit.cost + ' vàng' + (onBoard ? ', đã có trên bàn' : '')) + '">' +
        portrait(id,48) + '<span>' + esc(unitLabel(id)) + '</span></button>';
    }).join("") || '<p class="editor-empty">Không tìm thấy tướng.</p>';
    pool.scrollTop = scroll;
  } else {
    const pool = paletteHost.querySelector("[data-editor-palette-items]");
    const scroll = pool.scrollTop;
    const gear = [...referenceById.values()].filter(record => record.kind === selection.kind &&
      record.image && record.id !== "da_radiantluckyitemchest" &&
      editorMatches(normalize(record.vi + ' ' + record.name),selection.itemQuery))
      .sort((a,b) => (a.vi || a.name).localeCompare(b.vi || b.name,"vi"));
    pool.innerHTML = gear.map(record =>
      '<button type="button" class="editor-source editor-item" data-editor-item="' + esc(record.id) + '" draggable="true" aria-pressed="false" aria-label="' +
      esc(displayOption(record.kind,record.name)) + '">' + optionImage(record,33) + '</button>'
    ).join("") || '<p class="editor-empty">Không tìm thấy trang bị.</p>';
    pool.scrollTop = scroll;
  }
  paletteHost.querySelectorAll("[title]").forEach(element => element.removeAttribute("title"));
  editorPaintSelection(context);
}

function editorPaintSelection({boardHost,paletteHost,state,selection}) {
  const pending = selection.pick;
  boardHost.querySelectorAll("[data-editor-cell]").forEach(button => {
    const origin = pending?.type === "move" && Number(button.dataset.editorCell) === pending.position;
    button.classList.toggle("editor-origin",origin);
  });
  paletteHost.querySelectorAll("[data-editor-unit],[data-editor-item]").forEach(button => {
    const selected = pending?.type === "unit" && button.dataset.editorUnit === pending.id ||
      pending?.type === "item" && pending.from === undefined && button.dataset.editorItem === pending.id;
    button.setAttribute("aria-pressed",String(selected));
  });
  boardHost.classList.toggle("editor-picking",Boolean(pending));
  const prompt = pending?.type === "unit" ? "Chọn ô trống cho " + unitLabel(pending.id) + "." :
    pending?.type === "move" ? "Chọn ô cần chuyển đến." : pending?.type === "item" ? "Chọn tướng nhận trang bị." :
    "Kéo thả hoặc chọn tướng và đồ từ danh sách. Bấm vào tướng trên bàn để chỉnh.";
  boardHost.querySelector("[data-editor-hint]").textContent = state.status ? state.status + " " + prompt : prompt;
  boardHost.querySelector("[data-editor-cancel]").hidden = !pending;
}

function mountBoardEditor(boardHost,paletteHost,options) {
  if (!boardHost || !paletteHost) return;
  const {state,render,allowUnit = () => true,allowCopies = false} = options;
  if (boardEditorMenu?.context.boardHost === boardHost) editorCloseMenu();
  if (boardHost.contains(boardEditorTooltip?.anchor) || paletteHost.contains(boardEditorTooltip?.anchor)) editorHideTooltip();
  editorPrepareRoster(state);
  let selection = boardEditorSelections.get(state);
  if (!selection) {
    selection = {unitQuery:"",itemQuery:"",kind:"gear",cost:"",pick:null,activeCell:state.board[0]?.position ?? 3};
    boardEditorSelections.set(state,selection);
  }
  if (boardEditorViews.get(boardHost)?.state !== state) paletteHost.replaceChildren();
  const context = {boardHost,paletteHost,state,render,allowUnit,allowCopies,selection};
  for (const host of [boardHost,paletteHost]) {
    boardEditorViews.set(host,context);
    host.dataset.boardEditor = "";
  }
  boardHost.classList.add("board-editor-area");
  paletteHost.classList.add("board-editor-palette");
  boardHost.innerHTML = '<div class="editor-board-bar"><span data-editor-hint role="status"></span>' +
    '<button type="button" class="text-btn" data-editor-cancel hidden>Hủy chọn</button></div>';
  boardHost.append(editorBoardMarkup(state,selection.activeCell));
  editorPaletteMarkup(context);
}

function editorCompRoster(comp) {
  const board = teamBoard(comp);
  return board.map((member,index) => ({
    ...member,position:comp.roster[index].position,items:[...comp.roster[index].items]
  }));
}

function boardEditorPanelMarkup() {
  return '<details class="board-editor-panel" id="sheet-editor" tabindex="-1"><summary>Chỉnh bàn và trang bị</summary>' +
    '<div class="editor-comp-actions"><div id="sheet-editor-stats" aria-label="Ô và tộc hệ của bàn đang chỉnh"></div>' +
    '<button class="btn" type="button" data-editor-restore>Khôi phục bàn mẫu</button></div>' +
    '<div id="sheet-editor-board"></div><div id="sheet-editor-copy"></div><section id="sheet-editor-palette" aria-label="Danh sách tướng và trang bị"></section></details>';
}

function mountCompBoardEditor(comp) {
  const panel = $("#sheet-editor");
  if (!panel) return;
  const key = compDetailHash(comp);
  let state = compEditorStates.get(key);
  if (!state) {
    const board = editorCompRoster(comp);
    state = {board,preset:comp.id,level:Math.max(boardSize(board),Number(comp.selectedStage) || 0),collab:new Set(),status:""};
    compEditorStates.set(key,state);
  }
  const boardHost = $("#sheet-editor-board",panel);
  const paletteHost = $("#sheet-editor-palette",panel);
  const render = () => {
    mountBoardEditor(boardHost,paletteHost,{state,render,allowCopies:true,
      allowUnit:id => comp.selectedStage !== "smeech" || id !== smeechId &&
        (smeechAllowGuFeng || !isSmeechGuFengUnit(id))
    });
    const active = evaluate(state.board,state.collab).filter(entry => entry.active);
    const excludesGuFeng = comp.selectedStage === "smeech" && !smeechAllowGuFeng && state.board.some(member => isSmeechGuFengUnit(member.id));
    $("#sheet-editor-stats",panel).innerHTML = '<b>' + boardSize(state.board) + ' / ' + state.level + ' ô</b>' +
      (excludesGuFeng ? '<small>Rút tướng Cổ Phong để thử bàn theo bộ lọc đã chọn.</small>' : '') +
      active.map(entry => '<span>' + compTraitIcon(entry.id) + ' ' + esc(traitName(entry.id)) + ' ' + entry.active + '</span>').join("");
    $("#sheet-editor-copy",panel).innerHTML = teamPlannerButton(state.board.map(member => member.id));
  };
  $('[data-editor-restore]',panel).onclick = () => {
    state.board = editorCompRoster(comp);
    state.collab = new Set();
    state.status = "Đã khôi phục bàn mẫu.";
    boardEditorSelections.get(state).pick = null;
    render();
  };
  render();
}

function editorMember(context,position) {
  return context.state.board.find(member => member.position === position);
}

function editorFeedback(context,message) {
  context.state.status = message;
  editorPaintSelection(context);
}

function editorFocusCell(context,position) {
  context.boardHost.querySelector('[data-editor-cell="' + position + '"]')?.focus({preventScroll:true});
}

function editorMoveTo(context,action,position) {
  const {state,selection} = context;
  const target = editorMember(context,position);
  if (action.type === "unit") {
    if (target) return editorFeedback(context,"Chọn một ô trống để thêm tướng.");
    if (!context.allowUnit(action.id)) return editorFeedback(context,"Tướng này đang bị loại khỏi danh sách.");
    if (!context.allowCopies && state.board.some(member => member.id === action.id)) return editorFeedback(context,"Tướng đã có trên bàn.");
    const next = {...makeState(action.id),position};
    if (boardSize([...state.board,next]) > state.level) return editorFeedback(context,"Bàn hết ô. Hãy bỏ một tướng hoặc tăng cấp trước khi thêm.");
    state.board = [...state.board,next];
    state.status = "Đã thêm " + unitLabel(action.id) + ".";
  } else if (action.type === "move") {
    const original = editorMember(context,action.position);
    if (!original || original === target) {
      selection.pick = null;
      return editorPaintSelection(context);
    }
    original.position = position;
    if (target) target.position = action.position;
    state.status = target ? "Đã đổi chỗ " + unitLabel(original.id) + " và " + unitLabel(target.id) + "." :
      "Đã chuyển " + unitLabel(original.id) + ".";
  } else {
    if (!target) return editorFeedback(context,"Thả đồ lên tướng đang có trên bàn.");
    if (action.from === position) {
      selection.pick = null;
      return editorPaintSelection(context);
    }
    const record = referenceForBoardItem(action.id);
    const trait = editorTraitForItem(action.id);
    const label = record ? displayOption(record.kind,record.name) : itemName(items[action.id]?.name || action.id);
    if (target.items.length >= 3) return editorFeedback(context,unitLabel(target.id) + " đã có 3 món. Dùng menu của tướng để tháo một món.");
    if (trait && (units[target.id].traits.includes(trait) || target.emblem === trait || target.extraEmblems.includes(trait))) {
      return editorFeedback(context,unitLabel(target.id) + " đã có hệ " + traitName(trait) + ".");
    }
    if (record && /Duy nhất\s*[-–]\s*chỉ 1/i.test(window.ITEM_DETAILS?.byId[record.id]?.effect || "") &&
        target.items.some(id => referenceForBoardItem(id)?.id === record.id)) {
      return editorFeedback(context,"Mỗi tướng chỉ có thể giữ một " + label + ".");
    }
    if (action.from !== undefined) {
      const owner = editorMember(context,action.from);
      if (!owner || owner.items[action.index] !== action.id) return;
      owner.items.splice(action.index,1);
      editorSyncEquipment(owner);
    }
    target.items.push(boardItem(action.id));
    editorSyncEquipment(target);
    state.status = "Đã gắn " + label + " cho " + unitLabel(target.id) + ".";
  }
  selection.pick = null;
  context.render();
  // A mouse drop does not need to move keyboard focus away from the palette.
  if (!boardEditorDrag) editorFocusCell(context,position);
}

function editorFindContext(target) {
  return boardEditorViews.get(target.closest("[data-board-editor]"));
}

function editorActionFrom(context,target) {
  const equipped = target.closest("[data-editor-equipped]");
  const unit = target.closest("[data-editor-unit]");
  const item = target.closest("[data-editor-item]");
  const cell = target.closest("[data-editor-cell]");
  if (equipped && cell) {
    const from = Number(cell.dataset.editorCell);
    const index = Number(equipped.dataset.editorEquipped);
    const id = editorMember(context,from)?.items[index];
    return id ? {type:"item",id,from,index} : null;
  }
  if (unit && unit.getAttribute("aria-disabled") !== "true") return {type:"unit",id:unit.dataset.editorUnit};
  if (item) return {type:"item",id:item.dataset.editorItem};
  if (cell?.draggable) return {type:"move",position:Number(cell.dataset.editorCell)};
  return null;
}

function editorCloseMenu(focus = false) {
  if (!boardEditorMenu) return;
  const {menu,cell} = boardEditorMenu;
  cell.setAttribute("aria-expanded","false");
  menu.remove();
  boardEditorMenu = null;
  if (focus && cell.isConnected) cell.focus({preventScroll:true});
}

function editorPlacePopup(node,box,x,y) {
  node.style.left = "0";
  node.style.top = "0";
  const rect = node.getBoundingClientRect();
  const margin = 8;
  const left = Math.max(margin,Math.min(x ?? box.left,innerWidth - rect.width - margin));
  const below = y ?? box.bottom + margin;
  const above = box.top - rect.height - margin;
  const top = Math.max(margin,Math.min(below + rect.height + margin > innerHeight && above > margin ? above : below,
    innerHeight - rect.height - margin));
  node.style.left = left + "px";
  node.style.top = top + "px";
}

function editorOpenMenu(context,cell,x,y) {
  const position = Number(cell.dataset.editorCell);
  const member = editorMember(context,position);
  if (!member) return;
  editorCloseMenu();
  editorHideTooltip();
  const menu = document.createElement("div");
  const name = unitLabel(member.id);
  menu.className = "editor-menu";
  menu.setAttribute("role","menu");
  menu.setAttribute("aria-label","Chỉnh " + name);
  menu.innerHTML = '<p role="presentation">' + esc(name) + ' <small>' + member.star + '★</small></p>' +
    '<div class="editor-menu-stars" role="group" aria-label="Chọn số sao">' + [1,2,3,4].map(star =>
      '<button type="button" role="menuitemradio" aria-checked="' + (star === member.star) + '" data-editor-command="star" data-editor-value="' +
      star + '">' + star + '★</button>').join("") + '</div>' +
    '<button type="button" role="menuitem" data-editor-command="move">Chuyển ô</button>' +
    (!units[member.id].traits.includes(traitId("Collab")) ? '<button type="button" role="menuitemcheckbox" aria-checked="' +
      context.state.collab.has(member.id) + '" data-editor-command="collab">Collab trong trận</button>' : '') +
    member.items.map((id,index) => '<button type="button" role="menuitem" data-editor-command="remove-item" data-editor-value="' +
      index + '" class="editor-menu-item">' + itemIcon(id) + 'Tháo ' + esc(itemName(items[id]?.name || id)) + '</button>').join("") +
    '<a role="menuitem" href="' + unitRoute(member.id) + '">Xem hồ sơ tướng ↗</a>' +
    '<button type="button" role="menuitem" data-editor-command="remove" class="editor-menu-danger">Bỏ khỏi bàn</button>';
  menu.querySelectorAll("[role^=menuitem]").forEach(control => control.tabIndex = -1);
  document.body.append(menu);
  editorPlacePopup(menu,cell.getBoundingClientRect(),x,y);
  cell.setAttribute("aria-expanded","true");
  boardEditorMenu = {menu,context,cell,position};
  menu.querySelector('[role="menuitemradio"][aria-checked="true"]')?.focus({preventScroll:true});
}

function editorMenuCommand(button) {
  const {context,position} = boardEditorMenu;
  const {state,selection} = context;
  const member = editorMember(context,position);
  const name = unitLabel(member.id);
  const value = Number(button.dataset.editorValue);
  const action = button.dataset.editorCommand;
  editorCloseMenu();
  selection.pick = null;
  if (action === "move") {
    selection.pick = {type:"move",position};
    editorFeedback(context,"Đã chọn " + name + ".");
    editorFocusCell(context,position);
    return;
  }
  if (action === "star") {
    member.star = value;
    state.status = name + " ở " + value + "★.";
  }
  if (action === "collab") {
    const present = state.collab.has(member.id);
    if (present) state.collab.delete(member.id); else state.collab.add(member.id);
    state.status = (present ? "Đã tắt Collab cho " : "Đã bật Collab cho ") + name + ".";
  }
  if (action === "remove-item") {
    const [removed] = member.items.splice(value,1);
    editorSyncEquipment(member);
    state.status = "Đã tháo " + itemName(items[removed]?.name || removed) + ".";
  }
  if (action === "remove") {
    state.board = state.board.filter(row => row !== member);
    if (!state.board.some(row => row.id === member.id)) state.collab.delete(member.id);
    state.status = "Đã bỏ " + name + " khỏi bàn.";
  }
  context.render();
  editorFocusCell(context,position);
}

function editorHideTooltip() {
  clearTimeout(boardEditorHoverTimer);
  if (!boardEditorTooltip) return;
  boardEditorTooltip.anchor.removeAttribute("aria-describedby");
  boardEditorTooltip.tip.remove();
  boardEditorTooltip = null;
}

function editorTooltipControl(target) {
  return target.closest("[data-editor-equipped],[data-editor-unit],[data-editor-item],[data-editor-cell][draggable=true]");
}

function editorRenderTooltip(control) {
  editorHideTooltip();
  if (boardEditorMenu || boardEditorDrag || !control.isConnected) return;
  const context = editorFindContext(control);
  if (!context) return;
  const action = editorActionFrom(context,control);
  let info;
  if (action?.type === "item") {
    const record = referenceForBoardItem(action.id);
    if (!record) return;
    const detail = window.ITEM_DETAILS?.byId[record.id];
    const stats = detail?.stats?.map(([label,value]) => '<span>' + esc(label + " " + value) + '</span>').join("") || "";
    const holders = rankedHolders(record).slice(0,3);
    info = '<strong>' + esc(displayOption(record.kind,record.name)) + '</strong><span class="editor-tip-detail">' +
      esc(categories[record.kind]) + '</span>' + itemTooltipRecipe(record.id) + (stats ? '<div class="editor-tip-stats">' + stats + '</div>' : '') +
      (detail?.effect ? '<p>' + emphasizedGameText(detail.effect) + '</p>' : '') +
      (holders.length ? '<div class="editor-tip-holders"><small>Tướng dùng tốt</small>' + holders.map(row =>
        '<span aria-label="' + esc(unitLabel(row.unit)) + '">' + portrait(row.unit,29) + '</span>').join("") + '</div>' : '');
  } else {
    const member = action?.type === "move" ? editorMember(context,action.position) : null;
    const id = member?.id || control.dataset.editorUnit;
    if (!units[id]) return;
    const unit = units[id];
    const names = [...new Set([...unit.traits,member?.emblem,...(member?.extraEmblems || [])])].filter(Boolean).map(traitName);
    const skill = window.CHAMPION_DETAILS.byId[id]?.ability?.name;
    const equipped = member?.items.map(gear => itemName(items[gear]?.name || gear)).join(" · ");
    info = '<strong>' + esc(unitLabel(id)) + '</strong><span class="editor-tip-detail">' + esc([unit.cost + " vàng",roleLabel(id),member && member.star + "★"]
      .filter(Boolean).join(" · ")) + '</span><p>' + esc(names.join(" · ")) + '</p>' +
      (unit.unlock ? '<p><b>Mở khóa</b> ' + esc(unlockText(id)) + '</p>' : '') +
      (skill ? '<p><b>Kỹ năng</b> ' + esc(skill) + '</p>' : '') +
      (equipped ? '<p><b>Đồ</b> ' + esc(equipped) + '</p>' : '');
  }
  const tip = document.createElement("div");
  tip.id = "board-editor-tooltip";
  tip.setAttribute("role","tooltip");
  tip.className = "editor-tooltip";
  tip.innerHTML = info;
  document.body.append(tip);
  editorPlacePopup(tip,control.getBoundingClientRect());
  control.setAttribute("aria-describedby",tip.id);
  boardEditorTooltip = {anchor:control,tip};
}

document.addEventListener("input",event => {
  const input = event.target;
  if (!input.dataset.editorSearch || event.isComposing) return;
  const context = editorFindContext(input);
  if (!context) return;
  context.selection[input.dataset.editorSearch] = input.value;
  editorUpdatePool(context,input.dataset.editorSearch);
});

document.addEventListener("change",event => {
  const control = event.target;
  if (!control.matches("[data-editor-cost],[data-editor-kind]")) return;
  const context = editorFindContext(control);
  if (!context) return;
  if (control.matches("[data-editor-cost]")) {
    context.selection.cost = control.value;
    editorUpdatePool(context,"unitQuery");
  } else {
    context.selection.kind = control.value;
    editorUpdatePool(context,"itemQuery");
  }
});

document.addEventListener("click",event => {
  const command = event.target.closest("[data-editor-command]");
  if (command && boardEditorMenu) {
    editorMenuCommand(command);
    return;
  }
  if (boardEditorMenu && !boardEditorMenu.menu.contains(event.target)) editorCloseMenu();
  const context = editorFindContext(event.target);
  if (!context) return;
  const {selection,state} = context;
  const cell = event.target.closest("[data-editor-cell]");
  if (cell) {
    if (selection.pick) editorMoveTo(context,selection.pick,Number(cell.dataset.editorCell));
    else if (cell.draggable) editorOpenMenu(context,cell);
    else editorFeedback(context,"Chọn một tướng trong danh sách bên dưới.");
    return;
  }
  const control = event.target.closest("[data-editor-unit],[data-editor-item],[data-editor-cancel]");
  if (!control) return;
  editorHideTooltip();
  const action = editorActionFrom(context,control);
  const same = action && selection.pick?.id === action.id && selection.pick.type === action.type;
  selection.pick = same ? null : action;
  state.status = control.getAttribute("aria-disabled") === "true" ? "Tướng đã có trên bàn." : "";
  editorPaintSelection(context);
});

document.addEventListener("contextmenu",event => {
  const cell = event.target.closest("[data-editor-cell][draggable=true]");
  const context = cell && editorFindContext(cell);
  if (!context) return;
  event.preventDefault();
  editorOpenMenu(context,cell,event.clientX || undefined,event.clientY || undefined);
});

document.addEventListener("dragstart",event => {
  const context = editorFindContext(event.target);
  if (!context) return;
  const action = editorActionFrom(context,event.target);
  if (!action || !event.dataTransfer) return;
  editorHideTooltip();
  editorCloseMenu();
  boardEditorDrag = {context,action};
  context.selection.pick = null;
  editorPaintSelection(context);
  event.dataTransfer.setData("text/plain",action.id || String(action.position));
  event.dataTransfer.effectAllowed = action.type === "move" || action.from !== undefined ? "move" : "copy";
});

document.addEventListener("dragover",event => {
  const cell = event.target.closest("[data-editor-cell]");
  if (!cell || !boardEditorDrag || boardEditorDrag.context.state !== editorFindContext(cell)?.state) return;
  event.preventDefault();
  if (event.dataTransfer) event.dataTransfer.dropEffect = boardEditorDrag.action.type === "move" ||
    boardEditorDrag.action.from !== undefined ? "move" : "copy";
  cell.classList.add("editor-drop-target");
});

document.addEventListener("dragleave",event => {
  const cell = event.target.closest("[data-editor-cell]");
  if (cell && !(event.relatedTarget instanceof Node && cell.contains(event.relatedTarget))) cell.classList.remove("editor-drop-target");
});

document.addEventListener("drop",event => {
  const cell = event.target.closest("[data-editor-cell]");
  const context = cell && editorFindContext(cell);
  if (!context || !boardEditorDrag || boardEditorDrag.context.state !== context.state) return;
  event.preventDefault();
  cell.classList.remove("editor-drop-target");
  editorMoveTo(context,boardEditorDrag.action,Number(cell.dataset.editorCell));
  boardEditorDrag = null;
});

document.addEventListener("dragend",() => {
  boardEditorDrag = null;
  document.querySelectorAll(".editor-drop-target").forEach(cell => cell.classList.remove("editor-drop-target"));
});

document.addEventListener("keydown",event => {
  if (boardEditorMenu && boardEditorMenu.menu.contains(event.target)) {
    if (event.key === "Escape" || event.key === "Tab") {
      editorCloseMenu(true);
      if (event.key === "Escape") event.preventDefault();
    } else if (["ArrowDown","ArrowUp","ArrowLeft","ArrowRight","Home","End"].includes(event.key)) {
      event.preventDefault();
      const controls = [...boardEditorMenu.menu.querySelectorAll("[role^=menuitem]")];
      const current = controls.indexOf(event.target);
      const step = event.key === "ArrowUp" || event.key === "ArrowLeft" ? -1 : 1;
      const index = event.key === "Home" ? 0 : event.key === "End" ? controls.length - 1 :
        (current + step + controls.length) % controls.length;
      controls[index].focus({preventScroll:true});
    }
    return;
  }
  const context = editorFindContext(event.target);
  if (!context) return;
  if (event.key === "Escape" && context.selection.pick) {
    context.selection.pick = null;
    editorPaintSelection(context);
  }
  const cell = event.target.closest("[data-editor-cell]");
  const moves = {ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7};
  if (cell && Object.hasOwn(moves,event.key)) {
    event.preventDefault();
    editorFocusCell(context,Math.min(27,Math.max(0,Number(cell.dataset.editorCell) + moves[event.key])));
  }
  if (cell?.draggable && event.key === "Delete") {
    event.preventDefault();
    editorOpenMenu(context,cell);
    $('[data-editor-command="remove"]',boardEditorMenu.menu).focus();
  }
});

document.addEventListener("pointerover",event => {
  const control = editorTooltipControl(event.target);
  if (!control || !editorFindContext(control) || event.relatedTarget instanceof Node && control.contains(event.relatedTarget)) return;
  clearTimeout(boardEditorHoverTimer);
  boardEditorHoverTimer = setTimeout(() => editorRenderTooltip(control),170);
});

document.addEventListener("pointerout",event => {
  const control = editorTooltipControl(event.target);
  if (!control || event.relatedTarget instanceof Node && control.contains(event.relatedTarget)) return;
  editorHideTooltip();
});

document.addEventListener("focusin",event => {
  const cell = event.target.closest("[data-editor-cell]");
  const context = cell && editorFindContext(cell);
  if (context) {
    context.boardHost.querySelector('[data-editor-cell][tabindex="0"]')?.setAttribute("tabindex","-1");
    context.selection.activeCell = Number(cell.dataset.editorCell);
    cell.tabIndex = 0;
  }
  const control = editorTooltipControl(event.target);
  if (control && editorFindContext(control)) editorRenderTooltip(control);
  else editorHideTooltip();
});

document.addEventListener("pointerdown",event => {
  if (boardEditorMenu && !boardEditorMenu.menu.contains(event.target)) editorCloseMenu();
});

window.addEventListener("hashchange",() => {
  editorHideTooltip();
  editorCloseMenu();
});

window.addEventListener("resize",() => {
  editorHideTooltip();
  editorCloseMenu(true);
});

document.addEventListener("scroll",editorHideTooltip,{capture:true,passive:true});
