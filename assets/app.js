(() => {
"use strict";
const KEY="rf983-sentinel-home-v2";
const points=[
{id:"main-entry",name:"Main entrance",room:"Ground floor · Front access",floor:"ground",type:"door"},
{id:"hall-one",name:"Hall 1 access",room:"Ground floor · Hall 1",floor:"ground",type:"door"},
{id:"hall-two",name:"Hall 2 window",room:"Ground floor · Hall 2",floor:"ground",type:"window"},
{id:"kitchen",name:"Kitchen access",room:"Ground floor · Kitchen",floor:"ground",type:"door"},
{id:"work-area",name:"Work area access",room:"Ground floor · Work area",floor:"ground",type:"door"},
{id:"bedroom-one",name:"Bedroom 1 access",room:"First floor · Bedroom 1",floor:"first",type:"door"},
{id:"bedroom-two",name:"Bedroom 2 access",room:"First floor · Bedroom 2",floor:"first",type:"door"},
{id:"bedroom-three",name:"Bedroom 3 access",room:"First floor · Bedroom 3",floor:"first",type:"door"},
{id:"balcony-terrace",name:"Balcony / terrace access",room:"First floor · Outdoor access",floor:"first",type:"door"}
];
const $=id=>document.getElementById(id);
let opened=new Set(),events=[],prefs={open:true,close:false,remember:true},permission="default";
try{const s=JSON.parse(localStorage.getItem(KEY)||"{}");opened=new Set(Array.isArray(s.opened)?s.opened:[]);events=Array.isArray(s.events)?s.events.slice(0,250):[];prefs={...prefs,...s.prefs};}catch(_){}
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const persist=()=>{try{if(prefs.remember)localStorage.setItem(KEY,JSON.stringify({opened:[...opened],events:events.slice(0,250),prefs}));else localStorage.removeItem(KEY);}catch(_){}};
const date=d=>new Intl.DateTimeFormat(undefined,{day:"2-digit",month:"short",year:"numeric"}).format(d);
const time=d=>new Intl.DateTimeFormat(undefined,{hour:"2-digit",minute:"2-digit",second:"2-digit"}).format(d);
function toast(msg,warn=false){const n=document.createElement("div");n.className="toast"+(warn?" warn":"");n.textContent=msg;$("toastStack").append(n);setTimeout(()=>n.remove(),3600);}
function notify(title,body,isOpen){if(!(isOpen?prefs.open:prefs.close))return;if(!("Notification"in window)||Notification.permission!=="granted")return;try{new Notification(title,{body,tag:"rf983-sentinel-home-demo"});}catch(_){}}
function record(p,isOpen,source="Manual simulation"){const now=new Date();events.unshift({id:now.getTime()+"-"+Math.random().toString(16).slice(2),point:p.id,name:p.name,room:p.room,opened:isOpen,source,time:now.toISOString(),mode:"SIMULATED"});events=events.slice(0,250);persist();render();const msg=p.name+(isOpen?" opened":" closed")+" · simulation only";toast(msg,isOpen);notify("SENTINEL HOME · Demo event",msg+" ("+p.room+")",isOpen);}
function renderPoints(){for(const floor of ["ground","first"]){const el=$(floor==="ground"?"groundPoints":"firstPoints");el.innerHTML=points.filter(p=>p.floor===floor).map(p=>{const on=opened.has(p.id);return '<article class="point '+(on?"open":"")+'"><div class="point-top"><b>'+esc(p.name)+'</b><span class="point-icon">'+(p.type==="window"?"▤":"⌑")+'</span></div><small>'+esc(p.room)+'</small><div class="point-bottom"><span class="point-state">'+(on?"● OPEN":"● CLOSED")+'</span><button data-point="'+esc(p.id)+'">'+(on?"Close point":"Open point")+'</button></div></article>';}).join("");}
document.querySelectorAll("[data-point]").forEach(b=>b.addEventListener("click",()=>{const p=points.find(x=>x.id===b.dataset.point);if(!p)return;const next=!opened.has(p.id);next?opened.add(p.id):opened.delete(p.id);record(p,next);}));
}
function renderEvents(){const q=$("eventSearch").value.trim().toLowerCase(),filter=$("eventFilter").value;const list=events.filter(e=>(filter==="all"||(filter==="open"&&e.opened)||(filter==="closed"&&!e.opened))&&(!q||[e.name,e.room,e.source,e.mode].join(" ").toLowerCase().includes(q)));$("eventRows").innerHTML=list.length?list.slice(0,100).map(e=>{const d=new Date(e.time);return '<tr><td><b>'+esc(e.opened?"Entry point opened":"Entry point closed")+'</b></td><td>'+esc(e.room)+'</td><td>'+esc(date(d))+' · '+esc(time(d))+'</td><td>'+esc(e.source)+'</td><td><span class="event-chip '+(e.opened?"":"closed")+'">'+(e.opened?"OPEN":"CLOSED")+'</span></td></tr>';}).join(""):'<tr><td colspan="5" class="empty">No matching events.</td></tr>';$("eventSummary").textContent="Showing "+Math.min(list.length,100)+" of "+list.length+" matching events · "+events.length+" stored";}
function render(){renderPoints();renderEvents();const count=opened.size;$("metricTotal").textContent=points.length;$("metricClosed").textContent=points.length-count;$("metricOpen").textContent=count;$("navPointCount").textContent=points.length;$("metricEvents").textContent=events.filter(e=>new Date(e.time).toDateString()===new Date().toDateString()).length;}
function clock(){const d=new Date();$("clockDate").textContent=date(d);$("clockTime").textContent=time(d);$("year").textContent=d.getFullYear();}
function exportCSV(){const rows=[["event","location","timestamp","source","state","mode"],...events.map(e=>[e.opened?"opened":"closed",e.room,e.time,e.source,e.opened?"open":"closed","SIMULATED"])];const csv=rows.map(r=>r.map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(",")).join("\r\n");const blob=new Blob([csv],{type:"text/csv;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="rf983-sentinel-home-activity.csv";a.click();URL.revokeObjectURL(url);toast("Activity CSV exported.");}
$("notifyButton").addEventListener("click",async()=>{if(!("Notification"in window)){toast("This browser does not support notifications.",true);return;}if(Notification.permission==="granted"){toast("Browser notification permission is already enabled.");return;}const p=await Notification.requestPermission();toast(p==="granted"?"Browser notifications enabled.":"Notification permission was not granted.",p!=="granted");});
$("testAlert").addEventListener("click",()=>{const p=points[0];opened.add(p.id);record(p,true,"Test notification");opened.delete(p.id);render();persist();});
$("demoSequence").addEventListener("click",()=>{const seq=[["main-entry",true],["kitchen",true],["main-entry",false],["kitchen",false],["balcony-terrace",true],["balcony-terrace",false]];seq.forEach(([id,on],i)=>setTimeout(()=>{const p=points.find(x=>x.id===id);on?opened.add(id):opened.delete(id);record(p,on,"Demo sequence");},i*550));toast("Demo sequence started. Every event is simulated.");});
$("resetDemo").addEventListener("click",()=>{if(!confirm("Reset all simulated open points and clear local history?"))return;opened.clear();events=[];persist();render();toast("Demo state reset.");});
$("exportButton").addEventListener("click",exportCSV);
$("clearButton").addEventListener("click",()=>{if(!confirm("Clear this browser's local simulated activity history?"))return;events=[];persist();render();toast("Local demo history cleared.");});
$("eventSearch").addEventListener("input",renderEvents);$("eventFilter").addEventListener("change",renderEvents);
$("dismissNotice").addEventListener("click",()=>$("prototypeNotice").remove());
$("menuButton").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
document.querySelectorAll(".nav-link").forEach(a=>a.addEventListener("click",()=>{$("sidebar").classList.remove("open");document.querySelectorAll(".nav-link").forEach(x=>x.classList.remove("active"));a.classList.add("active");}));
$("openAlerts").checked=prefs.open;$("closeAlerts").checked=prefs.close;$("rememberData").checked=prefs.remember;
$("openAlerts").addEventListener("change",e=>{prefs.open=e.target.checked;persist();});
$("closeAlerts").addEventListener("change",e=>{prefs.close=e.target.checked;persist();});
$("rememberData").addEventListener("change",e=>{prefs.remember=e.target.checked;persist();toast(prefs.remember?"Demo data will be saved in this browser.":"Browser-local demo data will not be retained.");});
clock();setInterval(clock,1000);render();
})();