(() => {
 const buttons=[...document.querySelectorAll('[data-filter]')], cards=[...document.querySelectorAll('.card')], search=document.getElementById('search'), result=document.getElementById('result'), empty=document.getElementById('empty');
 const query=new URLSearchParams(location.search).get('category');
 let active=buttons.some(b=>b.dataset.filter===query)?query:'All';
 function render(){let count=0;const term=search.value.trim().toLowerCase();for(const card of cards){const show=(active==='All'||card.dataset.category===active)&&card.dataset.search.toLowerCase().includes(term);card.hidden=!show;if(show)count++;}buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===active)));result.textContent=count+' publication'+(count===1?'':'s');empty.hidden=count!==0;}
 buttons.forEach(b=>b.addEventListener('click',()=>{active=b.dataset.filter;render()}));search.addEventListener('input',render);render();
})();
