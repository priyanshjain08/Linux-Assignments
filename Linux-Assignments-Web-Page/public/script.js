// Data comes from data.js  ->  const assignments = [ { title, items: [ {n, q, label, cmd, out} ] } ]
const desktop = document.getElementById("desktop");
const dock = document.getElementById("dock");
const win = document.getElementById("window");
const titlebar = document.getElementById("titlebar");
const winPath = document.getElementById("win-path");
const body = document.getElementById("body");
const sidebar = document.getElementById("sidebar");
const main = document.getElementById("main");
const welcome = document.getElementById("welcome");

let current = null; // index of the open assignment

// small helper: make an element with a class and text
function make(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

// ----- Dock: one icon per assignment -----
assignments.forEach((a, i) => {
  const icon = make("button", "app", i + 1);
  icon.dataset.tip = a.title;
  icon.style.setProperty("--h", i * 25);       // each icon gets its own soft colour
  icon.onclick = () => openAssignment(i);
  dock.appendChild(icon);
});

// ----- Open / close the window -----
function openAssignment(i) {
  current = i;
  const items = assignments[i].items;

  [...dock.children].forEach((icon, n) => icon.classList.toggle("active", n === i));
  welcome.hidden = true;

  // sidebar with Q buttons only when there is more than one question
  sidebar.innerHTML = "";
  sidebar.hidden = items.length < 2;
  body.classList.toggle("single", items.length < 2);
  if (items.length > 1) {
    items.forEach((item, k) => {
      const b = make("button", "", item.n);
      b.onclick = () => showItem(k);
      sidebar.appendChild(b);
    });
  }

  const firstTime = win.hidden;
  win.hidden = false;
  win.classList.remove("open");
  void win.offsetWidth;                         // restart the pop animation
  win.classList.add("open");
  if (firstTime) centerWindow();
  showItem(0);
}

function closeWindow() {
  win.hidden = true;
  welcome.hidden = false;
  [...dock.children].forEach(icon => icon.classList.remove("active"));
}
document.getElementById("close").onclick = closeWindow;

function centerWindow() {
  win.style.left = (desktop.clientWidth - win.offsetWidth) / 2 + "px";
  win.style.top = "12px";
}

// ----- Show one question -----
function showItem(k) {
  const a = assignments[current];
  const item = a.items[k];
  const isScript = item.label === "Script";

  winPath.textContent = "~/assignment-" + (current + 1) + (item.n ? "/" + item.n.toLowerCase() : "");
  [...sidebar.children].forEach((b, n) => b.classList.toggle("active", n === k));

  main.innerHTML = "";
  main.appendChild(make("p", "question", item.q));

  const cmdPane = make("div", "pane");
  cmdPane.append(make("div", "label", item.label), make("pre", "cmd", item.cmd));

  const outPane = make("div", "pane");
  const out = make("pre", "out" + (item.out === "(no output)" ? " none" : ""), item.out);
  outPane.append(make("div", "label", "Output"), out);

  const panes = make("div", "panes" + (isScript ? " script" : ""));
  panes.append(cmdPane, outPane);
  main.appendChild(panes);
}

// ----- Drag the window by its title bar -----
titlebar.onpointerdown = (e) => {
  if (e.target.closest("button") || window.innerWidth <= 800) return;
  const box = win.getBoundingClientRect();
  const area = desktop.getBoundingClientRect();
  const dx = e.clientX - box.left;
  const dy = e.clientY - box.top;
  titlebar.setPointerCapture(e.pointerId);

  titlebar.onpointermove = (ev) => {
    const x = Math.min(Math.max(0, ev.clientX - area.left - dx), area.width - win.offsetWidth);
    const y = Math.min(Math.max(0, ev.clientY - area.top - dy), area.height - win.offsetHeight);
    win.style.left = x + "px";
    win.style.top = y + "px";
  };
  titlebar.onpointerup = () => { titlebar.onpointermove = null; };
};
