# Plan page template

Copy the block exactly into `docs/plan.html` with a small script (don't retype it), then change only the `PLAN` part.

```html
<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Project plan</title><!-- DevCrew plan page. Edit only the PLAN block right below. The rest draws the page.
     How to fill it in: the plan-the-build skill's references/plan-page.md. No keys, passwords or customer details in here. --><script>
const PLAN = {
  name: "Dog groomer booking app",
  oneLine: "Customers book a time for their dog. The groomer sees who is coming today.",
  updated: "2026-12-25",
  // The person's path through the app, 3 to 6 screens.
  // picture: list | times | form | done | text | cards | pay
  path: [
    { title: "Pick a service", picture: "list", words: ["Bath and brush", "Full groom", "Nail trim"] },
    { title: "Pick a day and time", picture: "times", words: ["10:00", "11:15", "1:30", "2:45"] },
    { title: "Sign in", picture: "form", words: ["Email", "Password"], button: "Sign in" },
    { title: "Type your details", picture: "form", words: ["Your name", "Phone", "Dog's name"], button: "Book" },
    { title: "See \u201cYou're booked\u201d", picture: "done", words: ["You're booked", "Thu, 1:30 PM"] }
  ],
  // state: done | now | next. Only one milestone and one ticket are "now".
  // A later ticket needs only id and title until its milestone starts.
  milestones: [
    { title: "Customers can book", state: "now", tickets: [
      { id: 1, title: "Set up the empty app", state: "done", does: "Your app opens on your computer." },
      { id: 2, title: "Let customers sign up and sign in", state: "done", does: "Each customer gets their own account." },
      { id: 3, title: "Allow each time to be booked once", state: "done", does: "Two dogs never get the same time." },
      { id: 4, title: "Build the booking page", state: "now",
        does: "On this page, a customer picks a service, a day and a time, then presses Book.",
        tryIt: "open your app and book a bath.",
        lookFor: "Look for the words \u201cYou're booked.\u201d",
        ifNot: "I didn't see You're booked" },
      { id: 5, title: "Build the My bookings page", state: "next",
        does: "On this page, a customer sees every time they booked.",
        tryIt: "open your app and press My bookings.",
        lookFor: "Look for the bath you booked in ticket 4.",
        ifNot: "I didn't see my bath" }
    ] },
    { title: "The groomer can run the day", state: "next", tickets: [
      { id: 6, title: "Show today's bookings" }, { id: 7, title: "Add a booking made by phone" }, { id: 8, title: "Block time off" }
    ] },
    { title: "Real customers can use it", state: "next", tickets: [
      { id: 9, title: "Check that customer details are private" }, { id: 10, title: "Put the app online" }
    ] }
  ],
  later: ["Paying online", "Reminder emails"]
};
</script><link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet"><style>:root{color-scheme:light dark;--bg:light-dark(#fff,#0c1d26);--ink:light-dark(#11284a,#eaf4f5);--soft:light-dark(#4a5d78,#a9c0c8);--teal:light-dark(#0d7a84,#0b5f68);--link:light-dark(#0b6b74,#7fd6dc);--line:light-dark(#cfdde2,#2b4753);--now:light-dark(#fff3cf,#3a3313);--yel:#f7cf6a}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*,::before,::after{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.5 Nunito,system-ui,sans-serif;overflow-x:clip}
.band{padding:clamp(28px,4vw,56px) max(5vw,16px)}.in{max-width:1120px;margin:auto}
h1{font-size:clamp(32px,5vw,48px);line-height:1.08;margin:0 0 10px;font-weight:800}
h2{font-size:clamp(24px,3vw,32px);line-height:1.15;margin:0 0 18px;font-weight:800}
p{margin:0;max-width:62ch}
.top{background:var(--teal);color:#fff}.top p{font-size:19px}
.path{list-style:none;margin:32px 0 0;padding:0;display:grid;grid-template-columns:repeat(var(--n,5),minmax(0,1fr));gap:34px}
.path li{position:relative}.path svg{display:block;width:100%;height:auto;border-radius:12px;background:#fff}
.path b{display:block;margin-top:10px;font-size:18px;line-height:1.25}
.path li+li::before{content:"";position:absolute;left:-26px;top:27%;width:16px;height:16px;border:solid var(--yel);border-width:4px 4px 0 0;transform:rotate(45deg)}
.map{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr))}
.map .past::after{background:var(--teal);border-color:var(--teal)}.map .past::before{background:var(--teal)}
.map li{position:relative;padding:50px 20px 0 0}
.map li::before{content:"";position:absolute;top:15px;left:0;right:0;height:6px;background:var(--line)}
.map li:last-child::before{right:auto;width:0}
.map li::after{content:"";position:absolute;top:2px;left:0;width:32px;height:32px;border-radius:50%;background:var(--bg);border:6px solid var(--line)}
.map .on::after{background:var(--yel);border-color:var(--teal)}
.map .on::before{background:linear-gradient(90deg,var(--teal) 60%,var(--line) 60%)}
.map b{display:block;font-size:20px;line-height:1.25}.map span{color:var(--soft)}
.map .on span{color:var(--ink);font-weight:700}
details{border-top:2px solid var(--line)}details:last-child{border-bottom:2px solid var(--line)}
summary{list-style:none;cursor:pointer;display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:12px;align-items:center;padding:14px 0;min-height:56px;font-weight:700;font-size:19px}
summary::-webkit-details-marker{display:none}
summary:focus-visible,button:focus-visible{outline:3px solid var(--link);outline-offset:3px}
summary i{width:30px;height:30px;border-radius:50%;border:3px solid var(--line);display:grid;place-items:center}
.done i{background:var(--teal);border-color:var(--teal)}.now i{background:var(--yel);border-color:var(--teal)}
summary em{font-style:normal;font-size:15px;color:var(--soft)}
.now{background:var(--now);border-radius:14px;border:0;margin:6px 0;padding:6px 18px 20px}.now+details{border-top:0}.now em{color:var(--ink)}
.body{padding:0 0 18px 46px}.now .body{padding-bottom:0}
ol.do{margin:14px 0;padding-left:24px}ol.do li{margin:12px 0;padding-left:4px}
button{font:700 16px Nunito,sans-serif;min-height:44px;padding:0 16px;margin-left:8px;border:0;border-radius:10px;background:var(--teal);color:#fff;cursor:pointer}
.end{display:grid;gap:8px}
.later{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:36px}
.later h3{margin:0 0 6px;font-size:20px}.later ul{margin:0;padding-left:20px}.later li{margin:6px 0}
.foot{background:var(--teal);color:#fff}
@media(max-width:700px){
.path{grid-template-columns:1fr;gap:26px}.path li{display:grid;grid-template-columns:112px minmax(0,1fr);gap:18px;align-items:center}.path b{margin:0;font-size:20px}
.path li+li::before{left:48px;top:-22px;transform:rotate(135deg)}
.map{grid-template-columns:1fr}.map li{padding:0 0 28px 50px;min-height:70px}.map li::before{top:20px;bottom:-10px;left:13px;right:auto;width:6px;height:auto}.map li:last-child::before{display:none}
.map .on::before{background:linear-gradient(var(--teal) 60%,var(--line) 60%)}.map li::after{top:0}
.later{grid-template-columns:1fr;gap:24px}.body{padding-left:0}.now{padding-inline:14px}button{margin:8px 0 0;display:block}
}</style></head><body><header class="band top"><div class="in"><h1 id="name"></h1><p id="one"></p><ol class="path" id="path" aria-label="The screens a person goes through, in order"></ol></div></header><section class="band"><div class="in"><h2 id="where"></h2><ol class="map" id="map"></ol></div></section><section class="band" id="nowBand" style="padding-top:0"><div class="in"><h2 id="tixTitle"></h2><p style="margin-bottom:18px">Do one ticket in each session. Tap a ticket to see its steps.</p><div id="tix"></div></div></section><section class="band" id="laterBand" style="padding-top:0"><div class="in later" id="later"></div></section><footer class="band foot"><div class="in"><p id="foot"></p></div></footer><script>{const e=e=>document.getElementById(e),t=e=>String(e??"").replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),n="#0d7a84",i="#11284a",o="#d5e4e7",s="#f7cf6a",a="#5d6f88",l=(e,n)=>(e=String(e??""),t(e.length>n?e.slice(0,n-1).trimEnd()+"…":e)),d=(e,t,n,i,o,s=4,a)=>`<rect x="${e}" y="${t}" width="${n}" height="${i}" rx="${s}" fill="${o}" ${a?`stroke="${a}" stroke-width="2"`:""}/>`,r=(e,t,n,o=i,s=11,a="start")=>`<text x="${e}" y="${t}" font-size="${s}" font-weight="700" fill="${o}" text-anchor="${a}" font-family="Nunito,sans-serif">${n}</text>`,f=`<circle cx="16" cy="14" r="7" fill="${s}"/>`+d(28,11,34,6,i,3)+d(0,27,160,1.5,o,0),c=(e,t)=>d(12,e,136,19,n,6)+r(80,e+13.5,l(t,22),"#fff",11,"middle"),p={list:e=>e.slice(0,3).map((e,t)=>d(12,38+32*t,136,25,t?"#fff":n,6,t?o:n)+r(22,54+32*t,l(e,20),t?i:"#fff")).join(""),times:e=>["Tue","Wed","Thu","Fri"].map((e,t)=>d(12+35*t,38,31,28,2==t?n:"#fff",5,2==t?n:o)+r(27.5+35*t,56,e,2==t?"#fff":i,10.5,"middle")).join("")+e.slice(0,4).map((e,t)=>d(12+t%2*70,76+27*(t>>1),66,22,2==t?n:"#fff",5,2==t?n:o)+r(45+t%2*70,91+27*(t>>1),l(e,9),2==t?"#fff":i,11,"middle")).join(""),form:(e,t)=>e.slice(0,3).map((e,t)=>d(12,37+25*t,136,20,"#fff",4,o)+r(20,51+25*t,l(e,20),a,10.5)).join("")+c(113,t||"Save"),done:e=>`<circle cx="80" cy="62" r="20" fill="${n}"/><path d="M71 62l7 7 12-14" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`+r(80,102,l(e[0]||"Done",18),i,15,"middle")+r(80,120,l(e[1],24),a,11,"middle"),text:e=>r(12,50,l(e[0],19),i,14)+[62,74,86,98].map((e,t)=>d(12,e,[136,126,132,84][t],6,o,3)).join("")+(e[1]?c(113,e[1]):""),cards:e=>[0,1,2,3].map(t=>d(12+t%2*70,37+50*(t>>1),66,44,"#fff",6,o)+d(18+t%2*70,43+50*(t>>1),54,17,t?o:s,3)+r(18+t%2*70,74+50*(t>>1),l(e[t],9),i,9.5)).join(""),pay:(e,t)=>r(12,50,l(e[0]||"Total",12),a)+r(148,50,l(e[1],9),i,14,"end")+d(12,60,136,20,"#fff",4,o)+r(20,74,"Card number",a,10.5)+d(12,85,65,20,"#fff",4,o)+d(83,85,65,20,"#fff",4,o)+c(113,t||"Pay")};document.title=PLAN.name+" plan",e("name").textContent=PLAN.name,e("one").textContent=PLAN.oneLine;const h=PLAN.path||[];e("path").style.setProperty("--n",Math.max(h.length,1)),e("path").innerHTML=h.map(e=>`<li><svg viewBox="0 0 160 140" aria-hidden="true">${f+(p[e.picture]||p.text)(e.words||[],e.button)}</svg><b>${t(e.title)}</b></li>`).join("");const m=PLAN.milestones||[],$=m.findIndex(e=>"now"==e.state),u=e=>{const t=e.tickets||[],n=t.filter(e=>"done"==e.state).length,i=t.length+(1==t.length?" ticket":" tickets");return"done"==e.state?"Done":"now"==e.state?t.length?`You are here. ${n} of ${i} done.`:"You are here. Tickets come next.":t.length?i:""};e("where").textContent=$>=0?`You are on milestone ${$+1} of ${m.length}`:m.length&&m.every(e=>"done"==e.state)?"Every milestone is done":"The milestones",e("map").style.setProperty("--n",Math.max(m.length,1)),e("map").innerHTML=m.map(e=>`<li class="${"now"==e.state?"on":"done"==e.state?"past":""}"><b>${t(e.title)}</b><span>${u(e)}</span></li>`).join("");const x='<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.5 3.5L13 4.5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',y=m[$],g=y&&y.tickets||[];g.length?(e("tixTitle").textContent=`Milestone ${$+1} tickets`,e("tix").innerHTML=g.map(e=>{const n=e.state||"next",i=`Start ticket ${e.id}`;return`<details class="${"done"==n||"now"==n?n:"next"}"${"now"==n?" open":""}><summary><i>${"done"==n?x:""}</i><span>Ticket ${t(e.id)}: ${t(e.title)}</span><em>${"done"==n?"Done":"now"==n?"Do this now":"Next"}</em></summary><div class="body"><p>${t(e.does)}</p>${"done"!=n&&e.tryIt?`<ol class="do"><li>Open a new session and type: <b>${t(i)}</b><button type="button" data-c="${t(i)}">Copy</button></li><li>When Claude says it's ready, ${t(e.tryIt)}</li><li>${t(e.lookFor)}</li></ol><div class="end"><p><b>You see it:</b> Ticket ${t(e.id)} is finished. Close the session.</p><p><b>You don't see it:</b> Type “${t(e.ifNot)}.”</p></div>`:""}</div></details>`}).join(""),e("tix").addEventListener("click",async e=>{const t=e.target.closest("button");if(t){try{await navigator.clipboard.writeText(t.dataset.c),t.textContent="Copied"}catch{t.textContent="Select the words to copy"}setTimeout(()=>t.textContent="Copy",2e3)}})):e("nowBand").remove();const k=(e,n)=>`<div><h3>${t(e)}</h3><ul>${n.map(e=>`<li>${t(e)}</li>`).join("")}</ul></div>`,w=m.map((e,t)=>[e,t]).filter(([e,t])=>t!=$&&"done"!=e.state&&(e.tickets||[]).length).map(([e,t])=>k(`Milestone ${t+1}`,e.tickets.map(e=>`Ticket ${e.id}: ${e.title}`)));(PLAN.later||[]).length&&w.push(k("Saved for a later version",PLAN.later)),w.length?e("later").innerHTML=w.join(""):e("laterBand").remove(),e("foot").textContent="Last updated "+PLAN.updated+". Claude updates this page when a ticket is finished."}</script></body></html>
```
