const fs=require('node:fs'), path=require('node:path'), {spawn,execFileSync}=require('node:child_process')
const {once}=require('node:events')
const [format,action,episode,out,cache,ff]=process.argv.slice(2)
const {createCanvas,loadImage,GlobalFonts}=require('node:module').createRequire(path.join(cache,'package.json'))('@napi-rs/canvas')
const theme=path.resolve(__dirname,'../assets/theme.wav')
const name=format==='v'?'竖屏':'横屏'
const file=s=>path.join(out,name+s)
const serif=['Noto Serif SC','Source Han Serif SC','Songti SC','SimSun','Noto Sans CJK SC','Microsoft YaHei'].find(f=>GlobalFonts.has(f))
if(!serif)throw Error('Install a Chinese font, preferably Noto Serif SC')
const sans=['Microsoft YaHei','PingFang SC','Noto Sans CJK SC'].find(f=>GlobalFonts.has(f))||serif
const roman=GlobalFonts.has('Times New Roman')?'Times New Roman':'serif'
const V=format==='v', W=V?1080:1920, H=V?1920:1080
const canvas=createCanvas(W,H), g=canvas.getContext('2d')
const {sin,cos,PI,abs,sqrt,round,exp}=Math, tau=2*PI
const white='#faf0dc',gold='#f3ce87',cyan='#72dedf',orange='#ffa652',muted='#a1b8c9'
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x))
const ramp=(t,a,b)=>ease((t-a)/(b-a))
const mix=(a,b,t)=>a+(b-a)*t
function scope(alpha,fn){
 if(alpha<=0)return
 g.save();g.globalAlpha*=clamp(alpha);fn();g.restore()
}
function txt(s,x,y,size,color=white,font=serif,weight=600,align='center'){
 g.font=weight+' '+size+'px "'+font+'"'
 g.textAlign=align;g.textBaseline='middle';g.fillStyle=color;g.fillText(s,x,y)
}
function line(x,y,a,b,col,width=1.5){
 g.beginPath();g.moveTo(x,y);g.lineTo(a,b)
 g.lineWidth=width;g.strokeStyle=col;g.stroke()
}
function arc(x,y,r,col,w=1,start=0,end=tau,ccw=false){
 g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.arc(x,y,r,start,end,ccw);g.stroke()
}
function disk(x,y,r,col){
 g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,tau);g.fill()
}
function glow(x,y,r,col){
 const grad=g.createRadialGradient(x,y,0,x,y,r)
 grad.addColorStop(0,col);grad.addColorStop(1,col.slice(0,7)+'00')
 disk(x,y,r,grad)
}
let seed=891
function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
let sky
const spark=Array.from({length:125},()=>[random()*W,random()*H,random(),random()*tau])
function buildSky(){
 const bg=createCanvas(W,H), b=bg.getContext('2d')
 const data=b.createImageData(W,H), pixels=data.data
 const grid=Float32Array.from({length:512*512},()=>random())
 function value(x,y){
  const i=x|0,j=y|0,u=ease(x-i),v=ease(y-j)
  const a=(j&511)*512,c=((j+1)&511)*512
  return mix(mix(grid[a+(i&511)],grid[a+((i+1)&511)],u),mix(grid[c+(i&511)],grid[c+((i+1)&511)],u),v)
 }
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const u=x/W,v=y/H,rad=(u-.5)**2+(v-.43)**2
  let n=0
  for(let z=1;z<=32;z*=2)n+=value((x+400)*z/350,(y+180)*z/350)/z
  const streak=exp(-((u*.6+v*.8-.62+.17*(n-1))**2)*17)
  const energy=(.45+streak*n**2)*exp(-rad*3.2)
  const grain=3*(random()-.5),i=4*(y*W+x)
  pixels[i]=4+4.2*energy+grain;pixels[i+1]=9+12*energy+grain;pixels[i+2]=17+22*energy+grain;pixels[i+3]=255
 }
 b.putImageData(data,0,0)
 for(let i=0;i<3400;i++){
  const x=random()*W,y=random()*H,r=.35+random()**5*1.25
  b.globalAlpha=(.12+.57*random())*Math.min(1,r)*(.85-.45*y/H)
  b.fillStyle=random()<.3?'#ffddb5':'#cce5ff';b.beginPath();b.arc(x,y,r,0,tau);b.fill()
 }
 sky=bg
}
function background(t){
 g.drawImage(sky,0,0)
 spark.forEach(([x,y,r,a])=>{
   const px=(x+t*(.9+2*r))%W,py=y+4*sin(.2*t+a)
   scope(.32+.25*sin(1.1*t+a),()=>{disk(px,py,.6+r*1.4,white);if(r>.9)glow(px,py,10,'#96d4ff99')})
 })
}
function orb(im,x,y,r,ang=0){
 g.save();g.translate(x,y);g.rotate(ang);g.drawImage(im,-r,-r,2*r,2*r);g.restore()
}
function lamp(x,y,r,t,a=1){
 scope(a,()=>{
  const pulse=(t/.75)%1
  glow(x,y,6*r,'#ff6a18de');glow(x,y,2.7*r,'#ff9a22fc')
  disk(x,y,r,'#ff861c');disk(x,y,.57*r,'#fff8ca')
  arc(x,y,r*1.47,'#ffdc9c',1.8)
  scope(1-pulse,()=>arc(x,y,r*(1.5+1.9*pulse),orange,2.3))
 })
}
function dial(x,y,r,t,alpha=1){
 scope(alpha,()=>{
  arc(x,y,r,'#82cadd60',1.4)
  arc(x,y,r+17,'#98c2d337',1)
  for(let j=0;j<120;j++){
   const a=j*tau/120,l=j%10===0?13:j%5===0?8:3
   line(x+(r+18)*cos(a),y+(r+18)*sin(a),x+(r+18+l)*cos(a),y+(r+18+l)*sin(a),j%10===0?'#c8e8f999':'#aed7e54a',1.3)
  }
  arc(x,y,r+17,'#f0c3869c',2,-t*.25,-t*.25+.5)
 })
}
function header(left,right,offset=0){
 const pad=V?75:100,y=V?118:72
 txt(left,pad,y,V?31:30,gold,serif,600,'left')
 txt(right,W-pad-offset,y,V?27:26,muted,sans,400,'right')
 line(pad,y+42,W-pad-offset,y+42,'#e5d5bc39',1)
 disk(pad,y+42,3.5,gold)
}
function captions(t){
 const s=scenes.find(a=>a[0]<=t&&t<a[1])
 if(!s||!s[2])return
 const rows=V?s[2].split('|'):[s[2].replace('|','')],size=V?55:50
 const opacity=(s[0]===0?1:ramp(t,s[0]-.03,s[0]+.22))*(1-ramp(t,s[1]-.18,s[1]))
 const center=V?1575:927
 scope(opacity,()=>{
  g.shadowBlur=11;g.shadowColor='#020712'
  rows.forEach((row,i)=>{
   const y=center+(i-(rows.length-1)/2)*size*1.43+10*(1-opacity)
   const parts=s[3]?row.split(s[3]):[row];g.font='650 '+size+'px "'+serif+'"'
   let x=(W-g.measureText(row).width)/2
   for(let k=0;k<parts.length;k++){
     if(k){txt(s[3],x,y,size,gold,serif,650,'left');x+=g.measureText(s[3]).width}
     txt(parts[k],x,y,size,white,serif,650,'left');x+=g.measureText(parts[k]).width
   }
  })
 })
}
function gild(s,x,y,size,alpha=1){
 scope(alpha,()=>{
  g.shadowBlur=25;g.shadowColor='#ffa85561'
  let grad=g.createLinearGradient(0,y-size*.6,0,y+size*.6)
  grad.addColorStop(0,'#fddea3');grad.addColorStop(.42,'#fff3c8');grad.addColorStop(.94,'#c28a43')
  txt(s,x,y,size,grad,serif,800)
 })
}

function titleCard(t){
 const u=t-6,x=W/2,y=V?918:499
 glow(x,y+210,V?685:855,'#6c9bcb66')
 scope(1,()=>film.emblem(t,x,V?413:1010,V?203:204))
const a=ramp(u,0,.7)
 scope(a,()=>{
  txt('每 日  V I B E  知 识 大 赏',x,y-(V?205:171),V?32:30,gold,serif,500)
  gild(film.title,x,y+18*(1-a),Math.min(V?150:160,(W-165)/Array.from(film.title).length))
  const w=(V?305:380)*ramp(u,.24,1.4)
  line(x-w,y+124,x+w,y+124,'#dbad66ae')
  disk(x,y+124,5,gold)
  scope(ramp(u,.57,1.25),()=>txt(film.question,x,y+198,V?44:43,white,serif,500))
 })
 }

function radical(prefix,inside,answer,X,y,size){
 const width=str=>{g.font='800 '+size+'px "'+serif+'"';return g.measureText(str).width}
 const a=width(prefix),b=width(inside),c=width(answer)
 const left=X-(a+b+c+size*(answer?2.22:1.92))/2
 const rootX=left+a+.32*size
 gild(prefix,left+a/2,y,size)
 gild(inside,rootX+1.32*size+b/2,y,size)
 if(answer)gild(answer,rootX+1.9*size+b+c/2,y,size)
 scope(1,()=>{
  g.lineJoin='round';g.lineCap='round';g.strokeStyle='#ffe5a6';g.lineWidth=5
  g.shadowBlur=9;g.shadowColor='#e39a493d'
  g.beginPath()
  for(const [u,v] of [[0,.02],[.17,-.04],[.45,.51],[.76,-.69],[1.52+b/size,-.69]])
   g.lineTo(rootX+u*size,y+v*size)
  g.stroke()
 })
}
let film,scenes,cuts,duration,frames
function frame(t){
 background(t)
 const i=cuts.findLastIndex(c=>c[0]<=t)
 const [start,draw]=cuts[i]
 const alpha=i===0?1:ramp(t,start-.09,start+.19)
 if(alpha<1)scope(1-alpha,()=>cuts[i-1][1](start-.001))
 scope(alpha,()=>draw(t))
 if(t>=duration-3)txt(film.credit,W/2,V?1780:1026,V?25:23,muted,sans,400)
 captions(t)
}
function check(){
 const fit=(s,size,w)=>{
  g.font='650 '+size+'px "'+serif+'"'
  if(!s||g.measureText(s).width>w)throw Error('Shorten or fill: '+s)
 }
 fit(film.question,V?44:43,W-150)
 fit(film.credit,V?25:23,W-140)
 if(!film.title||film.title.length>8||!film.post||!film.sources||!scenes.length)throw Error('Incomplete episode')
 if(cuts[0][0]!==0||cuts.some(([t,draw],i)=>typeof draw!=='function'||!Number.isFinite(t)||t>=duration||i&&t<=cuts[i-1][0]||t>=6&&t<9&&draw!==titleCard))throw Error('Check cuts and title timing')
 if(!scenes[0][2].startsWith('你')||scenes[0][0]>.25||!scenes.filter(c=>c[0]<3).some(c=>/[?？]/.test(c[2])))console.warn('复核前三秒提问')
 let end=0
 for(const [a,b,s,key] of scenes){
  if(!Number.isFinite(a+b)||a<end||b-a<.75||b>duration||a<9&&b>6||s.split('|').length>2||key&&!s.includes(key))throw Error('Check cue: '+s)
  if(s.replace('|','').length>7*(b-a))console.warn('阅读偏快',a,s)
  end=b
  for(const row of V?s.split('|'):[s.replace('|','')])fit(row,V?55:50,W-(V?148:200))
 }
}
const clock=t=>new Date(Math.round(t*1000)).toISOString().slice(11,23).replace('.',',')
function motionProof(){
 const w=W/6,h=H/6
 const board=createCanvas(w*3,(h+30)*cuts.length),ctx=board.getContext('2d')
 ctx.fillStyle='#0a1420';ctx.fillRect(0,0,board.width,board.height)
 ctx.fillStyle=white;ctx.font='18px sans-serif'
 cuts.forEach(([a],row)=>{
  const b=cuts[row+1]?.[0]??duration,y=row*(h+30)
  ;[.1,.5,.9].forEach((f,col)=>{
   const t=mix(a,b,f)
   frame(t);ctx.drawImage(canvas,col*w,y,w,h)
   ctx.fillText(t.toFixed(2)+' s',col*w+8,y+h+21)
  })
 })
 fs.writeFileSync(file('动作对照.jpg'),board.toBuffer('image/jpeg',91))
}
function proof(){
 const ts=film.samples??(duration===48?[1.2,5,8.2,9.9,12.91,17.4,20.52,23.33,26.8,29.99,34.8,37.67,40.3,43.7,46.5]:[0,2.9,5,8.2,...Array.from({length:11},(_,i)=>9+(duration-9)*i/10.1)])
 if(ts.length!==15||!ts.includes(8.2)||ts.some(t=>!Number.isFinite(t)||t<0||t>=duration))throw Error('Need 15 sample times including 8.2')
 const cols=V?5:3,c=createCanvas(W*cols/4,H*(15/cols)/4),ctx=c.getContext('2d')
 for(const [i,t] of ts.entries()){
   frame(t);ctx.drawImage(canvas,(i%cols)*W/4,Math.floor(i/cols)*H/4,W/4,H/4)
   if(t===8.2)fs.writeFileSync(file('封面.jpg'),canvas.toBuffer('image/jpeg',96))
 }
 fs.writeFileSync(file('分镜.jpg'),c.toBuffer('image/jpeg',94))
 const sub=scenes.map(([a,b,t],i)=>[i+1,clock(a)+' --> '+clock(b),t.replace('|',V?'\n':'')].join('\n')).join('\n\n')
 fs.writeFileSync(file('字幕.srt'),sub+'\n')
 fs.writeFileSync(path.join(out,'发布文案与来源.md'),film.post+'\n\n## 资料与示意说明\n\n'+film.sources+'\n')
}
async function render(){
 const output=file('.mp4')
 if(fs.existsSync(output))throw Error('Choose a new output folder: '+output)
 const child=spawn(ff,['-hide_banner','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgba','-s',W+'x'+H,'-r','24','-i','pipe:0','-i',theme,...(duration===48?[]:['-af','aloop=loop=-1:size=1152000:start=576000,atrim=duration='+duration+',afade=t=out:st='+(duration-1.8)+':d=1.8']),'-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-threads','3','-c:a','aac','-b:a','192k','-movflags','+faststart','-shortest',file('.tmp.mp4')],{stdio:['pipe','ignore','inherit'],windowsHide:true})
 const done=once(child,'close')
 for(let i=0;i<frames;i++){
  frame(i/24)
  if(!child.stdin.write(canvas.data()))await once(child.stdin,'drain')
 }
 child.stdin.end()
 if((await done)[0]!==0)throw Error('Encoding failed')
 const opts={windowsHide:true,encoding:'utf8'}
 const status=execFileSync(ff,['-hide_banner','-loglevel','error','-xerror','-i',file('.tmp.mp4'),'-map','0:v:0','-map','0:a:0','-progress','pipe:1','-f','null','-'],opts)
 if(!status.split(/\r?\n/).includes('frame='+frames)||!status.includes('progress=end'))throw Error('Check encoded duration')
 execFileSync(ff,['-v','error','-y','-i',file('.tmp.mp4'),'-vf','select='+[0,.1,.37,.48,.78,.98].map(f=>'eq(n\\,'+Math.floor(f*frames)+')').join('+')+',scale='+W/4+':'+H/4+',tile=3x2','-frames:v','1','-q:v','2','-update','1',file('抽检.jpg')],opts)
 fs.renameSync(file('.tmp.mp4'),output)
 console.log(output,frames,'frames decoded + audio')
}
async function main(){
 film=await require(episode)({radical,g,V,W,H,createCanvas,loadImage,white,gold,cyan,orange,muted,serif,sans,roman,scope,txt,line,arc,disk,glow,orb,lamp,dial,header,gild,clamp,ease,ramp,mix,tau})
 duration=film.duration??48
 frames=duration*24
 if(!Number.isInteger(frames)||duration<10||duration>180)throw Error('Duration must be 10–180 seconds on a 24fps frame boundary')
 scenes=film.scenes
 cuts=[...film.cuts,[6,titleCard]].sort((a,b)=>a[0]-b[0])
 if(!cuts.some(c=>c[0]===9))throw Error('Missing 9s scene')
 if(fs.existsSync(file('.mp4')))throw Error('Use a fresh output folder')
 check();buildSky();proof()
 if(action==='preview')motionProof()
 if(action==='render')await render()
}
main().catch(e=>{console.error(e);process.exit(1)})

