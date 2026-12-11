(() => {
  "use strict";
  const points = [
    {id:"main-door",name:"Main entrance",location:"Ground floor · Front",floor:"ground",kind:"door"},
    {id:"hall-window",name:"Hall window",location:"Ground floor · Hall",floor:"ground",kind:"window"},
    {id:"kitchen-door",name:"Kitchen access",location:"Ground floor · Kitchen",floor:"ground",kind:"door"},
    {id:"work-area",name:"Work area",location:"Ground floor · Work area",floor:"ground",kind:"door"},
    {id:"bedroom-one",name:"Bedroom 1 access",location:"First floor · Bedroom",floor:"first",kind:"door"},
    {id:"bedroom-two",name:"Bedroom 2 access",location:"First floor · Bedroom",floor:"first",kind:"door"},
    {id:"balcony-door",name:"Balcony access",location:"First floor · Balcony",floor:"first",kind:"door"},
    {id:"terrace-access",name:"Terrace access",location:"First floor · Terrace",floor:"first",kind:"door"}
  ];
  const STORAGE_KEY = "rf983-sentinel-home-demo-v1";
  let openPoints = new Set();
  let events = [];
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    openPoints = new Set(Array.isArray(saved.openPoints) ? saved.openPoints : []);
    events = Array.isArray(saved.events) ? saved.events.slice(0,100) : [];
  } catch (_) { /* Private browsing may disable storage; the demo still works in memory. */ }
  const $ = id => document.getElementById(id);
  const safeText = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const persist = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify({openPoints:[...openPoints],events:events.slice(0,100)})); } catch (_) {} };
  const formatDate = date => new Intl.DateTimeFormat(undefined,{day:"2-digit",month:"short",year:"numeric"}).format(date);
  const formatTime = date => new Intl.DateTimeFormat(undefined,{hour:"2-digit",minute:"2-digit",second:"2-digit"}).format(date);
  const toast = (message, warning=false) => {
    const el=document.createElement("div"); el.className="toast"+(warning?" warn":""); el.textContent=message; $("toastRegion").append(el);
    window.setTimeout(()=>el.remove(),3600);
  };
  function addEvent(point, opened, source="Manual simulation") {
    const now=new Date();
    const event={id:(crypto.randomUUID?crypto.randomUUID():String(Date.now()+Math.random())),pointId:point.id,name:point.name,location:point.location,opened,source,time:now.toISOString()};
    events.unshift(event); events=events.slice(0,100); persist(); render();
    const message=point.name+(opened?" opened":" closed")+" (simulated)";
    toast(message,opened);
    if(opened) sendBrowserNotification("SENTINEL HOME · Demo event",message+" — "+point.location);
  }
  function renderSensors() {
    for(const floor of ["ground","first"]) {
      const target=$(floor==="ground"?"groundSensors":"firstSensors");
      target.innerHTML=points.filter(p=>p.floor===floor).map(p=>{
        const isOpen=openPoints.has(p.id);
        return '<article class="sensor-card '+(isOpen?"is-open":"")+'"><div class="sensor-top"><span class="sensor-name">'+safeText(p.name)+'</span><span class="sensor-glyph">'+(p.kind==="window"?"▤":"⌑")+'</span></div><div class="sensor-location">'+safeText(p.location)+'</div><div class="sensor-bottom"><span class="sensor-status">'+(isOpen?"● OPEN":"● CLOSED")+'</span><button class="sensor-toggle" data-point="'+safeText(p.id)+'" aria-label="Simulate '+(isOpen?"closing ":"opening ")+safeText(p.name)+'">'+(isOpen?"Close point":"Open point")+'</button></div></article>';
      }).join("");
    }
    document.querySelectorAll("[data-point]").forEach(button=>button.addEventListener("click",()=>{
      const point=points.find(p=>p.id===button.dataset.point); if(!point)return;
      const opening=!openPoints.has(point.id);
      if(opening)openPoints.add(point.id);else openPoints.delete(point.id);
      addEvent(point,opening);
    }));
  }
  function renderEvents() {
    const body=$("eventRows");
    if(!events.length){body.innerHTML='<tr class="empty-row"><td colspan="5">No events yet. Use a sensor tile or quick action to generate a demo event.</td></tr>';return;}
    body.innerHTML=events.slice(0,12).map(e=>{
      const d=new Date(e.time);
      return '<tr><td><strong>'+safeText(e.opened?"Entry point opened":"Entry point closed")+'</strong></td><td>'+safeText(e.location)+'</td><td>'+safeText(formatDate(d))+' · '+safeText(formatTime(d))+'</td><td><span class="event-tag '+(e.opened?"":"closed")+'">SIMULATED</span></td><td><span class="event-state">'+(e.opened?"Open":"Closed")+'</span></td></tr>';
    }).join("");
  }
  function render() {
    renderSensors(); renderEvents();
    const opened=openPoints.size, total=points.length;
    $("totalPoints").textContent=total; $("securePoints").innerHTML=(total-opened)+' <small>/ '+total+'</small>';
    $("openPoints").textContent=opened; $("eventCount").textContent=events.filter(e=>new Date(e.time).toDateString()===new Date().toDateString()).length;
    $("sensorCount").textContent=total;
  }
  async function sendBrowserNotification(title,body) {
    if(!("Notification" in window) || Notification.permission!=="granted")return;
    try { new Notification(title,{body,tag:"rf983-sentinel-demo"}); } catch (_) {}
  }
  $("notifyButton").addEventListener("click",async()=>{
    if(!("Notification" in window)){toast("Browser notifications are not supported here.",true);return;}
    if(Notification.permission==="granted"){toast("Browser notifications are already enabled.");return;}
    const permission=await Notification.requestPermission();
    toast(permission==="granted"?"Silent browser notifications enabled.":"Notification permission was not granted.",permission!=="granted");
  });
  $("testAlert").addEventListener("click",()=>{
    const point=points.find(p=>p.id==="main-door"); addEvent(point,true,"Test alert"); openPoints.delete(point.id); render(); persist();
  });
  $("simulateAll").addEventListener("click",()=>{
    const sequence=[points[0],points[2],points[0],points[2]];
    sequence.forEach((p,i)=>window.setTimeout(()=>{const opened=i%2===0; if(opened)openPoints.add(p.id);else openPoints.delete(p.id);addEvent(p,opened,"Demo sequence");},i*650));
    toast("Demo sequence started.");
  });
  $("exportLog").addEventListener("click",()=>{
    const rows=[["event","location","timestamp","state","source"],...events.map(e=>[e.opened?"opened":"closed",e.location,e.time,e.opened?"open":"closed",e.source])];
    const csv=rows.map(row=>row.map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(",")).join("\r\n");
    const blob=new Blob([csv],{type:"text/csv;charset=utf-8"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="rf983-sentinel-home-demo-log.csv";a.click();URL.revokeObjectURL(url);toast("Demo activity exported.");
  });
  $("clearLog").addEventListener("click",()=>{if(!confirm("Clear this browser's simulated activity history?"))return;events=[];persist();render();toast("Demo history cleared.");});
  $("dismissNotice").addEventListener("click",()=>$("dismissNotice").parentElement.remove());
  $("menuButton").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
  document.querySelectorAll(".nav-item").forEach(a=>a.addEventListener("click",()=>{$("sidebar").classList.remove("open");document.querySelectorAll(".nav-item").forEach(n=>n.classList.remove("active"));a.classList.add("active");}));
  function clock(){const now=new Date();$("currentDate").textContent=formatDate(now);$("currentTime").textContent=formatTime(now);$("year").textContent=now.getFullYear();}
  clock();window.setInterval(clock,1000);render();
})();