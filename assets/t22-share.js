/* Title22 share button. Shares a link to one of our own pages, nothing else.
   Sends no data to us. Phone: opens the share sheet. Computer: copies the link.
   Use: <video data-share="/path/" data-share-title="Title"> gets a button right after it,
   or call window.t22Share(url,title,button) from your own button. */
(function(){
  var css='.t22-share-btn{display:inline-flex;align-items:center;gap:.4rem;margin:.6rem 0 0;padding:.55rem 1rem;min-height:44px;border:1px solid #1f5c4a;border-radius:999px;background:#fff;color:#1f5c4a;font:600 .95rem/1 inherit;font-family:inherit;cursor:pointer}.t22-share-btn:hover{background:#e8f3ee}.t22-share-btn:focus-visible{outline:3px solid #e8a33d;outline-offset:2px}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var ICON='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7"/><path d="M16 6l-4-4-4 4"/><path d="M12 2v13"/></svg>';
  function abs(u){try{return new URL(u,location.href).href;}catch(e){return u;}}
  function flash(b,msg){
    if(!b)return;
    var old=b.getAttribute('data-label')||b.innerHTML;
    b.setAttribute('data-label',old);
    b.textContent=msg;
    setTimeout(function(){b.innerHTML=old;},2200);
  }
  function copy(u,b){
    function done(){flash(b,'Link copied');}
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(u).then(done,function(){fallback();});
    }else fallback();
    function fallback(){
      try{
        var t=document.createElement('textarea');t.value=u;t.setAttribute('readonly','');
        t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();
        var ok=document.execCommand('copy');document.body.removeChild(t);
        if(ok){done();return;}
      }catch(e){}
      window.prompt('Copy this link:',u);
    }
  }
  function share(url,title,b){
    var u=abs(url);
    if(navigator.share){
      navigator.share({title:title||document.title,url:u}).catch(function(e){
        if(e&&e.name==='AbortError')return;
        copy(u,b);
      });
    }else copy(u,b);
  }
  window.t22Share=share;
  function mk(url,title){
    var b=document.createElement('button');
    b.type='button';b.className='t22-share-btn';
    b.innerHTML=ICON+'<span>Share this video</span>';
    b.addEventListener('click',function(){share(url,title,b.querySelector('span'));});
    return b;
  }
  window.t22ShareButton=mk;
  document.querySelectorAll('video[data-share]').forEach(function(v){
    var b=mk(v.getAttribute('data-share'),v.getAttribute('data-share-title'));
    v.parentNode.insertBefore(b,v.nextSibling);
  });
})();
