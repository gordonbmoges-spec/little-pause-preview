/* Local bundle composition; the reference discounts are display examples only. */
(() => {
 let selection=[],filter='all',expanded=false;
 const catalog=()=>StoreCatalog.products;
 const labels=()=>window.ReplicaProof?[['all','Hugz'],['glow','Mini Hugz'],['best','Best Sellers'],['featured','Featured Hugz'],['bubble','Highland Cows'],['ocean','Ocean Favorites']]:[['all','All Friends'],['glow','Glow Friends'],['bubble','Highland Cows']];
 const price=()=>!window.ReplicaProof?'Price pending':selection.length?`<strong>$${(59.99*(1-(selection.length>=3?.25:selection.length===2?.2:.15))).toFixed(2)}</strong> <s>$59.99</s>`:'$59.99';
 const item=id=>catalog().find(p=>p.id===id);
 const productList=()=>catalog().filter(p=>!['glow','bubble','ocean'].includes(filter)||p.type===filter||(filter==='ocean'&&p.id==='pink-axolotl'));
 const panel=()=>`<header><div>My Bundle <span id="bundle-count" aria-live="polite">${selection.length} / 6</span></div><button class="bundle-expand" aria-label="${expanded?'Collapse':'Expand'} bundle container" aria-expanded="${expanded}" aria-controls="bundle-slots" data-bundle-expand>⌃</button></header><div class="bundle-progress" aria-label="${selection.length} of 6 selected"><div class="bundle-progress-line"><span style="width:${Math.min(selection.length/3,1)*100}%"></span></div>${[15,20,25].map((n,i)=>`<div><strong>${window.ReplicaProof?n+'%':i+1}</strong><small>${i+1}${i===2?'+':''} ${window.ReplicaProof?'Hugz':'Friends'}</small></div>`).join('')}</div><ol id="bundle-slots" class="bundle-slots">${Array.from({length:6},(_,i)=>{const p=item(selection[i]);return `<li>${p?`<img src="${p.card}" alt="${p.name}"><div><span>${p.name}</span><small>${price()}</small></div><button data-bundle-remove="${i}" aria-label="Remove ${p.name} from bundle">×</button>`:`<span class="bundle-placeholder" aria-hidden="true">＋</span><div>Select a Product${i<3?`<small>${window.ReplicaProof?`Buy ${i+1} and unlock ${[15,20,25][i]}%`:'Choose a friend to add'}</small>`:''}</div>`}</li>`}).join('')}</ol><button class="button bundle-submit" data-action="add-reference-bundle" ${selection.length?'':'disabled'}>Add Bundle To Cart</button>${selection.length?'<p class="bundle-subtotal">'+(window.ReplicaProof?'Reference subtotal: $'+(Number((59.99*(selection.length>=3?.75:selection.length===2?.8:.85)).toFixed(2))*selection.length).toFixed(2):'Price to be confirmed')+'</p>':''}<small class="bundle-local-note">Local preview · No real orders or payments</small>`;
 const cards=()=>productList().map(p=>{const count=selection.filter(id=>id===p.id).length;return `<article><a href="#/products/${p.id}"><img src="${p.card}" alt="${p.name}"></a><div><a href="#/products/${p.id}">${p.name}</a><p>${price()}</p></div>${count?`<div class="bundle-quantity"><button data-bundle-minus="${p.id}" aria-label="Decrease quantity of ${p.name}">−</button><output>${count}</output><button data-bundle-add="${p.id}" aria-label="Increase quantity of ${p.name}" ${selection.length>=6?'disabled':''}>＋</button></div>`:`<button class="button" data-bundle-add="${p.id}" aria-label="Add ${p.name} to bundle" ${selection.length>=6?'disabled':''}>Add</button>`}</article>`}).join('');
 window.getBundleSelection=()=>[...selection];
 window.renderBundleBuilder=()=>{
   selection=(new URLSearchParams(location.hash.split('?')[1]||'').get('items')||'').split(',').filter(id=>item(id)).slice(0,6);filter='all';expanded=false;
   return `<section class="bundle-reference"><header><h1>${window.ReplicaProof?'HOLIDAY SALE LIVE NOW!':'Build a Bundle'}</h1><p>${window.ReplicaProof?'Save up to 25% when you bundle Hugz for gifting, self-care, or anyone who could use a little extra softness.':'Choose up to six little friends from our first collection.'}</p></header><div class="bundle-layout"><section class="bundle-catalog"><nav role="tablist" aria-label="Bundle collections">${labels().map(([id,t])=>`<button role="tab" aria-selected="${id===filter}" data-bundle-filter="${id}">${t}</button>`).join('')}</nav><div id="bundle-products">${cards()}</div></section><aside class="bundle-panel">${panel()}</aside></div></section>`;
 };
 const refresh=(focusId)=>{
   const root=document.querySelector('.bundle-reference');if(!root)return;
   root.querySelector('#bundle-products').innerHTML=cards();
   const aside=root.querySelector('.bundle-panel');aside.innerHTML=panel();aside.classList.toggle('expanded',expanded);
   root.querySelectorAll('[data-bundle-filter]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.bundleFilter===filter)));
   if(focusId)root.querySelector(`[data-bundle-add="${focusId}"]:not(:disabled),[data-bundle-minus="${focusId}"]`)?.focus({preventScroll:true});
 };
 document.addEventListener('click',e=>{
   const b=e.target.closest('button');if(!b||!b.closest('.bundle-reference'))return;
   const d=b.dataset;
   if(d.bundleAdd&&item(d.bundleAdd)&&selection.length<6){selection.push(d.bundleAdd);refresh(d.bundleAdd);}
   if(d.bundleMinus){const i=selection.lastIndexOf(d.bundleMinus);if(i>=0)selection.splice(i,1);refresh(d.bundleMinus);}
   if(d.bundleRemove!==undefined){selection.splice(Number(d.bundleRemove),1);refresh();document.querySelector('[data-bundle-remove],.bundle-expand')?.focus({preventScroll:true});}
   if(d.bundleFilter){filter=d.bundleFilter;refresh();}
   if(d.bundleExpand!==undefined){expanded=!expanded;refresh();document.querySelector('.bundle-expand')?.focus({preventScroll:true});}
 });
})();
