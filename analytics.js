/* LogiPath analytics (GoatCounter). Privacy-friendly: no cookies, no personal data.
   TO TURN IT ON: create a free GoatCounter site, then put your site code between the quotes below.
   Example: if your dashboard address is https://logipath.goatcounter.com, the code is logipath.
   Leave it empty ("") to keep analytics switched off. */
var GOATCOUNTER_CODE = "logipath";

(function(){
"use strict";
var TAB={"":"/vacancies",vacancies:"/vacancies",jobs:"/job-search",courses:"/free-courses",academy:"/academy",companies:"/companies",news:"/news",contact:"/contact"};
function pathFor(hash){var h=String(hash||"").replace(/^#/,"");if(Object.prototype.hasOwnProperty.call(TAB,h))return TAB[h];if(h.indexOf("vac-")===0)return"/vacancy/"+h.slice(4);if(h.indexOf("acad-")===0)return"/academy/"+h.slice(5);return"/"+h}
function eventFor(href,cls,text){
  href=String(href||"");text=String(text||"");
  if(/^mailto:/i.test(href))return/Apply/i.test(text)?"apply-email":"contact-email";
  if(/^tel:/i.test(href))return"tap-phone";
  if(/wa\.me\/\d/.test(href))return"contact-whatsapp";
  if(/wa\.me\/\?text=|api\.whatsapp\.com\/send/.test(href))return"share-whatsapp";
  if(/linkedin\.com\/sharing/.test(href))return"share-linkedin";
  if(/facebook\.com\/sharer/.test(href))return"share-facebook";
  if(/twitter\.com\/intent|x\.com\/intent/.test(href))return"share-x";
  if(/^https?:\/\//i.test(href)){
    if(/vbtn/.test(cls||"")&&/^Apply/i.test(text))return"apply-link";
    if(/linkedin\.com\/in\/|linkedin\.com\/company\//.test(href))return"contact-linkedin";
    var m=/^https?:\/\/([^\/]+)/i.exec(href);if(m)return"outbound:"+m[1].replace(/^www\./,"");
  }
  return"";
}
if(typeof module!=="undefined"&&module.exports)module.exports={pathFor:pathFor,eventFor:eventFor};
if(typeof window==="undefined"||typeof document==="undefined")return;
var code=String(GOATCOUNTER_CODE||"").trim().toLowerCase();
try{if(/[?&]notrack=1/.test(location.search))localStorage.setItem("lp-notrack","1");if(/[?&]notrack=0/.test(location.search))localStorage.removeItem("lp-notrack")}catch(e){}
var off=false;try{off=localStorage.getItem("lp-notrack")==="1"}catch(e){}
var dnt=navigator.doNotTrack==="1"||window.doNotTrack==="1";
if(!/^[a-z0-9-]+$/.test(code)||off||dnt)return;
window.goatcounter={no_onload:true};
var queue=[],ready=false,last="";
function send(o){if(ready&&window.goatcounter&&window.goatcounter.count)window.goatcounter.count(o);else queue.push(o)}
var s=document.createElement("script");s.async=true;s.src="https://gc.zgo.at/count.js";s.setAttribute("data-goatcounter","https://"+code+".goatcounter.com/count");
s.onload=function(){ready=true;queue.splice(0).forEach(function(o){window.goatcounter.count(o)})};
document.head.appendChild(s);
function view(first){var p=pathFor(location.hash);if(p===last)return;last=p;var o={path:p,title:p};if(!first)o.referrer=location.origin+"/";send(o)}
view(true);
window.addEventListener("hashchange",function(){view(false)});
document.addEventListener("click",function(e){var a=e.target&&e.target.closest?e.target.closest("a[href]"):null;if(!a)return;var ev=eventFor(a.href||a.getAttribute("href"),a.className,a.textContent);if(ev)send({path:ev,title:ev,event:true})},true);
})();
