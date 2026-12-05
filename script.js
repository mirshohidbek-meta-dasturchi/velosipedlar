(() => {
 const $=s=>document.querySelector(s), grid=$('#productGrid'), search=$('#searchInput'), sort=$('#sortSelect');
 let active='all',cart=JSON.parse(localStorage.getItem('velo-cart')||'[]');
 const labels={all:'Barcha velosipedlar',mountain:'Tog‘ velosipedlari',sport:'Sport velosipedlari',city:'Shahar velosipedlari',kids:'Bolalar uchun velosipedlar',trike:'3 g‘ildirakli velosipedlar'};
 const money=n=>new Intl.NumberFormat('uz-UZ').format(n)+' so‘m';
 const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function render(){
  let list=PRODUCTS.filter(p=>(active==='all'||p.categories.includes(active))&&(`${p.name} ${p.description}`.toLowerCase().includes(search.value.toLowerCase())));
  if(sort.value==='low')list.sort((a,b)=>a.price-b.price);if(sort.value==='high')list.sort((a,b)=>b.price-a.price);if(sort.value==='rating')list.sort((a,b)=>b.rating-a.rating);
  $('#catalogTitle').textContent=labels[active];$('#resultInfo').textContent=`${list.length} ta mahsulot`;
  $('#activeFilter').textContent=active==='kids'?'Bolalar bo‘limi — faqat bolalar uchun ajratilgan modellar.':active==='trike'?'Faqat uch g‘ildirakli modellar ko‘rsatilmoqda.':'';
  $('#emptyState').hidden=list.length!==0;
  grid.innerHTML=list.map(p=>`<article class="product-card"><div class="product-image"><span class="product-tag">${p.categories.includes('kids')?'BOLALAR':p.categories.includes('trike')?'3 G‘ILDIRAKLI':'VELOOLAM'}</span><img loading="lazy" src="assets/images/${encodeURIComponent(p.image)}" alt="${safe(p.name)}"></div><div class="product-info"><span class="kind">${p.categories.map(c=>labels[c]||c).join(' · ')}</span><h3>${safe(p.name)}</h3><p>${safe(p.description)}</p><div class="price-row"><span class="price">${money(p.price)}</span><span class="rating">★ ${Number(p.rating).toFixed(1)}</span></div><button class="add-btn" data-add="${p.id}">＋ Savatchaga qo‘shish</button></div></article>`).join('');
  document.querySelectorAll('[data-filter]').forEach(el=>el.classList.toggle('selected',el.dataset.filter===active));
  document.querySelectorAll('.main-nav a[data-filter]').forEach(el=>el.classList.toggle('active',el.dataset.filter===active));
 }
 function setFilter(v){active=labels[v]?v:'all';search.value='';render();$('#products').scrollIntoView({behavior:'smooth'});$('#mainNav').classList.remove('open');$('#menuToggle').setAttribute('aria-expanded','false')}
 function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2300)}
 function save(){localStorage.setItem('velo-cart',JSON.stringify(cart));$('#cartCount').textContent=cart.reduce((s,x)=>s+x.qty,0);renderCart()}
 function renderCart(){
  $('#cartItems').innerHTML=cart.length?cart.map(x=>{const p=PRODUCTS.find(p=>p.id===x.id);if(!p)return '';return `<div class="cart-item"><img src="assets/images/${p.image}" alt=""><div><strong>${safe(p.name)}</strong><small>${money(p.price)}</small><div class="qty"><button data-qty="-1" data-id="${p.id}">−</button>${x.qty}<button data-qty="1" data-id="${p.id}">+</button></div></div><button class="icon-btn" data-remove="${p.id}" aria-label="O‘chirish">×</button></div>`}).join(''):'<p class="muted">Savatchangiz hozircha bo‘sh.</p>';
  $('#cartTotal').textContent=money(cart.reduce((s,x)=>{const p=PRODUCTS.find(p=>p.id===x.id);return s+(p?p.price*x.qty:0)},0));
  $('#checkoutBtn').disabled=!cart.length;$('#checkoutBtn').style.opacity=cart.length?1:.5;
 }
 document.addEventListener('click',e=>{
  const f=e.target.closest('[data-filter]');if(f){e.preventDefault();setFilter(f.dataset.filter)}
  const add=e.target.closest('[data-add]');if(add){const id=Number(add.dataset.add),it=cart.find(x=>x.id===id);if(it)it.qty++;else cart.push({id,qty:1});save();toast('Mahsulot savatchaga qo‘shildi')}
  const q=e.target.closest('[data-qty]');if(q){const id=Number(q.dataset.id),it=cart.find(x=>x.id===id);if(it){it.qty+=Number(q.dataset.qty);if(it.qty<1)cart=cart.filter(x=>x.id!==id);save()}}
  const d=e.target.closest('[data-remove]');if(d){cart=cart.filter(x=>x.id!==Number(d.dataset.remove));save()}
 });
 search.addEventListener('input',render);sort.addEventListener('change',render);
 $('#menuToggle').addEventListener('click',()=>{const open=$('#mainNav').classList.toggle('open');$('#menuToggle').setAttribute('aria-expanded',String(open))});
 $('#cartOpen').addEventListener('click',()=>{$('#overlay').hidden=false;renderCart()});$('#cartClose').addEventListener('click',()=>$('#overlay').hidden=true);
 $('#overlay').addEventListener('click',e=>{if(e.target.id==='overlay')$('#overlay').hidden=true});
 $('#themeToggle').addEventListener('click',()=>{document.body.classList.toggle('dark');localStorage.setItem('velo-theme',document.body.classList.contains('dark')?'dark':'light');$('#themeToggle').textContent=document.body.classList.contains('dark')?'☀':'☾'});
 if(localStorage.getItem('velo-theme')==='dark'){document.body.classList.add('dark');$('#themeToggle').textContent='☀'}
 $('#checkoutBtn').addEventListener('click',()=>toast('Buyurtma API sozlamasi kerak: README.md qo‘llanmasiga qarang.'));
 save();render();
})();