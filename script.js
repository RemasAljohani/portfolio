/* script.js = منطق الموقع: رسم الأقسام، تصفية المشاريع، التبويبات، نافذة التكبير، الوضع الداكن، والتيرمنال. */
/* ============ HELPERS ============ */
const $ = (s) => document.querySelector(s),
  pills = (a) => a.map((x) => `<span class="pill">${x}</span>`).join("");
/* localStorage قد يتعطل (وضع الخصوصية)، لذلك نغلف كل استخدام بـ try/catch */
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
};
/* صورة لا تُحمَّل (غير موجودة) تُحذف مع إطارها حتى لا يبقى مكان فارغ */
document.addEventListener("error", (e) => {
  const t = e.target;
  if (t && t.tagName === "IMG") (t.closest(".thumb") || t).remove();
}, true);

/* ============ THEME (الوضع الداكن/الفاتح يُحفظ في localStorage) ============ */
/* الاسترجاع المبكر يتم في <head> لمنع الوميض؛ هنا نضبط الزر والحالة. */
const THEME_KEY = "portfolio-theme";
const themeToggle = $("#theme-toggle"), themeIcon = $("#theme-icon"), themeLabel = $("#theme-label");
const setTheme = (theme) => {
  const isLight = theme === "light";
  document.documentElement.dataset.theme = isLight ? "light" : "dark";
  themeToggle.setAttribute("aria-label", isLight ? "التبديل إلى الوضع الداكن" : "التبديل إلى الوضع الفاتح");
  themeIcon.textContent = isLight ? "☾" : "☀";
  themeLabel.textContent = isLight ? "الوضع الداكن" : "الوضع الفاتح";
  const m = document.querySelector('meta[name="theme-color"]');
  if (m) m.content = isLight ? "#f5f8f5" : "#070a09";
};
setTheme(store.get(THEME_KEY) === "light" ? "light" : "dark");
themeToggle.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  setTheme(next);
  store.set(THEME_KEY, next);
});

/* ============ LINKS ============ */
const lk = (u, t, cls = "") =>
  u ? `<a class="lnk ${cls}" href="${u}" target="_blank" rel="noopener noreferrer">${t}</a>` : "";

/* ============ EXPERIENCE ============ */
$("#expg").innerHTML = D.exp
  .map((e) => `<article class="card"><h3>${e.t}</h3><div class="meta">${e.o}</div><div class="st">${e.d}</div><ul>${e.l.map((x) => `<li>${x}</li>`).join("")}</ul></article>`)
  .join("");

/* ============ PROJECTS + FILTERS (البيانات في projects.js) ============ */
const projCard = (p) =>
  `<article class="card"><h3 class="ltr">${p.t}</h3><div class="meta">${p.r}</div>${p.st ? `<div class="st">${p.st}</div>` : ""}<p>${p.d}</p>${pills(p.tags)}${p.link ? `<p>${lk(p.link, "GitHub", "ltr")}</p>` : ""}</article>`;
let projFilter = "all";
const renderProjects = () => {
  $("#prog").innerHTML = PROJECTS.filter((p) => projFilter === "all" || p.cat === projFilter).map(projCard).join("");
  document.querySelectorAll("#pf .fbtn").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.f === projFilter)));
  $("#pcount").textContent = `عدد المشاريع المعروضة: ${PROJECTS.filter((p) => projFilter === "all" || p.cat === projFilter).length}`;
};
$("#pf").innerHTML = [{ id: "all", t: "الكل" }, ...PROJECT_CATS]
  .map((c) => `<button type="button" class="fbtn" data-f="${c.id}" aria-pressed="false">${c.t}</button>`)
  .join("");
$("#pf").addEventListener("click", (e) => {
  const b = e.target.closest(".fbtn");
  if (!b) return;
  projFilter = b.dataset.f;
  renderProjects();
});
renderProjects();

/* ============ CARDS: النص أولًا ثم الصورة (قابلة للتكبير) ============ */
const ims = (x) => x.imgs || [];
const LIST = { comps: D.comps, certs: D.certs };
const badges = (b) => (b && b.length ? `<div class="badges">${b.map((x) => `<span class="badge">★ ${x}</span>`).join("")}</div>` : "");
const thumbs = (x, k, i) => {
  const m = ims(x);
  return m.length
    ? `<div class="thumbs${m.length > 1 ? " two" : ""}">${m.map((s) => `<button type="button" class="thumb open" data-k="${k}" data-i="${i}" aria-label="تكبير الصورة: ${x.t}"><img src="${s}" alt="${x.t}" loading="lazy"><span class="more">⤢ تكبير</span></button>`).join("")}</div>`
    : "";
};
const body = (x) =>
  (x.d ? `<div class="st">${x.d}</div>` : "") +
  (x.o ? `<div class="meta">${x.o}</div>` : "") +
  (x.l && x.l.length === 1 ? `<p>${x.l[0]}</p>` : "") +
  (x.l && x.l.length > 1 ? `<ul>${x.l.map((t) => `<li>${t}</li>`).join("")}</ul>` : "");
const cardOf = (x, k, i) =>
  `<article class="card">${x.k ? `<span class="pill">${x.k}</span>` : ""}${badges(x.b)}<h3 class="big">${x.t}</h3>${
    k === "certs" ? `${x.o ? `<div class="meta">${x.o}</div>` : ""}${x.d && x.d.length > 30 ? `<p class="desc">${x.d}</p>` : x.d ? `<div class="st">${x.d}</div>` : ""}${x.l ? `<ul>${x.l.map((t) => `<li>${t}</li>`).join("")}</ul>` : ""}`
    : body(x)
  }${lk(x.link, x.lt || "عرض الرابط")}${lk(x.post, "عرض المشاركة")}${thumbs(x, k, i)}</article>`;
const fill = (id, k) => ($(id).innerHTML = LIST[k].map((x, i) => cardOf(x, k, i)).join(""));
fill("#wg", "comps");
fill("#cg", "certs");

/* ============ BOOTCAMPS (بدون صور) ============ */
$("#bg").innerHTML = D.boots
  .map((b) => `<article class="card boot"><h3 class="big">${b.t}</h3>${b.b ? `<div class="badges"><span class="badge">★ ${b.b}</span></div>` : ""}
    <dl class="facts"><div><dt>الجهة المشرفة</dt><dd>${b.org}</dd></div><div><dt>المدة</dt><dd>${b.days}</dd></div><div><dt>الساعات التدريبية</dt><dd>${b.hrs}</dd></div></dl>
    <p>${b.d}</p>${b.out ? `<p class="outl"><span>المخرج:</span> <bdi>${b.out}</bdi></p>` : ""}${lk(b.link, b.lt)}</article>`)
  .join("");

/* ============ OUTREACH (بدون صور) ============ */
$("#og").innerHTML = D.out
  .map((x) => `<article class="card"><h3 class="big">${x.t}</h3>${x.d ? `<div class="st">${x.d}</div>` : ""}${x.l.map((t) => `<p>${t}</p>`).join("")}${lk(x.post, "عرض المشاركة")}</article>`)
  .join("");

/* ============ SKILLS ============ */
$("#sg").innerHTML = D.skills
  .map((s) => `<article class="card sk${s.main ? " sk-main" : ""}${s.w2 ? " sk-w2" : ""}"><div class="sk-h"><span class="sk-ic" aria-hidden="true">${s.ic}</span><h3>${s.t}</h3></div><div class="tags">${pills(s.tags)}</div></article>`)
  .join("");

/* ============ TABS: الشهادات / المعسكرات (بدون إعادة تحميل ولا قفز للأعلى) ============ */
const tabs = [...document.querySelectorAll(".tab")];
const showTab = (id, focus) => {
  tabs.forEach((t) => {
    const on = t.dataset.tab === id;
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
    $("#panel-" + t.dataset.tab).hidden = !on;
    if (on && focus) t.focus();
  });
};
tabs.forEach((t, i) => {
  t.addEventListener("click", () => showTab(t.dataset.tab));
  t.addEventListener("keydown", (e) => {
    const d = { ArrowLeft: 1, ArrowRight: -1 }[e.key]; /* الاتجاه RTL */
    if (d) { e.preventDefault(); showTab(tabs[(i + d + tabs.length) % tabs.length].dataset.tab, true); }
  });
});
showTab("certs");

/* ============ MODAL: نص أولًا ثم الصور ============ */
const md = $("#md"), mc = $("#mc");
let last;
document.addEventListener("click", (e) => {
  const b = e.target.closest(".open");
  if (!b) return;
  last = b;
  const x = LIST[b.dataset.k][b.dataset.i];
  mc.innerHTML =
    `<h3>${x.t}</h3>` + (x.o ? `<div class="meta">${x.o}</div>` : "") + (x.d ? `<div class="st">${x.d}</div>` : "") +
    (x.l ? `<ul>${x.l.map((t) => `<li>${t}</li>`).join("")}</ul>` : "") +
    ims(x).map((s) => `<img class="thumb-img" src="${s}" alt="${x.t}">`).join("");
  md.hidden = false;
  $("#mx").focus();
});
const closeM = () => { md.hidden = true; if (last) last.focus(); };
$("#mx").onclick = closeM;
md.onclick = (e) => { if (e.target === md) closeM(); };
addEventListener("keydown", (e) => { if (e.key === "Escape" && !md.hidden) closeM(); });

/* ============ REVEAL ============ */
const io = new IntersectionObserver(
  (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
  { threshold: 0.08 },
);
document.querySelectorAll(".rv").forEach((x) => io.observe(x));
/* ============ TERMINAL (English, LTR, typewriter) ============ */
const out = $("#out"),
  inp = $("#inp"),
  RM = matchMedia("(prefers-reduced-motion:reduce)").matches,
  sleep = (ms) => new Promise((r) => setTimeout(r, ms)),
  hist = [];
let hi = 0,
  q = Promise.resolve();
async function put(segs) {
  const d = document.createElement("div");
  out.appendChild(d);
  for (const [c, t, h] of segs) {
    const s = document.createElement(h ? "a" : "span");
    s.className = c;
    if (h) {
      s.href = h;
      s.target = "_blank";
      s.rel = "noopener";
    }
    d.appendChild(s);
    if (RM) s.textContent = t;
    else
      for (const ch of t) {
        s.textContent += ch;
        await sleep(5);
      }
    out.scrollTop = out.scrollHeight;
  }
  out.scrollTop = out.scrollHeight;
}
const kv = (k, v) => [
    ["k", k.padEnd(11)],
    ["v", v],
  ],
  ln = (c, t) => [[c, t]];
const C = {
  help: [
    "list commands",
    () => [
      kv("whoami", "short profile"),
      kv("projects", "my projects"),
      kv("certs", "certifications"),
      kv("skills", "skills and tools"),
      kv("contact", "links"),
      kv("clear", "clear screen"),
    ],
  ],
  whoami: [
    "profile",
    () => [
      kv("name", "Remas Aljohani"),
      kv("role", "Cybersecurity student"),
      kv("school", "Umm Al-Qura University"),
      kv("focus", "network analysis, defensive security"),
      kv("strengths", "labs, hardening, CTF"),
      ln("m", "tip: try projects, certs or skills"),
    ],
  ],
  projects: [
    "projects",
    () =>
      PROJECTS
        .map((p, i) => [
          ["h", "0" + (i + 1) + " "],
          ["v", p.t],
          ["m", p.st ? " [in progress]" : ""],
        ])
        .concat([ln("m", "tip: see the Projects section below")]),
  ],
  certs: [
    "certs",
    () =>
      D.certs.map((c) => [
        ["h", "[+] "],
        ["v", c.t],
        ["m", " - " + (c.oe || "")],
      ]),
  ],
  skills: [
    "skills",
    () => [
      kv("security", "vuln assessment, hardening, auditing"),
      kv("network", "traffic analysis, DNS filtering, monitoring"),
      kv("crypto", "RSA, SHA-3, digital signatures"),
      kv("systems", "Linux, Windows, Ubuntu, Kali, VirtualBox"),
      kv("tools", "Git, Wireshark, Nmap, Metasploit, Wazuh"),
      kv("code", "Python, JavaScript, Kotlin, HTML, CSS"),
    ],
  ],
  contact: [
    "links",
    () => [
      [
        ["k", "email".padEnd(11)],
        [
          "v",
          "RemasAljohani0@outlook.com",
          "mailto:RemasAljohani0@outlook.com",
        ],
      ],
      [
        ["k", "github".padEnd(11)],
        ["v", "github.com/RemasAljohani", "https://github.com/RemasAljohani"],
      ],
      [
        ["k", "linkedin".padEnd(11)],
        [
          "v",
          "remas-aljohani-118a84340",
          "https://www.linkedin.com/in/remas-aljohani-118a84340",
        ],
      ],
    ],
  ],
};
async function exec(raw) {
  const v = raw.trim();
  if (!v) {
    await put(ln("e", "empty command. type help"));
    return;
  }
  await put([
    ["p", "$ "],
    ["c", v],
  ]);
  const k = v.toLowerCase();
  if (k === "clear") {
    out.innerHTML = "";
    return;
  }
  if (!C[k]) {
    await put([
      ["e", "command not found: " + v + ". "],
      ["m", "type help"],
    ]);
    return;
  }
  for (const l of C[k][1]()) await put(l);
}
const run = (c) => {
  q = q.then(() => exec(c));
};
["whoami", "projects", "certs", "skills", "contact", "help", "clear"].forEach(
  (c) => {
    const b = document.createElement("button");
    b.className = "chip";
    b.type = "button";
    b.textContent = "[ " + c + " ]";
    b.onclick = () => {
      inp.value = c;
      setTimeout(
        () => {
          inp.value = "";
          hist.push(c);
          hi = hist.length;
          run(c);
        },
        RM ? 0 : 180,
      );
    };
    $("#chips").appendChild(b);
  },
);
$("#f").onsubmit = (e) => {
  e.preventDefault();
  const v = inp.value;
  inp.value = "";
  if (v.trim()) {
    hist.push(v);
    hi = hist.length;
  }
  run(v);
};
inp.onkeydown = (e) => {
  if (e.key === "ArrowUp" && hist.length) {
    e.preventDefault();
    hi = Math.max(0, hi - 1);
    inp.value = hist[hi];
  } else if (e.key === "ArrowDown") {
    e.preventDefault();
    hi = Math.min(hist.length, hi + 1);
    inp.value = hist[hi] || "";
  }
};
q = q.then(async () => {
  await put([["m", "> init_session"]]);
  await put([
    ["v", "Loading profile... "],
    ["p", "OK"],
  ]);
  await put(kv("name", "Remas Aljohani"));
  await put([
    ["p", "Access granted. "],
    ["m", "Click a chip or type a command."],
  ]);
});
