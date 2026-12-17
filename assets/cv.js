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
function setProducts(open){productsOpen=open;intro.classList.toggle('products-open',open);products.setAttribute('aria-expanded',String(open));panel.setAttribute('aria-hidden',String(!open));panel.inert=!open;intro.querySelector('.intro-copy').setAttribute('aria-hidden',String(open));}
function select(card,{historyUpdate=true,restore=false,scroll=true}={}){clearTimeout(scrollTimer);const previous=selected;if(restore&&previous)previous.querySelector('.period-trigger').focus({preventScroll:true});selected=card;site.classList.toggle('has-selection',!!card);if(card)setProducts(false);cards.forEach(c=>{const open=c===card,b=c.querySelector('.period-trigger'),body=c.querySelector('.period-body');c.classList.toggle('is-open',open);b.setAttribute('aria-expanded',String(open));b.querySelector('.card-plus').textContent=open?'−':'+';body.setAttribute('aria-hidden',String(!open));body.inert=!open;});videos.forEach(syncVideo);if(historyUpdate){try{history.pushState(null,'',card?'#'+card.querySelector('.period-trigger').id.slice(8):location.pathname+location.search);}catch(e){if(card)location.hash=card.querySelector('.period-trigger').id.slice(8);}}
if(card&&narrow.matches&&scroll)scrollTimer=setTimeout(()=>{const b=card.querySelector('.period-trigger');if(b.getBoundingClientRect().top<0)b.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'});},660);}
function fromHash(){setProducts(false);select(cards.find(c=>c.querySelector('.period-trigger').id==='trigger-'+location.hash.slice(1))||null,{historyUpdate:false,scroll:false});}
window.addEventListener('popstate',fromHash);window.addEventListener('hashchange',fromHash);fromHash();
triggers.forEach((b,i)=>{b.addEventListener('click',()=>select(selected===cards[i]?null:cards[i]));b.addEventListener('keydown',e=>{let map={ArrowRight:(i+1)%cards.length,ArrowDown:(i+1)%cards.length,ArrowLeft:(i+cards.length-1)%cards.length,ArrowUp:(i+cards.length-1)%cards.length,Home:0,End:cards.length-1};if(e.key in map){e.preventDefault();triggers[map[e.key]].focus();}});});
cards.forEach(c=>c.querySelector('.mobile-close').addEventListener('click',()=>select(null,{restore:true})));products.addEventListener('click',()=>{if(selected)select(null);setProducts(!productsOpen);});
site.addEventListener('keydown',e=>{if(e.key!=='Escape'||dialog.open)return;if(productsOpen){e.preventDefault();setProducts(false);products.focus();}else if(selected){e.preventDefault();select(null,{restore:true});}});
const tiles=document.querySelector('.background-tiles');
// One square module per pixel; the seven-pixel text has exactly one bottom row of clearance.
const LED_ROWS=12, LED_STEP=160, LED_GLYPH_HEIGHT=7, LED_BOTTOM_GAP=1, LED_WORD_GAP=8;
const LED_TEXT="Привет, меня зовут Андрей Самодуров, я продажник, занимаюсь этим с 2014 года. На этой странице рассказываю о своём опыте.";
const LED_FONT={"а":["000000","000000","011110","000001","011111","100001","011111"],"б":["00011","00100","00010","01110","10001","10001","01110"],"д":["00000","00110","00001","01111","10001","10001","01110"],"з":["00000","00000","01110","10001","00110","10001","01110"],"к":["0000","0000","1001","1010","1100","1010","1001"],"л":["00000","00000","00111","01001","01001","01001","10001"],"м":["00000","00000","10001","11011","10101","10001","10001"],"н":["00000","00000","10001","10001","11111","10001","10001"],"о":["00000","00000","01110","10001","10001","10001","01110"],"с":["00000","00000","01110","10001","10000","10001","01110"],"п":["00000","00000","11111","10001","10001","10001","10001"],"т":["00000","00000","11111","00100","00100","00100","00100"],"р":["00000","00000","11110","10001","10001","11110","10000"],"в":["0100","1010","1010","1110","1001","1001","1110"],"г":["0000","0000","1111","1000","1000","1000","1000"],"е":["0000","0000","1111","1000","1110","1000","1111"],"и":["00000","00000","10001","10001","10011","10101","11001"],"й":["00000","00000","10101","10001","10011","10101","11001"],"ж":["00000","00000","10101","01110","00100","01110","10101"],"у":["0000","0000","1001","1001","0111","0001","0110"],"ф":["000000","000000","011110","100101","011110","000100","000100"],"х":["00000","00000","10001","01010","00100","01010","10001"],"ъ":["00000","00000","10000","01000","01110","01001","01110"],"ь":["0000","0000","1000","1000","1110","1001","1110"],"ы":["000000","000000","100001","100001","111001","100101","111001"],"ч":["0000","0000","1001","1001","0111","0001","0001"],"ц":["00000","00000","10001","10001","10001","01110","00001"],"ш":["00000","00000","10101","10101","10101","10101","11111"],"щ":["000000","000000","100101","100101","100101","011110","000001"],"э":["00000","00000","01110","10001","00111","10001","01110"],"ю":["00000","00000","10010","10101","11101","10101","10010"],"я":["0000","0000","0111","1001","0111","1001","1001"],"З":["000000","011110","100001","000110","000001","100001","011110"],"К":["000000","100010","100100","111000","100100","100010","100001"],"М":["000000","100001","110011","101101","100001","100001","100001"],"О":["000000","011110","100001","100001","100001","100001","011110"],"Ф":["000000","011110","100101","100101","011110","000100","000100"],"Р":["000000","111110","100001","100001","111110","100000","100000"],"Ъ":["00000","10000","01000","01110","01001","01001","01110"],"Ь":["0000","1000","1000","1110","1001","1001","1110"],"Ы":["000000","100001","100001","111001","100101","100101","111001"],"Т":["00000","11111","00100","00100","00100","00100","00100"],"У":["0000","1001","1001","1001","0111","0001","0110"],"Ч":["00000","10001","10001","10001","01111","00001","00001"],"Х":["000000","100001","010010","001100","001100","010010","100001"],"Ц":["000000","100001","100001","100001","100001","011110","000001"],"Ш":["000000","100101","100101","100101","100101","100101","111111"],"Щ":["000000","100101","100101","100101","100101","011110","000001"],"А":["000000","011110","100001","100001","111111","100001","100001"],"Б":["000000","111110","100000","111110","100001","100001","111110"],"В":["000000","111110","100001","111110","100001","100001","111110"],"Д":["000000","001110","010010","010010","010010","111111","100001"],"Л":["00000","00111","01001","01001","01001","01001","10001"],"Г":["00000","11111","10000","10000","10000","10000","10000"],"С":["000000","011110","100001","100000","100000","100001","011110"],"Э":["000000","011110","100001","000111","000001","100001","011110"],"Ю":["000000","100110","101001","111001","101001","101001","100110"],"Я":["00000","01111","10001","10001","01111","01001","10001"],"Е":["000000","111111","100000","111110","100000","100000","111111"],"И":["000000","100001","100011","100101","101001","110001","100001"],"Й":["000000","101001","100011","100101","101001","110001","100001"],"Ж":["00000","10101","01110","00100","01110","10101","10101"],"Н":["000000","100001","100001","111111","100001","100001","100001"],"П":["000000","111111","100001","100001","100001","100001","100001"],"ё":["0101","0000","1111","1000","1110","1000","1111"],"Ё":["010010","111111","100000","111110","100000","100000","111111"],"0":["000000","011110","100011","100101","101001","110001","011110"],"1":["00000","00100","01100","10100","00100","00100","11111"],"2":["000000","011110","100001","000001","011110","100000","111111"],"3":["000000","011110","100001","000110","000001","100001","011110"],"4":["000000","000010","000110","001010","010010","111111","000010"],"5":["000000","111111","100000","111110","000001","100001","011110"],"6":["000000","011110","100000","111110","100001","100001","011110"],"7":["000000","111111","000001","000010","000100","001000","001000"],"8":["000000","011110","100001","011110","100001","100001","011110"],"9":["000000","011110","100001","100001","011111","000001","011110"],".":["00","00","00","00","00","11","11"],",":["00","00","00","00","01","01","10"]};
const ledBlank=()=>Array(LED_GLYPH_HEIGHT).fill(false);
const ledMessage=[];
for(const ch of LED_TEXT){
  if(ch===' '){ledMessage.push(ledBlank(),ledBlank(),ledBlank());continue;}
  const glyph=LED_FONT[ch];
  if(!glyph)continue;
  for(let x=0;x<glyph[0].length;x++)ledMessage.push(glyph.map(row=>row[x]==='1'));
  ledMessage.push(ledBlank());
}
for(let i=0;i<LED_WORD_GAP;i++)ledMessage.push(ledBlank());
let ledCols=0,ledCells=[],ledLit=new Set(),ledOffset=null,ledTimer=null,ledInView=true;
const phonePortrait=matchMedia('(max-width:540px)');
function clearLed(){
  for(const index of ledLit)ledCells[index]?.classList.remove('led-on');
  ledLit.clear();
}
function ledVisible(){
  return !reduced.matches && !document.hidden && ledInView && ledCols>0 &&
    !intro.classList.contains('products-open') && (narrow.matches||!site.classList.contains('has-selection'));
}
function drawLed(){
  const next=new Set(),top=LED_ROWS-LED_GLYPH_HEIGHT-LED_BOTTOM_GAP;
  if(ledOffset!==null&&ledVisible()){
    for(let x=0;x<ledCols;x++){
      const position=ledOffset+x;
      if(position<0)continue;
      const glyph=ledMessage[position%ledMessage.length];
      for(let y=0;y<LED_GLYPH_HEIGHT;y++)if(glyph[y])next.add((top+y)*ledCols+x);
    }
  }
  for(const index of ledLit)if(!next.has(index))ledCells[index]?.classList.remove('led-on');
  for(const index of next)if(!ledLit.has(index))ledCells[index]?.classList.add('led-on');
  ledLit=next;
}
function stopLed(){
  clearTimeout(ledTimer);ledTimer=null;clearLed();
}
function beginLed(){
  ledTimer=null;
  if(!ledVisible()){stopLed();return;}
  if(ledOffset===null)ledOffset=1-ledCols;
  drawLed();
  ledTimer=setTimeout(stepLed,LED_STEP);
}
function stepLed(){
  ledTimer=null;
  if(!ledVisible()){stopLed();return;}
  ledOffset++;
  if(ledOffset>=ledMessage.length)ledOffset=0;
  drawLed();
  ledTimer=setTimeout(stepLed,LED_STEP);
}
function reconcileLed(){
  if(!ledVisible()){stopLed();return;}
  if(ledTimer===null)ledTimer=setTimeout(beginLed,500);
}
function positionPortrait(width,height){
  // Match the existing maximum image heights and lower-edge anchors.
  // At narrower widths, move the unchanged image to the left; never crop past the nose.
  const phone=phonePortrait.matches;
  const heightRatio=phone ? .72 : narrow.matches ? .76 : .74;
  const widthRatio=phone ? 1 : narrow.matches ? .65 : .70;
  const imageWidth=height*heightRatio*(689/587);
  const base=phone?0:width*.03;
  const shift=Math.min(0,width-imageWidth/widthRatio);
  const left=Math.max(-imageWidth*.515,base+shift);
  intro.style.setProperty('--cv-portrait-left',left+'px');
}
function sizeLedGrid(){
  const {height,width}=intro.getBoundingClientRect();
  if(!height||!width){stopLed();return;}
  positionPortrait(width,height);
  const size=height/LED_ROWS;
  // Maximum integer number of complete square modules; center the unused pixels equally.
  const cols=Math.max(0,Math.floor(width/size+1e-8));
  tiles.style.setProperty('--cv-led-grid-width',(cols*size)+'px');
  tiles.style.setProperty('--tile-size',size+'px');
  intro.style.setProperty('--cv-led-pattern-size',(size*4)+'px');
  if(cols!==ledCols){
    clearLed();
    ledCols=cols;
    tiles.style.gridTemplateColumns=cols?`repeat(${cols},var(--tile-size))`:'none';
    const fragment=document.createDocumentFragment();
    for(let i=0;i<cols*LED_ROWS;i++){
      fragment.append(document.createElement('span'));
    }
    tiles.replaceChildren(fragment);
    ledCells=[...tiles.children];
  }
  drawLed();
  reconcileLed();
}
sizeLedGrid();
if(typeof ResizeObserver==='function')new ResizeObserver(sizeLedGrid).observe(intro);
window.addEventListener('resize',sizeLedGrid);
phonePortrait.addEventListener('change',sizeLedGrid);
narrow.addEventListener('change',sizeLedGrid);
document.addEventListener('visibilitychange',reconcileLed);
reduced.addEventListener('change',()=>{sizeLedGrid();reconcileLed();});
if(typeof IntersectionObserver==='function'){
  const observer=new IntersectionObserver(entries=>{
    ledInView=entries[0].isIntersecting;
    reconcileLed();
  },{threshold:0});
  observer.observe(intro);
}
const ledVisibilityObserver=new MutationObserver(reconcileLed);
ledVisibilityObserver.observe(intro,{attributes:true,attributeFilter:['class']});
ledVisibilityObserver.observe(site,{attributes:true,attributeFilter:['class']});

function renderMedia(){viewer.replaceChildren();let fig=gallery[mediaIndex],original=fig.querySelector('img,video'),media;if(original.tagName==='VIDEO'){media=document.createElement('video');media.src=videoURL(original.dataset.videoId);media.poster=original.poster;media.controls=true;media.autoplay=true;media.playsInline=true;media.muted=true;media.setAttribute('aria-label',original.getAttribute('aria-label'));}else{media=document.createElement('img');media.src=original.src;media.alt=original.alt;}viewer.append(media);dialog.querySelector('#media-title').textContent=original.alt||original.getAttribute('aria-label');dialog.querySelector('.preview-media-index').textContent=`${mediaIndex+1} / ${gallery.length}`;}
function openMedia(fig){gallery=[...fig.closest('.case-gallery').querySelectorAll('figure')];mediaIndex=gallery.indexOf(fig);returnFocus=fig;renderMedia();dialog.showModal();videos.forEach(syncVideo);}
for(const fig of document.querySelectorAll('figure[data-media-id]')){fig.addEventListener('click',e=>{if(e.target.tagName==='VIDEO'&&e.target.controls)return;openMedia(fig);});fig.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openMedia(fig);}});}
function step(n){mediaIndex=(mediaIndex+n+gallery.length)%gallery.length;renderMedia();}dialog.querySelector('#media-prev').onclick=()=>step(-1);dialog.querySelector('#media-next').onclick=()=>step(1);dialog.querySelector('#media-close').onclick=()=>dialog.close();dialog.addEventListener('keydown',e=>{if(e.target.tagName==='VIDEO')return;if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1);});dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});dialog.addEventListener('close',()=>{viewer.replaceChildren();returnFocus?.focus({preventScroll:true});videos.forEach(syncVideo);});
})();
