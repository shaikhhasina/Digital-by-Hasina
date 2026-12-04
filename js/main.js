(function(){
var d=document,root=d.documentElement,reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
root.classList.add("js");
d.getElementById("yr").textContent=new Date().getFullYear();

/* header + mobile menu */
var hdr=d.getElementById("hdr"),nav=d.getElementById("nav"),mb=d.getElementById("menu");
function sc(){hdr.classList.toggle("scrolled",scrollY>8)}
sc();addEventListener("scroll",sc,{passive:true});
mb.addEventListener("click",function(){var o=nav.classList.toggle("open");mb.setAttribute("aria-expanded",o);mb.setAttribute("aria-label",o?"Close menu":"Open menu")});
nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("open");mb.setAttribute("aria-expanded","false")}});

/* lamp: pull the cord to switch theme */
var lamp=d.getElementById("lamp"),lb=d.getElementById("lampBtn"),meta=d.querySelector('meta[name="theme-color"]');
function setTheme(t){root.setAttribute("data-theme",t);meta.setAttribute("content",t==="dark"?"#0f0f0f":"#efece6");lb.setAttribute("aria-label",t==="dark"?"Switch to light theme":"Switch to dark theme");try{localStorage.setItem("theme",t)}catch(e){}}
setTheme(root.getAttribute("data-theme")||"light");
lb.addEventListener("click",function(){
  lamp.classList.remove("tug");void lamp.offsetWidth;lamp.classList.add("tug");
  setTimeout(function(){setTheme(root.getAttribute("data-theme")==="dark"?"light":"dark")},reduce?0:220);
});
setTimeout(function(){lamp.classList.add("show-hint");setTimeout(function(){lamp.classList.remove("show-hint")},2600)},1400);

/* hero: flipping role card */
var roles=["WordPress Developer","Web Designer","E-commerce Builder","CRM Developer","AI Video Creator"],ri=0,rc=d.getElementById("role"),rs=rc.firstChild;
if(!reduce)setInterval(function(){
  rc.classList.remove("in");rc.classList.add("out");
  setTimeout(function(){ri=(ri+1)%roles.length;rs.textContent=roles[ri];rc.classList.remove("out");rc.classList.add("in")},380);
},2400);

/* reveal on scroll */
var els=d.querySelectorAll(".rv");
if("IntersectionObserver" in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.12,rootMargin:"0px 0px -40px 0px"});
  els.forEach(function(e){io.observe(e)});
}else{els.forEach(function(e){e.classList.add("in")})}

/* doors */
var room=d.getElementById("room"),doors=[].slice.call(room.querySelectorAll(".door")),openI=-1,timers=[];
function clearT(){timers.forEach(clearTimeout);timers=[]}
function openDoor(i){
  clearT();if(openI>-1)closeDoor(true);
  doors.forEach(function(x){x.classList.remove("active","swing");x.style.transform="";var q=d.getElementById(x.getAttribute("aria-controls"));q.classList.remove("show");q.hidden=true});
  openI=i;var dr=doors[i],p=d.getElementById(dr.getAttribute("aria-controls"));
  room.classList.add("open");dr.classList.add("active");dr.setAttribute("aria-expanded","true");
  if(innerWidth>900){dr.style.transform="translateX("+(doors[0].offsetLeft-dr.offsetLeft)+"px)"}
  p.hidden=false;
  timers.push(setTimeout(function(){dr.classList.add("swing")},reduce?0:420));
  timers.push(setTimeout(function(){p.classList.add("show");var c=p.querySelector(".dclose");if(c)c.focus({preventScroll:true})},reduce?0:900));
}
function closeDoor(quick){
  if(openI<0)return;clearT();
  var dr=doors[openI],p=d.getElementById(dr.getAttribute("aria-controls"));openI=-1;
  p.classList.remove("show");dr.classList.remove("swing");dr.setAttribute("aria-expanded","false");
  function fin(){p.hidden=true;dr.style.transform="";dr.classList.remove("active");if(openI<0)room.classList.remove("open")}
  if(quick||reduce){fin()}else{timers.push(setTimeout(function(){p.hidden=true;dr.style.transform=""},550));timers.push(setTimeout(fin,1050))}
  if(!quick)dr.focus({preventScroll:true});
}
doors.forEach(function(dr,i){dr.addEventListener("click",function(){openI===i?closeDoor():openDoor(i)})});
room.querySelectorAll(".dclose").forEach(function(b){b.addEventListener("click",function(){closeDoor()})});
d.addEventListener("keydown",function(e){if(e.key==="Escape"&&openI>-1)closeDoor()});

/* timeline year counter */
var items=[].slice.call(d.querySelectorAll("#tl>li")),yEl=d.getElementById("year"),rEl=d.getElementById("trange"),cEl=d.getElementById("tcount"),bEl=d.getElementById("tbar"),curY=2025,yTimer;
function pad(n){return(n<10?"0":"")+n}
function goYear(to){
  clearInterval(yTimer);if(reduce){curY=to;yEl.textContent=to;return}
  yTimer=setInterval(function(){if(curY===to){clearInterval(yTimer);return}curY+=to>curY?1:-1;yEl.textContent=curY;yEl.classList.remove("tick");void yEl.offsetWidth;yEl.classList.add("tick")},90);
}
function activate(li){
  var i=items.indexOf(li);items.forEach(function(x,k){x.classList.toggle("on",k===i)});
  goYear(+li.getAttribute("data-year"));rEl.textContent=li.querySelector(".when").textContent;
  cEl.textContent=pad(i+1)+" / "+pad(items.length);bEl.style.width=((i+1)/items.length*100)+"%";
}
if("IntersectionObserver" in window){
  var tio=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting)activate(x.target)})},{rootMargin:"-45% 0px -45% 0px"});
  items.forEach(function(li){tio.observe(li)});
}else{items.forEach(function(li){li.classList.add("on")})}

/* stacked project cards + headline fill */
var cards=[].slice.call(d.querySelectorAll(".pcard")),mega=d.getElementById("mega"),ticking=false;
function onScroll(){
  ticking=false;var vh=innerHeight;
  if(!reduce)cards.forEach(function(c,i){
    var n=cards[i+1];if(!n){c.style.transform="";return}
    var a=c.getBoundingClientRect().top,b=n.getBoundingClientRect().top,h=c.offsetHeight;
    var p=Math.min(1,Math.max(0,1-(b-a)/h));c.style.transform="scale("+(1-p*.06)+")";c.style.filter="brightness("+(1-p*.35)+")";
  });
  var r=mega.getBoundingClientRect(),f=Math.min(1,Math.max(0,(vh*.85-r.top)/(vh*.5)));
  mega.style.setProperty("--fill",(f*100).toFixed(1)+"%");
}
addEventListener("scroll",function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
addEventListener("resize",onScroll);onScroll();

/* quote buttons + WhatsApp form */
d.querySelectorAll(".quote-btn").forEach(function(a){a.addEventListener("click",function(){var s=d.getElementById("sv");if(s){s.value=a.getAttribute("data-service")}})});
d.getElementById("f").addEventListener("submit",function(e){
  e.preventDefault();
  var v=function(id){return d.getElementById(id).value};
  var t="Hello Hasina, I'm "+v("n")+" ("+v("p")+").\nBusiness type: "+v("bt")+"\nService: "+v("sv")+"\n"+v("d");
  var url="https://wa.me/917822803847?text="+encodeURIComponent(t);
  var w=window.open(url,"_blank");if(!w){location.href=url}
});

/* AI video: pause when scrolled away, only one plays at a time */
var vids=[].slice.call(d.querySelectorAll("video.pvid"));
vids.forEach(function(v){v.addEventListener("play",function(){vids.forEach(function(o){if(o!==v)o.pause()})})});
if(vids.length&&"IntersectionObserver" in window){
  var vio=new IntersectionObserver(function(es){es.forEach(function(x){if(!x.isIntersecting)x.target.pause()})},{threshold:.25});
  vids.forEach(function(v){vio.observe(v)});
}
})();
