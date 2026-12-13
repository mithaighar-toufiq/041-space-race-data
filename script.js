"use strict";
var DATA=[
{y:1957,n:"Sputnik 1",c:"USSR",t:"Satellite",crew:0,d:"First artificial satellite; its radio beeps announced the space age."},
{y:1957,n:"Sputnik 2 (Laika)",c:"USSR",t:"Animal flight",crew:0,d:"Carried Laika, the first animal to orbit Earth."},
{y:1961,n:"Vostok 1 (Gagarin)",c:"USSR",t:"Crewed orbit",crew:1,d:"Yuri Gagarin became the first human in space, one orbit in 108 minutes."},
{y:1961,n:"Mercury-Redstone 3 (Shepard)",c:"USA",t:"Crewed orbit",crew:1,d:"Alan Shepard's suborbital hop was the first American spaceflight."},
{y:1962,n:"Mariner 2",c:"USA",t:"Planetary probe",crew:0,d:"First successful flyby of another planet, Venus."},
{y:1965,n:"Voskhod 2 (Leonov)",c:"USSR",t:"Crewed orbit",crew:2,d:"Alexei Leonov performed the first spacewalk."},
{y:1966,n:"Luna 9",c:"USSR",t:"Lunar lander",crew:0,d:"First soft landing on the Moon, returning surface photos."},
{y:1968,n:"Apollo 8",c:"USA",t:"Crewed lunar",crew:3,d:"First crew to orbit the Moon and see Earthrise."},
{y:1969,n:"Apollo 11",c:"USA",t:"Crewed lunar",crew:3,d:"Armstrong and Aldrin landed on the Moon; Collins stayed in orbit."},
{y:1971,n:"Salyut 1",c:"USSR",t:"Space station",crew:0,d:"The first space station, launched uncrewed."},
{y:1975,n:"Apollo–Soyuz",c:"USA / USSR",t:"Crewed orbit",crew:5,d:"First international docking; a handshake in orbit during the Cold War."},
{y:1977,n:"Voyager 1",c:"USA",t:"Planetary probe",crew:0,d:"Toured the outer planets and became the most distant human-made object."},
{y:1981,n:"STS-1 Columbia",c:"USA",t:"Shuttle",crew:2,d:"First Space Shuttle flight, a reusable crewed spacecraft."},
{y:1986,n:"Mir station core",c:"USSR",t:"Space station",crew:0,d:"Core module of Mir, later assembled into a long-lived station."},
{y:1990,n:"Hubble Space Telescope",c:"USA / ESA",t:"Observatory",crew:0,d:"Orbital telescope that reshaped astronomy after a famous repair."},
{y:1998,n:"ISS first module (Zarya)",c:"International",t:"Space station",crew:0,d:"First module of the International Space Station."},
{y:2003,n:"Shenzhou 5 (Yang Liwei)",c:"China",t:"Crewed orbit",crew:1,d:"China's first crewed spaceflight, making it the third nation to launch people."},
{y:2008,n:"Chandrayaan-1",c:"India",t:"Lunar orbiter",crew:0,d:"India's first lunar mission; its data helped confirm water on the Moon."},
{y:2012,n:"Curiosity rover landing",c:"USA",t:"Planetary probe",crew:0,d:"Car-sized rover lowered to Mars by a sky crane."},
{y:2014,n:"Rosetta / Philae",c:"ESA",t:"Planetary probe",crew:0,d:"First spacecraft to orbit and land on a comet."},
{y:2015,n:"New Horizons at Pluto",c:"USA",t:"Planetary probe",crew:0,d:"First close flyby of Pluto after a nine-year cruise."},
{y:2020,n:"Crew Dragon Demo-2",c:"USA",t:"Crewed orbit",crew:2,d:"First crewed flight by a commercial spacecraft to the ISS."},
{y:2022,n:"Artemis I",c:"USA",t:"Crewed lunar",crew:0,d:"Uncrewed Orion capsule looped around the Moon, testing the return programme."},
{y:2023,n:"Chandrayaan-3",c:"India",t:"Lunar lander",crew:0,d:"First soft landing near the Moon's south pole."}
];
var $=function(id){return document.getElementById(id);};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
var favs=[];try{favs=JSON.parse(localStorage.getItem("tousi041_favs")||"[]");}catch(e){}
function filtered(){
 var q=$("q").value.trim().toLowerCase(),c=$("country").value,dec=$("decade").value,t=$("type").value;
 return DATA.filter(function(m){
  return (!q||(m.n+" "+m.d+" "+m.c).toLowerCase().indexOf(q)>-1)&&
   (!c||m.c===c)&&(!t||m.t===t)&&(!dec||Math.floor(m.y/10)*10===+dec);
 }).sort(function(a,b){return a.y-b.y;});
}
function render(){
 var rows=filtered();
 $("count").textContent=rows.length;
 if(!rows.length){
  $("stats").innerHTML="";$("chart").innerHTML='<div class="empty">No missions to chart.</div>';
  $("timeline").innerHTML='<div class="empty">No missions match these filters. Clear the search or pick another decade.</div>';
  return;
 }
 var crewed=rows.filter(function(m){return m.crew>0;}).length;
 var people=rows.reduce(function(s,m){return s+m.crew;},0);
 var countries=[];rows.forEach(function(m){if(countries.indexOf(m.c)<0)countries.push(m.c);});
 var span=rows[rows.length-1].y-rows[0].y;
 var cards=[[rows.length,"Missions shown"],[crewed,"Crewed missions"],[people,"Crew seats (sample)"],[countries.length,"Countries / agencies"],[span+" yrs","Time span covered"],[favs.length,"Favourites saved"]];
 $("stats").innerHTML=cards.map(function(x){return '<div class="stat"><b>'+esc(x[0])+"</b><span>"+esc(x[1])+"</span></div>";}).join("");
 $("timeline").innerHTML='<div class="timeline">'+rows.map(function(m){
  var fav=favs.indexOf(m.n)>-1;
  return '<div class="event" data-name="'+esc(m.n)+'" tabindex="0"><span class="yr">'+m.y+'</span><span class="tag">'+esc(m.c)+'</span><span class="tag">'+esc(m.t)+"</span>"+
  "<b>"+esc(m.n)+'</b><span class="meta">'+(m.crew?m.crew+" crew":"Uncrewed")+(fav?" · favourite":"")+"</span></div>";}).join("")+"</div>";
 var decades={};rows.forEach(function(m){var d=Math.floor(m.y/10)*10;decades[d]=(decades[d]||0)+1;});
 var keys=Object.keys(decades).sort(),max=Math.max.apply(null,keys.map(function(k){return decades[k];}));
 $("chart").innerHTML=keys.map(function(k){
  return '<div class="bar-row"><span>'+k+'s</span><div class="track"><div class="bar" style="width:'+Math.round(decades[k]/max*100)+'%"></div></div><span>'+decades[k]+"</span></div>";}).join("");
 Array.prototype.forEach.call(document.querySelectorAll(".event"),function(el){
  function open(){showDetail(el.getAttribute("data-name"));}
  el.addEventListener("click",open);
  el.addEventListener("keydown",function(e){if(e.key==="Enter")open();});
 });
}
function showDetail(name){
 var m=DATA.filter(function(x){return x.n===name;})[0];if(!m)return;
 var fav=favs.indexOf(m.n)>-1;
 $("detail").innerHTML="<p class='yr'>"+m.y+" · "+esc(m.c)+" · "+esc(m.t)+"</p><h3 style='margin:4px 0'>"+esc(m.n)+"</h3>"+
  "<p>"+esc(m.d)+"</p><p class='meta'>"+(m.crew?"Crew: "+m.crew:"Uncrewed mission")+" (sample dataset)</p>"+
  '<button id="favBtn" class="'+(fav?"on":"")+'">'+(fav?"Saved as favourite":"Save as favourite")+"</button>";
 $("favBtn").addEventListener("click",function(){
  var i=favs.indexOf(m.n);if(i>-1)favs.splice(i,1);else favs.push(m.n);
  try{localStorage.setItem("tousi041_favs",JSON.stringify(favs));}catch(e){}
  render();showDetail(name);
 });
}
(function init(){
 function fill(id,vals){vals.forEach(function(v){var o=document.createElement("option");o.value=v;o.textContent=v;$(id).appendChild(o);});}
 var cs=[],ts=[],ds=[];
 DATA.forEach(function(m){if(cs.indexOf(m.c)<0)cs.push(m.c);if(ts.indexOf(m.t)<0)ts.push(m.t);
  var d=Math.floor(m.y/10)*10;if(ds.indexOf(d)<0)ds.push(d);});
 fill("country",cs.sort());fill("type",ts.sort());
 ds.sort().forEach(function(d){var o=document.createElement("option");o.value=d;o.textContent=d+"s";$("decade").appendChild(o);});
 ["q","country","decade","type"].forEach(function(id){$(id).addEventListener("input",render);$(id).addEventListener("change",render);});
 render();
})();
window.App041={data:DATA,filtered:filtered,showDetail:showDetail};
