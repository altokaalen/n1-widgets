(function(){
'use strict';

var PLAYERS = [
  {pos:'golman', dres:1,  ime:'Nikola Vasilj',      klub:'St. Pauli',         rating:'7.05', photo:'https://n1info.ba/media/images/2026/5/8/1778258396_Nikola_Vasilj.original.webp'},
  {pos:'golman', dres:12, ime:'Martin Zlomislić',   klub:'HNK Rijeka',        rating:'6.81', photo:'https://n1info.ba/media/images/2026/5/8/1778258349_Martin_Zlomislic.original.webp'},
  {pos:'golman', dres:23, ime:'Osman Hadžikić',     klub:'Slaven Belupo',     rating:'6.76', photo:'https://n1info.ba/media/images/2026/5/8/1778258371_Osman_Hadzikic.original.webp'},
  {pos:'odbrana',dres:5,  ime:'Sead Kolašinac',     klub:'Atalanta',          rating:'6.71', photo:'https://n1info.ba/media/images/2026/5/8/1778258380_Sead_Kolasinac.original.webp'},
  {pos:'odbrana',dres:2,  ime:'Amar Dedić',         klub:'SL Benfica',        rating:'6.82', photo:'https://n1info.ba/media/images/2026/5/8/1778260291_Amar_Dedic.original.webp'},
  {pos:'odbrana',dres:15, ime:'Nihad Mujakić',      klub:'Gaziantep FK',      rating:'6.61', photo:'https://n1info.ba/media/images/2026/5/8/1778258359_Nihad_Mujakic.original.webp'},
  {pos:'odbrana',dres:16, ime:'Nikola Katić',       klub:'FC Schalke 04',     rating:'6.99', photo:'https://n1info.ba/media/images/2026/5/8/1778258364_NIkola_Katic.original.webp'},
  {pos:'odbrana',dres:4,  ime:'Tarik Muharemović',  klub:'US Sassuolo',       rating:'6.82', photo:'https://n1info.ba/media/images/2026/5/8/1778258389_Tarik_Muharemovic.original.webp'},
  {pos:'odbrana',dres:6,  ime:'Dennis Hadžikadunić',klub:'UC Sampdoria',      rating:'6.84', photo:'https://n1info.ba/media/images/2026/5/8/1778258299_Dennis_Hadzikadunic.original.webp'},
  {pos:'odbrana',dres:3,  ime:'Stjepan Radeljić',   klub:'HNK Rijeka',        rating:'7.11', photo:'https://n1info.ba/media/images/2026/5/8/1778258385_Stjepan_Radeljic.original.webp'},
  {pos:'odbrana',dres:17, ime:'Nidal Čelik',        klub:'RC Lens',           rating:'6.54', photo:'https://n1info.ba/media/images/2026/5/8/1778258355_Nidal_Celik.original.webp'},
  {pos:'vez',    dres:8,  ime:'Ivan Šunjić',        klub:'Pafos FC',          rating:'6.87', photo:'https://n1info.ba/media/images/2026/5/9/1778258334_Ivan_Sunjic.original.webp'},
  {pos:'vez',    dres:14, ime:'Benjamin Tahirović', klub:'Brøndby IF',        rating:'6.77', photo:'https://n1info.ba/media/images/2026/5/9/1778258292_Benjamin_Tahirovic.original.webp'},
  {pos:'vez',    dres:18, ime:'Dženis Burnić',      klub:'Karlsruher SC',     rating:'6.55', photo:'https://n1info.ba/media/images/2026/5/9/1778258309_Dzenis_Burnic.original.webp'},
  {pos:'vez',    dres:20, ime:'Ivan Bašić',         klub:'FC Astana',         rating:'7.49', photo:'https://n1info.ba/media/images/2026/5/9/1778258327_Ivan_Basic.original.webp'},
  {pos:'vez',    dres:24, ime:'Amar Memić',         klub:'FC Viktoria Plzeň', rating:'6.99', photo:'https://n1info.ba/media/images/2026/5/9/1778258280_Amar_Memic.original.webp'},
  {pos:'vez',    dres:7,  ime:'Esmir Bajraktarević',klub:'PSV Eindhoven',     rating:'6.94', photo:'https://n1info.ba/media/images/2026/5/9/1778258317_Esmir_Bajraktarevic.original.webp'},
  {pos:'vez',    dres:21, ime:'Kerim Alajbegović',  klub:'RB Salzburg',       rating:'7.32', photo:'https://n1info.ba/media/images/2026/5/8/1778258342_Kerim_Alajbegovic.original.webp'},
  {pos:'vez',    dres:19, ime:'Armin Gigović',      klub:'BSC Young Boys',    rating:'6.74', photo:'https://n1info.ba/media/images/2026/5/9/1778258285_Armin_Gigovic.original.webp'},
  {pos:'vez',    dres:25, ime:'Ermin Mahmić',       klub:'FC Slovan Liberec', rating:'',     photo:'https://n1info.ba/media/images/2026/5/13/1778664658_saricdario_Uz9rRN5.original.webp'},
  {pos:'vez',    dres:10, ime:'Amir Hadžiahmetović',klub:'Hull City',         rating:'',     photo:'https://n1info.ba/media/images/2026/5/13/1778667219_saricdario_2.original.webp'},
  {pos:'napad',  dres:11, ime:'Ermedin Demirović',  klub:'VfB Stuttgart',     rating:'6.91', photo:'https://n1info.ba/media/images/2026/5/8/1778258313_Ermedin_Demirovic.original.webp'},
  {pos:'napad',  dres:26, ime:'Jovo Lukić',         klub:'Universitatea Cluj',rating:'7.21', photo:'https://n1info.ba/media/images/2026/5/8/1778258337_Jovo_Lukic.original.webp'},
  {pos:'napad',  dres:22, ime:'Samed Baždar',       klub:'Jagiellonia',       rating:'6.77', photo:'https://n1info.ba/media/images/2026/5/8/1778258375_Samed_Bazdar.original.webp'},
  {pos:'napad',  dres:9,  ime:'Edin Džeko',         klub:'FC Schalke 04',     rating:'7.59', photo:'https://n1info.ba/media/images/2026/5/6/1778062017_2b0820b8-70e8-42db-949e-3838f7165c0.original.webp', kapiten:true},
  {pos:'napad',  dres:13, ime:'Haris Tabaković',    klub:"Borussia M'gladbach",rating:'6.88',photo:'https://n1info.ba/media/images/2026/5/9/1778258323_Haris_Tabakovic.original.webp'}
];

var posShort = {golman:'GK',odbrana:'DEF',vez:'MID',napad:'FWD'};

function initials(n){
  return n.split(' ').map(function(w){return w[0];}).join('').slice(0,2).toUpperCase();
}

// Helper: kreiraj element sa svojstvima — SIGURNO, koristi textContent
function el(tag, opts){
  var e = document.createElement(tag);
  if(opts){
    if(opts.cls) e.className = opts.cls;
    if(opts.text) e.textContent = opts.text;  // textContent automatski escapira
    if(opts.attrs) for(var k in opts.attrs) e.setAttribute(k, opts.attrs[k]);
  }
  return e;
}

var track = document.getElementById('sl-track');
var dotsEl = document.getElementById('sl-dots');

// Build cards bez innerHTML
PLAYERS.forEach(function(p){
  var card = el('div', {cls: 'sc ' + p.pos});

  card.appendChild(el('div', {cls: 'sc-bg'}));

  var photoWrap = el('div', {cls: 'sc-photo'});
  if(p.photo){
    var img = el('img', {attrs: {src: p.photo, alt: p.ime, loading: 'lazy'}});
    photoWrap.appendChild(img);
  } else {
    photoWrap.appendChild(el('div', {cls: 'sc-init', text: initials(p.ime)}));
  }
  card.appendChild(photoWrap);

  card.appendChild(el('div', {
    cls: 'sc-pos',
    text: posShort[p.pos] + (p.kapiten ? ' ©' : '')
  }));

  card.appendChild(el('div', {cls: 'sc-num', text: String(p.dres)}));

  var info = el('div', {cls: 'sc-info'});
  info.appendChild(el('div', {cls: 'sc-name', text: p.ime}));
  info.appendChild(el('div', {cls: 'sc-club', text: p.klub}));
  card.appendChild(info);

  track.appendChild(card);
});

// Dots
var DOTS = 6;
for(var d = 0; d < DOTS; d++){
  var dot = el('div', {cls: 'sl-dot' + (d === 0 ? ' active' : ''), attrs: {'data-i': d}});
  dot.addEventListener('click', function(){
    goTo(parseInt(this.getAttribute('data-i'), 10) * visibleCount());
  });
  dotsEl.appendChild(dot);
}

var currentIdx = 0;
var autoTimer = null;
var progressTimer = null;
var AUTOPLAY_INTERVAL = 3000;

function visibleCount(){
  var vw = document.getElementById('sl-viewport').offsetWidth;
  var cardW = window.innerWidth <= 480 ? 130 : 150;
  return Math.floor(vw / cardW) || 1;
}

function maxIdx(){
  return Math.max(0, PLAYERS.length - visibleCount());
}

function goTo(idx){
  currentIdx = Math.max(0, Math.min(idx, maxIdx()));
  var cardW = (window.innerWidth <= 480 ? 120 : 140) + 10;
  track.style.transform = 'translateX(-' + (currentIdx * cardW) + 'px)';
  document.getElementById('sl-count').textContent = (currentIdx + 1) + '/' + PLAYERS.length;
  var activeDot = Math.floor(currentIdx / visibleCount());
  document.querySelectorAll('.sl-dot').forEach(function(d, i){
    d.classList.toggle('active', i === activeDot);
  });
  resetProgress();
}

function next(){ goTo(currentIdx >= maxIdx() ? 0 : currentIdx + 1); }
function prev(){ goTo(currentIdx <= 0 ? maxIdx() : currentIdx - 1); }

document.getElementById('sl-next').addEventListener('click', function(){
  clearAutoplay(); next(); startAutoplay();
});
document.getElementById('sl-prev').addEventListener('click', function(){
  clearAutoplay(); prev(); startAutoplay();
});

function resetProgress(){
  clearInterval(progressTimer);
  var bar = document.getElementById('sl-progress');
  bar.style.transition = 'none';
  bar.style.width = '0%';
  setTimeout(function(){
    bar.style.transition = 'width ' + AUTOPLAY_INTERVAL + 'ms linear';
    bar.style.width = '100%';
  }, 30);
}

function startAutoplay(){
  clearAutoplay();
  resetProgress();
  autoTimer = setInterval(next, AUTOPLAY_INTERVAL);
}

function clearAutoplay(){
  clearInterval(autoTimer);
  clearInterval(progressTimer);
}

// Touch/swipe
var tx = 0;
var vp = document.getElementById('sl-viewport');
vp.addEventListener('touchstart', function(e){
  tx = e.touches[0].clientX;
  clearAutoplay();
}, {passive: true});

vp.addEventListener('touchend', function(e){
  var dx = e.changedTouches[0].clientX - tx;
  if(Math.abs(dx) > 40) dx < 0 ? next() : prev();
  startAutoplay();
}, {passive: true});

vp.addEventListener('mouseenter', clearAutoplay);
vp.addEventListener('mouseleave', startAutoplay);

startAutoplay();

})();
