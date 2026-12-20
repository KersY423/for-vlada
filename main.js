
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)],reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const animate=(el,frames,ms,delay=0)=>{if(!reduce)el.animate(frames,{duration:ms,delay,easing:'cubic-bezier(.18,.76,.25,1)',fill:'backwards'})};
const symbol=id=>'<svg viewBox="0 0 24 24"><use href="#'+id+'"/></svg>';
function fit(){let h=$('h1');h.style.setProperty('--fit',(innerWidth<=760?.908:.566)*document.documentElement.clientWidth/h.offsetWidth)}
fit(); document.fonts.ready.then(fit);document.fonts.addEventListener('loadingdone',fit);addEventListener('resize',fit);
$('.tape').innerHTML=['красивая','добрая','смешная','с характером','настоящая','Влада'].map(x=>'<span>'+x+'<svg viewBox="0 0 100 100"><use href="#flash"/></svg></span>').join('').repeat(4);
all('.eq').forEach(e=>e.innerHTML='<i></i>'.repeat(7));
const group=fn=>'<g>'+Array.from({length:24},(_,i)=>'<path d="'+fn(i)+'"/>').join('')+'</g>';
const vec='<svg viewBox="0 0 1440 900" fill="none" stroke="white" preserveAspectRatio="none" aria-hidden="true" ';
all('.waves').forEach(el=>{el.innerHTML=vec+'stroke-opacity=".44" stroke-width="1">'+group(i=>'M-165 '+(150+14*i)+' C 220 '+(189+6*i)+' 540 '+(1380-9*i)+' 1010 '+(306+12*i)+' S 1520 60 1670 95')+group(i=>'M-260 '+(840+i*8)+' Q 110 '+(930-18*i)+' 480 '+(824+5*i)+' T 1100 '+(690-14*i)+' T 1750 775')+'</svg>'});
all('.mesh').forEach(el=>el.innerHTML=vec+'stroke-opacity=".29">'+Array.from({length:24},(_,i)=>'<ellipse cx="1040" cy="410" rx="840" ry="'+(172+i*12)+'" transform="rotate('+(-42+i*.82)+' 1040 410)"/>').join('')+'</svg>');
function swipe(el,cb){let x,y;el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});el.addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>44&&Math.abs(dx)>Math.abs(dy)*1.3)cb(dx<0?1:-1)},{passive:true})}
const traits=[
 ['Душа','С тобой можно начать с глупой шутки, а через пять минут уже говорить о самом важном.',6],
 ['Доброта','Когда ты спрашиваешь «как ты?», тебе правда хочется услышать ответ. И это так ценно.',0],
 ['Глаза','Обожаю тот момент, когда ты ещё держишь серьёзное лицо, а глаза уже смеются.',8],
 ['Красота','В этом платье ты просто вау. Хотя, если честно, в обычной толстовке тоже.',5],
 ['Характер','В тебе так здорово сочетаются мягкость и умение стоять на своём. Это я в тебе особенно ценю.',3]];
let active=0;
const panels=traits.map(([name,body,n],i)=>{let b=document.createElement('button');b.innerHTML='<span class="photo p'+n+'"></span><span class="number">0'+(i+1)+'</span><span class="plus">+</span><span class="vertical">'+name+'</span><span class="caption"><b>'+(i===2?'Твои ':i===4?'Твой ':'Твоя ')+name.toLowerCase()+'</b><span>'+body+'</span></span>';b.setAttribute('aria-label',name+'. '+body);b.onclick=()=>select(active===i?i+1:i);$('.panels').append(b);return b});
function select(i){active=(i+5)%5;panels.forEach((b,j)=>b.setAttribute('aria-pressed',j===active))}
select(0);$('#about .prev').onclick=()=>select(active-1);$('#about .next').onclick=()=>select(active+1);swipe($('.panels'),d=>select(active+d));
let audio=$('audio'),seek=$('.seek input'),play=$('.play'),floating=$('.floating'),musicVisible=false;
const fmt=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
let bars=[14,17,18,19,19,20,27,24,29,49,47,65,77,90,89,91,59,92,84,76,91,95,48,73,86,77,88,96,68,67,90,77,92,94,67,84,76,84,98,74,72,86,73,92,92,73,71,47,55,56,44,47,55,24,24,26,25,24,58,77,85,91,87,58,77,89,78,93,98,75,85,88,77,95,100,81,74,81,67,86,87,63,76,71,74,95,66,65,27,18,18,18,17,18,17,17,18,17,17,18].map(v=>{let b=document.createElement('i');b.style.height=v+'%';$('.bars').append(b);return b});
function updateSong(){
 let t=audio.currentTime,d=Number.isFinite(audio.duration)&&audio.duration>0?audio.duration:136.1,r=t/d;seek.value=Math.round(r*1000);seek.setAttribute('aria-valuetext',fmt(t)+' из '+fmt(d));$('#elapsed').textContent=fmt(t);$('#duration').textContent=fmt(d);
 bars.forEach((b,i)=>b.style.opacity=i<=r*100?1:.45)
}
function songState(){
 let on=!audio.paused;
 $('#song').classList.toggle('sounding',on);play.innerHTML=symbol(on?'pause':'play');play.setAttribute('aria-label',on?'Пауза':'Включить песню');floating.hidden=!on||musicVisible;
 $('.note').textContent=on?'вот тут я вспоминаю тебя ♫':audio.currentTime>0&&!audio.ended?'продолжим? ♫':'нажми, чтобы послушать ♫';
}
play.onclick=async()=>{if(!audio.paused){audio.pause();return}try{await audio.play()}catch{$('.note').textContent='Не удалось включить трек. Попробуй ещё раз.'}};
floating.onclick=()=>audio.pause();
seek.oninput=()=>{if(Number.isFinite(audio.duration)&&audio.duration)audio.currentTime=audio.duration*seek.value/1000;updateSong()};
audio.ontimeupdate=audio.onloadedmetadata=updateSong;audio.onplay=audio.onpause=audio.onended=songState;updateSong();
new IntersectionObserver(es=>{musicVisible=es[0].isIntersecting;floating.hidden=audio.paused||musicVisible}).observe($('.player'));
const scenes=[['Город<br>зажёг огни','а ты всё равно ярче',1],['Как с<br>обложки','даже за кадром',6],['Балбеска<br>и пюрешка','дуэт года',0]];
let frame=0,elapsed=0,playing=!reduce,visible=false,stamp=0;
const thumbs=scenes.map(([x,y,n],i)=>{let b=document.createElement('button');b.innerHTML='<span class="photo p'+n+'"></span>';b.setAttribute('aria-label',x.replace('<br>',' ')+' '+y);b.onclick=()=>scene(i);$('.film').append(b);return b});
function displayTime(){
 let t=(elapsed+frame*6800)/1000;$('.progress div').style.transform='scaleX('+elapsed/6800+')';$('.timecode').textContent='00:00:'+String(Math.floor(t)).padStart(2,'0')+':'+String(Math.floor(t%1*24)).padStart(2,'0');
}
function scene(i){
 frame=(i+3)%3;elapsed=0;let [h,s,n]=scenes[frame];$('.scene h2').innerHTML=h;$('.subtitle').textContent=s;
 $('.count').textContent='0'+(frame+1)+' / 03';thumbs.forEach((b,j)=>b.setAttribute('aria-pressed',j===frame));
 $('.movie').innerHTML='<span class="photo p'+n+'"></span>';
 animate($('.movie'),[{clipPath:'inset(0 0 0 100%)',filter:'brightness(1.7)'},{clipPath:'inset(0 0 0 0%)',filter:'brightness(1)'}],740);
 animate($('.scene h2'),[{transform:'translateY(17%)',opacity:0},{transform:'none',opacity:1}],650);
 animate($('.subtitle'),[{clipPath:'inset(-50% 100% -50% -10%)'},{clipPath:'inset(-50% -15% -50% -10%)'}],860,170);
 animate($('.film'),[{transform:'translateX(10%)'},{transform:'none'}],610);displayTime()
}
function transport(){
 $('.slidePlay').setAttribute('aria-label',playing?'Приостановить фотоальбом':'Продолжить показ');$('.slidePlay').innerHTML=symbol(playing?'pause':'play');$('.movie').style.setProperty('--run',playing&&visible?'running':'paused')
}
function tick(t){if(!visible)return;if(playing&&!document.hidden&&!document.querySelector('dialog[open]')){elapsed+=Math.min(t-stamp,100);if(elapsed>=6800)scene(frame+1);displayTime()}stamp=t;requestAnimationFrame(tick)}
scene(0);transport();
$('#album .prev').onclick=()=>scene(frame-1);$('#album .next').onclick=()=>scene(frame+1);$('.slidePlay').onclick=()=>{playing=!playing;transport()};swipe($('#album'),d=>scene(frame+d));
new IntersectionObserver(es=>{let prev=visible;visible=es[0].intersectionRatio>.28;transport();if(visible&&!prev){stamp=performance.now();requestAnimationFrame(tick)}},{threshold:[0,.28,.32]}).observe($('#album'));
const dlg=$('dialog');
function read(){if(dlg.open||$('.envelope').classList.contains('open'))return;$('.envelope').classList.add('open');setTimeout(()=>{dlg.showModal();animate($('article'),[{opacity:0,translate:'0 90px',rotate:'10deg'},{opacity:1,translate:'0 0',rotate:'-2deg'}],500)},reduce?0:450)}
$('.read').onclick=$('.envelope').onclick=read;$('.close').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};dlg.onclose=()=>$('.envelope').classList.remove('open');
if(!reduce){
 const layers=all('.waves,.mesh');function move(){layers.forEach(el=>{let r=el.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)el.style.setProperty('--y',(-r.top*.065)+'px')});$('#star').style.translate='0 '+Math.min(scrollY*.16,innerWidth*.085)+'px'}
 addEventListener('scroll',move,{passive:true});move();
 const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){
 let el=e.target;
 animate(el,[{opacity:0,translate:'0 55px'},{opacity:1,translate:'0 0'}],810,el.matches('.panels button')?panels.indexOf(el)*85:0);
 obs.unobserve(el)
 }}),{threshold:.12});
 all('.intro,.panels button,.title,.music,.record,.scene,.film,.ending,.envelope').forEach(el=>obs.observe(el));
 addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){$('#star').style.rotate=((e.clientX/innerWidth-.5)*35)+'deg';$('.glints').style.translate=(e.clientX/innerWidth*12)+'px '+(e.clientY/innerHeight*14)+'px'}})
}

const viewer=$('.viewer'),order=[1,6,0,4,7,5,3,8,2,9];
let viewed=0;
function fullPhoto(i){
 viewed=(i+order.length)%order.length;
 let v=$('.full .photo');
 v.className='photo p'+order[viewed];
 v.setAttribute('aria-label','Фото '+(viewed+1)+' из 10');
 $('.position').textContent=String(viewed+1).padStart(2,'0')+' / 10';
 animate(v,[{opacity:.12,scale:.96},{opacity:1,scale:1}],410)
}
$('.allphotos').onclick=()=>{viewer.showModal();fullPhoto(frame);$('.movie').style.setProperty('--run','paused')};
$('.viewer .close').onclick=()=>viewer.close();
viewer.onclose=()=>transport();
$('.viewer .prev').onclick=()=>fullPhoto(viewed-1);$('.viewer .next').onclick=()=>fullPhoto(viewed+1);
viewer.addEventListener('keydown',e=>{if(e.key==='ArrowRight')fullPhoto(viewed+1);if(e.key==='ArrowLeft')fullPhoto(viewed-1)});
swipe($('.full'),d=>fullPhoto(viewed+d));

const star=document.querySelector('#star'),gl=star.getContext('webgl',{alpha:true,antialias:true,preserveDrawingBuffer:true});
if(gl){
let prog=gl.createProgram();
function shader(kind,src){
 let sh=gl.createShader(kind);gl.shaderSource(sh,src);gl.compileShader(sh);
 if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(sh));
 gl.attachShader(prog,sh)
}
shader(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}');
shader(gl.FRAGMENT_SHADER,`
precision highp float;
uniform float angle;
mat2 rot(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
float shape(vec3 p){
 p.xz=rot(angle)*p.xz;
 p.xy=rot(-.30+angle*.34)*p.xy;
 p.z*=1.24;
 float d=length(p)-.38;
 for(int i=0;i<5;i++){
   float h=clamp((p.y-.14)/.72,0.,1.);
   h=clamp(h-.45*length(vec2(p.x,p.z)),0.,1.);
   float k=length(p-vec3(0.,.14+.72*h,0.))-mix(.31,.075,h);
   float b=clamp(.5+.5*(k-d)/.22,0.,1.);
   d=mix(k,d,b)-.22*b*(1.-b);
   p.xy=mat2(.309017,-.951057,.951057,.309017)*p.xy;
 }return d*.76;
}
void main(){
 vec2 uv=gl_FragCoord.xy/160.-1.;
 vec3 p=vec3(uv,1.3);
 for(int i=0;i<50;i++){float d=shape(p);p.z-=d;if(d<.0004||p.z< -1.05)break;}
 if(p.z< -1.||shape(p)>.003)discard;
 vec2 e=vec2(.001,0.);
 vec3 n=normalize(vec3(shape(p+e.xyy)-shape(p-e.xyy),shape(p+e.yxy)-shape(p-e.yxy),shape(p+e.yyx)-shape(p-e.yyx)));
 vec3 r=reflect(vec3(0.,0.,-1.),n);
 float y=r.y+.22*r.x+.16*sin(6.*r.x+1.5*r.z);
 vec3 col=mix(vec3(.12,.10,.18),vec3(.85,.84,.99),smoothstep(.0,.54,y));
 col+=vec3(.97,.95,1.)*smoothstep(.55,.98,y);
 col=mix(col,vec3(.77,.74,.92),1.-smoothstep(-.76,-.07,y));
 col+=.78*exp(-abs(y+.33)*11.);
 col*=1.-.84*smoothstep(.35,.47,r.x-.32*r.z)*(1.-smoothstep(.54,.65,r.x-.32*r.z));
 col+=1.2*pow(max(0.,dot(r,normalize(vec3(-.72,.38,.55)))),14.);
 col+=1.3*exp(-abs(r.x+.75)*22.)+.9*pow(1.-max(0.,n.z),3.);
 gl_FragColor=vec4(col,1.);
}`);
gl.linkProgram(prog);gl.useProgram(prog);
let buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
let id=gl.getAttribLocation(prog,'a');gl.enableVertexAttribArray(id);gl.vertexAttribPointer(id,2,gl.FLOAT,false,0,0);
let ang=gl.getUniformLocation(prog,'angle'),last=-100;
function render(t){
 if(t-last>50&&scrollY<innerHeight*1.25&&!document.hidden){
 gl.uniform1f(ang,.38*Math.sin(t*.0012)+scrollY*.006);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3);last=t;
 }
 if(!reduce)requestAnimationFrame(render)
}
render(0)
}else star.outerHTML='<span id="star">★</span>';


