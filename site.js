(() => {
 const buttons=[...document.querySelectorAll('[data-filter]')], cards=[...document.querySelectorAll('.card')], search=document.getElementById('search'), result=document.getElementById('result'), empty=document.getElementById('empty');
 const query=new URLSearchParams(location.search).get('category');
 search.value=new URLSearchParams(location.search).get('q')||'';
 let active=buttons.some(b=>b.dataset.filter===query)?query:'All';
 function render(){let count=0;const term=search.value.trim().toLowerCase();for(const card of cards){const show=(active==='All'||card.dataset.category===active)&&card.dataset.search.toLowerCase().includes(term);card.hidden=!show;if(show)count++;}buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===active)));result.textContent=document.documentElement.lang==='ru'?count+' '+(count%10===1&&count%100!==11?'публикация':count%10>=2&&count%10<=4&&(count%100<12||count%100>14)?'публикации':'публикаций'):count+' publication'+(count===1?'':'s');empty.hidden=count!==0;}
 buttons.forEach(b=>b.addEventListener('click',()=>{active=b.dataset.filter;render()}));search.addEventListener('input',render);render();
})();


// Keep the category filter and search query when switching language on the home page.
document.querySelectorAll('.language-switch a').forEach(link=>link.addEventListener('click',()=>{
 const current=document.querySelector('[data-filter][aria-pressed="true"]'),search=document.getElementById('search');
 if(!current||!search)return;
 const url=new URL(link.href,location.href);
 if(current.dataset.filter!=='All')url.searchParams.set('category',current.dataset.filter);
 if(search.value.trim())url.searchParams.set('q',search.value.trim());
 if(location.hash)url.hash=location.hash;
 link.href=url.href;
}));
