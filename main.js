window.MVS_ZAP='https://script.google.com/macros/s/AKfycbz63tEEBrtVg5tFFqsMoTRMe0GVHtAJFCE_tKBpIw2N4Wd8wANlyrjzg5Khi68Lgi-I/exec';
const ITEMS = [
  { cat:'khoa-hoc', name:'Mỏ Vàng 1-1-1 · 21 ngày', desc:'Đóng gói kinh nghiệm thành sản phẩm số đầu tiên, 30–45 phút mỗi ngày.', price:'999.000đ', link:'khoa-hoc-mo-vang-so.html', btn:'Xem trang giới thiệu khoá', image:'khoa-1.jpg', icon:'⛏️', card:true },
  { cat:'khoa-hoc', name:'Notion Rebuild 7D', desc:'7 ngày thiết kế lại không gian Notion rối thành Bộ não thứ hai cho học tập, công việc và dự án cá nhân.', price:'699.000đ', link:'khoa-hoc-notion-rebuild-7d.html', btn:'Xem khoá học', image:'khoa-2.jpg', icon:'🧠', card:true },
  { cat:'khoa-hoc', name:'Khóa Notion cơ bản (tặng kèm khoá Mỏ Vàng)', desc:'Làm chủ hệ thống Notion cơ bản (quà tặng kèm khóa 1-1-1).', price:'Tặng kèm', link:'khoa-hoc-mo-vang-so.html', btn:'Xem chi tiết', image:'', icon:'🗂️', card:false },
  { cat:'dich-vu',  name:'Phản biện ý tưởng sản phẩm 1:1', icon:'💡', desc:'Chọn đúng ngách và tự tin kiểm chứng cùng Trúc Linh.', price:'', link:'#khao-sat', btn:'Đăng ký', image:'', card:true },
  { cat:'dich-vu',  name:'Live Clinic sửa bài (trong khoá Mỏ Vàng)', icon:'🎥', desc:'4 buổi Live sửa bài trực tiếp trên sản phẩm của bạn.', price:'', link:'khoa-hoc-mo-vang-so.html', btn:'Xem lộ trình', image:'', card:false },
  { cat:'san-pham', name:'Bộ 8 Workbook & Template (trong khoá Mỏ Vàng)', icon:'📒', desc:'Bản mẫu điền vào là ra sản phẩm.', price:'', link:'khoa-hoc-mo-vang-so.html', btn:'Xem chi tiết', image:'', card:true },
  { cat:'lien-he', name:'Zalo: 0377 972 337', link:'https://zalo.me/0377972337' },
  { cat:'lien-he', name:'Facebook: Trúc Linh', link:'https://www.facebook.com/linh.mach.96' },
  { cat:'lien-he', name:'Email: truclinhldxh.96@gmail.com', link:'mailto:truclinhldxh.96@gmail.com' },
  { cat:'kien-thuc', name:'Bài viết chia sẻ', link:'#kien-thuc' },
  { cat:'kien-thuc', name:'Học viên nói gì', link:'#cam-nhan' },
  { cat:'kien-thuc', name:'Câu hỏi thường gặp', link:'#faq' },
];
const POSTS = [
  { id:'30-phut-moi-toi', date:'05/11/2026', tag:'Chia sẻ', title:'30 phút mỗi tối sau khi con ngủ',
    excerpt:'Vì sao mình chọn bắt đầu bằng một khoảng thời gian nhỏ thay vì đợi có thật nhiều thời gian.',
    content:`Ban ngày mình đi làm văn phòng. Tối, sau khi con ngủ, mình dành 30 phút cho một điều của riêng mình.
## Vì sao là 30 phút?
Vì 30 phút thì ai cũng có thể giữ được, kể cả khi một ngày rất mệt.
- Đủ ngắn để không bỏ cuộc
- Đủ đều để thấy mình tiến lên mỗi ngày
- Đủ riêng để nhớ mình là ai ngoài vai trò mẹ và nhân viên
> Không cần bắt đầu thật lớn. Chỉ cần bắt đầu và đừng dừng lại.
Đây là bài viết mẫu — chị mở file, sửa hoặc xoá khối này rồi viết bài thật của mình nhé.` },
  { id:'5-o-von-song', date:'01/11/2026', tag:'Kinh nghiệm', title:'5 ô vốn sống: nhìn lại những gì mình đã đi qua',
    excerpt:'6 năm làm sales, những lần hướng dẫn người khác, những lời khen, những khó khăn — tất cả đều là vốn.',
    content:`Mọi thứ bắt đầu thay đổi khi mình dừng lại và nhìn lại chính những gì mình đã sống qua.
## Mình không bắt đầu từ số 0
6 năm làm sales, những lần hướng dẫn người khác sắp xếp lại công việc, những lời khen, những khó khăn đã đi qua — tất cả đều nằm trong 5 ô vốn sống.
> Bạn có nhiều thứ để chia sẻ hơn bạn nghĩ.
Đây là bài viết mẫu — chị thay bằng nội dung thật của mình nhé.` },
];

// SẢN PHẨM (trang Cửa hàng)
(function(){
  const grid=document.getElementById('prodGrid'); if(!grid) return;
  const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const ext=u=>/^https?:/.test(u)?' target="_blank" rel="noopener"':'';
  const tags={'khoa-hoc':'Khoá học','dich-vu':'Dịch vụ','san-pham':'Sản phẩm'};
  const cards=ITEMS.filter(i=>i.card);
  grid.innerHTML=cards.map((i,n)=>'<a class="wcard" href="'+esc(i.link||'dang-ky.html#khao-sat')+'"'+ext(i.link)+'><div class="wthumb t'+(n%3)+'">'+
    (i.image?'<img src="'+esc(i.image)+'" alt="'+esc(i.name)+'"/>':'<span>'+esc(i.icon||'✦')+'</span>')+
    '<span class="wchip">'+esc(tags[i.cat]||'')+'</span></div><div class="wbody"><h3>'+esc(i.name)+'</h3><p>'+esc(i.desc)+'</p>'+
    '<div class="wfoot"><span class="wprice">'+esc(i.price||i.btn||'Xem thêm')+'</span><span class="warrow" aria-hidden="true">↗</span></div></div></a>').join('');
})();

// BÀI VIẾT
(function(){
  const grid=document.getElementById('postGrid'), sec=document.getElementById('kien-thuc'); if(!grid) return;
  if(!POSTS.length){ sec.style.display='none'; return; }
  const E=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const inline=t=>E(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
  function md(txt){
    const out=[]; let ul=false;
    String(txt||'').split('\n').forEach(raw=>{
      const l=raw.trim();
      if(l.startsWith('- ')){ if(!ul){out.push('<ul>');ul=true;} out.push('<li>'+inline(l.slice(2))+'</li>'); return; }
      if(ul){out.push('</ul>');ul=false;}
      if(!l) return;
      const im=l.match(/^!\[[^\]]*\]\((https?:[^)\s]+|data:[^)\s]+)\)$/);
      if(im) out.push('<img src="'+E(im[1])+'" alt="">');
      else if(l.startsWith('## ')) out.push('<h3>'+inline(l.slice(3))+'</h3>');
      else if(l.startsWith('> ')) out.push('<blockquote>'+inline(l.slice(2))+'</blockquote>');
      else out.push('<p>'+inline(l)+'</p>');
    });
    if(ul) out.push('</ul>'); return out.join('');
  }
  grid.innerHTML=POSTS.map(x=>{
    const ext=x.link&&!x.content;
    return '<a class="pcard" href="'+(ext?E(x.link):'#bai-'+E(x.id))+'" data-id="'+E(x.id)+'"'+(ext?' target="_blank" rel="noopener"':'')+'>'+
      (x.image?'<div class="pimg" style="background-image:url(\''+E(x.image)+'\')"></div>':'')+
      '<div class="pbody"><div class="pmeta">'+(x.tag?'<span class="ptag">'+E(x.tag)+'</span>':'')+'<span>'+E(x.date)+'</span></div>'+
      '<h3>'+E(x.title)+'</h3><p>'+E(x.excerpt)+'</p><span class="pmore">Đọc bài viết →</span></div></a>';
  }).join('');
  const R=document.getElementById('reader');
  function open(id,push){
    const x=POSTS.find(p=>p.id===id); if(!x||!x.content) return;
    document.getElementById('rMeta').innerHTML=(x.tag?'<span class="ptag">'+E(x.tag)+'</span>':'')+'<span>'+E(x.date)+'</span>';
    document.getElementById('rTitle').textContent=x.title;
    document.getElementById('rCover').innerHTML=x.image?'<img class="reader-cover" src="'+E(x.image)+'" alt="">':'';
    document.getElementById('rBody').innerHTML=md(x.content);
    R.classList.add('open'); R.setAttribute('aria-hidden','false'); R.scrollTop=0; document.body.style.overflow='hidden';
    if(push) history.replaceState(null,'','#bai-'+id);
  }
  function close(){ R.classList.remove('open'); R.setAttribute('aria-hidden','true'); document.body.style.overflow=''; if(location.hash.startsWith('#bai-')) history.replaceState(null,'',location.pathname+location.search+'#kien-thuc'); }
  grid.addEventListener('click',e=>{ const a=e.target.closest('.pcard'); if(!a||a.target==='_blank') return; if(a.getAttribute('target')==='_blank') return; e.preventDefault(); e.stopPropagation(); open(a.dataset.id,true); });
  document.getElementById('readerX').onclick=close;
  R.addEventListener('click',e=>{ if(e.target===R) close(); });
  var rc=document.getElementById('rCta'); if(rc) rc.addEventListener('click',()=>{ close(); });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') close(); });
  function fromHash(){ if(location.hash.startsWith('#bai-')) open(decodeURIComponent(location.hash.slice(5)),false); }
  window.addEventListener('hashchange',fromHash); fromHash();
})();


// NAVBAR
(function(){
  const nav=document.getElementById('navbar'), t=document.getElementById('navToggle');
  if(t) t.addEventListener('click',()=>nav.classList.toggle('menu-open'));
})();
// FAQ
function toggleFaq(el){ el.parentElement.classList.toggle('open'); }
// THÔNG BÁO GỬI XONG
(function(){
  var q=location.search;
  if(q.includes('khaosat=1')){ var f=document.getElementById('surveyForm'),ok=document.getElementById('surveyOk'); if(f&&ok){f.style.display='none';ok.style.display='block';setTimeout(function(){document.getElementById('khao-sat').scrollIntoView({behavior:'smooth'});},300);} }
  if(q.includes('dangky=1')){ var ok2=document.getElementById('nlOk'); var nf=document.getElementById('nlForm'); if(ok2){ if(nf) nf.style.display='none'; ok2.style.display='block'; } }
})();
// CUỘN MƯỢT
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',function(e){
    const h=this.getAttribute('href'); if(h==='#') return;
    const t=document.querySelector(h);
    if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth'});}
  });
});

// GỬI FORM QUA NETLIFY: gửi xong mới báo thành công, lỗi thì nhắc khách nhắn Zalo
function emailOk(m){m=String(m||'').trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m))return false;var d=m.split('@')[1].toLowerCase();if(/^gmail\./.test(d)&&d!=='gmail.com')return false;return ['gmai.com','gmial.com','gmil.com','gmal.com','gmaill.com','gnail.com','gamil.com'].indexOf(d)<0}
document.querySelectorAll('form[name]').forEach(f => {
  f.addEventListener('submit', async e => {
    e.preventDefault();
    const b = f.querySelector('[type="submit"]'), t = b.textContent;
    b.disabled = true; b.textContent = 'Đang gửi...';
    try {
      const body = new URLSearchParams(new FormData(f)).toString();
      const zap = f.dataset.zap;
      const tel = (new FormData(f).get('zalo_sdt') || '').toString().replace(/[\s.\-]/g, '');
      if (!/^0\d{9,10}$/.test(tel)) { throw new Error('bad phone'); }
      const em = (new FormData(f).get('email') || '').toString().trim();
      if (em && !emailOk(em)) { throw new Error('bad email'); }
      let ok = false;
      if (zap) { try { await fetch(zap, { method:'POST', mode:'no-cors', headers:{'Content-Type':'application/x-www-form-urlencoded'}, body: body, keepalive:true }); ok = true; } catch (_) {} }
      try { const r = await fetch('/', { method:'POST', headers:{'Content-Type':'application/x-www-form-urlencoded'}, body: body }); if (r.ok) ok = true; } catch (_) {}
      if (!ok) throw new Error('send failed');
      if (f.dataset.inline) { b.disabled = false; b.textContent = t; f.dispatchEvent(new CustomEvent('sent')); return; }
      location.href = f.dataset.thanks || (location.pathname + (f.dataset.next || '?submitted=1'));
    } catch (err) {
      b.disabled = false; b.textContent = t;
      alert(err && err.message === 'bad phone' ? 'Số điện thoại chưa đúng (10–11 số, bắt đầu bằng 0). Bạn kiểm tra lại giúp Linh nhé.' : err && err.message === 'bad email' ? 'Email chưa đúng, bạn kiểm tra lại giúp Linh nhé (ví dụ: ten@gmail.com).' : 'Chưa gửi được thông tin. Bạn thử lại giúp Linh, hoặc nhắn Zalo 0377 972 337 nhé!');
    }
  });
});

(function(){var h=document.getElementById('navbar');if(!h)return;function s(){h.classList.toggle('scrolled',window.scrollY>40)}s();window.addEventListener('scroll',s,{passive:true})})();
/* ===== TRANG CHỦ: blog mới nhất + quà tặng ===== */
(function(){
  var E=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
  var box=document.getElementById('hBlog');
  if(box && typeof POSTS!=='undefined'){
    var P=POSTS.slice(); 
    if(!P.length){ box.style.display='none'; }
    else{
      var f=P[0], rest=P.slice(1,4);
      var fh=f.link&&!f.content?E(f.link):'blog.html#bai-'+E(f.id);
      var html='<a class="h-feat" href="'+fh+'"'+(f.link&&!f.content?' target="_blank" rel="noopener"':'')+'><div class="h-feat-img" style="background-image:url(\''+(f.image?E(f.image):'linh-tau.jpg')+'\')"></div><div class="h-feat-txt"><div class="h-meta">'+(f.tag?E(f.tag)+' · ':'')+E(f.date)+'</div><h3>'+E(f.title)+'</h3><p>'+E(f.excerpt)+'</p><span class="h-more">Đọc tiếp →</span></div></a><div class="h-list">';
      var FB=['linh-hoa.jpg','linh-cua-go.jpg','linh-non.jpg'];html+=rest.map(function(x,i){var ext=x.link&&!x.content;return '<a class="h-item" href="'+(ext?E(x.link):'blog.html#bai-'+E(x.id))+'"'+(ext?' target="_blank" rel="noopener"':'')+'><div class="h-thumb" style="background-image:url(\''+(x.image?E(x.image):FB[i%3])+'\')"></div><div class="h-meta">'+(x.tag?E(x.tag)+' · ':'')+E(x.date)+'</div><h3>'+E(x.title)+'</h3><span class="h-more">Đọc tiếp →</span></a>'}).join('');
      for(var q=rest.length;q<2;q++) html+='<a class="h-item" href="blog.html"><div class="h-thumb" style="background-image:url(\''+FB[q%3]+'\')"></div><div class="h-meta">Sắp có</div><h3>Bài viết mới đang được Linh chuẩn bị</h3><span class="h-more">Đọc tiếp →</span></a>';
      html+='<a class="h-all" href="blog.html">Xem tất cả bài viết →</a></div>';
      box.innerHTML=html;
    }
  }
  var m=document.getElementById('giftModal'); if(!m) return;
  var ttl=document.getElementById('gmTitle'), gi=document.getElementById('gmItem'), fm=document.getElementById('giftForm'), ok=document.getElementById('gmOk'), last=null;
  function openM(name,btn){ last=btn; ttl.textContent=name; gi.value=name; fm.style.display=''; ok.style.display='none'; m.classList.add('open'); m.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; setTimeout(function(){var i=fm.querySelector('input[name=ho_ten]'); i&&i.focus();},50); }
  function closeM(){ m.classList.remove('open'); m.setAttribute('aria-hidden','true'); document.body.style.overflow=''; if(last) last.focus(); }
  document.querySelectorAll('[data-gift]').forEach(function(b){ b.addEventListener('click',function(){openM(b.getAttribute('data-gift'),b)}); });
  m.addEventListener('click',function(e){ if(e.target===m||e.target.closest('[data-gm-close]')) closeM(); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&m.classList.contains('open')) closeM(); });
  fm.addEventListener('sent',function(){ fm.style.display='none'; ok.style.display='block'; });
})();

(function(){
  var m=document.getElementById('buyModal'); if(!m) return;
  var ttl=document.getElementById('byTitle'), it=document.getElementById('byItem'), fm=document.getElementById('buyForm'), ok=document.getElementById('byOk'), last=null;
  function op(n,b){last=b;ttl.textContent=n;it.value=n;fm.style.display='';ok.style.display='none';m.classList.add('open');m.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';setTimeout(function(){var i=fm.querySelector('input[name=ho_ten]');i&&i.focus()},50)}
  function cl(){m.classList.remove('open');m.setAttribute('aria-hidden','true');document.body.style.overflow='';if(last)last.focus()}
  document.querySelectorAll('[data-buy]').forEach(function(b){b.addEventListener('click',function(){op(b.getAttribute('data-buy'),b)})});
  m.addEventListener('click',function(e){if(e.target===m||e.target.closest('[data-by-close]'))cl()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('open'))cl()});
  fm.addEventListener('sent',function(){fm.style.display='none';ok.style.display='block'});
})();

/* ===== SHOP: giỏ hàng ===== */
(function(){
  var g=document.getElementById('hmGrid'); if(!g) return;
  var API=window.MVS_ZAP||'', KEY='mvs_cart', cart={};
  var $=function(i){return document.getElementById(i)};
  var P={}; g.querySelectorAll('.hm-card').forEach(function(c){P[c.dataset.id]={name:c.dataset.name,price:+c.dataset.price}});
  try{var s=JSON.parse(localStorage.getItem(KEY)||'{}'); for(var k in s){ if(P[k]&&s[k]>0) cart[k]=Math.min(20,+s[k]) }}catch(e){}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(cart))}catch(e){}}
  function vnd(n){return n.toLocaleString('vi-VN')+'đ'}
  function count(){var n=0;for(var k in cart)n+=cart[k];return n}
  var drawer=$('cart'), ov=$('cartOv'), last=null;
  function draw(){
    $('cartN').textContent=count();
    var L=$('cartList'); L.textContent=''; var tot=0, any=false;
    Object.keys(cart).forEach(function(k){
      any=true; var p=P[k], q=cart[k]; tot+=p.price*q;
      var row=document.createElement('div'); row.className='ci';
      var nm=document.createElement('div'); nm.className='ci-n'; nm.textContent=p.name;
      var pr=document.createElement('div'); pr.className='ci-p'; pr.textContent=vnd(p.price*q);
      var ctl=document.createElement('div'); ctl.className='ci-c';
      function b(t,l,f){var x=document.createElement('button'); x.type='button'; x.textContent=t; x.setAttribute('aria-label',l); x.onclick=f; return x}
      var qv=document.createElement('span'); qv.textContent=q;
      ctl.appendChild(b('−','Giảm',function(){ if(cart[k]>1) cart[k]--; else delete cart[k]; save(); draw() }));
      ctl.appendChild(qv);
      ctl.appendChild(b('+','Tăng',function(){ if(cart[k]<20) cart[k]++; save(); draw() }));
      ctl.appendChild(b('Xoá','Xoá khỏi giỏ',function(){ delete cart[k]; save(); draw() }));
      row.appendChild(nm); row.appendChild(pr); row.appendChild(ctl); L.appendChild(row);
    });
    if(!any){ var e=document.createElement('p'); e.className='note-s'; e.textContent='Giỏ hàng đang trống. Bạn chọn sản phẩm và bấm “Thêm vào giỏ” nhé.'; L.appendChild(e) }
    $('cartTot').textContent=vnd(tot);
    $('orderGo').disabled=!any;
  }
  function open(){ last=document.activeElement; $('cartBody').style.display=''; $('cartOk').style.display='none'; drawer.classList.add('open'); ov.classList.add('open'); drawer.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; $('cartX').focus() }
  function close(){ drawer.classList.remove('open'); ov.classList.remove('open'); drawer.setAttribute('aria-hidden','true'); document.body.style.overflow=''; if(last&&last.focus) last.focus() }
  g.querySelectorAll('[data-add]').forEach(function(btn){ btn.addEventListener('click',function(){
    var id=btn.closest('.hm-card').dataset.id; cart[id]=Math.min(20,(cart[id]||0)+1); save(); draw();
    var t=btn.innerHTML; btn.textContent='Đã thêm vào giỏ ✓'; setTimeout(function(){btn.innerHTML=t},1200);
    var f=$('cartBtn'); f.classList.add('bump'); setTimeout(function(){f.classList.remove('bump')},400);
  })});
  $('cartBtn').onclick=open; $('cartX').onclick=close; ov.onclick=close; $('okClose').onclick=close;
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&drawer.classList.contains('open')) close() });
  $('orderForm').addEventListener('submit',function(e){
    e.preventDefault(); var f=e.target, err=$('cartErr'); err.textContent='';
    var items=Object.keys(cart).map(function(k){return {id:k,qty:cart[k]}});
    if(!items.length){ err.textContent='Giỏ hàng đang trống.'; return }
    var d={ho_ten:f.ho_ten.value.trim(), sdt:f.sdt.value.trim(), dia_chi:f.dia_chi.value.trim(), ghi_chu:f.ghi_chu.value.trim(), trang_web:f.trang_web.value, items:items};
    if(d.ho_ten.length<2){ err.textContent='Bạn ghi giúp mình họ tên nhé.'; f.ho_ten.focus(); return }
    if(!/^0\d{9}$/.test(d.sdt.replace(/[\s.\-()]/g,''))){ err.textContent='Số điện thoại cần 10 số, bắt đầu bằng 0.'; f.sdt.focus(); return }
    if(d.dia_chi.length<10){ err.textContent='Bạn ghi địa chỉ đầy đủ giúp mình nhé (số nhà, đường, phường/xã, quận/huyện, tỉnh/thành).'; f.dia_chi.focus(); return }
    var b=$('orderGo'), t=b.textContent; b.disabled=true; b.textContent='Đang gửi…';
    var ctl=new AbortController(), to=setTimeout(function(){ctl.abort()},20000);
    var body=new URLSearchParams({loai:'donhandmade',ho_ten:d.ho_ten,sdt:d.sdt,dia_chi:d.dia_chi,ghi_chu:d.ghi_chu,trang_web:d.trang_web,items:items.map(function(i){return i.id+':'+i.qty}).join(',')});
    fetch(API,{method:'POST',body:body,signal:ctl.signal})
      .then(function(r){return r.json().catch(function(){return {ok:false}}).then(function(j){return {s:r.status,j:j}})})
      .then(function(x){
        clearTimeout(to); b.disabled=false; b.textContent=t;
        if(x.j&&x.j.ok){ cart={}; save(); draw(); f.reset(); $('okMa').textContent=x.j.ma||''; $('cartBody').style.display='none'; $('cartOk').style.display='block' }
        else { err.textContent=(x.j&&x.j.thong_bao)||'Chưa gửi được đơn lúc này. Bạn thử lại hoặc nhắn Zalo cho Linh nhé.' }
      })
      .catch(function(){ clearTimeout(to); b.disabled=false; b.textContent=t; err.textContent='Chưa kết nối được để gửi đơn. Bạn thử lại sau ít phút hoặc nhắn Zalo cho Linh (0377 972 337) nhé.' });
  });
  draw();
})();
