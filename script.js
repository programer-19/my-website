const products=[
 {id:1,name:"هدفون بی‌سیم",category:"دیجیتال",price:1850000,icon:"♫",tag:"پرفروش"},
 {id:2,name:"چراغ رومیزی مینیمال",category:"خانه و زندگی",price:980000,icon:"♨",tag:"جدید"},
 {id:3,name:"ساعت هوشمند",category:"دیجیتال",price:2450000,icon:"◷",tag:"محبوب"},
 {id:4,name:"ماگ سرامیکی",category:"خانه و زندگی",price:420000,icon:"☕",tag:"انتخاب خاص"},
 {id:5,name:"کیف روزمره",category:"مد و پوشاک",price:1250000,icon:"▱",tag:"پیشنهادی"},
 {id:6,name:"اسپیکر قابل حمل",category:"دیجیتال",price:1690000,icon:"◖))",tag:"ویژه"},
 {id:7,name:"گلدان دکوراتیو",category:"خانه و زندگی",price:590000,icon:"♧",tag:"مینیمال"},
 {id:8,name:"عینک آفتابی",category:"مد و پوشاک",price:760000,icon:"⌁",tag:"جدید"}
];
const $=s=>document.querySelector(s);
let category="همه", cart=JSON.parse(localStorage.getItem("aliShopCart")||"{}");
const fmt=n=>new Intl.NumberFormat("fa-IR").format(n);
function renderProducts(){
 let q=$("#searchInput").value.trim().toLowerCase(), sort=$("#sortSelect").value;
 let list=products.filter(p=>(category==="همه"||p.category===category)&&p.name.toLowerCase().includes(q));
 if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);
 $("#productGrid").innerHTML=list.map(p=>`<article class="product-card"><div class="product-image"><span class="product-tag">${p.tag}</span><span class="symbol">${p.icon}</span></div><div class="product-info"><small>${p.category}</small><h3>${p.name}</h3><div class="product-foot"><span class="price">${fmt(p.price)} <small>تومان</small></span><button class="add-btn" data-add="${p.id}" aria-label="افزودن ${p.name}">+</button></div></div></article>`).join("");
 $("#emptyState").hidden=!!list.length;
}
function save(){localStorage.setItem("aliShopCart",JSON.stringify(cart));renderCart()}
function add(id){cart[id]=(cart[id]||0)+1;save();toast("محصول به سبد خرید اضافه شد")}
function renderCart(){
 let entries=Object.entries(cart).filter(([,n])=>n>0),count=entries.reduce((s,[,n])=>s+n,0),total=0;
 $("#cartCount").textContent=fmt(count);
 $("#cartItems").innerHTML=entries.length?entries.map(([id,n])=>{let p=products.find(x=>x.id==id);total+=p.price*n;return `<div class="cart-row"><div class="cart-thumb">${p.icon}</div><div><b>${p.name}</b><small>${fmt(p.price)} تومان</small></div><div class="qty"><button data-qty="${id}" data-delta="-1">−</button><span>${fmt(n)}</span><button data-qty="${id}" data-delta="1">+</button></div></div>`}).join(""):'<p class="empty-state">سبد خریدت هنوز خالی است.</p>';
 $("#cartTotal").textContent=fmt(total)+" تومان";
}
function toast(msg){let t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove("show"),2200)}
function openCart(){$("#cartDrawer").classList.add("open");$("#overlay").classList.add("show")}
function closeCart(){$("#cartDrawer").classList.remove("open");$("#overlay").classList.remove("show")}
$("#productGrid").addEventListener("click",e=>{let b=e.target.closest("[data-add]");if(b)add(+b.dataset.add)});
$("#cartItems").addEventListener("click",e=>{let b=e.target.closest("[data-qty]");if(!b)return;let id=b.dataset.qty;cart[id]=(cart[id]||0)+Number(b.dataset.delta);if(cart[id]<=0)delete cart[id];save()});
document.querySelectorAll(".category").forEach(b=>b.addEventListener("click",()=>{category=b.dataset.category;document.querySelectorAll(".category").forEach(x=>x.classList.toggle("active",x===b));renderProducts();$("#products").scrollIntoView({behavior:"smooth"})}));
$("#searchInput").addEventListener("input",renderProducts);$("#sortSelect").addEventListener("change",renderProducts);
$("#cartOpen").addEventListener("click",openCart);$("#cartClose").addEventListener("click",closeCart);$("#overlay").addEventListener("click",closeCart);
$("#checkout").addEventListener("click",()=>toast(Object.keys(cart).length?"برای ثبت سفارش واقعی، درگاه پرداخت باید متصل شود.":"سبد خرید خالی است."));
$("#searchToggle").addEventListener("click",()=>{$("#searchInput").focus();$("#products").scrollIntoView({behavior:"smooth"})});
$("#menuToggle").addEventListener("click",()=>$(".nav").classList.toggle("open"));
document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>$(".nav").classList.remove("open")));
renderProducts();renderCart();
