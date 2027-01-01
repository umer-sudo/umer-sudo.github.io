
(function(){
  var O=window.OFFER,pr=O.ok&&O.site_price,q=new URLSearchParams(location.search),clean=function(s,n){return (s||'').replace(/[<>]/g,'').trim().slice(0,n)};
  var at=document.currentScript.src.replace(/[^/]*$/,'');var K=window.KIT={at:at,name:clean(q.get('name'),34),town:clean(q.get('town'),28),rm:matchMedia('(prefers-reduced-motion:reduce)').matches};
  K.fill=function(r){
    r.querySelectorAll('[data-o]').forEach(function(e){e.textContent=O[e.dataset.o]||''});
    r.querySelectorAll('[data-name]').forEach(function(e){e.textContent=K.name||e.dataset.name||'Your name here'});
    r.querySelectorAll('[data-town]').forEach(function(e){e.textContent=K.town||e.dataset.town||'your town'});
  };
  
  K.cover=function(w,h,iw,ih,px,py){px=px==null?.5:px;py=py==null?.5:py;var s=Math.max(w/iw,h/ih);return{s:s,x:(w-iw*s)*px,y:(h-ih*s)*py,w:iw*s,h:ih*s}};
  K.text=function(body){return 'sms:?&body='+encodeURIComponent(body)};
  function mail(){return 'mailto:'+O.email+'?subject='+encodeURIComponent('A website for '+(K.name||'my business'))+'&body='+encodeURIComponent('Hi Drifted,\n\nI saw the sample page and I want to talk about one for my business.\n\nMy business:\nMy current website, if any:\nBest time to call:\n')}
  document.addEventListener('DOMContentLoaded',function(){
    var b=document.body,trade=b.dataset.trade||'business',top=document.createElement('p');
    top.className='dm-top';top.textContent=b.dataset.top||(K.name?'Sample made by Drifted for '+K.name+'. The details are made up.':'Sample page made by Drifted. Not a real business.');b.prepend(top);
    var s=document.createElement('section');s.className='dm'+(O.ok?'':' dm-q');s.id='drifted';
    s.innerHTML='<div class="dm-in"><img class="dm-d" src="'+K.at+'brand/drifted-mark-light-transparent.svg" alt="Drifted" width="154" height="154"><div class="dm-a"><h2>'+(b.dataset.ask||'Want one of these with your name on the door?')+'</h2><p>We made this page to show '+trade+' what their own site could do. Yours is drawn from scratch around your work, your photos and your words.</p></div>'+
    '<div class="dm-b">'+(pr?'<p class="dm-p" data-spot="price"><b data-o="site_price"></b> for one long page</p>':'<i data-spot="price" hidden></i>')+(O.ok?'<ul><li>First look <span data-o="site_first"></span></li><li>Finished in <span data-o="site_days"></span> days</li><li data-o="site_changes"></li>'+(pr?'<li><span data-o="site_spots"></span> spots in this round</li>':'')+'</ul>':'')+(O.email_works?'<a class="dm-go" href="'+mail()+'">Email Drifted about mine</a>':'<p class="dm-go" style="cursor:default;transform:none">Want one? Just reply to our email.</p>')+'<p class="dm-s">'+(O.ok?(pr?'<span data-o="paid"></span>. <span data-o="not_included"></span>. ':'')+(O.social_price?'Social, <span data-o="social_price"></span> for <span data-o="social_videos"></span> videos and <span data-o="social_posts"></span> posts: <span data-o="social_term" class="lc"></span>.':''):O.email_works?O.email:'')+'</p></div>'+
    '<p class="dm-m">Pictures on this page: made, not shot. Your site uses your own.</p></div>';
    b.appendChild(s);K.fill(document);
    
    if(K.name){var fitN=function(){document.querySelectorAll('main>section:first-child [data-name]').forEach(function(e){var c=e.cloneNode();c.style.visibility='hidden';c.removeAttribute('id');c.textContent=e.dataset.name||'Your name';e.style.fontSize=e.style.maxWidth='';var mw=getComputedStyle(e).maxWidth;var r=e.getBoundingClientRect(),gs=getComputedStyle(e),lim=document.documentElement.clientWidth-r.left*2-parseFloat(gs.paddingLeft)+parseFloat(gs.paddingRight);if(r.left<innerWidth/3){e.closest('section').querySelectorAll('a,button').forEach(function(a){var q=a.getBoundingClientRect();if(q.width&&q.left>r.left+80&&q.top<r.top+Math.max(r.height,50)&&q.bottom>r.top)lim=Math.min(lim,q.left-r.left-14)});if(/px$/.test(mw))lim=Math.min(lim,parseFloat(mw));e.style.setProperty('max-width',lim+'px','important')}else if(/px$/.test(mw))e.style.maxWidth=mw;e.style.textWrap='balance';e.after(c);var h=c.offsetHeight;c.remove();for(var z=parseFloat(getComputedStyle(e).fontSize);z>12&&e.offsetHeight>h+2;z-=.5)e.style.fontSize=z+'px';if(e.offsetHeight>h+2)for(z=17;z>12&&(e.style.fontSize=z+'px',e.offsetHeight>z*2.7);z-=.5);})};
      fitN();if(document.fonts)document.fonts.ready.then(fitN);addEventListener('load',fitN);addEventListener('resize',fitN)}
    if(K.name)document.title=K.name+' · sample by Drifted';
  });
})();
