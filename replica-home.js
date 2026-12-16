/* Local reference proof. Reference claims are explicitly labelled, never checkout data. */
window.ReplicaProof = false;
window.renderReplicaBundleCards = (products,proof=window.ReplicaProof) => {
  const pairs = [[0,1],[0,2],[1,2]].map((indexes,i)=>({members:indexes.map(n=>products[n]),name:['Cow & Axolotl Bundle','Cow & Ghost Bundle','Axolotl & Ghost Bundle'][i]}));
  const bundleCard = b => `<article class="product-card reference-bundle-card"><a class="card-image bundle-pair-image" href="#/bundle-builder?items=${b.members.map(p=>p.id).join(',')}" aria-label="View ${b.name}">${b.members.map(p=>`<img src="${p.card}" alt="${p.name}" loading="lazy" width="1254" height="1254">`).join('')}<span class="product-badge">Little Friends Bundle</span></a><h3><a href="#/bundle-builder?items=${b.members.map(p=>p.id).join(',')}">${b.name}</a></h3>${proof?'<div class="reference-rating" title="Reference rating sample"><span aria-hidden="true">★★★★★</span> 1 Reviews</div><p class="card-price reference-price" title="Reference price sample, not our selling price"><span>$79.99 USD</span> <s>$99.99 USD</s></p>':'<p class="card-price">Price to be confirmed</p>'}<button class="button card-add" data-add-pair="${b.members.map(p=>p.id).join(',')}">Add to Cart</button></article>`;

  return pairs.map(bundleCard).join('');
};
window.renderReplicaHome = ({products, card, link, arrow, filter}) => {
  const proof = window.ReplicaProof;
  const copy = (reference, ours) => proof ? reference : ours;
  const note = text => proof ? `<small class="source-note">${text} · 原站文案，仅用于排版对照</small>` : '';
  const wave = (color,small=false,top=false) => `<svg class="section-wave ${small?'small-wave':''} ${top?'top-wave':''}" viewBox="0 0 1200 ${small?43:84}" preserveAspectRatio="none" aria-hidden="true"><path fill="${color}" d="${small?'M1200 20C1150 40 1100 40 1050 20S950 0 900 20S800 40 750 20S650 0 600 20S500 40 450 20S350 0 300 20S200 40 150 20S50 0 0 20V43H1200Z':'M600 39.1293C800 84.6351 1000 84.6351 1200 39.1294V84H0V39.1293C200 -6.37645 400 -6.37643 600 39.1293Z'}"/></svg>`;
  const nav = id => `<div class="slider-arrows shell"><button data-scroll-target="${id}" data-direction="-1" aria-label="Previous slide">${arrow(true)}</button><button data-scroll-target="${id}" data-direction="1" aria-label="Next slide">${arrow()}</button></div>`;
  const vids = window.ReplicaVideos || [];
  const reviews = [
    ['I loved this stuffed animal it was best weighted stuffed animal I have bought.','Alexa Rodriguez'],
    ['Got it for my sister and she is IN LOVE with it. She loves how soft it is, the weight it has to it, and she is really happy that it can also be heated.','Jerome Jentzsch'],
    ['My daughter loves this duck it goes everywhere she goes','Andy McCloskey'],
    ['I love Lola the bunny I don’t feel alone with her I feel calm when my she’s around, I’m forever grateful you have created this business:)','Joclynn Galindo'],
    ['This was a gift for my daughter. She has it with her constantly and won’t put it down. Perfect for helping her with her anxiety and so adorable!','Shannon Penz'],
    ['The weight is perfect, his fur is incredibly soft and fluffy, and he’s just adorable. definitely a worthy investment!!!','Aanika Narra']
  ];
  const scenes = [
    ['hold','Hugz You Can Feel','A Friend to Hold','Perfect distribution and weight (3.8 lbs) to feel like the perfect Hug','A shaggy forelock, a round muzzle and little brown hooves. Meet our beige Highland cow.'],
    ['rest','Stress and Anxiety Relief','A Little Quiet Time','Hugz promote relaxation to help regulate heart rate, breath rate and blood pressure.','A familiar face for your sofa, reading corner and everyday moments at home.'],
    ['gift','The Gift of Hugz','The Gift of a Friend','The perfect gift for your friends, family, or that special someone. Give someone you love a Hugz today!','A little character for your friends, family, or that special someone. Explore the collection and find your favourite.']
  ];
  return `<div class="replica-home ${proof?'copy-proof':''}">
  <section class="exact-hero" aria-label="${proof?'Reference poster typography proof; original ratings and promotions are not our claims':'Meet your winter cuddle crew'}">
    <picture><source media="(max-width:760px)" srcset="assets/${proof?'heroExact-mobile':'hero-mobile-replaced'}.jpg"><img src="assets/${proof?'heroExact-desktop':'hero-desktop-replaced'}.jpg" width="1920" height="1160" alt="Two women by a Christmas tree holding our beige Highland cow plush; AI edited reference composition" fetchpriority="high"></picture>
    ${proof?`<a class="poster-cta" href="#/collections/little-friends" aria-label="Explore our collection"></a><span class="poster-source">原站海报文字 / 评分、折扣、加重描述均为参考样例</span>`:`<div class="clean-hero-copy"><p>The Little Friends Collection</p><h1>Meet Your Winter <span>Cuddle Crew</span></h1><p>Cozy up with our Highland cow, pink axolotl and white ghost.</p><div class="clean-hero-bottom"><em>A little friend for your everyday moments</em><div>${products.map(p=>`<a href="${link(p)}"><small>${p.color}</small><strong>${p.shortName}</strong></a>`).join('')}</div><a class="button" href="#/collections/little-friends">Shop the Collection</a></div></div>`}
  </section>
  <div class="exact-marquee">${proof?`<div class="press-track">${['today','buzzfeed','vogue','usa','rolling','cosmo','yahoo'].map(n=>`<img src="assets/reference-press-${n}.png" alt="Reference press logo, not an endorsement of our store">`).join('')}</div><small>原站媒体标志 · 排版参考</small>`:`<span>Highland Cow</span><span>Pink Axolotl</span><span>White Ghost</span><span>Little Friends</span>`}</div>
  <section class="exact-collection"><h2>${copy('Find Your Hugz','Find Your Friend')}</h2><div class="filters home-tabs" role="group" aria-label="Filter characters">${[['all',copy('Featured Hugz','All Friends')],['featured',copy('Best Sellers','Featured')],['glow',copy('Mini Hugz','Glow Friends')],['bubble','Highland Cows']].map(([v,n])=>`<button data-filter="${v}" aria-pressed="${filter===v}">${n}</button>`).join('')}</div>${note('栏目名沿用参考；不代表销量排行')}<p class="sr-only" id="result-count"></p><div id="collection-products"></div></section>
  <section class="exact-benefits"><div class="benefits-inner"><div class="benefits-copy"><h2>${copy('Calm your body.<br>Comfort your mind.','A little friend.<br>A little pause.')}</h2><p>${copy('We believe everyone deserves a hug. Especially on the days when asking for one feels impossible.','Meet three little characters, each with a different personality. Find a familiar face for everyday moments.')}</p><a class="button pale-button" href="#/collections/little-friends">Get a Hug</a>${note('功效表述待核实')}</div><div class="benefits-list">${[['hold','Emotional Support','Everyday Company'],['pause','Reduced Anxiety','Little Moments'],['rest','Better Sleep','Quiet Evenings']].map(([i,r,o])=>`<div><img src="assets/icon-${i}.png" alt="" width="120" height="120"><h3>${copy(r,o)}</h3></div>`).join('')}</div></div></section>
  <section class="exact-videos" aria-label="Lifestyle videos and storyboards"><div class="video-track" id="video-track">${vids.map((v,i)=>{const p=products.find(p=>p.id===v.productId);return `<article class="video-card"><button class="video-poster" data-storyboard="${i}" aria-label="${v.src?'Play video':'View storyboard'} ${i+1}: ${v.title}" aria-haspopup="dialog" aria-controls="storyboard-dialog"><img src="${v.poster}" alt="${v.title} — ${v.src?'video cover artwork':'generated storyboard still'}" width="606" height="1080" loading="lazy"><span class="play-circle" aria-hidden="true">▷</span><small>${v.src?'播放样片':'视频待生成'}</small></button><a class="video-product" href="${link(p)}"><img src="${p.card}" alt="" width="67" height="100"><p>${p.name}</p></a></article>`}).join('')}</div>${nav('video-track')}</section>
  <section class="exact-bundles"><h2>${copy('Bundle and Save','Meet the Collection')}</h2>${note('展示本店两个角色的组合；优惠价格仅作参考排版')}<div class="bundle-track" id="bundle-track">${window.renderReplicaBundleCards(products,proof)}</div>${nav('bundle-track')}${wave('#eaf7fc')}</section>
  <section class="exact-scenes"><div class="shell scene-grid">${scenes.map(([f,r,o,rp,op])=>`<article><img src="assets/lifestyle-${f}-replaced.jpg" alt="AI edited lifestyle scene with our Highland cow" width="1000" height="1000" loading="lazy"><h2>${copy(r,o)}</h2><p>${copy(rp,op)}</p>${note('参考说明，非本品参数/功效')}</article>`).join('')}</div>${wave('#fff7f4')}</section>
  <section class="exact-feature"><div class="shell"><h2>${copy('Hugz of the Month','Friend of the Month')}</h2><div class="feature-layout"><div class="feature-gallery"><img id="feature-photo" src="${products[0].card}" alt="Beige Highland cow product artwork" width="1254" height="1254" loading="lazy"><div>${[products[0].card,...products[0].photos.map(p=>p[0])].map((src,i)=>`<button data-feature-photo="${src}" aria-label="Featured product photo ${i+1}" aria-pressed="${i===0}"><img src="${src}" alt="" width="114" height="114" loading="lazy"></button>`).join('')}</div><nav class="feature-mobile-arrows" aria-label="Featured product gallery"><button data-feature-step="-1" aria-label="Previous featured photo">${arrow(true)}</button><button data-feature-step="1" aria-label="Next featured photo">${arrow()}</button></nav></div><div class="feature-info"><h3>Highland Cow</h3><p class="feature-price">${proof?'<span class="reference-price" title="原站价格排版样例，非本品售价"><s>$59.99 USD</s> <strong>$51.00 USD</strong></span> <span class="reference-discount">15% OFF</span>':'Price to be confirmed'}</p><p>Meet our beige Highland cow, with a tousled forelock, little brown horns and a round stitched muzzle. Explore the character from different angles, from quiet moments at home to a little gift for someone you love. Take a closer look at the original product images and our new lifestyle artwork.</p><button class="button pale-button" data-add="${products[0].id}">Add to Cart</button></div></div></div>${wave('#fffbf0',true)}</section>
  <section class="exact-reviews"><h2>${copy('Customer Approved!','Meet the Little Details')}</h2>${note('以下为 givehugz 原站评论，不是本店顾客评价')}<div class="review-track" id="review-track">${reviews.map(([q,a],i)=>`<article>${proof?'<div class="review-stars">★★★★★</div>':'<div class="review-stars" aria-hidden="true">✦ ✦ ✦</div>'}<p>${proof?'“'+q+'”':products[i%3].details}</p><strong>${proof?a:products[i%3].shortName}</strong>${proof?'<small>givehugz 原站评论 · 排版占位</small>':''}</article>`).join('')}</div>${nav('review-track')}</section>
  <section class="exact-mission">${wave('#fffbf0',true,true)}<div><h2>${copy('Mental Health is Health','A Little More About Us')}</h2><p>${copy("Thank you for your interest in Hugz. We're so glad that you are honoring your health and wellness. Together, we can normalize the conversation around mental health and wellness.",'Our first collection brings together a beige Highland cow, a pink axolotl and a white ghost. Three different characters, with a little personality of their own.')}</p>${proof?'<img src="assets/reference-foundation.png" alt="Original reference foundation mark; no affiliation or donation promise by this store" width="682" height="278" loading="lazy">':'<div class="mission-friends">'+products.map(p=>`<img src="${p.card}" alt="${p.name}" loading="lazy">`).join('')+'</div>'}<p><strong>${copy('Hugz is dedicated to improving mental wellness. Every purchase goes beyond providing comfort - a portion of all proceeds go directly to supporting the Inspiring Children Foundation.','This storefront is a local preview. Product details, pricing and delivery information will be confirmed before launch.')} <a href="#/about">Learn More</a></strong></p>${note('原站公益承诺原文，本店无此捐赠承诺或机构关系')}</div></section>
  <div class="newsletter-picture"><img src="assets/newsletter-replaced.png" alt="Rear view of our Highland cow and pink axolotl sitting together" loading="lazy"></div>
  <section class="exact-newsletter"><h2>Sign up to our newsletter</h2><p>Receive special offers and first look at new products.</p><form class="newsletter-form"><input type="email" aria-label="Email Address" placeholder="Email Address" required><button class="button pale-button" type="submit">Subscribe</button></form><small>Local preview · Form demonstration only</small>${wave('#e1f1f0')}</section>
  </div>`;
};

document.addEventListener('DOMContentLoaded',()=>{
  const proof=window.ReplicaProof;
  if(proof){
    document.querySelectorAll('.announcement-track>span').forEach(e=>{e.innerHTML='🎁 <strong>BIGGEST SALE OF THE YEAR!</strong> Save Up to 25% OFF Sitewide (Discount Automatically Applied) ✨　';e.title='原站促销文案，仅作排版对照；本店未设优惠';});
    document.querySelector('.about-link').textContent='Log in';
    document.querySelector('.about-link').href='#/account';
    document.querySelector('.footer-intro').innerHTML='<p>We support mental wellness.</p><p>Hugz donates 10% of all proceeds of our Hugz of the Month to mental wellness charities.</p><p>Have a question? Contact us at support@givehugz.co</p><small class="source-note">原站页脚原文 · 非本店公益承诺或联系方式</small><p class="footer-social"><a href="#/info/Instagram">Instagram</a> <a href="#/info/TikTok">TikTok</a> <a href="#/info/Contact%20Us">Email</a></p>';
    const footerNavs=document.querySelectorAll('.footer-top nav');
    footerNavs[0].innerHTML=[['Home','#/'],['Shop Hugz','#/collections/little-friends'],['Bundle and Save','#/bundle-builder'],['Our Mission','#/about'],['FAQ','#/faq']].map(([t,url])=>`<a href="${url}">${t}</a>`).join('');
    footerNavs[1].innerHTML=['Contact Us','FAQ','Returns and Refunds','Inspiring Children Foundation','Privacy Policy','Terms of Service','Gift Cards','Student Discounts','Wholesale'].map(t=>`<a href="#/info/${encodeURIComponent(t)}">${t}</a>`).join('');
  }
  const shopLinks=[[proof?'Shop All':'All Friends','#/collections/little-friends'],[proof?'Hugz':'Highland Cow',proof?'#/collections/shop-hugz':'#/collections/highland-cows'],[proof?'Mini Hugz':'Glow Friends','#/collections/glow'],[proof?'Body Hugz':'White Ghost','#/products/white-ghost'],[proof?'Hugz Bundles':'Build a Collection','#/collections/hugz-bundles'],[proof?'Exclusive Hugz':'Pink Axolotl',proof?'#/collections/limited-hugz':'#/products/pink-axolotl']];
  const menu=(title,links)=>`<details class="nav-dropdown"><summary>${title} <span class="nav-chevron">⌄</span></summary><div>${links.map(([t,url])=>`<a href="${url}">${t}</a>`).join('')}</div></details>`;
  document.querySelector('.desktop-nav').innerHTML=`<a href="#/">Home</a>${menu(proof?'Shop Hugz':'Shop Friends',shopLinks)}${menu(proof?'Bundle and Save':'The Collection',[[proof?'Hugz Bundles':'Little Friends','#/collections/hugz-bundles'],['Build a Bundle','#/bundle-builder']])}<a href="#/about">${proof?'Our Mission':'Our Story'}</a><a href="#/faq">FAQ</a>`;
  document.querySelector('#menu-title').textContent='Main menu';
  document.querySelector('#menu-dialog nav').innerHTML=`<a href="#/">Home</a>${menu(proof?'Shop Hugz':'Shop Friends',shopLinks)}${menu('Bundle and Save',[['Hugz Bundles','#/collections/hugz-bundles'],['Build a Bundle','#/bundle-builder']])}<a href="#/about">${proof?'Our Mission':'Our Story'}</a><a href="#/faq">FAQ</a><button class="text-button" data-action="search">Search</button>`;
  document.querySelectorAll('.footer-top nav a').forEach(a=>{if(a.textContent==='FAQ')a.href='#/faq';});
  document.querySelectorAll('.desktop-nav details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)document.querySelectorAll('.desktop-nav details').forEach(other=>{if(other!==d)other.open=false;});}));
  document.querySelector('.footer-news').innerHTML='<h2>Sign up to our newsletter</h2><form class="newsletter-form"><input type="email" placeholder="Email Address" aria-label="Footer email" required><button class="button pale-button" type="submit">Subscribe</button></form><small>Local preview · Form demonstration only</small>';
  const toolbar=document.createElement('aside');toolbar.className='proof-toolbar';toolbar.setAttribute('aria-label','Design preview tools');
  toolbar.innerHTML=`<strong>${proof?'原站文案排版样张':'本店文案预览'}</strong><span>${proof?'原站价格、评分、优惠、功效及公益信息仅作排版样例':'图片含 AI 生成素材 · 无真实交易'}</span><a href="?copy=${proof?'store':'reference'}#/">${proof?'切换本店文案':'查看原站文案'}</a><a href="video-kit/">视频素材包</a>`;document.body.append(toolbar);
  const dialog=document.createElement('dialog');dialog.id='storyboard-dialog';dialog.className='storyboard-dialog';dialog.setAttribute('aria-label','Video storyboard preview');dialog.innerHTML='<button class="icon-button" data-close="storyboard-dialog" aria-label="Close storyboard">✕</button><div id="storyboard-content"></div>';document.body.append(dialog);
  dialog.addEventListener('close',()=>{
    dialog.querySelector('video')?.pause();
    if(!document.querySelector('dialog[open]'))document.body.classList.remove('dialog-open');
    if(dialog._trigger?.isConnected) dialog._trigger.focus({preventScroll:true});
  });
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
  });
});
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.scrollTarget){const t=document.getElementById(b.dataset.scrollTarget);if(t._advance)t._advance(Number(b.dataset.direction));else t.scrollBy({left:Number(b.dataset.direction)*(t.firstElementChild.getBoundingClientRect().width+parseFloat(getComputedStyle(t).columnGap||0)),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});}
  if(b.dataset.featureStep){const buttons=[...document.querySelectorAll('[data-feature-photo]')];const current=buttons.findIndex(x=>x.getAttribute('aria-pressed')==='true');buttons[(current+Number(b.dataset.featureStep)+buttons.length)%buttons.length].click();}
  if(b.dataset.featurePhoto){document.getElementById('feature-photo').src=b.dataset.featurePhoto;document.querySelectorAll('[data-feature-photo]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));}
  if(b.dataset.storyboard!==undefined){
    const v=window.ReplicaVideos[Number(b.dataset.storyboard)];
    const p=StoreCatalog.products.find(p=>p.id===v.productId);
    const d=document.getElementById('storyboard-dialog');
    d.querySelector('video')?.pause();
    d._trigger=b;
    d.setAttribute('aria-labelledby','storyboard-title');
    d.removeAttribute('aria-label');
    d.querySelector('#storyboard-content').innerHTML=(v.src?
      `<video src="${v.src}" poster="${v.poster}" controls playsinline preload="metadata" aria-label="${v.title}"></video><p class="video-error" role="status" hidden>This film could not load. Please close it and try again.</p>`:
      `<img src="${v.poster}" alt="${v.title}">`)+
      `<h2 id="storyboard-title">${v.title}</h2>`+
      (v.src?'':`<p>已生成图片底稿，视频尚未生成。</p><a href="video-kit/#video-${v.id}">查看分镜和图生视频提示词</a>`)+
      `<a class="storyboard-product-link" href="#/products/${p.id}">${p.name} →</a>`;
    d.showModal();
    document.body.classList.add('dialog-open');
    const video=d.querySelector('video');
    if(video){
      const error=d.querySelector('.video-error');
      video.addEventListener('error',()=>{error.hidden=false;});
      video.play().then(()=>{if(!d.open||!video.isConnected)video.pause();}).catch(()=>{/* Native controls remain available if autoplay is blocked. */});
    }
  }
});
