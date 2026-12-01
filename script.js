/* script.js = منطق الموقع (رسم الأقسام + التيرمنال). غالباً ما تحتاجين تعدلين فيه. */
/* ============ RENDER ============ */
const $=s=>document.querySelector(s),pills=a=>a.map(x=>`<span class="pill">${x}</span>`).join("");
$("#expg").innerHTML=D.exp.map(e=>`<article class="card"><h3>${e.t}</h3><div class="meta">${e.o}</div><div class="st">${e.d}</div><ul>${e.l.map(x=>`<li>${x}</li>`).join("")}</ul></article>`).join("");
$("#prog").innerHTML=D.projects.map(p=>`<article class="card"><h3 class="ltr">${p.t}</h3><div class="meta">${p.r}</div>${p.st?`<div class="st">${p.st}</div>`:""}<p>${p.d}</p>${pills(p.tags)}${p.link?`<p><a class="ltr" href="${p.link}" target="_blank" rel="noopener">GitHub</a></p>`:""}</article>`).join("");
$("#cg").innerHTML=D.certs.map(c=>`<article class="card"><div class="slot">${c.img?`<img src="${c.img}" alt="${c.t}">`:"مكان صورة الشهادة"}</div><h3 class="ltr">${c.t}</h3><div class="meta">${c.o}</div><p>${c.d||""}</p>${c.link?`<a class="ltr" href="${c.link}" target="_blank" rel="noopener">Verify</a>`:""}</article>`).join("");
$("#wg").innerHTML=D.wins.map(w=>`<article class="card"><h3>${w.t}</h3><ul>${w.l.map(x=>`<li>${x}</li>`).join("")}</ul></article>`).join("");
$("#sg").innerHTML=D.skills.map(s=>`<article class="card"><h3>${s.t}</h3>${pills(s.tags)}</article>`).join("");
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll(".rv").forEach(x=>io.observe(x));
/* ============ TERMINAL (English, LTR, typewriter) ============ */
const out=$("#out"),inp=$("#inp"),RM=matchMedia("(prefers-reduced-motion:reduce)").matches,sleep=ms=>new Promise(r=>setTimeout(r,ms)),hist=[];let hi=0,q=Promise.resolve();
async function put(segs){const d=document.createElement("div");out.appendChild(d);
for(const [c,t,h] of segs){const s=document.createElement(h?"a":"span");s.className=c;if(h){s.href=h;s.target="_blank";s.rel="noopener"}d.appendChild(s);
if(RM)s.textContent=t;else for(const ch of t){s.textContent+=ch;await sleep(5)}out.scrollTop=out.scrollHeight}out.scrollTop=out.scrollHeight}
const kv=(k,v)=>[["k",k.padEnd(11)],["v",v]],ln=(c,t)=>[[c,t]];
const C={
help:["list commands",()=>[kv("whoami","short profile"),kv("projects","my projects"),kv("certs","certifications"),kv("skills","skills and tools"),kv("contact","links"),kv("clear","clear screen")]],
whoami:["profile",()=>[kv("name","Remas Aljohani"),kv("role","Cybersecurity student"),kv("school","Umm Al-Qura University"),kv("focus","network analysis, defensive security"),kv("strengths","labs, hardening, CTF"),ln("m","tip: try projects, certs or skills")]],
projects:["projects",()=>D.projects.map((p,i)=>[["h","0"+(i+1)+" "],["v",p.t],["m",p.st?" [in progress]":""]]).concat([ln("m","tip: see the Projects section below")])],
certs:["certs",()=>D.certs.map(c=>[["h","[+] "],["v",c.t],["m"," - "+c.o.replace(/[^\x00-\x7F]/g,"").trim()]])],
skills:["skills",()=>[kv("technical","traffic analysis, monitoring, vuln assessment"),kv("crypto","OpenSSL, symmetric/asymmetric"),kv("tools","Wireshark, Metasploit, Nmap, Docker,"),kv("","VirtualBox, Burp Suite"),kv("code","Python, Java, JavaScript, C")]],
contact:["links",()=>[[["k","email".padEnd(11)],["v","RemasAljohani0@outlook.com","mailto:RemasAljohani0@outlook.com"]],[["k","github".padEnd(11)],["v","github.com/RemasAljohani","https://github.com/RemasAljohani"]],[["k","linkedin".padEnd(11)],["v","remas-aljohani-118a84340","https://www.linkedin.com/in/remas-aljohani-118a84340"]]]]};
async function exec(raw){const v=raw.trim();if(!v){await put(ln("e","empty command. type help"));return}
await put([["p","$ "],["c",v]]);const k=v.toLowerCase();
if(k==="clear"){out.innerHTML="";return}
if(!C[k]){await put([["e","command not found: "+v+". "],["m","type help"]]);return}
for(const l of C[k][1]())await put(l)}
const run=c=>{q=q.then(()=>exec(c))};
["whoami","projects","certs","skills","contact","help","clear"].forEach(c=>{const b=document.createElement("button");b.className="chip";b.type="button";b.textContent="[ "+c+" ]";b.onclick=()=>{inp.value=c;setTimeout(()=>{inp.value="";hist.push(c);hi=hist.length;run(c)},RM?0:180)};$("#chips").appendChild(b)});
$("#f").onsubmit=e=>{e.preventDefault();const v=inp.value;inp.value="";if(v.trim()){hist.push(v);hi=hist.length}run(v)};
inp.onkeydown=e=>{if(e.key==="ArrowUp"&&hist.length){e.preventDefault();hi=Math.max(0,hi-1);inp.value=hist[hi]}else if(e.key==="ArrowDown"){e.preventDefault();hi=Math.min(hist.length,hi+1);inp.value=hist[hi]||""}};
q=q.then(async()=>{await put([["m","> init_session"]]);await put([["v","Loading profile... "],["p","OK"]]);await put(kv("name","Remas Aljohani"));await put([["p","Access granted. "],["m","Click a chip or type a command."]])});
