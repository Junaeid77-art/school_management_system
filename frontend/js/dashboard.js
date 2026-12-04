// Student Management System: overview charts, student list, profiles, marks, notices and inbox.

const $ = (sel) => document.querySelector(sel);

const ICON = {
  eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>`,
  edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>`,
  drop: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.7S5 10.4 5 15a7 7 0 0 0 14 0c0-4.6-7-12.3-7-12.3z"/></svg>`,
  users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></svg>`,
  cap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/></svg>`,
  star: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2-6.2 3.2L7 14.2 2 9.3l6.9-1z"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.1V12a10 10 0 1 1-5.9-9.1"/><path d="M22 4 12 14l-3-3"/></svg>`,
  cal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>`,
  person: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/></svg>`,
  heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14z"/></svg>`,
};

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];
const GRADE_COLORS = { "A+": "#12a594", A: "#2c4fb8", "A-": "#7c5cff", B: "#f2b33d", C: "#f08a3c", D: "#ef6f5e", F: "#c8402f" };

let exams = [];

// ---------- Small helpers ----------
let toastTimer;
function toast(text, ok = true) {
  const t = $("#toast");
  t.textContent = text;
  t.className = "toast show " + (ok ? "ok" : "err");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}
function bloodBadge(g) {
  return g ? `<span class="blood-badge">${ICON.drop}${esc(g)}</span>` : "–";
}
function handleError(err) {
  if (err.status === 401) location.replace("login.html");
  else toast(err.message, false);
}

// ---------- Login check ----------
api("/me").then((me) => {
  $("#adminName").textContent = me.username;
  return api("/exams");
}).then((list) => {
  exams = list;
  start();
}).catch(() => location.replace("login.html"));

$("#logoutBtn").addEventListener("click", async () => {
  await api("/logout", { method: "POST" }).catch(() => {});
  location.href = "login.html";
});

// ---------- Views ----------
const VIEWS = {
  overview: ["Overview", "A quick look at the whole school."],
  students: ["Students", "Every student from Class 3 to Class 10. Click a row to open the profile."],
  notices: ["Notices", "Post news for the home page notice board."],
  inbox: ["Inbox", "Admission enquiries and messages from the website."],
};
function setView(name) {
  document.querySelectorAll(".view").forEach((v) => v.classList.toggle("active", v.id === "view-" + name));
  document.querySelectorAll("#sideNav button").forEach((b) => b.classList.toggle("active", b.dataset.view === name));
  [$("#viewTitle").textContent, $("#viewSub").textContent] = VIEWS[name];
  $("#sidebar").classList.remove("open");
  if (location.hash !== "#" + name) history.replaceState(null, "", "#" + name);
  if (name === "overview") loadOverview();
  if (name === "students") loadStudents();
  if (name === "notices") loadNotices();
  if (name === "inbox") loadInbox();
}
document.querySelectorAll("#sideNav button").forEach((b) => b.addEventListener("click", () => setView(b.dataset.view)));
$("#menuBtn").addEventListener("click", () => $("#sidebar").classList.toggle("open"));

function start() {
  const first = location.hash.slice(1);
  setView(VIEWS[first] ? first : "overview");
}

// ---------- Overview ----------
async function loadOverview() {
  try {
    const d = await api("/dashboard");
    $("#examName").textContent = exams[0] ? `${exams[0].name}, ${exams[0].held}` : "";
    $("#kpis").innerHTML = [
      ["Students", d.students, "ico-navy", ICON.users],
      ["Teachers", d.teachers, "ico-teal", ICON.cap],
      ["Average GPA", d.avg_gpa.toFixed(2), "ico-gold", ICON.star],
      ["Pass rate", d.pass_rate + "%", "ico-coral", ICON.check],
    ].map(([label, value, cls, icon]) => `
      <div class="card kpi"><div class="ico ${cls}">${icon}</div><div><b>${value}</b><span>${label}</span></div></div>`).join("");

    // GPA bar chart (scale 0 to 5)
    const lines = [5, 4, 3, 2, 1].map((v) => `<div class="gridline" style="bottom:${(v / 5) * 100}%"><span>${v}.0</span></div>`).join("");
    $("#gpaChart").innerHTML = lines + d.classes.map((c, i) => `
      <div class="col" title="Class ${c.class}: average GPA ${c.avg_gpa.toFixed(2)}">
        <b>${c.avg_gpa.toFixed(2)}</b>
        <i style="height:${(c.avg_gpa / 5) * 88}%;animation-delay:${i * 0.06}s" data-class="${c.class}"></i>
      </div>`).join("");
    $("#gpaLabels").innerHTML = d.classes.map((c) => `<span>Class ${c.class}</span>`).join("");
    $("#gpaChart").querySelectorAll("i").forEach((bar) =>
      bar.addEventListener("click", () => showClass(+bar.dataset.class)));

    const maxGrade = Math.max(1, ...Object.values(d.grades));
    $("#gradeBars").innerHTML = ["A+", "A", "A-", "B", "C", "D", "F"].map((g, i) => {
      const n = d.grades[g] || 0;
      return `<div class="hbar">${gradeBadge(g)}<div class="track"><i style="width:${(n / maxGrade) * 100}%;background:${GRADE_COLORS[g]};animation-delay:${i * 0.05}s"></i></div><b>${n}</b></div>`;
    }).join("");

    $("#bloodGrid").innerHTML = BLOOD_GROUPS.map((g) => `
      <div class="blood">${ICON.drop}<b>${g}</b><span>${d.blood_groups[g] || 0} student${d.blood_groups[g] === 1 ? "" : "s"}</span></div>`).join("");

    $("#classTiles").innerHTML = d.classes.map((c) => `
      <button class="class-tile" data-class="${c.class}">
        <small>Class</small><b>${pad2(c.class)}</b>
        <span>${c.students} students · 2 sections</span>
        <span>Avg GPA <strong>${c.avg_gpa.toFixed(2)}</strong></span>
      </button>`).join("");
    $("#classTiles").querySelectorAll(".class-tile").forEach((t) =>
      t.addEventListener("click", () => showClass(+t.dataset.class)));

    const unread = d.admissions + d.messages;
    $("#inboxCount").hidden = unread === 0;
    $("#inboxCount").textContent = unread;
  } catch (err) { handleError(err); }
}

// ---------- Students list ----------
const filter = { class: "", section: "", q: "" };

$("#classChips").innerHTML = `<button data-class="" class="active">All</button>` +
  [3, 4, 5, 6, 7, 8, 9, 10].map((c) => `<button data-class="${c}">Class ${c}</button>`).join("");
$("#classChips").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  filter.class = b.dataset.class;
  markClassChip();
  loadStudents();
});
function markClassChip() {
  document.querySelectorAll("#classChips button").forEach((x) => x.classList.toggle("active", x.dataset.class === String(filter.class)));
}
function showClass(c) {
  filter.class = String(c);
  markClassChip();
  setView("students");
}
$("#sectionFilter").addEventListener("change", (e) => { filter.section = e.target.value; loadStudents(); });

let searchTimer;
$("#globalSearch").addEventListener("input", (e) => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    filter.q = e.target.value.trim();
    if (!$("#view-students").classList.contains("active")) setView("students");
    else loadStudents();
  }, 250);
});

async function loadStudents() {
  const params = new URLSearchParams();
  Object.entries(filter).forEach(([k, v]) => v && params.set(k, v));
  try {
    const list = await api("/students?" + params);
    $("#studentCount").textContent = `${list.length} student${list.length === 1 ? "" : "s"}`;
    $("#studentRows").innerHTML = list.length ? list.map((s) => `
      <tr data-roll="${esc(s.roll)}">
        <td><div class="who">${avatar(s.name)}<div><b>${esc(s.name)}</b><small>${esc(s.religion)} · ${esc(s.gender)}</small></div></div></td>
        <td><span class="roll-code">${esc(s.roll)}</span></td>
        <td>Class ${s.class} · Sec ${pad2(s.section)}</td>
        <td class="parents"><b>${esc(s.father_name)}</b><small>${esc(s.mother_name)}</small></td>
        <td>${bloodBadge(s.blood_group)}</td>
        <td><div class="gpa-cell"><b>${s.gpa.toFixed(2)}</b>${gradeBadge(s.grade)}</div></td>
        <td><div class="row-actions">
          <button class="icon-btn" data-act="view" title="View profile" aria-label="View ${esc(s.name)}">${ICON.eye}</button>
          <button class="icon-btn" data-act="edit" title="Edit details" aria-label="Edit ${esc(s.name)}">${ICON.edit}</button>
          <button class="icon-btn danger" data-act="delete" title="Delete" aria-label="Delete ${esc(s.name)}">${ICON.trash}</button>
        </div></td>
      </tr>`).join("") : `<tr><td colspan="7" class="empty">No students match this search.</td></tr>`;
  } catch (err) { handleError(err); }
}

$("#studentRows").addEventListener("click", async (e) => {
  const row = e.target.closest("tr[data-roll]");
  if (!row) return;
  const roll = row.dataset.roll;
  const act = e.target.closest("[data-act]")?.dataset.act || "view";
  if (act === "view") openProfile(roll);
  if (act === "edit") {
    try { openStudentForm((await api("/students/" + roll)).student); } catch (err) { handleError(err); }
  }
  if (act === "delete") deleteStudent(roll, row.querySelector(".who b").textContent);
});

async function deleteStudent(roll, name) {
  if (!confirm(`Delete ${name} (roll ${roll}) and all of their marks? This cannot be undone.`)) return;
  try {
    await api("/students/" + roll, { method: "DELETE" });
    toast(`${name} was deleted`);
    closeModal($("#profileModal"));
    loadStudents();
  } catch (err) { handleError(err); }
}

// ---------- Profile ----------
async function openProfile(roll, activeExam = 0) {
  let data;
  try { data = await api("/students/" + roll); } catch (err) { return handleError(err); }
  const s = data.student;
  const age = s.date_of_birth ? Math.floor((Date.now() - new Date(s.date_of_birth)) / 31557600000) : "";
  const row = (icon, label, value) => `<div class="info-row">${icon}<div><small>${label}</small><b>${esc(value) || "–"}</b></div></div>`;

