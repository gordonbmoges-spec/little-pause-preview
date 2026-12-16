(() => {
  'use strict';
  const samples = window.referenceReviewSamples || [];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const stars = n => `<span class="review-stars" role="img" aria-label="${n} out of 5 stars">${'★'.repeat(n)}${'☆'.repeat(5-n)}</span>`;
  let sort = 'most-recent', rating = 0, currentPage = 1;
  const expanded = new Set();
  const filtered = () => {
    const rows = samples.filter(r => (!rating || r.score === rating) && (sort !== 'with-pictures' || r.images.length));
    rows.sort((a,b) => {
      if(sort === 'highest-rating') return b.score-a.score || b.date.localeCompare(a.date);
      if(sort === 'lowest-rating') return a.score-b.score || b.date.localeCompare(a.date);
      if(sort === 'pictures-first') return b.images.length-a.images.length || b.date.localeCompare(a.date);
      if(sort === 'most-helpful') return (b.helpful||0)-(a.helpful||0) || b.date.localeCompare(a.date);
      return b.date.localeCompare(a.date);
    });
    return rows;
  };
  function rowsHTML() {
    const rows = filtered(), pages = Math.max(1, Math.ceil(rows.length / 8));
    currentPage = Math.min(currentPage, pages);
    return `<div class="review-records">${rows.slice((currentPage-1)*8,currentPage*8).map(r => {
      const open = expanded.has(r.id), long = r.body.length>100;
      const text = long && !open ? r.body.slice(0,100).replace(/\s+\S*$/, '')+'...' : r.body;
      const d = r.date.slice(0,10).split('-');
      return `<article class="review-record" data-score="${r.score}"><div class="review-rating-row">${stars(r.score)}<time datetime="${esc(r.date)}">${d[1]}/${d[2]}/${d[0]}</time></div><div class="review-author">${esc(r.author)} <span class="review-check" title="Original reference review">✓</span></div>${r.title?`<h3>${esc(r.title)}</h3>`:''}<p>${esc(text)}${long?` <button class="review-expand" data-review-expand="${esc(r.id)}" aria-expanded="${open}">${open?'Read less':'Read more'}</button>`:''}</p>${r.shop?'<span class="review-shop-source">Review written in Shop App</span>':''}</article>`;
    }).join('') || '<p class="review-empty">No matching reviews in the loaded reference sample.</p>'}</div><nav class="review-pagination" aria-label="Review pages">${currentPage>1?`<button data-review-page="1" aria-label="First review page">«</button><button data-review-page="${currentPage-1}" aria-label="Previous review page">‹</button>`:''}${Array.from({length:pages},(_,i)=>`<button data-review-page="${i+1}" ${currentPage===i+1?'aria-current="page"':''} aria-label="Review page ${i+1}">${i+1}</button>`).join('')}${currentPage<pages?`<button data-review-page="${currentPage+1}" aria-label="Next review page">›</button><button data-review-page="${pages}" aria-label="Last review page">»</button>`:''}</nav><p class="review-result-count" role="status">${rows.length} loaded reference reviews · Page ${currentPage} of ${pages}</p>`;
  }
  window.renderReferenceReviews = () => {
    sort='most-recent'; rating=0; currentPage=1; expanded.clear();
    return `<section id="product-reviews" class="product-reviews reference-review-widget"><div class="review-summary"><h2>Customer Reviews</h2><div class="review-average">${stars(5)} <span>4.83 out of 5</span></div><p>Based on 215 reviews</p><div class="review-histogram">${[192,14,6,1,2].map((count,i)=>`<button data-review-rating="${5-i}" aria-pressed="false" aria-label="Filter ${5-i} star reference reviews">${stars(5-i)}<span class="review-meter"><i style="width:${count/215*100}%"></i></span><span>${count}</span></button>`).join('')}</div><button class="review-clear" data-review-rating="0" hidden>See all reviews</button><div class="review-medals" aria-label="Reference store badges, not certifications of this store"><figure><img src="assets/reference-review-silver.svg" alt="Reference store silver authenticity badge"><figcaption>93.4</figcaption></figure><figure><img src="assets/reference-review-bronze.svg" alt="Reference store bronze transparency badge"><figcaption>82.9</figcaption></figure></div><div class="review-reference-note">原站评论排版对照：215 为原站汇总，当前载入其中 16 条用于交互演示；不是本店顾客评价。</div></div><div class="review-actions"><label><span class="sr-only">Sort reviews</span><select id="review-sort">${[['most-recent','Most Recent'],['highest-rating','Highest Rating'],['lowest-rating','Lowest Rating'],['with-pictures','Only Pictures'],['pictures-first','Pictures First'],['videos-first','Videos First'],['most-helpful','Most Helpful']].map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select></label></div><div id="review-results">${rowsHTML()}</div></section>`;
  };
  function refresh(scroll=false) {
    const results=document.getElementById('review-results'); if(!results)return;
    results.innerHTML=rowsHTML();
    document.querySelectorAll('[data-review-rating]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.reviewRating)===rating)));
    document.querySelector('.review-clear').hidden=!rating;
    if(scroll) document.querySelector('.review-actions').scrollIntoView({block:'start',behavior:'smooth'});
  }
  document.addEventListener('change', e=>{if(e.target.id==='review-sort'){sort=e.target.value;currentPage=1;refresh();}});
  document.addEventListener('click', e=>{
    const b=e.target.closest('[data-review-expand],[data-review-rating],[data-review-page]'); if(!b)return;
    if(b.dataset.reviewExpand){const id=b.dataset.reviewExpand; expanded.has(id)?expanded.delete(id):expanded.add(id);refresh();document.querySelector(`[data-review-expand="${id}"]`)?.focus({preventScroll:true});}
    else if(b.dataset.reviewRating!==undefined){rating=Number(b.dataset.reviewRating);currentPage=1;refresh();}
    else {currentPage=Number(b.dataset.reviewPage);refresh(true);}
  });
})();
