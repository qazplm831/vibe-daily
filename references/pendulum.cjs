module.exports=({g,V,W,H,gold,white,muted,cyan,orange,scope,txt,line,arc,disk,glow,lamp,dial,header,gild,ramp,mix,tau})=>{
 const title='摆的秘密'
 const question='换个更重的球，会摆得更快吗？'
 const scenes=[
  [0,2.93,'你猜，重的摆球会先回来吗？','先'],
  [3,5.95,'一轻一重，|现在同时松手。','同时'],
  [9,11.93,'绳子一样长，|从同一个角度松手。','一样长'],
  [12,14.94,'第一次往返，打平。','打平'],
  [15,19.4,'再摆下去，|重球还是没能抢先。','重球'],
  [19.5,22.45,'换等重球，|右摆长缩至原来的四分之一。','四分之一'],
  [22.5,25.44,'盯住短摆，|看它什么时候回来。','短摆'],
  [25.5,28.42,'短摆先回来了。|继续数它们各摆了几趟。','短摆'],
  [28.5,31.42,'长摆往返两次，|短摆刚好四次。','四次'],
  [31.5,34.42,'把它们的摆动画下来。','摆动'],
  [34.5,38.93,'同一段时间，|上面一个波峰，下面两个。','两个'],
  [39,41.94,'小角度下，摆长缩到四分之一，','四分之一'],
  [42,44.94,'往返一次的时间，|就缩短到一半。','一半'],
  [45,47.95,'想让秋千摆得更快？|试试缩短摆长。','缩短摆长']
 ]
 function ball(x,y,r,warm){
  const c=warm?orange:cyan
  glow(x,y,r*1.7,warm?'#fe853642':'#68f8ff33')
  const a=g.createRadialGradient(x-.38*r,y-.48*r,r*.01,x-.2*r,y-.32*r,r*1.39)
  const tones=warm?['#fffde1','#ffd894','#cb752d','#481c16','#160f1c','#ea9853']:['#f1ffff','#94faff','#237d96','#0d253d','#081123','#82ede9']
  ;[0,.13,.42,.7,.84,1].forEach((v,i)=>a.addColorStop(v,tones[i]))
  disk(x,y,r,a);arc(x,y,r,c,1.7)
  arc(x,y,r*.9,c,2,.27,1.57)
 }
 function bob(x,y,len,cycles,warm,r){
  const angle=.173*Math.cos(cycles*tau)
  const px=x+len*Math.sin(angle),py=y+len*Math.cos(angle)
  const c=warm?orange:cyan
  line(x-63,y,x+63,y,'#cfb996',6)
  scope(.36,()=>{g.setLineDash([7,12]);line(x,y,x,y+len+66,white,1.5)})
  arc(x,y,len,c,2,Math.PI/2-.173,Math.PI/2+.173)
  line(x,y,px,py,c,3);disk(x,y,7,white)
  ball(px,py,r,warm)
 }
 function emblem(t,x,y,r){
  const yy=V?y-r+56:y-r-14
  if(V)dial(x,y,r,t,.6)
  for(const k of [-1,1])bob(x+k*r*.49,yy,r*(V?1.17:.86),(t-6)/3,k===1,r*.204)
 }
 function pair(t){
  const start=t<6,second=t>=19.5,change=ramp(t,20.2,22.14)
  const len=V?647:406,top=V?441:253,gap=V?223:399
  const time=start?0:second?Math.max(0,Math.min(6,t-22.5)):Math.min(9,t-9)
  header(start?title:second?'实验二  /  等质量，改变摆长':'实验一  /  改变质量','理想单摆  ·  小角度')
  for(const i of [-1,1]){
   const x=W/2+gap*i,right=i===1,c=right?orange:cyan
   const ratio=right?mix(1,.25,change):1,cycles=start?.25*(1-ramp(t,0,2.55)):time/(right&&second?1.5:3)
   txt(second?(right&&t>20.2?'摆长 × 1/4':'摆长 × 1'):right?'400 克':'100 克',x,top-65,V?46:43,c)
   bob(x,top,len*ratio,cycles,right,(V?64:46)*(start?1.18-.18*ramp(t,0,5):1))
   const by=V?1300:775
   if(!start){
    if(time>0&&time<6.01&&t<28.5&&cycles%1<.22)scope(1-(cycles%1)/.22,()=>arc(x,by,79+cycles%1*77,c,3))
    txt(Math.floor(cycles+.00001)+' 次',x,by,V?59:50,white)
   }else txt(t<3?right?'重球':'轻球':'？',x,by,V?48:43,white)
  }
 }
 function waves(t){
  header('把时间摊开','纵轴为摆角  ·  横轴为时间')
  const u=ramp(t,31.5,36.2)
  for(let i=1;i<=2;i++){
   const y=V?523+(i-1)*552:307+(i-1)*373,A=V?128:102,c=i===1?cyan:orange
   const x0=V?142:352,len=W-2*x0
   txt(i===1?'长摆':'短摆',x0,y-A-77,38,c)
   line(x0,y,x0+len,y,'#c7daf680')
   g.beginPath()
   for(let k=0;k<=400;k++){
    const v=u*k/400
    g.lineTo(x0+len*v,y+A*Math.cos(v*tau*i))
   }
   g.strokeStyle=c;g.lineWidth=5;g.stroke()
   lamp(x0+len*u,y+A*Math.cos(u*tau*i),10,t)
   for(let j=0;j<i;j++)if(u>=(j+.5)/i)disk(x0+len*(j+.5)/i,y-A,10,white)
  }
 }
 function result(t){
  header('单摆周期','同一地点  ·  小角度近似')
  const x=W/2,y=V?856:490
  dial(x,y,V?398:285,t,.75)
  txt('摆长',x,y-163,40,cyan)
  gild('1  →  1/4',x,y-81,78)
  line(x-186,y,x+186,y,'#ffffff55')
  scope(ramp(t,41.6,42.35),()=>{
   txt('往返用时',x,y+64,40,cyan);gild('1  →  1/2',x,y+154,78)
  })
 }
 function close(t){
  header(title,'秋千  ·  简化示意')
  const len=(V?764:453)*mix(1,.63,ramp(t,45,46.6)),x=W/2,y=V?443:250
  const a=.17*Math.cos(tau*(t-45)/2.5),px=x+len*Math.sin(a),py=y+len*Math.cos(a)
  line(x-203,y,x+203,y,gold,11)
  for(const k of [-1,1])line(x+k*119,y,px+k*119,py,cyan,5)
  line(px-158,py,px+158,py,gold,28)
  lamp(px,py,10,t)
 }
 return {title,question,scenes,emblem,cuts:[[0,pair],[9,pair],[19.5,pair],[31.5,waves],[39,result],[45,close]],
 credit:'OpenStax  ·  University Physics Vol. 1  ·  §15.4 Pendulums',
 post:'# 100 克对 400 克，哪个摆球先回来？\n\n一个 100 克，一个 400 克。同时松手，先猜谁赢。第二轮换成两个等重的球，把右边的摆长缩到四分之一。\n\n每日 Vibe 知识大赏｜摆的秘密\n\n#Vibe知识大赏 #物理实验 #生活中的物理 #科普',
 sources:'[OpenStax · Pendulums](https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums)\n\n同一重力场、忽略阻力与绳重，摆角约 10°。理想单摆的小角度周期约为 2π√(L/g)。次数按回到同侧起点计。画面按示意时间演示，波形横轴覆盖长摆的一个周期。秋千只作类比。'}
}
