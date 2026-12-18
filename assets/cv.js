(()=>{'use strict';
const site=document.querySelector('.site'), intro=document.querySelector('.intro'), products=document.querySelector('.sidebar-products'), panel=document.querySelector('#products-panel'), cards=[...document.querySelectorAll('.period-card')], triggers=cards.map(c=>c.querySelector('.period-trigger')), reduced=matchMedia('(prefers-reduced-motion: reduce)'), narrow=matchMedia('(max-width:1000px)');

// Measure the resting rail explicitly rather than as a percentage of the animated card.
const revealScene=site.querySelector('.scene'), compactScene=matchMedia('(max-width:1250px)');
function syncRailGeometry(){
  if(narrow.matches)return;
  const styles=getComputedStyle(revealScene);
  const width=revealScene.getBoundingClientRect().width
    - (parseFloat(styles.borderLeftWidth)||0) - (parseFloat(styles.borderRightWidth)||0)
    - (parseFloat(styles.paddingLeft)||0) - (parseFloat(styles.paddingRight)||0);
  const gap=parseFloat(styles.columnGap)||(compactScene.matches?8:10);
  const introWidth=width*(compactScene.matches ? .56 : .612)+(compactScene.matches?11.2:14);
  const rail=(width-introWidth-gap*cards.length)/cards.length;
  revealScene.style.setProperty('--cv-rail-width',Math.max(0,rail)+'px');
  revealScene.style.setProperty('--cv-detail-width',Math.max(0,introWidth+gap-8)+'px');
}
syncRailGeometry();
if(typeof ResizeObserver==='function')new ResizeObserver(syncRailGeometry).observe(revealScene);
window.addEventListener('resize',syncRailGeometry);
narrow.addEventListener('change',syncRailGeometry);
compactScene.addEventListener('change',syncRailGeometry);
const videoData=JSON.parse(document.querySelector('#cv-media-data').textContent);
function videoURL(id){return videoData[id];}
let selected=null, productsOpen=false,scrollTimer; const visible=new Map();
const dialog=document.querySelector('.preview-media-dialog'), viewer=dialog.querySelector('.preview-media-content');let gallery=[],mediaIndex=0,returnFocus=null;
const videos=[...document.querySelectorAll('.case-media video')];
function syncVideo(v){let show=!!selected&&v.closest('.period-card')===selected&&visible.get(v)&&!document.hidden&&!dialog.open;if(!show){v.pause();return;}if(!v.src)v.src=videoURL(v.dataset.videoId);v.muted=true;v.play().catch(e=>{if(e.name!=='AbortError')v.controls=true;});}
const observer=new IntersectionObserver(entries=>{for(const entry of entries){visible.set(entry.target,entry.isIntersecting);syncVideo(entry.target);}});videos.forEach(v=>observer.observe(v));document.addEventListener('visibilitychange',()=>videos.forEach(syncVideo));
function setProducts(open){productsOpen=open;intro.classList.toggle('products-open',open);products.setAttribute('aria-expanded',String(open));panel.setAttribute('aria-hidden',String(!open));panel.inert=!open;}
function select(card,{historyUpdate=true,restore=false,scroll=true}={}){clearTimeout(scrollTimer);const previous=selected;if(restore&&previous)previous.querySelector('.period-trigger').focus({preventScroll:true});selected=card;site.classList.toggle('has-selection',!!card);if(card)setProducts(false);cards.forEach(c=>{const open=c===card,b=c.querySelector('.period-trigger'),body=c.querySelector('.period-body');c.classList.toggle('is-open',open);b.setAttribute('aria-expanded',String(open));b.querySelector('.card-plus').textContent=open?'−':'+';body.setAttribute('aria-hidden',String(!open));body.inert=!open;});videos.forEach(syncVideo);if(historyUpdate){try{history.pushState(null,'',card?'#'+card.querySelector('.period-trigger').id.slice(8):location.pathname+location.search);}catch(e){if(card)location.hash=card.querySelector('.period-trigger').id.slice(8);}}
if(card&&narrow.matches&&scroll)scrollTimer=setTimeout(()=>{const b=card.querySelector('.period-trigger');if(b.getBoundingClientRect().top<0)b.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'});},660);}
function fromHash(){setProducts(false);select(cards.find(c=>c.querySelector('.period-trigger').id==='trigger-'+location.hash.slice(1))||null,{historyUpdate:false,scroll:false});}
window.addEventListener('popstate',fromHash);window.addEventListener('hashchange',fromHash);fromHash();
triggers.forEach((b,i)=>{b.addEventListener('click',()=>select(selected===cards[i]?null:cards[i]));b.addEventListener('keydown',e=>{let map={ArrowRight:(i+1)%cards.length,ArrowDown:(i+1)%cards.length,ArrowLeft:(i+cards.length-1)%cards.length,ArrowUp:(i+cards.length-1)%cards.length,Home:0,End:cards.length-1};if(e.key in map){e.preventDefault();triggers[map[e.key]].focus();}});});
cards.forEach(c=>c.querySelector('.mobile-close').addEventListener('click',()=>select(null,{restore:true})));products.addEventListener('click',()=>{if(selected)select(null);setProducts(!productsOpen);});
site.addEventListener('keydown',e=>{if(e.key!=='Escape'||dialog.open)return;if(productsOpen){e.preventDefault();setProducts(false);products.focus();}else if(selected){e.preventDefault();select(null,{restore:true});}});
const tiles=document.querySelector('.background-tiles');
const portraitHotspot=intro.querySelector('.portrait-hotspot');
const greeting=intro.querySelector('.greeting-bubble');
const TILE_ROWS=12;
let tileCols=-1,tileInView=true,hovered=false,tapOpen=false,keyFocus=false;
const phonePortrait=matchMedia('(max-width:540px)');
const touchLike=matchMedia('(hover:none)');
function tileRandom(i,salt){
  const n=Math.sin((i+1)*127.1+salt*311.7)*43758.5453123;
  return n-Math.floor(n);
}
function introAvailable(){
  return !intro.classList.contains('products-open')&&(narrow.matches||!site.classList.contains('has-selection'));
}
function syncTileMotion(){
  tiles.classList.toggle('tiles-active',!reduced.matches&&!document.hidden&&tileInView&&tileCols>0&&introAvailable());
}
function syncGreeting(){
  const available=introAvailable();
  if(!available){hovered=false;tapOpen=false;keyFocus=false;}
  const open=available&&(hovered||tapOpen||keyFocus);
  portraitHotspot.tabIndex=available?0:-1;
  if(intro.classList.contains('greeting-open')!==open)intro.classList.toggle('greeting-open',open);
  portraitHotspot.setAttribute('aria-expanded',String(open));
  greeting.setAttribute('aria-hidden',String(!open));
}
function closeGreeting(){
  hovered=false;tapOpen=false;keyFocus=false;
  syncGreeting();
}
portraitHotspot.addEventListener('pointerenter',e=>{
  if(e.pointerType==='touch')return;
  hovered=true;syncGreeting();
});
portraitHotspot.addEventListener('pointerleave',e=>{
  if(e.pointerType==='touch')return;
  hovered=false;syncGreeting();
});
portraitHotspot.addEventListener('focus',()=>{
  keyFocus=portraitHotspot.matches(':focus-visible');syncGreeting();
});
portraitHotspot.addEventListener('blur',()=>{keyFocus=false;syncGreeting();});
let lastPointerType='';
portraitHotspot.addEventListener('pointerdown',e=>{lastPointerType=e.pointerType;});
portraitHotspot.addEventListener('click',e=>{
  if(e.detail===0){keyFocus=true;syncGreeting();return;}
  if(lastPointerType==='touch'||touchLike.matches){tapOpen=!tapOpen;syncGreeting();}
});
document.addEventListener('pointerdown',e=>{
  if(tapOpen&&!portraitHotspot.contains(e.target)){tapOpen=false;syncGreeting();}
},true);
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&intro.classList.contains('greeting-open')){
    e.preventDefault();e.stopPropagation();closeGreeting();
  }
},true);
function positionPortrait(width,height){
  // Keep the existing portrait scale and vertical anchor.
  const phone=phonePortrait.matches;
  const heightRatio=phone ? .72 : narrow.matches ? .76 : .74;
  const widthRatio=phone ? 1 : narrow.matches ? .65 : .70;
  const imageWidth=height*heightRatio*(689/587);
  const base=phone?0:width*.03;
  const shift=Math.min(0,width-imageWidth/widthRatio);
  const left=Math.max(-imageWidth*.515,base+shift);
  intro.style.setProperty('--cv-portrait-left',left+'px');
  const tileSize=height/TILE_ROWS;
  const completeColumns=Math.max(0,Math.floor(width/tileSize+1e-8));
  const gridInset=(width-completeColumns*tileSize)/2;
  const rightInset=gridInset+tileSize/2;
  const bubbleWidth=Math.max(0,Math.min(440,width-2*rightInset));
  intro.style.setProperty('--cv-bubble-width',bubbleWidth+'px');
  intro.style.setProperty('--cv-bubble-right',rightInset+'px');
  intro.style.setProperty('--cv-bubble-bottom',(tileSize/2)+'px');
}
function sizeTileGrid(){
  const {height,width}=intro.getBoundingClientRect();
  if(!height||!width){syncTileMotion();return;}
  positionPortrait(width,height);
  const size=height/TILE_ROWS;
  // Fill the height with complete squares. Center the unused horizontal space.
  const cols=Math.max(0,Math.floor(width/size+1e-8));
  tiles.style.setProperty('--cv-led-grid-width',(cols*size)+'px');
  tiles.style.setProperty('--tile-size',size+'px');
  intro.style.setProperty('--cv-led-pattern-size',(size*4)+'px');
  if(cols!==tileCols){
    tileCols=cols;
    tiles.style.gridTemplateColumns=cols?`repeat(${cols},var(--tile-size))`:'none';
    const fragment=document.createDocumentFragment();
    for(let i=0;i<cols*TILE_ROWS;i++){
      const span=document.createElement('span');
      const duration=(8+tileRandom(i,1)*10)/.30;
      span.style.setProperty('--tile-duration',duration.toFixed(2)+'s');
      span.style.setProperty('--tile-delay',(-duration*tileRandom(i,2)).toFixed(2)+'s');
      span.style.setProperty('--tile-peak',(.035+tileRandom(i,3)*.06).toFixed(3));
      fragment.append(span);
    }
    tiles.replaceChildren(fragment);
  }
  syncTileMotion();
}
sizeTileGrid();
syncGreeting();
if(typeof ResizeObserver==='function')new ResizeObserver(sizeTileGrid).observe(intro);
window.addEventListener('resize',sizeTileGrid);
phonePortrait.addEventListener('change',sizeTileGrid);
narrow.addEventListener('change',()=>{sizeTileGrid();syncGreeting();});
document.addEventListener('visibilitychange',syncTileMotion);
reduced.addEventListener('change',syncTileMotion);
if(typeof IntersectionObserver==='function'){
  const tileObserver=new IntersectionObserver(entries=>{
    tileInView=entries[0].isIntersecting;
    syncTileMotion();
  },{threshold:0});
  tileObserver.observe(intro);
}
const introStateObserver=new MutationObserver(()=>{
  syncTileMotion();syncGreeting();
});
introStateObserver.observe(intro,{attributes:true,attributeFilter:['class']});
introStateObserver.observe(site,{attributes:true,attributeFilter:['class']});

function renderMedia(){viewer.replaceChildren();let fig=gallery[mediaIndex],original=fig.querySelector('img,video'),media;if(original.tagName==='VIDEO'){media=document.createElement('video');media.src=videoURL(original.dataset.videoId);media.poster=original.poster;media.controls=true;media.autoplay=true;media.playsInline=true;media.muted=true;media.setAttribute('aria-label',original.getAttribute('aria-label'));}else{media=document.createElement('img');media.src=original.src;media.alt=original.alt;}viewer.append(media);dialog.querySelector('#media-title').textContent=original.alt||original.getAttribute('aria-label');dialog.querySelector('.preview-media-index').textContent=`${mediaIndex+1} / ${gallery.length}`;}
function openMedia(fig){gallery=[...fig.closest('.case-gallery').querySelectorAll('figure')];mediaIndex=gallery.indexOf(fig);returnFocus=fig;renderMedia();dialog.showModal();videos.forEach(syncVideo);}
for(const fig of document.querySelectorAll('figure[data-media-id]')){fig.addEventListener('click',e=>{if(e.target.tagName==='VIDEO'&&e.target.controls)return;openMedia(fig);});fig.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openMedia(fig);}});}
function step(n){mediaIndex=(mediaIndex+n+gallery.length)%gallery.length;renderMedia();}dialog.querySelector('#media-prev').onclick=()=>step(-1);dialog.querySelector('#media-next').onclick=()=>step(1);dialog.querySelector('#media-close').onclick=()=>dialog.close();dialog.addEventListener('keydown',e=>{if(e.target.tagName==='VIDEO')return;if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1);});dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});dialog.addEventListener('close',()=>{viewer.replaceChildren();returnFocus?.focus({preventScroll:true});videos.forEach(syncVideo);});
})();
