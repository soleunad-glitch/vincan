{
const D = window.PROJECT_DATA || {};
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const narrow = () => innerWidth <= 980;

/* order follows the JYP AI Content Creator brief; text lives in project-data.js */
const PW = 'Personal Work, 원본 MV 비공식 재해석';
const P = [
  {id:'project-neon', f:'08', name:'NEON', short:'부분 크롬 VFX', v:'neon-full', po:'neon-full.jpg', type:PW,
   alt:{v:'neon-partial', po:'neon-partial.jpg', a:'부분 VFX 버전 보기', b:'배경 확장 버전 보기'}, cap:true},
  {id:'project-baridegi', f:'07', name:'BARIDEGI', short:'풀 AI 뮤직비디오', v:'baridegi', po:'baridegi.jpg', wide:1, type:'Team Project, 팀 리더 박솔은',
   attr:'팀원들과 함께 기획한 풀 AI 제작 프로젝트 · 팀 리더 박솔은', stamp:['baridegi-poster.webp','GRAND AWARD 2026']},
  {id:'project-bad-habits', f:'06', name:'BAD HABITS', short:'배경 변환, 알파 매트', v:'bad-habits', po:'bad-habits.jpg', type:PW},
  {id:'project-cortis', f:'05', name:'REDRED', short:'Depth·Pose 안무 변환', v:'cortis', po:'cortis.jpg', type:PW},
  {id:'project-rose', f:'04', name:'NEW TRICK', short:'프롭·배경 변환', v:'rose', po:'rose.jpg', type:PW},
  {id:'project-dawn', f:'03', name:'DAWN DRIVING', short:'전시, 크리에이티브 디렉션', v:'dawn-cinematic-preview', po:'dawn-cinematic.jpg', wide:1, type:'Team Project, 전시',
   alt:{v:'dawn-main-preview', po:'dawn-main.jpg', a:'메인 버전 보기', b:'시네마틱 버전 보기'}, attr:'박솔은 · 김도이 · :DBX의 협업 프로젝트',
   proc:'크리에이티브 디렉션과 콘셉트·비주얼 개발, 레퍼런스 리서치, AI 환경 디자인·생성을 맡았습니다. 메인·릴스의 차량 디자인과 메인·시네마틱·릴스의 AI 모션 생성, 편집·컬러 그레이딩, 사운드 콘셉트와 AI 효과음을 담당했고, 전시 모션 콘텐츠와 공간 연출, 에디토리얼·그래픽 디자인에도 참여했습니다.',
   extra:[['./media/dawn-cinematic.mp4','시네마틱 전체 영상'],['./media/dawn-main.mp4','메인 전체 영상']]},
  {id:'project-ive', f:'02', name:'LOOKS CAN KILL', short:'Line Art 스타일화', v:'ive', po:'ive.jpg', type:PW},
  {id:'project-crash', f:'01', name:'CRASH', short:'엘리먼트 변형 합성', v:'crash', po:'crash.jpg', type:PW},
];
const srcLabel = l => /YOUTUBE/i.test(l) ? '유튜브 전체 영상' : l.replace(/INSTAGRAM REEL/i, '인스타그램 릴스');
const linksOf = (d, p) => [[d.source, srcLabel(d.source_label)], ...(d.links || []).map(([u, l]) => [u, srcLabel(l)]), ...(p.extra || [])];
const cross = '<svg class="x x1"><use href="#cross"/></svg><svg class="x x2"><use href="#cross"/></svg><svg class="x x3"><use href="#cross"/></svg><svg class="x x4"><use href="#cross"/></svg>';

/* ---------- contents list (hero) + elevator ---------- */
document.getElementById('contents').innerHTML = P.map(p =>
  `<li><a href="#${p.id}" data-go="${p.id}" data-f="${p.f}"><span>${p.f}</span><b>${p.name}<small>${p.short}</small></b><em>→</em></a></li>`).join('');
const floors = document.getElementById('floors');
floors.innerHTML = P.map(p => `<div class="fl"><button class="fb" type="button" data-go="${p.id}" data-f="${p.f}" aria-label="${p.f}층 ${p.name} 앨범으로 이동"><span>${p.f}</span></button><span class="fl-lab"><b>${p.name}</b><small>${p.short}</small></span></div>`).join('')
  + `<div class="fl"><button class="fb" type="button" data-go="about" data-f="G" aria-label="G층 프로필로 이동"><span>G</span></button><span class="fl-lab"><b>PROFILE</b><small>이력, 연락처</small></span></div>`;

const led = document.getElementById('led'), now = document.getElementById('floor-now');
const doors = document.getElementById('doors'), doorFloor = document.getElementById('door-floor');
let moving = false;
function travel(id, f, btn) {
  if (moving) return;
  const target = document.getElementById(id); if (!target) return;
  floors.querySelectorAll('.fb').forEach(x => x.classList.toggle('on', x.dataset.go === id));
  led.textContent = 'GOING TO ' + f; now.textContent = f; doorFloor.textContent = f;
  const go = () => { scrollTo({top: target.getBoundingClientRect().top + scrollY - 70, behavior: 'instant'}); onScroll(); };
  if (reduce) return go();
  moving = true; doors.classList.add('shut');
  setTimeout(() => { go(); setTimeout(() => { doors.classList.remove('shut'); moving = false; led.textContent = 'FLOOR ' + f; }, 280); }, 760);
}
document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]'); if (!g) return;
  e.preventDefault(); travel(g.dataset.go, g.dataset.f, g);
});

/* ---------- project spreads ---------- */
const box = document.getElementById('spreads');
box.innerHTML = P.map(p => {
  const d = D[p.id]; if (!d) return '';
  const [artist, song] = d.title.includes(' / ') ? d.title.split(' / ') : ['', d.title];
  const imgs = d.images.slice(0, 5);
  const sticker = p.cap ? `<div class="vsticker"><img src="./media/tex/bottlecap.webp" alt=""><span><b>200만</b>NEON VIEWS</span></div>`
    : p.stamp ? `<div class="stamp-st"><img src="./media/${p.stamp[0]}" alt=""><span>${p.stamp[1]}</span></div>` : '';
  return `<section class="spread${p.wide ? ' wide' : ''}" id="${p.id}">
  <p class="room"><span><b>FLOOR ${p.f}</b> / ROOM ${p.name}</span><span>${p.type}</span></p>
  <div class="binder">
    <div class="leaf">
      <span class="idx-tab">${p.f}</span>
      <div class="page sleeve lpage"><div class="sheet grid-sheet">
        <div class="vframe">${cross}${sticker}
          <video src="./media/${p.v}.mp4" poster="./media/${p.po}" muted loop playsinline preload="metadata" aria-label="${d.title} 영상"></video>
        </div>
        <div class="vhint"><button class="snd" type="button">▶ 클릭하면 소리와 함께 재생</button>${p.alt ? `<button class="alt" type="button">${p.alt.a}</button>` : ''}</div>
        ${p.wide ? `<div class="strip" style="--n:${Math.min(3, d.images.length)}">${d.images.slice(0, 3).map(([f, c]) => `<button class="strip-f" type="button" data-note="${p.id}" aria-label="${c} 제작 노트 열기"><img src="./media/${f}" alt="${c}" loading="lazy"><span>${c}</span></button>`).join('')}</div>` : ''}
      </div></div>
      <div class="leaf-back" aria-hidden="true"><b>VINCAN<br>ARCHIVE</b><span>FLOOR ${p.f} — ${p.name}</span></div>
    </div>
    <div class="spine" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    <div class="page sleeve rpage"><div class="sheet white-sheet">
      <div class="txt">
        <div class="meta"><span>ARCHIVE FILE / FLOOR ${p.f}</span><span>VINCAN 2026</span></div>
        <p class="pw">${p.type}</p>
        ${artist ? `<p class="artist">${artist}</p>` : '<p class="artist">&nbsp;</p>'}<h2 class="title">${song}</h2>
        ${p.attr ? `<p class="attr">${p.attr}</p>` : ''}
        <h3>기획 의도</h3><p class="lead">${d.intent}</p>
        <h3>${p.proc ? '박솔은의 제작 범위' : '제작 방식'}</h3><p class="proc">${p.proc || d.process}</p>
        <h3>${(d.tools_label || '사용 툴')}</h3><ul class="tools">${d.tools.split(' · ').map(t => `<li>${t}</li>`).join('')}</ul>
        <p class="result">${d.result}</p>
        <div class="acts"><button class="note-btn" type="button" data-note="${p.id}">제작 노트 자세히 보기</button>${linksOf(d, p).map(([u, l]) => `<a href="${u}" target="_blank" rel="noopener">${l} ↗</a>`).join('')}</div>
        <svg class="arrow" aria-hidden="true"><use href="#arrow"/></svg>
      </div>
      <div class="pockets">${imgs.map(([file, cap]) => `<button class="pk" type="button" data-note="${p.id}" aria-label="${cap} 사진 꺼내기"><span class="pk-sl"><img src="./media/${file}" alt="${cap}" loading="lazy"></span><span class="pk-cap">${cap}</span></button>`).join('')}</div>
    </div></div>
  </div>
</section>`;
}).join('');

/* video: plays muted while in view, click for sound */
const vids = [...box.querySelectorAll('video')];
const vio = new IntersectionObserver(es => es.forEach(e => {
  const v = e.target;
  if (e.isIntersecting) v.play().catch(() => {}); else { v.pause(); if (!v.muted) setSound(v, false); }
}), {threshold: .3});
vids.forEach(v => vio.observe(v));
function setSound(v, on) {
  if (on) vids.forEach(o => o !== v && !o.muted && setSound(o, false));
  v.muted = !on;
  if (on) { v.volume = 1; v.currentTime = 0; v.play().catch(() => {}); }
  const b = v.closest('.sheet').querySelector('.snd');
  b.textContent = on ? '■ 소리 끄기' : '▶ 클릭하면 소리와 함께 재생'; b.classList.toggle('on', on);
}
box.addEventListener('click', e => {
  const sheet = e.target.closest('.lpage .sheet');
  if (sheet && (e.target.matches('video') || e.target.closest('.snd'))) { const v = sheet.querySelector('video'); setSound(v, v.muted); return; }
  const alt = e.target.closest('.alt');
  if (alt) {
    const p = P.find(x => x.id === alt.closest('.spread').id), v = alt.closest('.sheet').querySelector('video');
    const toB = v.getAttribute('src').includes(p.v + '.mp4');
    v.src = './media/' + (toB ? p.alt.v : p.v) + '.mp4'; v.poster = './media/' + (toB ? p.alt.po : p.po);
    alt.textContent = toB ? p.alt.b : p.alt.a; v.play().catch(() => {}); return;
  }
  const pk = e.target.closest('.pk');
  if (pk && !pk.classList.contains('out')) { pk.parentNode.querySelectorAll('.pk').forEach(x => x.classList.toggle('out', x === pk)); return; }
  const nb = e.target.closest('[data-note]');
  if (nb) openNote(nb.dataset.note, nb);
});
document.addEventListener('click', e => { if (!e.target.closest('.pockets')) document.querySelectorAll('.pk.out').forEach(x => x.classList.remove('out')); });

/* ---------- production notes ---------- */
const modal = document.getElementById('modal'), mbody = document.getElementById('modal-body');
let lastBtn = null;
function openNote(id, btn) {
  const d = D[id], p = P.find(x => x.id === id); if (!d) return; lastBtn = btn;
  const blk = (k, v) => `<div class="m-block"><b>${k}</b><p>${v}</p></div>`;
  mbody.innerHTML = `<p class="m-kick">PRODUCTION NOTES / FLOOR ${p.f}</p><h2 class="m-title">${d.title}</h2>`
    + blk('기획 의도', d.intent) + blk('제작 방식', d.process) + blk('담당 범위', d.role) + blk(d.tools_label || '사용 툴', d.tools) + blk('결과', d.result)
    + (d.credits ? `<div class="m-credits"><h3>TEAM CREDITS</h3>${d.credits.map(c => `<div><a href="${c.url}" target="_blank" rel="noopener">${c.name} ${c.handle}</a><p>${c.roles.join(', ')}</p></div>`).join('')}</div>` : '')
    + `<div class="m-links">${linksOf(d, p).map(([u, l]) => `<a href="${u}" target="_blank" rel="noopener">${l} ↗</a>`).join('')}</div>`
    + `<div class="m-gallery">${d.images.map(([f, c]) => `<figure tabindex="0"><img src="./media/${f}" alt="${c}" loading="lazy"><figcaption>${c}</figcaption></figure>`).join('')}</div>`
    + `<p class="m-note">${d.note}</p>`;
  modal.hidden = false; document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => requestAnimationFrame(() => modal.classList.add('open')));
  modal.querySelector('.modal-sheet').scrollTop = 0;
  modal.querySelector('.modal-x').focus({preventScroll: true});
}
function closeNote() {
  modal.classList.remove('open'); document.body.style.overflow = '';
  setTimeout(() => { modal.hidden = true; }, reduce ? 0 : 450);
  lastBtn?.focus({preventScroll: true});
}
modal.addEventListener('click', e => {
  if (e.target.closest('[data-close]')) return closeNote();
  const fig = e.target.closest('figure'); if (fig) fig.classList.toggle('big');
});
modal.addEventListener('keydown', e => { const fig = e.target.closest('figure'); if (fig && e.key === 'Enter') fig.classList.toggle('big'); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeNote(); });

/* ---------- scroll: header + albums open left/right ---------- */
const bar = document.getElementById('top-bar');
const spreads = [...box.querySelectorAll('.spread')];
let tick = false;
function onScroll() {
  tick = false;
  bar.classList.toggle('solid', scrollY > 60);
  if (reduce || narrow()) return;
  for (const s of spreads) {
    const r = s.getBoundingClientRect();
    if (r.top > innerHeight * 1.3 || r.bottom < -300) continue;
    const o = Math.max(0, Math.min(1, (innerHeight * .95 - r.top) / (innerHeight * .6)));
    s.style.setProperty('--o', o.toFixed(3));
  }
}
addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, {passive: true});
addEventListener('resize', onScroll); onScroll();

/* ---------- badge photo winks (hover on desktop, tap on touch) ---------- */
const face = document.getElementById('face');
if (face) face.addEventListener('click', () => { face.classList.add('winking'); clearTimeout(face._t); face._t = setTimeout(() => face.classList.remove('winking'), 1100); });

/* ---------- ID badge swings ---------- */
const swing = document.getElementById('swing');
if (swing && !reduce) {
  let a = 0, v = 0, lx = null, on = false, raf = 0;
  const step = () => { v += -a * .02; v *= .94; a = Math.max(-20, Math.min(20, a + v)); swing.style.rotate = a.toFixed(2) + 'deg'; raf = (on || Math.abs(v) > .01 || Math.abs(a) > .05) ? requestAnimationFrame(step) : 0; };
  const kick = n => { v += n; if (!raf) raf = requestAnimationFrame(step); };
  new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) kick(1.3); }).observe(swing);
  addEventListener('pointermove', e => { if (on && lx !== null) kick(Math.max(-1, Math.min(1, (e.clientX - lx) * .01))); lx = e.clientX; }, {passive: true});
  swing.addEventListener('pointerdown', () => kick(a > 0 ? -3 : 3));
}

const start = () => document.body.classList.add('ready');
(document.fonts?.ready || Promise.resolve()).then(start); setTimeout(start, 1200);
}
