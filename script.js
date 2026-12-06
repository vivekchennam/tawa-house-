/* Edit these to change what the site shows */
const CFG={open:10,close:24,hoursText:"10:00 AM to 12:00 AM",wa:"919078877112"};
const V=1,N=0;
/* [category, isVeg, [[dish, price or "half/full"], ...]] */
const MENU=[
["Hot Drinks and Beverages",V,[["Masala Tea","30"],["Coffee","30"],["Boost","60"],["Horlicks","60"],["Butter Milk","50"]]],
["Veg Soup",V,[["Veg Soup","50/80"],["Veg Manchow Soup","60/90"],["Veg Clear Soup","60/90"],["Tomato Soup","70/100"]]],
["Non-Veg Soup",N,[["Chicken Soup","60/100"],["Chicken Manchow Soup","60/100"],["Chicken Clear Soup","60/100"]]],
["Veg Starters",V,[["Veg Manchurian","100/160"],["Gobi Manchurian","100/160"],["Paneer Chilli","120/180"],["Paneer Manchurian","120/180"],["Paneer 65","120/180"],["Mushroom Chilli","120/180"],["Mushroom 65","120/180"],["Mushroom Manchurian","120/180"],["Mushroom Pepper Fry","120/180"]]],
["Non-Veg Starters",N,[["Chicken Chilli","150/200"],["Chicken Manchurian","150/200"],["Chicken 65","150/200"],["Ginger Chicken","150/200"],["Garlic Chicken","160/220"],["Chicken Pepper Fry","150/200"],["Chicken Pakoda","120/200"],["Lollipop","150/220"],["Lollipop Dry","160/250"],["Prawns Chilli","250"],["Egg Bhurji","80"],["Paneer Bhurji","100"],["Omelette","60"]]],
["Veg Fried Rice",V,[["Veg Fried Rice","100/150"],["Veg Manchurian Fried Rice","110/160"],["Gobi Fried Rice","110/160"],["Veg Schezwan Fried Rice","110/160"]]],
["Non-Veg Fried Rice",N,[["Egg Fried Rice","100/150"],["Double Egg Fried Rice","110/160"],["Chicken Fried Rice","120/180"],["Chicken Schezwan Fried Rice","120/180"],["Chicken Triple Fried Rice","240"]]],
["Veg Noodles",V,[["Veg Noodles","100/150"],["Veg Manchurian Noodles","110/160"],["Veg Schezwan Noodles","110/160"],["Veg Hakka Noodles","110/160"]]],
["Non-Veg Noodles",N,[["Egg Noodles","100/150"],["Double Egg Noodles","110/160"],["Chicken Noodles","120/180"],["Double Egg Chicken Noodles","140/200"],["Chicken Hakka Noodles","120/180"],["Prawns Noodles","150/220"]]],
["Rolls",N,[["Veg Roll","100"],["Paneer Roll","100"],["Egg Roll","100"],["Chicken Roll","120"]]],
["Indian Breads",V,[["Plain Chapati","15"],["Butter Chapati","20"],["Lachha Paratha","20"],["Aloo Paratha","80"],["Paneer Paratha","100"]]],
["Rice",V,[["Plain Rice","60"],["Jeera Rice","100"],["Ghee Rice","110"],["Veg Pulao","100/160"],["Curd Rice","110"],["Chicken Pulao","120/180"]]],
["Veg Curry",V,[["Aloo Jeera","100"],["Dal Fry","100"],["Dal Tadka","110"],["Dal Khichdi","140"],["Veg Mix Masala","160"],["Veg Kolhapuri","160"],["Veg Kadhai","160"],["Paneer Masala","160"],["Paneer Butter Masala","180"],["Paneer Kadhai","180"],["Shahi Paneer","180"],["Mushroom Masala","180"],["Mushroom Kadhai","180"],["Bhindi Fry with Paneer Patiala and 2 Roti","320"]]],
["Chicken Curry",N,[["Egg Masala","160"],["Chicken Masala","180"],["Chicken Butter Masala","180"],["Chicken Kolhapuri","180"],["Chicken Kadhai","180"],["Chicken Mughlai","180"],["Chicken Hyderabadi","180"]]],
["Thali",N,[["Veg Thali","150"],["Egg Thali","160"],["200g Chicken Breast Combo (Chicken Gravy with 3 Chapati)","200"]]],
["Biryani",N,[["Veg Biryani","100/160"],["Paneer Biryani","110/180"],["Mushroom Biryani","110/180"],["Egg Biryani","100/160"],["Chicken Biryani","120/200"],["Chicken Dum Biryani","120/200"],["Mutton Biryani","200/350"]]]
];
const $=s=>document.querySelector(s);let type="all",cat="all",q="",cart=[];

/* open/closed badge, hours, weekend special highlight */
const now=new Date(),h=now.getHours()+now.getMinutes()/60,open=h>=CFG.open&&h<CFG.close;
$("#hours").textContent=CFG.hoursText;
$("#status").textContent=open?"Open now":"Closed now, opens at 10:00 AM";$("#status").className="status "+(open?"open":"closed");
if([5,6,0].includes(now.getDay())){$("#bir").classList.add("today");$("#biryaniNote").textContent="It is on the menu today."}

/* menu */
$("#cats").innerHTML=['<button class="on" data-c="all">All</button>'].concat(MENU.map((m,i)=>`<button data-c="${i}">${m[0]}</button>`)).join("");
function draw(){
 const out=MENU.map((m,i)=>{
  if((cat!=="all"&&+cat!==i)||(type==="veg"&&!m[1])||(type==="non"&&m[1]))return"";
  const rows=m[2].filter(d=>d[0].toLowerCase().includes(q)).map(d=>{
   const p=d[1].split("/"),lab=p.length>1?["Half","Full"]:[""];
   return`<div class="item"><span>${d[0]}</span><span class="prices">${p.map((x,k)=>`<button data-n="${d[0]}${lab[k]?" ("+lab[k]+")":""}" data-p="${x}" aria-label="Add ${d[0]} ${lab[k]} for ${x} rupees">${lab[k]?lab[k][0]+" ":""}&#8377;${x}</button>`).join("")}</span></div>`}).join("");
  return rows?`<div class="group"><h3><span class="dot ${m[1]?"":"non"}"></span>${m[0]}</h3>${rows}</div>`:""}).join("");
 $("#list").innerHTML=out||"<p>No dishes match. Try another word or filter.</p>"}
$("#search").oninput=e=>{q=e.target.value.toLowerCase().trim();draw()};
document.querySelectorAll(".seg button").forEach(b=>b.onclick=()=>{document.querySelector(".seg .on").classList.remove("on");b.classList.add("on");type=b.dataset.f;draw()});
$("#cats").onclick=e=>{const b=e.target.closest("button");if(!b)return;document.querySelector(".cats .on").classList.remove("on");b.classList.add("on");cat=b.dataset.c;draw();$("#list").scrollIntoView({behavior:"smooth",block:"start"})};
draw();

/* order cart, sent through WhatsApp */
function paintCart(){
 const n=cart.length,t=cart.reduce((s,c)=>s+c.p,0);
 $("#cart").hidden=!n;$("#cartCount").textContent=n+(n===1?" item":" items")+" | \u20B9"+t;
 $("#cartTotal").textContent="\u20B9"+t;
 $("#cartList").innerHTML=cart.map((c,i)=>`<li><span>${c.n}</span><span>\u20B9${c.p} <button data-r="${i}" aria-label="Remove ${c.n}">Remove</button></span></li>`).join("")}
$("#list").onclick=e=>{const b=e.target.closest("button[data-p]");if(!b)return;cart.push({n:b.dataset.n,p:+b.dataset.p});paintCart()};
$("#cartList").onclick=e=>{const b=e.target.closest("button[data-r]");if(b){cart.splice(+b.dataset.r,1);paintCart()}};
$("#cartTop").onclick=()=>{const b=$("#cartBody");b.hidden=!b.hidden;$("#cartTop").setAttribute("aria-expanded",!b.hidden)};
$("#clear").onclick=()=>{cart=[];paintCart()};
const wa=t=>window.open("https://wa.me/"+CFG.wa+"?text="+encodeURIComponent(t),"_blank");
$("#send").onclick=()=>{const a=$("#addr").value.trim();if(!a){$("#addr").focus();$("#addr").placeholder="Please add an address or table number";return}
 wa("Hi Tawa House, I would like to order:\n"+cart.map(c=>"- "+c.n+" \u20B9"+c.p).join("\n")+"\nTotal: \u20B9"+cart.reduce((s,c)=>s+c.p,0)+"\nAddress/Table: "+a)};
$("#enq").onsubmit=e=>{e.preventDefault();wa("Hi Tawa House, my location is "+$("#location").value.trim()+".")};

document.addEventListener("pointermove",e=>{
 if(e.pointerType==="touch")return;
 const surface=e.target.closest(".card, .gallery figure, .group");
 if(!surface)return;
 const box=surface.getBoundingClientRect();
 surface.style.setProperty("--glow-x",`${e.clientX-box.left}px`);
 surface.style.setProperty("--glow-y",`${e.clientY-box.top}px`);
});
