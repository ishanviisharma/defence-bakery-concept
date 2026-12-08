const cats=[
{id:"bread",name:"Artisan Breads",img:"images/bread.jpg",desc:"Multigrain, whole wheat, sourdough and rustic European-style breads.",items:["Multigrain","Whole wheat","Sourdough","Rustic European-style"]},
{id:"cakes",name:"Cakes & Pastries",img:"images/cakes.jpg",desc:"Handcrafted cakes and pastries for everyday treats and celebrations.",items:["Cakes","Pastries"]},
{id:"cookies",name:"Cookies & Confectionery",img:"images/cookies.jpg",desc:"Cookies and confectionery, a part of the bakery's retail range.",items:["Cookies","Confectionery"]},
{id:"viennoiserie",name:"Viennoiseries",img:"images/viennoiserie.jpg",desc:"Laminated, buttery bakes such as croissants and danishes.",items:["Croissants","Danishes"]},
{id:"savoury",name:"Savoury Delights",img:"images/savoury.jpg",desc:"Rolls, patties and sandwiches for a quick, filling bite.",items:["Rolls","Patties","Sandwiches"]},
{id:"hampers",name:"Custom Cakes & Hampers",img:"images/hampers.jpg",desc:"Customised cakes plus festive hampers and gifting. Enquire with the outlet.",items:["Customised cakes","Festive hampers","Customised gifting"]}
];
const $=id=>document.getElementById(id);
$("cat-grid").innerHTML=cats.map(c=>`<a class="card" href="#menu" data-id="${c.id}" style="text-decoration:none;color:inherit"><img onerror="this.onerror=null;this.src=this.src.replace('.jpg','.svg')" src="${c.img}" alt="${c.name}"><div><h3>${c.name}</h3><p>${c.desc}</p></div></a>`).join("");
$("tabs").innerHTML=cats.map((c,i)=>`<button role="tab" data-id="${c.id}" aria-selected="${i==0}">${c.name}</button>`).join("");
function show(id){
 const c=cats.find(x=>x.id===id);
 document.querySelectorAll("#tabs button").forEach(b=>b.setAttribute("aria-selected",b.dataset.id===id));
 const p=$("panel");p.style.animation="none";p.offsetHeight;p.style.animation="";
 p.innerHTML=`<img onerror="this.onerror=null;this.src=this.src.replace('.jpg','.svg')" src="${c.img}" alt="${c.name}"><div><h3>${c.name}</h3><p>${c.desc}</p><ul>${c.items.map(i=>`<li>${i}</li>`).join("")}</ul></div>`;
}
$("tabs").addEventListener("click",e=>{if(e.target.dataset.id)show(e.target.dataset.id)});
$("cat-grid").addEventListener("click",e=>{const a=e.target.closest("[data-id]");if(a)show(a.dataset.id)});
show("bread");
$("grid").innerHTML=cats.map(c=>`<img onerror="this.onerror=null;this.src=this.src.replace('.jpg','.svg')" src="${c.img}" alt="${c.name}" loading="lazy">`).join("");
const b=document.querySelector(".burger"),l=$("links");
b.addEventListener("click",()=>b.setAttribute("aria-expanded",l.classList.toggle("open")));
l.addEventListener("click",e=>{if(e.target.tagName==="A"){l.classList.remove("open");b.setAttribute("aria-expanded","false")}});
