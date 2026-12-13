{
const D = window.PROJECT_DATA || {};
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduce) document.documentElement.classList.add('no-motion');

/* project order + presentation (content itself lives in project-data.js) */
const P = [
  {id:'project-neon', f:'08', name:'NEON', short:'부분 크롬 VFX, 배경 확장', fc:'#c49a6c', v:'neon-full', po:'neon-full.jpg', type:'개인 작업, 원본 MV 비공식 재해석',
   alt:{v:'neon-partial', po:'neon-partial.jpg', a:'부분 VFX 버전 보기', b:'배경 확장 버전 보기'}, sticker:['134.7만','인스타그램 릴스 조회'], tape:'134.7만 views'},
  {id:'project-baridegi', f:'07', name:'BARIDEGI', short:'풀 AI 뮤직비디오, 팀 리더', fc:'#dcc596', v:'baridegi', po:'baridegi.jpg', wide:1, type:'팀 프로젝트, 팀 리더, 풀 AI',
   attr:'팀원들과 함께 기획한 풀 AI 제작 프로젝트 · 팀 리더 박솔은', sticker:['Grand Award','Kling AI NextGen 2026'], tape:'Grand Award'},
  {id:'project-bad-habits', f:'06', name:'BAD HABITS', short:'배경 변환, 알파 매트', fc:'#d4b0a6', v:'bad-habits', po:'bad-habits.jpg', type:'개인 작업, 원본 MV 비공식 재해석'},
  {id:'project-cortis', f:'05', name:'REDRED', short:'Depth·Pose 퍼포먼스 변환', fc:'#aabdd0', v:'cortis', po:'cortis.jpg', type:'개인 작업, 원본 MV 비공식 재해석'},
  {id:'project-rose', f:'04', name:'NEW TRICK', short:'프롭·배경 변환, 리라이팅', fc:'#c49a6c', v:'rose', po:'rose.jpg', type:'개인 작업, 원본 MV 비공식 재해석'},
  {id:'project-dawn', f:'03', name:'DAWN DRIVING', short:'전시, 팀 프로젝트', fc:'#dcc596', v:'dawn-cinematic-preview', po:'dawn-cinematic.jpg', wide:1, type:'팀 프로젝트, 전시',
   alt:{v:'dawn-main-preview', po:'dawn-main.jpg', a:'메인 버전 보기', b:'시네마틱 버전 보기'}, attr:'박솔은 · 김도이 · :DBX의 협업 프로젝트', tape:'건국대 A&D홀 전시',
   proc:'크리에이티브 디렉션과 콘셉트·비주얼 개발, 레퍼런스 리서치, AI 환경 디자인·생성을 맡았습니다. 메인·릴스의 차량 디자인과 메인·시네마틱·릴스의 AI 모션 생성, 편집·컬러 그레이딩, 사운드 콘셉트 및 AI 효과음 제작을 담당했습니다. 전시 모션 콘텐츠와 전시·공간 연출, 에디토리얼·그래픽 디자인에도 참여했습니다.',
   extra:[['./media/dawn-cinematic.mp4','시네마틱 전체 영상'],['./media/dawn-main.mp4','메인 전체 영상']]},
  {id:'project-ive', f:'02', name:'LOOKS CAN KILL', short:'Line Art 기반 카툰 스타일화', fc:'#d4b0a6', v:'ive', po:'ive.jpg', type:'개인 작업, 원본 MV 비공식 재해석'},
  {id:'project-crash', f:'01', name:'CRASH', short:'엘리먼트 변형 합성', fc:'#aabdd0', v:'crash', po:'crash.jpg', type:'개인 작업, 원본 MV 비공식 재해석'},
];
const srcLabel = l => /YOUTUBE/i.test(l) ? '유튜브 전체 영상 보기' : l.replace(/INSTAGRAM REEL/i,'인스타그램 릴스') + (/YOUTUBE/i.test(l)?'':' 보기');

/* ---------- elevator index ---------- */
const floors = document.getElementById('floors');
floors.innerHTML = P.map(p => `<div class="fl">${p.tape?`<span class="tape">${p.tape}</span>`:''}<span class="fl-lab"><b>${p.name}</b><small>${p.short}</small></span><button class="fb" type="button" data-go="${p.id}" data-f="${p.f}" aria-label="${p.f}층 ${p.name} 폴더로 이동">${p.f}</button></div>`).join('')
  + `<div class="fl"><span class="fl-lab"><b>PROFILE</b><small>인사 파일, 연락처</small></span><button class="fb" type="button" data-go="about" data-f="G" aria-label="G층 프로필로 이동">G</button></div>`;

const led = document.getElementById('led'), now = document.getElementById('floor-now');
const doors = document.getElementById('doors'), doorFloor = document.getElementById('door-floor');
let moving = false;
floors.addEventListener('click', e => {
  const b = e.target.closest('.fb'); if (!b || moving) return;
  floors.querySelectorAll('.fb').forEach(x => x.classList.toggle('on', x === b));
  const f = b.dataset.f, target = document.getElementById(b.dataset.go);
  led.textContent = 'GOING TO ' + f; now.textContent = f; doorFloor.textContent = f;
  const go = () => scrollTo({top: target.getBoundingClientRect().top + scrollY - 120, behavior:'instant'});
  if (reduce) { go(); return; }
  moving = true; doors.classList.add('shut');
  setTimeout(() => { go(); setTimeout(() => { doors.classList.remove('shut'); moving = false; led.textContent = 'FLOOR ' + f; }, 260); }, 700);
});

/* ---------- folders ---------- */
const box = document.getElementById('folders');
box.innerHTML = P.map((p, i) => {
  const d = D[p.id]; if (!d) return '';
  const [artist, song] = d.title.includes(' / ') ? d.title.split(' / ') : ['', d.title];
  const imgs = d.images.slice(0, 5), n = imgs.length;
  const links = [[d.source, srcLabel(d.source_label)], ...(d.links||[]).map(([u,l]) => [u, srcLabel(l)]), ...(p.extra||[])];
  return `<section class="folder${p.wide?' wide':''}" id="${p.id}" style="--fc:${p.fc};--tabx:${5 + (i % 4) * 20}%">
  <div class="ftab">${p.f} ${p.name}</div>
  <div class="cover" aria-hidden="true"><span class="cv-no">Archive file no. ${p.f}</span><b>${p.name.toLowerCase()}</b><span class="cv-type">${p.type}</span></div>
  <div class="fbody">
    <div class="media">
      <div class="print"><svg class="pclip"><use href="#clip"/></svg>
        <video src="./media/${p.v}.mp4" poster="./media/${p.po}" muted loop playsinline preload="metadata" aria-label="${d.title} 영상"></video>
        ${p.sticker?`<div class="sticker"><b>${p.sticker[0]}</b><small>${p.sticker[1]}</small></div>`:''}
        <button class="snd" type="button">소리 켜고 보기</button>
      </div>
      ${p.alt?`<button class="alt" type="button">${p.alt.a}</button>`:''}
    </div>
    <article class="sheet">
      <div class="meta"><span>Archive file no. ${p.f}</span><span>${p.type}</span></div>
      ${artist?`<p class="artist">${artist}</p>`:''}<h2 class="title">${song}</h2>
      ${p.attr?`<p class="attr">${p.attr}</p>`:''}
      <h3>기획 의도</h3><p class="lead">${d.intent}</p>
      <h3>${p.proc?'박솔은의 제작 범위':'제작 방식'}</h3><p class="proc">${p.proc||d.process}</p>
      <h3>${d.tools_label||'사용 툴'}</h3><ul class="tools">${d.tools.split(' · ').map(t=>`<li>${t}</li>`).join('')}</ul>
      <p class="stamp">${d.result}</p>
      <div class="acts"><button class="note-btn" type="button" data-note="${p.id}">제작 노트 펼치기</button>${links.map(([u,l])=>`<a href="${u}" target="_blank" rel="noopener">${l}</a>`).join('')}</div>
    </article>
    <div class="pack">
      <div class="env-prints">${imgs.map(([file,cap],k)=>`<button class="pr" type="button" style="--k:${k};--n:${n}" data-note="${p.id}" aria-label="${cap} 사진 꺼내기"><img src="./media/${file}" alt="${cap}" loading="lazy"><span>${cap}</span></button>`).join('')}<div class="env-front"><span class="env-label">File no. ${p.f}, 사진 ${n}장</span></div></div>
      <p class="pack-hint">봉투 속 사진을 눌러 꺼내 보세요. 한 번 더 누르면 제작 노트가 열립니다.</p>
    </div>
  </div>
</section>`;
}).join('');

/* video: plays muted while visible, click for sound */
const vids = [...box.querySelectorAll('video')];
const vio = new IntersectionObserver(es => es.forEach(e => {
  const v = e.target;
  if (e.isIntersecting) v.play().catch(()=>{}); else { v.pause(); if (!v.muted) setSound(v, false); }
}), {threshold:.35});
vids.forEach(v => vio.observe(v));
function setSound(v, on) {
  if (on) vids.forEach(o => o !== v && !o.muted && setSound(o, false));
  v.muted = !on; if (on) { v.volume = 1; v.play().catch(()=>{}); }
  v.closest('.print').querySelector('.snd').textContent = on ? '소리 끄기' : '소리 켜고 보기';
}
box.addEventListener('click', e => {
  const print = e.target.closest('.print');
  if (print && (e.target.matches('video') || e.target.closest('.snd'))) { const v = print.querySelector('video'); setSound(v, v.muted); return; }
  const alt = e.target.closest('.alt');
  if (alt) {
    const p = P.find(x => x.id === alt.closest('.folder').id), v = alt.closest('.media').querySelector('video');
    const toB = v.getAttribute('src').includes(p.v + '.mp4');
    v.src = './media/' + (toB ? p.alt.v : p.v) + '.mp4'; v.poster = './media/' + (toB ? p.alt.po : p.po);
    alt.textContent = toB ? p.alt.b : p.alt.a; v.play().catch(()=>{}); return;
  }
  const pr = e.target.closest('.pr');
  if (pr && !pr.classList.contains('out')) { pr.parentNode.querySelectorAll('.pr').forEach(x => x.classList.toggle('out', x === pr)); return; }
  const nb = e.target.closest('[data-note]');
  if (nb) openNote(nb.dataset.note, nb);
});
document.addEventListener('click', e => { if (!e.target.closest('.env-prints')) document.querySelectorAll('.pr.out').forEach(x => x.classList.remove('out')); });

/* ---------- production notes ---------- */
const modal = document.getElementById('modal'), mbody = document.getElementById('modal-body');
let lastBtn = null;
function openNote(id, btn) {
  const d = D[id]; if (!d) return; lastBtn = btn;
  const p = P.find(x => x.id === id);
  const blk = (k, v) => `<div class="m-block"><b>${k}</b><p>${v}</p></div>`;
  const links = [[d.source, srcLabel(d.source_label)], ...(d.links||[]).map(([u,l]) => [u, srcLabel(l)]), ...(p.extra||[])];
  mbody.innerHTML = `<p class="m-kick">Production notes, archive file no. ${p.f}</p><h2 class="m-title">${d.title}</h2>`
    + blk('기획 의도', d.intent) + blk('제작 방식', d.process) + blk('담당 범위', d.role) + blk(d.tools_label || '사용 툴', d.tools) + blk('결과', d.result)
    + (d.credits ? `<div class="m-credits"><h3>팀 크레딧</h3>${d.credits.map(c => `<div><a href="${c.url}" target="_blank" rel="noopener">${c.name} ${c.handle}</a><p>${c.roles.join(', ')}</p></div>`).join('')}</div>` : '')
    + `<div class="m-links">${links.map(([u,l]) => `<a href="${u}" target="_blank" rel="noopener">${l}</a>`).join('')}</div>`
    + `<div class="m-gallery">${d.images.map(([f,c],k) => `<figure tabindex="0" style="--k:${k%2?1:-1}"><img src="./media/${f}" alt="${c}" loading="lazy"><figcaption>${c}</figcaption></figure>`).join('')}</div>`
    + `<p class="m-note">${d.note}</p>`;
  modal.hidden = false; document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => requestAnimationFrame(() => modal.classList.add('open')));
  modal.querySelector('.modal-x').focus({preventScroll:true});
  modal.querySelector('.modal-sheet').scrollTop = 0;
}
function closeNote() {
  modal.classList.remove('open'); document.body.style.overflow = '';
  setTimeout(() => { modal.hidden = true; }, reduce ? 0 : 450);
  lastBtn?.focus({preventScroll:true});
}
modal.addEventListener('click', e => {
  if (e.target.closest('[data-close]')) return closeNote();
  const fig = e.target.closest('figure'); if (fig) fig.classList.toggle('big');
});
modal.addEventListener('keydown', e => { const fig = e.target.closest('figure'); if (fig && e.key === 'Enter') fig.classList.toggle('big'); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeNote(); });

/* ---------- scroll: header + folder covers lift open ---------- */
const bar = document.getElementById('top-bar');
const covers = [...box.querySelectorAll('.folder')].map(f => [f, f.querySelector('.cover')]);
let tick = false;
function onScroll() {
  tick = false;
  bar.classList.toggle('solid', scrollY > innerHeight * .5);
  if (reduce) return;
  for (const [f, c] of covers) {
    const r = f.getBoundingClientRect();
    if (r.top > innerHeight * 1.2 || r.bottom < -200) continue;
    const o = Math.max(0, Math.min(1, (innerHeight * .92 - r.top) / (innerHeight * .5)));
    f.style.setProperty('--o', o.toFixed(3));
    c.style.visibility = o > .98 ? 'hidden' : '';
  }
}
addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, {passive:true});
addEventListener('resize', onScroll); onScroll();

/* ---------- ID badge swings with the pointer ---------- */
const swing = document.getElementById('swing');
if (swing && !reduce) {
  let a = 0, v = 0, lx = null, on = false, raf = 0;
  const step = () => { v += -a * .018; v *= .94; a += v; a = Math.max(-22, Math.min(22, a)); swing.style.rotate = a.toFixed(2) + 'deg'; raf = (on || Math.abs(v) > .01 || Math.abs(a) > .05) ? requestAnimationFrame(step) : 0; };
  const kick = n => { v += n; if (!raf) raf = requestAnimationFrame(step); };
  new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) kick(1.4); }).observe(swing);
  addEventListener('pointermove', e => { if (on && lx !== null) kick(Math.max(-1.2, Math.min(1.2, (e.clientX - lx) * .012))); lx = e.clientX; }, {passive:true});
  swing.addEventListener('pointerdown', () => kick(a > 0 ? -3 : 3));
}

/* ---------- start the desk drop once fonts are in ---------- */
const start = () => document.body.classList.add('ready');
(document.fonts?.ready || Promise.resolve()).then(start); setTimeout(start, 1200);
}
