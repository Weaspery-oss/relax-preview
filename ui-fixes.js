(()=>{
  'use strict';
  if(location.pathname.endsWith('/production.html'))document.body.classList.add('ui-production');
  const viewport=()=>document.documentElement.style.setProperty('--viewport-width',document.documentElement.clientWidth+'px');viewport();window.addEventListener('resize',viewport);
  function arrows(root){
    const controls=[...(root.matches?.('a,button')?[root]:[]),...root.querySelectorAll('a,button')];
    controls.forEach(control=>{
      [...control.childNodes].filter(node=>node.nodeType===3&&/[→←]/.test(node.textContent)).forEach(node=>{
        const fragment=document.createDocumentFragment();
        node.textContent.split(/([→←])/).forEach(part=>{
          if(!/[→←]/.test(part)){fragment.append(document.createTextNode(part));return;}
          const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.setAttribute('class','ui-arrow'+(part==='←'?' ui-arrow-left':''));
          const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d','M4 12h15m-6-6 6 6-6 6');svg.append(path);fragment.append(svg);
        });node.replaceWith(fragment);
      });
    });
  }
  arrows(document);
  new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(node=>{if(node.nodeType===1)arrows(node)}))).observe(document.body,{childList:true,subtree:true});
  document.querySelectorAll('#nav a[href*="catalog"] > span').forEach(span=>{
    span.textContent='';span.classList.add('nav-chevron');span.setAttribute('aria-hidden','true');
  });
  function paintRanges(){
    document.querySelectorAll('.catalog10-dual').forEach(track=>{
      const inputs=track.querySelectorAll('input[type="range"]');if(inputs.length!==2)return;
      const min=Number(inputs[0].min),max=Number(inputs[0].max),distance=max-min;if(distance<=0)return;
      const percent=input=>Math.max(0,Math.min(100,(Number(input.value)-min)/distance*100));
      track.style.setProperty('--range-start',percent(inputs[0])+'%');
      track.style.setProperty('--range-end',percent(inputs[1])+'%');
    });
  }
  paintRanges();
  document.addEventListener('input',event=>{if(event.target.matches('.catalog10-dual input'))paintRanges()});
  document.addEventListener('click',event=>{if(event.target.closest('#resetFilters,[data-v10-reset]'))paintRanges()});
})();
;(()=>{const track=document.getElementById('winterFeaturedTrack');if(!track||!window.RELAX_CATALOG)return;const picks=[3358,3365,3383,3377].map(id=>window.RELAX_CATALOG.find(p=>p.sourceId===id)).filter(Boolean);track.innerHTML=picks.map(p=>`<article class="product-card"><a class="product-photo" href="catalog.html?product=${p.id}"><img src="assets/${p.festiveImage||p.image}.webp" alt="${p.name}" loading="lazy"></a><div class="product-copy"><h3>${p.name}</h3><p>${p.dimension||p.cat}</p><div class="price-row"><strong>${p.price?p.price.toLocaleString('ru-RU')+' ₽':'Цена по запросу'}</strong><a class="round" href="catalog.html?product=${p.id}" aria-label="Подробнее о ${p.name}">→</a></div></div></article>`).join('')})();
;(()=>{
 const paths={
 'Все товары':'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 'Диваны':'<path d="M5 11V6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v5M3 21v-2m18 2v-2M2 10h4v5h12v-5h4v9H2Z"/>',
 'Матрасы':'<path d="m3 7 9-4 9 4v10l-9 4-9-4ZM3 7l9 4 9-4M12 11v10M6 10v4m3-3v4m6-3v4m3-5v4"/>',
 'Стулья':'<path d="M6 13V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8M5 13h14v4H5zM6 17v5m12-5v5M9 6h6"/>',
 'Кухонные уголки':'<path d="M3 4h13v6h5v10H3ZM3 10h13v5h5M3 15h13M5 20v2m14-2v2M16 4v11"/>',
 'Столы':'<path d="M3 7h18v4H3zM5 11v10m14-10v10M12 11v10M5 16h7"/>',
 'Подушки':'<path d="M5 4Q12 6 19 4q-2 8 0 16-7-2-14 0 2-8 0-16Z"/><path d="M8 8q4 1 8 0M8 16q4-1 8 0"/>'};
 document.querySelectorAll('.category-strip [data-cat]').forEach(b=>{if(b.querySelector('.category-icon'))return;const p=paths[b.dataset.cat];if(!p)return;const label=document.createElement('span');label.className='category-label';label.textContent=b.textContent.trim();b.replaceChildren(label);b.insertAdjacentHTML('afterbegin','<svg class="category-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>')});
})();
