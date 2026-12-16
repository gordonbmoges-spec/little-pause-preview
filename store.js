(() => {
  'use strict';
  const products = StoreCatalog.products;
  const byId = id => products.find(p => p.id === id);
  const main = document.querySelector('#main');
  const bagDialog = document.querySelector('#bag-dialog');
  const bagBody = document.querySelector('#bag-body');
  let currentProduct = null, photoIndex = 0, quantity = 1;
  let filter = 'all', sort = 'featured', lastOrder = [];
  const arrow = (left = false) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${left ? 'M19 12H5m7-7-7 7 7 7' : 'M5 12h14m-7-7 7 7-7 7'}"/></svg>`;
  const plus = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-7-7v14"/></svg>';
  const minus = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg>';
  const announce = text => { document.querySelector('#live-status').textContent = text; };
  const link = p => `#/products/${p.id}`;
  const escapeText = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function card(p) {
    const proof=window.ReplicaProof;
    const i=products.indexOf(p);
    const detail=proof?`<div class="reference-rating" title="原站评价占位，不是本品评价"><span aria-hidden="true">★★★★★</span> ${[2,3,11][i]} Reviews</div><p class="card-price reference-price" title="原站价格排版样例，非本品售价"><s>$59.99 USD</s> <strong>$51.00 USD</strong></p><span class="reference-discount" title="原站折扣样例">15% OFF</span>`:`<p class="card-status">${p.color} · Little Friends</p><p class="card-price">Price to be confirmed</p>`;
    return `<article class="product-card ${proof?'reference-product-proof':''}"><a class="card-image" href="${link(p)}" aria-label="View ${p.name}"><img src="${p.card}" alt="${p.name} — studio product artwork" width="1000" height="1000" loading="lazy"><img class="card-hover-photo" src="${p.photos[0][0]}" alt="" width="1000" height="1000" loading="lazy"><span class="product-badge">${proof?['Limited Drop','Limited Drop','New Release'][i]:p.typeName}</span></a><h3><a href="${link(p)}">${p.name}</a></h3>${detail}<button class="button card-add" data-add="${p.id}">Add to Cart</button></article>`;
  }
  function shelf(list) { return `<div class="product-grid">${list.map(card).join('')}</div>`; }
  function characterOptions() {
    return `<div class="character-options"><strong>Meet the Little Friends collection</strong><div>${products.map(p=>`<a href="${link(p)}"><small>${p.color}</small><span>${p.shortName}</span></a>`).join('')}</div><p>Three individual characters · Choose your favourite</p></div>`;
  }
  function home() { return renderReplicaHome({products,card,link,arrow,filter}); }
  function collection() {
    if(window.ReplicaProof){
      const currentRoute=location.hash.slice(1);const heading=currentRoute==='/collections/shop-hugz'?'Shop Hugz':currentRoute==='/collections/limited-hugz'?'Exclusive Hugz':filter==='glow'?'Mini Hugz':filter==='bubble'?'Highland Cows':'Shop All Hugz';
      return `<section class="shell collection reference-collection"><header class="collection-heading"><h1>${heading}</h1><div class="reference-sale"><p class="sale-label">Holiday Sale Live Now</p>Buy More, Save More<p class="sale-offers"><span>Buy 1, get <strong>15% off</strong></span><span>Buy 2, get <strong>20% off</strong></span><span>Buy 3+, get <strong>25% off</strong></span></p><p class="sale-note">Discount automatically applied</p></div></header><p class="sr-only" id="result-count"></p><div id="collection-products"></div><small class="collection-reference-note">原站优惠与评价仅作排版对照；展示本店三个角色，不代表本品价格或销量。</small></section>`;
    }
    return `<section class="shell collection"><header class="collection-heading"><h1>${filter==='glow'?'Glow Friends':filter==='bubble'?'Highland Cows':'Shop Little Friends'}</h1><div class="collection-callout"><p>OUR FIRST COLLECTION</p><h2>Find Your Little Friend</h2><div><span>Meet <strong>Highland Cow</strong></span><i>·</i><span>Meet <strong>Pink Axolotl</strong></span><i>·</i><span>Meet <strong>White Ghost</strong></span></div><small>Local preview · Prices to be confirmed</small></div></header><div class="collection-controls"><div class="filters" aria-label="Filter products">${[['all','All'],['glow','Glow Friends'],['bubble','Highland Cows']].map(([id,t])=>`<button data-filter="${id}" aria-pressed="${filter===id}">${t}</button>`).join('')}</div><label>Sort by <select id="sort"><option value="featured">Featured</option><option value="az">Alphabetically, A–Z</option><option value="za">Alphabetically, Z–A</option></select></label></div><p class="sr-only" id="result-count"></p><div id="collection-products"></div></section>`;
  }
  function updateCollection() {
    const area = document.querySelector('#collection-products');
    if (!area) return;
    const filtered = products.filter(p => filter === 'all' || filter === 'featured' || p.type === filter);
    if (sort !== 'featured') filtered.sort((a, b) => a.name.localeCompare(b.name) * (sort === 'az' ? 1 : -1));
    area.innerHTML = shelf(filtered);
    const grid=area.querySelector('.product-grid');
    grid.id='collection-track';
    if(document.querySelector('.exact-collection')){
      area.insertAdjacentHTML('beforeend',`<button class="collection-arrow previous" data-scroll-target="collection-track" data-direction="-1" aria-label="Previous products">${arrow(true)}</button><button class="collection-arrow next" data-scroll-target="collection-track" data-direction="1" aria-label="Next products">${arrow()}</button>`);
    }
    if (document.querySelector('.exact-collection') && (filter === 'all' || filter === 'featured')) {
      grid.insertAdjacentHTML('beforeend', window.ReplicaProof?card(products[0]):`<article class="collection-browse-card"><a class="card-image" href="#/collections/little-friends"><div>${products.map(p=>`<img src="${p.card}" alt="${p.shortName}">`).join('')}</div></a><h3>The Little Friends Collection</h3><p class="card-status">Three individual characters</p><p class="card-price">Meet the whole collection</p><a class="button card-add" href="#/collections/little-friends">Explore All</a></article>`);
    }
    if(area.closest('.reference-collection,.exact-collection'))grid.querySelectorAll('.reference-price').forEach(price=>{
      const row=document.createElement('div');row.className='collection-price-row';price.before(row);const badge=price.nextElementSibling;row.append(price);if(badge?.classList.contains('reference-discount'))row.append(badge);
    });
    document.querySelector('#result-count').textContent = `${filtered.length} ${filtered.length === 1 ? 'character' : 'characters'}`;
    document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === filter)));
    if(document.querySelector('.exact-collection')){
      const refresh=()=>{const overflow=grid.scrollWidth>grid.clientWidth+4;area.querySelectorAll('.collection-arrow').forEach(b=>{b.hidden=!overflow;b.disabled=b.dataset.direction==='-1'?grid.scrollLeft<=4:grid.scrollLeft+grid.clientWidth>=grid.scrollWidth-4;});};
      grid._refresh=refresh;grid.addEventListener('scroll',refresh,{passive:true});requestAnimationFrame(refresh);
    }
  }
  function faqPage() {
    const own=[
      {group:'FAQ',question:'What are the Little Friends?',answer:'Our first collection contains three individual characters: a beige Highland cow, a pink axolotl and a white ghost.'},
      {group:'FAQ',question:'Can I place an order?',answer:'This is a local preview. You can try the cart and simulated checkout; no payment or real order is submitted.'},
      {group:'FAQ',question:'How big are the products?',answer:'Dimensions and age guidance will be confirmed from the physical products before launch.'},
      {group:'Care Instructions',question:'How should I clean my plush?',answer:'Product-specific care instructions are awaiting confirmation. Heating and microwave use are not established for our products.'},
      {group:'Shipping / Orders',question:'When will I receive my order?',answer:'Shipping rates, delivery times and return terms have not been configured for this local preview.'}
    ];
    const items=window.ReplicaProof?window.ReferenceFaq:own;
    return `<div class="faq-page">${[...new Set(items.map(x=>x.group))].map((group,i)=>`<section class="faq-group shell"><${i?'h2':'h1'}>${escapeText(group)}</${i?'h2':'h1'}><div class="faq-grid">${items.filter(x=>x.group===group).map(x=>`<details><summary>${escapeText(x.question)}<span aria-hidden="true">⌄</span></summary><div>${escapeText(x.answer)}${window.ReplicaProof?'<small>原站 FAQ 原文，仅作排版与交互对照；不是本品参数或使用说明。</small>':''}</div></details>`).join('')}</div></section>`).join('')}</div>`;
  }
  function searchPage(query) {
    const matches=products.filter(p=>(p.name+' '+p.color+' '+p.typeName).toLowerCase().includes(query.toLowerCase().trim()));
    return `<section class="shell search-page"><h1>Search results</h1><form id="full-search"><label for="search-page-query" class="sr-only">Search</label><input id="search-page-query" type="search" value="${escapeText(query)}" placeholder="Search"><button class="button">Search</button></form><p>${matches.length} results for “${escapeText(query)}”</p>${matches.length?shelf(matches):'<p>No products found. Try cow, pink or ghost.</p>'}</section>`;
  }
  function bundleBuilder() { return window.renderBundleBuilder(); }
  function productPage(p) {
    if(window.ReplicaProof)return window.renderReferenceProduct({p,products,card,link,arrow});
    return `<div class="shell product-page"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="#/">Home</a><span>/</span><a href="#/collections/little-friends">Little Friends</a><span>/</span><span>${p.shortName}</span></nav><article class="product-layout"><section class="gallery" aria-label="${p.name} photo gallery"><button class="gallery-main" data-action="zoom" aria-label="Expand product image"><img id="main-photo" src="${p.photos[0][0]}" alt="${p.photos[0][2]}" width="1254" height="1254"><span class="zoom-hint">View larger ${plus}</span></button><div class="gallery-navigation"><button class="icon-button" data-photo-step="-1" aria-label="Previous image">${arrow(true)}</button><span id="photo-caption">1 / ${p.photos.length} · ${p.photos[0][1]}</span><button class="icon-button" data-photo-step="1" aria-label="Next image">${arrow()}</button></div><div class="thumbnails" role="group" aria-label="Choose product image">${p.photos.map((ph, i) => `<button data-photo="${i}" aria-label="View image ${i + 1}: ${ph[1]}" aria-pressed="${i === 0}"><img src="${ph[0]}" alt="" width="100" height="100"></button>`).join('')}</div><p class="image-note">${p.imageNote}</p></section><section class="product-info"><a class="collection-link" href="#/collections/little-friends">The Little Friends Collection</a><h1>${p.name}</h1><p class="product-type">${p.typeName}</p><p class="product-description">${p.description}</p><div class="product-price">Price to be confirmed <span>Preview only</span></div>${characterOptions()}<p class="color-label"><span class="color-dot" style="--swatch:${p.swatch}"></span> ${p.color}</p><div class="buy-row"><div class="stepper" aria-label="Product quantity"><button data-quantity="-1" aria-label="Decrease quantity" disabled>${minus}</button><output id="product-quantity" aria-label="Quantity">1</output><button data-quantity="1" aria-label="Increase quantity">${plus}</button></div><button class="button" data-add="${p.id}" data-product-add="true">Add to Cart</button></div><p class="purchase-note">Try the shopping flow. Nothing will be charged.</p><details open><summary>Meet the character</summary><p>${p.details}</p></details><details><summary>Size & what’s included</summary><p>Size, materials, care instructions, age guidance and package contents will be added after confirmation.</p></details><details><summary>Delivery & returns</summary><p>This is a local preview. Shipping options, timing and return terms are not yet available. No order can be placed.</p></details></section></article><section class="section related"><div class="section-heading"><h2>Meet the rest of the little crew.</h2><a class="text-link" href="#/collections/little-friends">All friends ${arrow()}</a></div>${shelf(products.filter(x => x.id !== p.id))}</section></div><div class="mobile-buy"><span>${p.shortName}<small>Price to be confirmed</small></span><button class="button" data-add="${p.id}" data-product-add="true">Add to Cart</button></div>`;
  }
  function about() {
    if(window.ReplicaProof)return window.renderReferenceMission();
    return `<section class="shell about-page"><a class="text-link" href="#/collections/little-friends">${arrow(true)} Back to the collection</a><h1>A little introduction.</h1><p class="lead">Three familiar characters,<br>and a storefront taking shape.</p><p>Little Pause is a working name for this preview. The first collection brings together our beige Highland cow, pink axolotl and white ghost.</p><details open><summary>Can I buy something here?</summary><p>Not yet. You can explore the characters, add them to your bag and complete a simulated checkout. No payment details or personal information are requested, and no order is sent.</p></details><details><summary>What do the images show?</summary><p>Product galleries combine our product references with styled artwork. The homepage uses newly generated scenes of our three characters. These preview images do not verify product size, performance or included accessories.</p></details><details><summary>What is still being confirmed?</summary><p>Pricing, specifications, package contents, care and age guidance, shipping and returns. Those details will be added before the store is ready for purchases.</p></details><a class="button" href="#/collections/little-friends">Meet the little friends ${arrow()}</a></section>`;
  }
  function infoPage(topic) {
    if(topic==='Contact Us') return `<section class="contact-page"><h1>Contact</h1><form id="local-contact"><div class="contact-pair"><label>Name<input name="name" autocomplete="name" required></label><label>Email<input type="email" name="email" autocomplete="email" required></label></div><label>Phone Number<input type="tel" name="phone" autocomplete="tel"></label><label>Message<textarea name="message" rows="10" required></textarea></label><button class="button" type="submit">Send</button><p class="contact-note">Local preview · Your message is not sent or stored.</p><p class="contact-status" role="status"></p></form></section>`;

    const descriptions={
      'Contact Us':'Our store contact details will be added before launch. The reference store contact shown in comparison mode does not belong to this store.',
      'Returns and Refunds':'Our return period, conditions and refund process are awaiting confirmation. No real order is placed in this preview.',
      'Inspiring Children Foundation':'The foundation information appears as part of the reference website layout. Our store has no established affiliation or donation commitment.',
      'Privacy Policy':'This preview keeps your cart and display preference in your browser. Newsletter input is not submitted or stored. A production privacy policy will be provided before launch.',
      'Terms of Service':'This is an interactive local demonstration. Product prices, delivery terms and sales terms have not been finalized.',
      'Gift Cards':'Gift cards are not configured for this store yet.',
      'Student Discounts':'Student discount eligibility and offers have not been configured.',
      'Wholesale':'Wholesale quantities, pricing and contact information are awaiting confirmation.'
    };
    return `<section class="shell info-page"><h1>${escapeText(topic)}</h1><p>${descriptions[topic]||'This page is not yet configured for this local preview.'}</p><a class="button" href="#/collections/little-friends">Continue Shopping</a></section>`;
  }
  function accountPage(){return `<section class="shell info-page"><h1>Log in</h1><p>Customer accounts are not connected in this local preview.</p><p>You can explore the store and use the local cart without creating an account.</p><a class="button" href="#/collections/little-friends">Continue Shopping</a></section>`;}
  function orderRows(rows) {
    return rows.map(([id, q]) => { const p = byId(id); return `<li class="review-item"><img src="${p.card}" alt="" width="80" height="80"><div><strong>${p.name}</strong><span>${p.color} · Quantity ${q}</span></div><span>Price pending</span></li>`; }).join('');
  }
  function checkout() {
    const rows = Object.entries(PreviewBag.all());
    if (!rows.length) return `<section class="shell empty-page"><h1>Your bag is taking a little pause.</h1><p>Add a character to try the preview checkout.</p><a class="button" href="#/collections/little-friends">Find your little friend ${arrow()}</a></section>`;
    return `<section class="shell checkout-page"><a class="text-link" href="#/collections/little-friends">${arrow(true)} Continue exploring</a><h1>A little look at checkout.</h1><div class="checkout-steps" aria-label="Checkout progress"><span class="active">1. Review your bag</span><span>2. Preview complete</span></div><div class="checkout-layout"><section class="checkout-review"><div class="section-heading"><h2>Your little friends</h2><button class="text-button" data-action="bag">Edit bag</button></div><ul>${orderRows(rows)}</ul></section><aside class="checkout-total"><h2>Preview summary</h2><dl><div><dt>Items</dt><dd>${PreviewBag.count()}</dd></div><div><dt>Subtotal</dt><dd>Price pending</dd></div><div><dt>Shipping & taxes</dt><dd>Not calculated</dd></div><div class="total-row"><dt>Amount charged</dt><dd>No charge</dd></div></dl><p>This is a simulation. No personal information, payment or real order is involved.</p><button class="button" data-action="complete">Complete preview ${arrow()}</button></aside></div></section>`;
  }
  function completePage() {
    return `<section class="shell complete-page"><div class="complete-mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg></div><h1>That’s a lovely little start.</h1><p>Your shopping preview is complete.<br>No order was placed and no payment was taken.</p>${lastOrder.length ? `<div class="complete-summary"><h2>You explored</h2><ul>${orderRows(lastOrder)}</ul></div>` : ''}<a class="button" href="#/collections/little-friends">Keep exploring ${arrow()}</a></section>`;
  }
  function render(focus = false) {
    const route = location.hash.slice(1) || '/';
    document.querySelectorAll('dialog[open]').forEach(d => d.close());
    document.querySelectorAll('.nav-dropdown[open]').forEach(d => d.open = false);
    currentProduct = null; photoIndex = 0; quantity = 1;
    document.body.classList.remove('has-mobile-buy');
    let title = 'Plush friends';
    if (route === '/' || route === '/home') { main.innerHTML = home(); updateCollection(); window.initReplicaCarousels(); }
    else if (['/collections/little-friends','/collections/highland-cows','/collections/glow','/collections/shop-hugz','/collections/limited-hugz'].includes(route)) { filter = route.endsWith('/glow')?'glow':route.endsWith('/highland-cows')?'bubble':'all'; sort = 'featured'; main.innerHTML = collection(); updateCollection(); title = 'Little Friends Collection'; }
    else if(route==='/collections/hugz-bundles'){main.innerHTML=`<section class="shell collection reference-collection bundle-collection"><header class="collection-heading"><h1>${window.ReplicaProof?'Hugz Bundles':'Little Friends Bundles'}</h1></header><div class="product-grid">${window.renderReplicaBundleCards(products)}</div><p class="collection-reference-note">${window.ReplicaProof?'原站组合栏目排版，商品替换为本店角色；样例价格不适用于本品。':'Choose a pair, or build your own collection.'}</p><a class="button" href="#/bundle-builder">Build a Bundle</a></section>`;title='Little Friends Bundles';}
    else if(route==='/account'){main.innerHTML=accountPage();title='Log in';}
    else if(route.startsWith('/info/')){let topic;try{topic=decodeURIComponent(route.slice(6));}catch{topic='Information';}main.innerHTML=infoPage(topic);title=topic;}
    else if(route==='/faq'){main.innerHTML=faqPage();title='FAQ';}
    else if(route.startsWith('/search')){const q=new URLSearchParams(route.split('?')[1]||'').get('q')||'';main.innerHTML=searchPage(q);title='Search results';}
    else if(route.split('?')[0]==='/bundle-builder'){main.innerHTML=bundleBuilder();title='Build a Bundle';}
    else if (route.startsWith('/products/') && byId(route.slice(10))) { currentProduct = byId(route.slice(10)); currentProduct={...currentProduct,photos:[[currentProduct.card,'Studio view',currentProduct.name+' studio artwork'],...currentProduct.photos]}; main.innerHTML = productPage(currentProduct); title = currentProduct.name; document.body.classList.add('has-mobile-buy'); }
    else if (route === '/about') { main.innerHTML = about(); title = 'About this preview'; }
    else if (route === '/checkout') { main.innerHTML = checkout(); title = 'Preview checkout'; }
    else if (route === '/complete' && lastOrder.length) { main.innerHTML = completePage(); title = 'Preview complete'; }
    else main.innerHTML = `<section class="shell empty-page"><h1>Let’s find your little friend.</h1><p>This page isn’t part of the preview.</p><a class="button" href="#/collections/little-friends">Back to the collection ${arrow()}</a></section>`;
    document.title = `${title} — Little Pause`;
    document.querySelectorAll('.desktop-nav a').forEach(a => { if(a.hash === (location.hash || '#/')) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current'); });
    updateCount();
    window.observeDetailBuy();
    if (focus) { window.scrollTo({top:0,behavior:'instant'}); main.focus({preventScroll:true}); }
  }
  function updateCount() {
    const count = PreviewBag.count();
    document.querySelector('#bag-count').textContent = count;
    document.querySelector('.bag-button').setAttribute('aria-label', `Open bag, ${count} items`);
  }
  function renderBag() {
    const rows = Object.entries(PreviewBag.all());
    document.querySelector('#bag-title').textContent = 'Little Pause';
    bagBody.innerHTML = rows.length ? `<p class="drawer-intro">A good little group.</p><ul class="bag-items">${rows.map(([id, q]) => { const p = byId(id); return `<li class="bag-item"><a href="${link(p)}"><img src="${p.card}" alt="${p.name}" width="90" height="90"></a><div class="bag-item-copy"><a href="${link(p)}"><h3>${p.name}</h3></a><p>${p.color} · Price pending</p><div class="bag-item-bottom"><div class="stepper"><button data-bag-id="${id}" data-change="-1" aria-label="Decrease ${p.name} quantity">${minus}</button><span>${q}</span><button data-bag-id="${id}" data-change="1" aria-label="Increase ${p.name} quantity" ${q === 9 ? 'disabled' : ''}>${plus}</button></div><button class="text-button remove" data-remove="${id}" aria-label="Remove ${p.name}">Remove</button></div></div></li>`; }).join('')}</ul><div class="bag-bottom"><div class="bag-subtotal"><strong>Subtotal</strong><span>Price pending</span></div><p>Prices, shipping and taxes are not set.<br>This bag is saved only in this browser.</p><a class="button" href="#/checkout" data-checkout="true">Preview checkout ${arrow()}</a><button class="text-button continue" data-close="bag-dialog">Continue exploring</button></div>` : `<div class="empty-bag"><h3>Your cart is empty</h3><p>Fill it with a little comfort.</p><a class="button" href="#/collections/little-friends" data-close-link="true">Shop Now</a></div>`;
    const progress=window.ReplicaProof?`<div class="cart-progress"><p>Buy More, Save More</p><div><span>15% OFF</span><span>20% OFF</span><span>25% OFF</span></div><small>原站优惠排版样例 · 本品售价与优惠待确认</small></div>`:'';
    bagBody.insertAdjacentHTML('afterbegin',progress);
    bagBody.insertAdjacentHTML('beforeend',`<section class="cart-recommendations"><h3>You May Also Like</h3>${products.filter(p=>!rows.some(([id])=>id===p.id)).map(p=>`<article><a href="${link(p)}"><img src="${p.card}" alt="${p.name}"></a><div><a href="${link(p)}">${p.name}</a><small>Price pending</small></div><button data-add="${p.id}">Add to Cart</button></article>`).join('')}</section>`);
  }
  function showDialog(id, trigger) {
    const dialog = document.getElementById(id);
    dialog._trigger = trigger;
    if (!dialog.open) dialog.showModal();
    document.body.classList.add('dialog-open');
    dialog.querySelector('button')?.focus();
  }
  function showPhoto(index) {
    if (!currentProduct) return;
    const p = currentProduct;
    photoIndex = (index + p.photos.length) % p.photos.length;
    const [src, caption, alt] = p.photos[photoIndex];
    const img = document.querySelector('#main-photo');
    img.src = src; img.alt = alt;
    document.querySelector('#photo-caption').textContent = `${photoIndex + 1} / ${p.photos.length} · ${caption}`;
    document.querySelectorAll('[data-photo]').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.photo) === photoIndex)));
    if (document.querySelector('#zoom-dialog').open) renderZoom();
    announce(`Image ${photoIndex + 1}: ${caption}`);
  }
  function renderZoom() {
    const [src, caption, alt] = currentProduct.photos[photoIndex];
    document.querySelector('#zoom-body').innerHTML = `<img src="${src}" alt="${alt}"><div class="zoom-navigation"><button class="icon-button" data-photo-step="-1" aria-label="Previous expanded image">${arrow(true)}</button><p>${photoIndex + 1} / ${currentProduct.photos.length} · ${caption}</p><button class="icon-button" data-photo-step="1" aria-label="Next expanded image">${arrow()}</button></div>`;
  }
  document.addEventListener('click', e => {
    const control = e.target.closest('button,a');
    if (!control) return;
    const d = control.dataset;
    if (control.tagName === 'A' && control.getAttribute('href')?.startsWith('#/')) { control.closest('dialog')?.close(); control.closest('.nav-dropdown')?.removeAttribute('open'); }
    if (d.close) document.getElementById(d.close).close();
    if (d.closeLink !== undefined) bagDialog.close();
    if (d.checkout !== undefined && location.hash === '#/checkout') bagDialog.close();
    if (d.action === 'search') { document.querySelector('#menu-dialog').close(); document.querySelector('#product-search').value = ''; renderSearch(''); showDialog('search-dialog', control); document.querySelector('#product-search').focus(); }
    if (d.action === 'menu') showDialog('menu-dialog', control);
    if (d.action === 'bag') { renderBag(); showDialog('bag-dialog', control); }
    if(d.addPair){const ids=d.addPair.split(',').filter(id=>byId(id)).slice(0,6);if(ids.length){ids.forEach(id=>PreviewBag.add(id,1));updateCount();renderBag();showDialog('bag-dialog',control);}}
    if(d.action==='add-reference-bundle'){
      const selected=window.getBundleSelection();
      if(selected.length){selected.forEach(id=>PreviewBag.add(id,1));updateCount();renderBag();showDialog('bag-dialog',control);}
    }
    if(d.action==='add-bundle'){
      document.querySelectorAll('[data-bundle-id]').forEach(s=>{if(Number(s.value))PreviewBag.add(s.dataset.bundleId,Number(s.value));});
      updateCount();renderBag();showDialog('bag-dialog',control);
    }
    if (d.add && byId(d.add)) { PreviewBag.add(d.add, d.productAdd ? quantity : 1); updateCount(); renderBag(); showDialog('bag-dialog', control); announce(`${byId(d.add).name} is in your bag. Maximum 9 of each character.`); }
    if (d.filter) { filter = d.filter; updateCollection(); announce(document.querySelector('#result-count').textContent); }
    if (d.photo !== undefined) showPhoto(Number(d.photo));
    if (d.photoStep) { const inZoom = control.closest('#zoom-dialog'); showPhoto(photoIndex + Number(d.photoStep)); if (inZoom) document.querySelector(`#zoom-dialog [data-photo-step="${d.photoStep}"]`).focus(); }
    if (d.quantity) {
      quantity = Math.max(1, Math.min(9, quantity + Number(d.quantity)));
      document.querySelector('#product-quantity').textContent = quantity;
      document.querySelector('[data-quantity="-1"]').disabled = quantity === 1;
      document.querySelector('[data-quantity="1"]').disabled = quantity === 9;
    }
    if (d.remove || d.bagId) {
      const id = d.remove || d.bagId;
      PreviewBag.set(id, d.remove ? 0 : (PreviewBag.all()[id] || 0) + Number(d.change));
      updateCount(); renderBag();
      if (location.hash === '#/checkout') main.innerHTML = checkout();
      const next = bagBody.querySelector(`[data-bag-id="${id}"][data-change="${d.change}"]:not(:disabled)`) || bagBody.querySelector('button,a');
      next?.focus(); announce(`${byId(id).name}: ${PreviewBag.all()[id] || 0} in your bag.`);
    }
    if(d.action==='read-more'){const paragraph=document.querySelector('#product-long-description');paragraph.classList.remove('collapsed');control.hidden=true;control.setAttribute('aria-expanded','true');}
    if(d.action==='review-scroll'){e.preventDefault();document.querySelector('#product-reviews')?.scrollIntoView({behavior:'smooth'});}
    if (d.action === 'zoom') { renderZoom(); showDialog('zoom-dialog', control); }
    if (d.action === 'complete' && PreviewBag.count()) { lastOrder = Object.entries(PreviewBag.all()); PreviewBag.clear(); updateCount(); location.hash = '/complete'; }
  });
  function renderSearch(query) {
    const q=query.trim().toLowerCase();
    const results=document.querySelector('#search-results');
    const input=document.querySelector('#product-search');
    input.removeAttribute('aria-activedescendant');
    input.setAttribute('aria-expanded',String(!!q));
    if(!q){results.innerHTML='';return;}
    const matches=products.filter(p=>(p.name+' '+p.color+' '+p.typeName).toLowerCase().includes(q));
    results.innerHTML=matches.length?`<h3>Products</h3>${matches.map((p,i)=>`<a id="search-option-${i}" role="option" aria-selected="false" class="search-result" href="${link(p)}"><img src="${p.card}" alt="" width="72" height="72"><span>${p.name}<small>Price to be confirmed</small></span></a>`).join('')}<h3>Collections</h3><a role="option" id="search-collection" aria-selected="false" class="search-collection" href="#/collections/${q.includes('cow')?'highland-cows':'little-friends'}">${q.includes('cow')?'Highland Cows':'Little Friends'}</a>`:'<p>No products found. Try cow, pink or ghost.</p>';
    results.insertAdjacentHTML('beforeend',`<a class="search-all" href="#/search?q=${encodeURIComponent(query.trim())}">View all results ${arrow()}</a>`);
  }
  document.querySelector('#product-search').addEventListener('input',e=>renderSearch(e.target.value));
  document.querySelector('#product-search').addEventListener('keydown',e=>{
    const options=[...document.querySelectorAll('#search-results [role="option"]')];
    let index=options.findIndex(a=>a.getAttribute('aria-selected')==='true');
    if(['ArrowDown','ArrowUp'].includes(e.key)&&options.length){
      e.preventDefault();index=(index+(e.key==='ArrowDown'?1:options.length-1)+options.length)%options.length;
      options.forEach((a,i)=>a.setAttribute('aria-selected',String(i===index)));
      e.target.setAttribute('aria-activedescendant',options[index].id);options[index].scrollIntoView({block:'nearest'});
    }else if(e.key==='Enter'){
      e.preventDefault();if(index>=0)options[index].click();else{document.querySelector('#search-dialog').close();location.hash='/search?q='+encodeURIComponent(e.target.value.trim());}
    }
  });
  document.addEventListener('submit',e=>{
    if(e.target.id==='local-contact'){e.preventDefault();e.target.reset();e.target.querySelector('.contact-status').textContent='Preview complete. No message was sent or saved.';}
    if(e.target.matches('.newsletter-form')){e.preventDefault();e.target.reset();let status=e.target.parentElement.querySelector('.newsletter-status');if(!status){status=document.createElement('p');status.className='newsletter-status';status.setAttribute('role','status');e.target.insertAdjacentElement('afterend',status);}status.textContent='Preview complete. Your email was not submitted or saved.';}
    if(e.target.id==='full-search'){e.preventDefault();location.hash='/search?q='+encodeURIComponent(document.querySelector('#search-page-query').value.trim());}
  });
  document.addEventListener('change',e=>{
    if(e.target.id==='sort'){sort=e.target.value;updateCollection();}
    if(e.target.matches('[data-bundle-id]')){
      const count=[...document.querySelectorAll('[data-bundle-id]')].reduce((n,s)=>n+Number(s.value),0);
      document.querySelector('#bundle-count').textContent=count?`${count} friends selected`:'Select your friends to get started.';
      document.querySelector('[data-action="add-bundle"]').disabled=!count;
    }
  });
  window.addEventListener('resize',()=>document.querySelector('#collection-track')?._refresh?.());
  document.querySelectorAll('dialog').forEach(dialog => {
    dialog.addEventListener('close', () => { if(!document.querySelector('dialog[open]'))document.body.classList.remove('dialog-open'); if (dialog._trigger?.isConnected) dialog._trigger.focus({preventScroll:true}); });
    dialog.addEventListener('click', e => { if (e.target === dialog) { const r=dialog.getBoundingClientRect(); if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) dialog.close(); } });
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { const dialogs = document.querySelectorAll('dialog[open]'); if(dialogs.length) { e.preventDefault(); dialogs[dialogs.length - 1].close(); } return; }
    if ((document.querySelector('#zoom-dialog').open || e.target.closest('.gallery')) && ['ArrowLeft','ArrowRight'].includes(e.key)) { e.preventDefault(); showPhoto(photoIndex + (e.key === 'ArrowRight' ? 1 : -1)); }
  });
  let touchX = null;
  main.addEventListener('touchstart', e => { touchX = e.target.closest('.gallery-main') ? e.changedTouches[0].clientX : null; }, {passive:true});
  main.addEventListener('touchend', e => { if (touchX !== null) { const dx=e.changedTouches[0].clientX-touchX; if(Math.abs(dx)>45) showPhoto(photoIndex+(dx<0?1:-1)); touchX=null; } }, {passive:true});
  window.addEventListener('hashchange', () => render(true));
  render();
})();
