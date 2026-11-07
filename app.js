const products = [
 {id:1,name:"The Regent",category:"Classic",movement:"Quartz",price:"£89",tag:"TIMELESS",desc:"A refined everyday silhouette with a clean dial and understated detailing. Sample listing only; confirm the actual product and specifications before publishing.",image:"https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=85"},
 {id:2,name:"The Meridian",category:"Modern",movement:"Quartz",price:"£115",tag:"MODERN",desc:"A contemporary statement designed to move effortlessly from workday to evening. Sample listing; details are illustrative.",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85"},
 {id:3,name:"The Sovereign",category:"Automatic",movement:"Automatic",price:"£189",tag:"AUTOMATIC",desc:"An automatic-inspired profile for those who appreciate the character of mechanical timekeeping. Confirm movement details with the seller.",image:"https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=900&q=85"},
 {id:4,name:"The Atelier",category:"Classic",movement:"Quartz",price:"£99",tag:"CLASSIC",desc:"A versatile classic with balanced proportions and a polished presence. Sample demo content.",image:"https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=900&q=85"},
 {id:5,name:"The Vanguard",category:"Modern",movement:"Automatic",price:"£210",tag:"CONTEMPORARY",desc:"A bold modern design with a confident wrist presence. Sample demo content; availability and specifications are unconfirmed.",image:"https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=900&q=85"},
 {id:6,name:"The Heritage",category:"Quartz",movement:"Quartz",price:"£75",tag:"EVERYDAY",desc:"An easy-to-wear design made for everyday styling. Sample listing; enquire for confirmed product details.",image:"https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?auto=format&fit=crop&w=900&q=85"}
];
const grid=document.querySelector("#product-grid"), search=document.querySelector("#search");
let activeFilter="All";
function render(){
 const q=(search.value||"").toLowerCase();
 const shown=products.filter(p=>(activeFilter==="All"||p.category===activeFilter||p.movement===activeFilter)&&(`${p.name} ${p.category} ${p.movement}`).toLowerCase().includes(q));
 grid.innerHTML=shown.length?shown.map(p=>`<article class="product-card"><div class="product-image" data-id="${p.id}"><img src="${p.image}" alt="${p.name} watch concept" loading="lazy"><span class="product-tag">${p.tag}</span></div><div class="product-info"><span class="product-meta">${p.category} · ${p.movement}</span><h3>${p.name}</h3><div class="product-bottom"><span class="price">${p.price} <small>sample</small></span><button class="details-link" data-id="${p.id}">View details ↗</button></div></div></article>`).join(""):`<p>No watches match that search. Try another term or category.</p>`;
}
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelector(".filter.active")?.classList.remove("active");b.classList.add("active");activeFilter=b.dataset.filter;render()}));
search.addEventListener("input",render);
const dialog=document.querySelector("#product-dialog");
function showProduct(id){const p=products.find(x=>x.id===Number(id));if(!p)return;document.querySelector("#dialog-content").innerHTML=`<div class="dialog-layout"><img src="${p.image}" alt="${p.name}"><div class="dialog-copy"><span class="product-meta">${p.category} · ${p.movement}</span><h2>${p.name}</h2><strong>${p.price} <small>(sample price)</small></strong><p>${p.desc}</p><p>Contact Metro Luxury Watches to confirm current availability, final price, shipping and product details.</p><a class="button" href="https://wa.me/18122601103?text=${encodeURIComponent("Hello, I'm enquiring about "+p.name+". Please share current availability and details.")}" target="_blank" rel="noopener">Enquire on WhatsApp ↗</a></div></div>`;dialog.showModal()}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-id]");if(b)showProduct(b.dataset.id)});
document.querySelector(".dialog-close").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"×":"☰"});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.textContent="☰"}));
document.querySelector("#contact-form").addEventListener("submit",e=>{e.preventDefault();const d=new FormData(e.currentTarget);const subject=encodeURIComponent("Website enquiry from "+d.get("name"));const body=encodeURIComponent(`Name: ${d.get("name")}\nEmail: ${d.get("email")}\n\n${d.get("message")}`);location.href=`mailto:affordableluxurywatches4@gmail.com?subject=${subject}&body=${body}`});
document.querySelector("#year").textContent=new Date().getFullYear();render();
