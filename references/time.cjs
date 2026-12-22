module.exports=({radical,g,V,W,H,gold,white,muted,cyan,orange,scope,txt,line,arc,disk,glow,lamp,dial,header,gild,ramp,mix,tau,roman,clamp})=>{
const {sin,cos,PI,abs,floor}=Math
const title='时间的中点',question='为什么长大后，日子好像越过越快？'
const words=[
['你有没有觉得，|一年过得越来越快了？','越来越快'],
['活到80岁，|20岁就过了“一半”？','一半'],null,
['想象一下，今天你刚满 5 岁。','5 岁'],
['刚过去的这一年，|占你人生的五分之一。','五分之一'],
['等你过完 20 岁生日，','20 岁'],
['同样一年，只占二十分之一。','二十分之一'],
['如果时间的分量，|取决于它占人生的比例呢？','比例'],
['把时间切得越来越细。','切'],
['假设年龄翻倍，|同样一小段时间的分量减半。','减半'],
['把这些分量累加起来，|就得到一条对数曲线。','对数曲线'],
['在这把尺子上，|年龄每翻一倍，都走一样远。','翻一倍'],
['从 5 岁到 20 岁，翻了两次。','20 岁'],
['从 20 岁到 80 岁，|也翻了两次。','两次'],
['15年和60年，|模型给的分量相同。','相同'],
['从5岁算到80岁，|中点是20 岁。','20 岁'],
['可谁规定要从 5 岁算起？','5 岁'],
['从1岁算，|中点就成了约8.9 岁。','8.9 岁'],
['假设一改，中点就变。|现实呢？','假设'],
['调查问了499人，|从14岁到94岁。','499'],
['年龄最多解释了|时间感受差异的一成。','一成'],
['再试试回忆。|别看表，坐两趟车。','回忆'],
['第一趟，穿过一座城。','第一趟'],['又一班列车，又一排熟悉的窗。','又'],['驶过街角，还是那排窗。','那排窗'],
['第二趟，翻过雪山。','第二趟'],['沿着海岸，经过灯塔。','灯塔'],['天黑时，烟花开了。','烟花'],
['回想一下，哪趟坐得更久？','更久'],['两趟的画面，都放了 9 秒。','9 秒'],
['第一趟更短吗？|来看看实验。','第一趟'],
['事后回想时，重复的活动|往往被估得更短。','更短'],
['若提前知道要估时，|有次结果反了过来。','反了过来'],
['感觉时间过得快，|也许和回忆有关。','回忆'],
['换把尺子，|20岁就未必是中点。','尺子'],
['回想今年，你最先想起哪一幕？','哪一幕']]
const scenes=words.flatMap((v,i)=>v?[[3*i,3*i+2.98,...v]]:[])
const X=W/2
function fraction(t){
 header('一年有多长？','占已度过人生的比例')
 for(let i=0;i<2;i++){
 const n=i?20:5,u=ramp(t,9.1+i*6,11.7+i*6),f=ramp(t,11.73+i*6,12.76+i*6)
 const x=V?X:i?1360:560,y=V?493+i*618:462,r=V?192:213
 scope(i?ramp(t,14.8,15.49):1,()=>{
 dial(x,y,r+12,t,.8)
 for(let j=0;j<n;j++){
 const a=-PI/2+j*tau/n,b=a+tau/n*clamp(u*n-j)
 if(b>a+.027)arc(x,y,r-29,j===n-1?orange:cyan,44,a+.018,b-.009)
 }
 lamp(x+(r-29)*sin(tau*u),y-(r-29)*cos(tau*u),8,t)
 gild(Math.round(n*u)+' 岁',x,y,62)
 scope(f,()=>txt('1 / '+n+'   =   '+100/n+'%',x,y+r+86,51,gold))
 })
 }
}
function graph(t){
 header('比例假设','数学模型  ·  非实测')
 const w=V?802:1290,x=X-w/2,y=V?1084:680,h=V?527:369
 const f=ramp(t,29.38,31.93),N=t<24?8:t<25?16:t<26?32:80
 const a=ramp(t,21,23.74)
 const point=v=>y-h*mix(1/(1+15*v),Math.log(1+15*v)/Math.log(16),f)
 const vtitle=V?335:195
 txt(t<30?'同样一小段时间的分量':'从 5 岁起累积的主观时间',X,vtitle,V?45:39,white)
 line(x,y,x+w,y,muted,2);line(x,y,x,y-h-43,muted,2)
 for(let i=0;i<N;i++){
 const v=i/N
 if(v<a)rect(x+v*w+1,point(v),w/N-2,y-point(v),grad(0,y-h,0,y,'#ffd2729c','#5daabb42'))
 }
 g.beginPath()
 for(let j=0;j<=400;j++){const v=j/400*a;g.lineTo(x+w*v,point(v))}
 g.strokeStyle=gold;g.lineWidth=4;g.stroke()
 for(let age of [5,20,40,80]){
 const v=(age-5)/75
 txt(age+' 岁',x+w*v,y+50,31,muted)
 if(v<=a)lamp(x+w*v,point(v),8,t)
 }
 const msg=t<24?'年龄越大，一年占比越小':t<27?'把横轴上的时间分成 '+N+' 段':t<30?'每单位时间的分量 ∝ 1 / 年龄':'S(t) = ln(t / 5)'
 txt(msg,X,V?1305:810,43,cyan)
}
function ruler(t){
 header('两把时间尺','起点与终点均为假设')
 const start=mix(5,1,ramp(t,48,49.66)),m=Math.sqrt(start*80)
 const w=V?799:1290,x=X-w/2,top=V?485:329,gap=V?501:325
 const p=ramp(t,35.97,38.54),q=ramp(t,38.97,41.49)
 const lab=n=>Number(n.toFixed(1))+''
 for(let i=0;i<2;i++){
 const y=top+i*gap
 const pos=n=>x+w*(i?Math.log(n/start)/Math.log(80/start):(n-start)/(80-start))
 const center=pos(m)
 txt(i?'对数刻度':'实际年数',X,y-(V?155:126),40,i?gold:white)
 line(x,y,x+w,y,'#a0c6de82',4)
 if(i&&t<48)for(let j=1;j<4;j++){const xx=x+j*w/4;line(xx,y-21,xx,y+21,gold,3);if(j!==2)txt((5*2**j)+' 岁',xx,y+54,30,muted)};for(let k=1;k<=80;k++)if(k>=start)line(pos(k),y-10,pos(k),y+10,'#bad5e699',1.4)
 const left=mix(x,center,p),right=mix(center,x+w,q)
 line(x,y,left,y,cyan,8);if(p>0)lamp(left,y,10,t)
 if(q){line(center,y,right,y,orange,8);lamp(right,y,10,t)}
 for(const n of [start,m,80]){
 if(n===m&&t<35.9&&!i)continue
 disk(pos(n),y,7,white)
 txt(lab(n)+' 岁',pos(n)+(!i&&V&&m<15?(n===start?-28:n===m?28:0):0),y+54,V?32:38,n===m?gold:white)
 }
 if(t<47.97){
 for(let k=0;k<2;k++)scope(k?q:p,()=>{
 const xx=k?(center+x+w)/2:(x+center)/2
 txt(i?'× 4':k?'60 年':'15 年',xx,y-52,37,k?orange:cyan)
 })
 }else if(!i)txt('起点改变',X,y-53,31,muted)
 }
 if(t<42){
  gild(t<36?'5  →  10  →  20  →  40  →  80':'每翻一倍，对数刻度走一格',X,V?1287:814,V?49:43)
  return
 }
 const inside=t<48?'5 × 80':t<49.65?'起点 × 终点':'1 × 80'
 const answer=t<48?'= 20 岁':t<49.65?'':'≈ 8.9 岁'
 const size=V?60:52,y=V?1287:810
 radical('中点 =',inside,answer,X,y,size)
}
function rewind(t){
 const f=ramp(t,63,65.98)
 watch(X,mid,(V?275:201)*(1-.65*f),t)
 for(let j=0;j<3;j++)at(X+(j-1)*(V?302:446),mid+(1-f)*1069,(V?.29:.43)*f+.001,()=>postcard(j+1,1.69),.09*(j-1))
 header('时间与记忆','两段动画  ·  体验示意')
}
function recall(t){
 const f=ramp(t,101,103)
 for(let j=0;j<4;j++){
 const a=j*tau/4+t*.26
 at(X+cos(a)*(V?311:567)*(1-f),mid+sin(a)*(V?393:218)*(1-f),.27-.16*f,()=>postcard(j,1.69),sin(a)*.23)
 }
 scope(f,()=>{watch(X,mid,V?272:208,t);gild('20 岁？',X,V?1249:793,59)})
}

const at=(x,y,s,fn,a=0)=>scope(1,()=>{g.translate(x,y);g.rotate(a);g.scale(s,s);fn()})
const mid=V?807:499
function grad(x,y,X,Y,...cs){const a=g.createLinearGradient(x,y,X,Y);cs.forEach((c,i)=>a.addColorStop(i/(cs.length-1),c));return a}
function rect(x,y,w,h,c,r=0){g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill()}
function poly(p,c){g.beginPath();for(let a of p)g.lineTo(...a);g.closePath();g.fillStyle=c;g.fill()}
function watch(x,y,r,t){
 at(x,y,r/255,()=>{
 const metal=grad(-238,-188,227,221,'#76461a','#fff1a8','#8a481e','#f6c77d','#5d351c','#ffea9f')
 glow(0,0,378,'#ffb75555')
 arc(0,-283,40,'#bd8d43',11);arc(0,-283,44,'#ffe7a4',2)
 rect(-26,-291,52,50,metal,8)
 for(let j=-19;j<22;j+=7)line(j,-285,j,-254,'#704520',3)
 disk(0,0,255,metal);disk(0,0,241,grad(-100,-212,113,207,'#162b3f','#06101e','#213845'))
 for(let R of [177,184,231,244,251])arc(0,0,R,'#f5d294b0',1.5)
 for(let i=0;i<60;i++){
 const a=i*tau/60
 line(225*sin(a),-225*cos(a),(i%5?218:207)*sin(a),-(i%5?218:207)*cos(a),gold,i%5?1:4)
 if(i%5===0)txt(String(i/5||12),155*sin(a),-155*cos(a),31,white,roman,500)
 }
 for(let [a,h,w,c] of [[-.97+t*.04,98,9,gold],[.95+t*.48,146,6,white],[t*2.7,201,2.8,orange]])at(0,0,1,()=>{
 poly([[-w,24],[-w,-h*.63],[0,-h],[w,-h*.63],[w,24]],c)
 if(h>170)lamp(0,-h,5,t)
 },a)
 disk(0,0,12,metal);disk(0,0,6,'#391f16')
 },.07*sin(t*2))
}
function emblem(t,x,y,r){watch(x,V?y+15:910,V?173:110,t)}
function intro(t){
 const end=t>=45,u=end?t-45:t,k=end?ramp(u,0,2.65):ramp(t,0,5.9)
 const R=(V?320:232)*(1-.23*k)
 glow(W/2,mid,645,'#4887aa55')
 for(let i=0;i<68;i++){
 const a=i*2.4+t*(.2+i%4*.1),r=R*1.21+(i*51+t*93)%710
 scope(.45,()=>arc(W/2,mid,r,i%3?gold:cyan,1.4,a,a+.06*(1+i%3)))
 }
 if(!end)for(let i=0;i<12;i++){
 const f=(t*.36-i/12+2)%1,a=-1.6+f*3.25
 const x=W/2+sin(a)*(V?444:717),y=mid-cos(a)*182+sin(f*7)*91
 scope(sin(f*PI)*.92,()=>at(x,y,.85+f*.47,()=>{
 rect(-60,-67,120,126,'#fae3b6',7);rect(-60,-68,120,30,'#a54730',6)
 txt((i+1)+'月',0,12,37,'#33281d')
 },a*.44))
 }
 watch(W/2,mid,R,t)
 if(end)for(let i=0;i<3;i++){
 const a=i*tau/3+u*.53
 const r=1-ramp(u,1.15,2.92)
 scope(r,()=>at(W/2+(V?356:572)*cos(a)*r,mid+(V?408:223)*sin(a)*r,.24,()=>postcard(i+1,t),.13*sin(a)))
 }
}
function ridge(h,c,t,step){
 const p=[[-501,303]]
 for(let i=-2;i<=12;i++){
 const x=-500+i*step-(t*31)%step
 p.push([x,h-57*cos(i*31.2+i*3)],[x+step*.5,h-82+33*sin(i*12.9)])
 }
 p.push([1100,304]);poly(p,c)
}
function train(x,y,s){
 at(x,y,s,()=>{
 rect(-740,-75,878,84,'#dad8bd',14)
 rect(-740,-24,876,12,'#be542b')
 for(let i=-700;i<115;i+=65)rect(i,-62,48,30,'#223646',5)
 for(let i=-680;i<84;i+=182)rect(i,-73,31,76,'#777f83',3)
 rect(71,-65,58,37,'#34485c',6);disk(126,-13,6,'#ffffce');glow(126,-12,53,'#fff09d88')
 })
}
function landscape(i,t){
 const palette=[['#234e71','#f4ae6a','#775669'],['#257497','#b2e7de','#eb9261'],['#604876','#f5a875','#fff0ae'],['#070d21','#212958','#9a5980']][i]
 rect(-500,-300,1000,600,grad(0,-300,0,260,...palette))
 if(i!==3){
 const sx=176-t*19
 glow(sx,-98,167,'#ffd46e9f');disk(sx,-98,54,'#fff1be')
 for(let j=0;j<8;j++)rect(440-(j*177+t*41)%1110,-250+j*32,98+(j%3)*57,7,'#fff3db58',4)
 }
 if(i===0||i===3){
 for(let k=0;k<2;k++)for(let j=-1;j<19;j++){
 const x=-500+j*86-(t*(42+k*41))%86,h=96+127*(.5+.5*cos((j+floor(t*(42+k*41)/86))*42.6))+k*51
 rect(x,200-h,82,365,k?'#1b2b43':'#504960')
 for(let f=0;f<3;f++)for(let a=0;a<h/29;a++)if(((j+floor(t*(42+k*41)/86))*27+f+a*4)%5)rect(x+11+f*23,212-h+26*a,12,11,(f+a+j)%3?'#f5b86c8a':'#7697a568')
 }
 if(!i){
 rect(-500,143,1000,43,'#132135')
 train(-620+t*647,121,.95)
 for(let j=0;j<6;j++){
 const x=600-((j*247+t*311)%1420)
 rect(x,-240,10,622,'#142332');line(x-43,-203,x+42,-203,'#162539',7)
 }
 line(-500,-186,500,-155,'#0f2234',4)
 }
 }
 if(i===1){
 ridge(30,'#57809a',t,159)
 for(let j=0;j<5;j++){
 const x=-643+j*295-t*61,h=-149+75*sin(j*8)
 poly([[x-281,211],[x,h],[x+284,211]],'#34506b')
 poly([[x,h],[x+284,211],[x+42,114]],'#183450')
 poly([[x,h],[x-99,h+125],[x-26,h+76],[x-6,h+111],[x+30,h+68],[x+76,h+96]],'#f2eee1')
 }
 ridge(209,'#1a3448',t,134)
 at(-222+t*45,-62-t*38,.91,()=>{
 for(let j=-1;j<=1;j+=2)line(20*j,47,j*11,85,'#2f2533',2)
 disk(0,0,56,'#ba4330');rect(-13,81,26,17,'#633b23',4)
 for(let r of [38,16]){g.beginPath();g.ellipse(0,0,r,56,0,0,tau);g.fillStyle=r===38?'#ffe4ac':'#df6434';g.fill()}
 })
 }
 if(i===2){
 rect(-500,75,1000,230,grad(0,75,0,301,'#448399','#102f51'))
 for(let j=0;j<67;j++)rect(537-(j*171+t*107)%1180,79+j*3.2,23+(j%4)*16,3,j%3?'#91d4dc88':'#ffdc8b')
 at(175-116*t,0,1,()=>{
 poly([[-146,185],[-87,70],[82,30],[189,174]],'#1d3048')
 poly([[-40,84],[-20,-117],[21,-117],[44,84]],'#ffe1aa')
 for(let j=0;j<2;j++)rect(-26-j*6,-88+j*85,52+j*12,33,'#b4402f')
 rect(-31,-151,62,43,'#182637');poly([[-42,-150],[0,-184],[42,-150]],'#a33b30')
 poly([[0,-129],[656,-180+135*sin(t*2)],[656,-41+135*sin(t*2)]],'#ffde866a')
 lamp(0,-128,12,t)
 })
 at(-326+t*95,156+sin(t*4)*7,1,()=>{
 poly([[-58,0],[64,0],[36,26],[-36,26]],'#271d2d')
 poly([[0,-119],[0,-6],[-54,-6]],white);poly([[7,-80],[7,-6],[51,-6]],gold)
 })
 }
 if(i===3){
 for(let j=0;j<5;j++){
 const p=(t*.69+j*.31)%1,x=-341+j*165,y=-135+sin(17*j)*63
 if(p<.28){lamp(x,mix(162,y,p/.28),6,t);continue}
 for(let k=0;k<51;k++){
 const f=(p-.28)/.72,a=k*2.399,r=(75+k%7*20)*(1-(1-f)**3)
 const px=x+r*cos(a),py=y+r*sin(a)+92*f*f
 scope(1-f,()=>{line(px,py,px-14*cos(a),py-14*sin(a),j%2?gold:cyan,3);disk(px,py,2,white)})
 }
 }
 }
 rect(-500,232,1000,69,'#0a1828')
 for(let j=0;j<8;j++)rect(519-(j*171+t*548)%1250,246,94,5,'#8697a9')
}


function postcard(i,t){
 rect(-482,-288,964,576,'#e9d8ad',15)
 scope(1,()=>{rect(-463,-267,926,534,'#12202d',9);g.clip();landscape(i,t%3)})
}
function trip(t){
 const b=t>=18,u=t-(b?18:9),j=floor(u/3),local=u%3
 header(b?'第二趟   /   沿途':'第一趟   /   通勤','车窗视角   ·   情景演示')
 const x=W/2,y=V?736:469
 at(x,y,V?.976:1.117,()=>{
  glow(0,0,711,'#b4854844')
  rect(-489,-298,978,596,grad(-440,-300,432,288,'#e6c899','#44515d','#c3ab8e','#4d514a'),64)
  scope(1,()=>{
   rect(-475,-284,950,568,'#1e3041',52);g.clip()
   landscape(b?j+1:0,local)
   const bar=526-ramp(local,2.57,3)*591-ramp(local,0,.43)*0
   if(local>2.78||local<.22){
    const f=local>2.78?(local-2.78)/.22:local/.22
    rect(local>2.78?mix(490,-484,f):mix(-484,-1490,f),-300,990,612,grad(-490,0,490,0,'#18273b','#081424','#253546'))
   }
  })
  for(let k of [-1,1])disk(455*k,270,5,gold)
 })
 const gy=V?1220:839
 for(let k=0;k<3;k++){
 const xx=x+(k-1)*(V?292:352)
 if(k<j||k===j&&local>1.69){
 const p=k===j?ramp(local,1.69,2.56):1
 scope(p,()=>at(mix(x,xx,p),mix(y,gy,p),mix(.58,V?.259:.125,p),()=>postcard(b?k+1:0,1.69),.04*(k-1)))
 }else if(V)arc(xx,gy,8,muted,2)
 }
}
function compare(t){
 const p=ramp(t,29.85,30.63),q=ramp(t,32.8,34.7)
 header('两趟车，哪趟更久？','画面时长  ·  非心理测试')
 for(let i=0;i<2;i++){
 const x=V?540:960,y=V?561+i*607:320+i*374
 const cx=x-(V?0:109),dy=V?0:0
 txt(i?'第二趟':'第一趟',V?x:279,V?y-181:y,39,i?gold:cyan)
 for(let k=0;k<3;k++){
 const u=ramp(t,27+k*.14,27.73+k*.14)
 const px=cx+(V?0:92)+(k-1)*(V?308:345)
 scope(u,()=>at(px,y+(1-u)*89,V?.293:.318,()=>postcard(i?k+1:0,1.69),.028*(k-1)))
 }
 scope(p,()=>gild('9 秒',V?x:1623,V?y+186:y,63))
 }
}
function study(t){
 const p=ramp(t,33,35.2),back=ramp(t,38.72,40.24)
 header('重复的日子','Avni-Babad & Ritov   ·   2003')
 const y=V?715:448
 for(let i=0;i<5;i++){
 const k=i-2
 at(W/2+k*mix(V?179:292,20,p),y+k*mix(0,15,p)-back*67,mix(V?.173:.277,V?.68:.56,p),()=>postcard(0,1.35),k*p*.053)
 }
 scope(1-back,()=>txt('事后回想',W/2,V?1130:758,50,cyan))
 scope(back,()=>{
 watch(W/2+(V?232:303),y+66,V?133:116,t)
 txt('事先知道要估时',W/2,V?1125:749,48,gold)
 })
}
function age(t){
 const x=W/2,y=V?766:476
 const u=ramp(t,39,40.78),v=ramp(t,41.76,43.13)
 header('年龄与时间感','Wittmann & Lehnhoff   ·   2005')
 const R=V?336:247
 dial(x,y,R+18,t,.6)
 for(let i=0;i<499;i++){
 const a=i*2.39996,r=Math.sqrt(i/499)*R
 const b=ramp(u,i/699,i/699+.27),k=i%100
 const px=x+mix((r+450*(1-b))*cos(a+t*.12),R*.17*(k%10-4.5),v)
 const py=y+mix((r+450*(1-b))*sin(a+t*.12),R*.17*(floor(k/10)-4.5),v)
 scope(b*(i>=100?1-v:1),()=>disk(px,py,4+v*9,v>.8?k<10?gold:'#46677c':cyan))
 }
 scope(1-v,()=>{
 glow(x,y,187,'#030912ff');disk(x,y,112,'#091727e8')
 gild(Math.round(u*499)+' 人',x,y,54)
 txt('14 至 94 岁',x,y+R+61,39,white)
 })
 scope(v,()=>txt('年龄解释的差异 ≤ 10%',x,y+R+61,41,gold))
}
return {duration:108,samples:[0,2.8,5,8.2,13,24,36,46,49,52,59,70,80,95,106],title,question,scenes,emblem,cuts:[[0,intro],[9,fraction],[21,graph],[33,ruler],[57,t=>age(t-18)],[63,rewind],[66,t=>trip(t-57)],[75,t=>trip(t-57)],[84,t=>compare(t-57)],[90,t=>study(t-57)],[99,recall],[105,t=>intro(t-60)]],
 credit:'Avni-Babad & Ritov (2003)   ·   Wittmann & Lehnhoff (2005)',
 post:'# 你有没有觉得，一年过得越来越快了？\n\n小时候，一个暑假像过了好久。现在，去年的跨年烟花还记得，怎么又要过年了？\n\n假如活到 80 岁，20 岁就过完了主观人生的一半？把起点挪一挪，这道题的答案就变了。\n\n每日 Vibe 知识大赏｜时间的中点\n\n#Vibe知识大赏 #时间感知 #心理学 #科普',
 sources:'9–57 秒｜[Logtime 对数模型示例](https://www.kafalas.com/Logtime.html)。片中采用连续比例假设 dS = dt/t，从正年龄 a 累积到 t 得 S = ln(t/a)。等分区间要求 ln(m/a) = ln(b/m)，故 m = √(ab)。不从零岁起算，因为对数在零点无定义。取 5、1 岁均为演示，非记忆起点测量。5 岁的一年占比与 20 岁的一年占比仅用作引入，离散相加与连续积分有区别。\n\n66–90 秒｜两段原创车窗动画各 216 帧，24 帧每秒。观众的答案没有标准对错。车窗、叠放的照片、加速的怀表都是视觉比喻，未复刻研究实验，也未测量观众的心理反应。\n\n90–99 秒｜[Avni-Babad 与 Ritov，2003，Routine and the perception of time](https://pubmed.ncbi.nlm.nih.gov/14640847/)。研究中，回顾时例行活动的时长往往被估得更短。实验三中，事先获知需判断时长时，趋势相反。感到时间流逝快与估计一项任务的时长是相关但不同的问题。\n\n57–63 秒｜[Wittmann 与 Lehnhoff，2005，Age effects in perception of time](https://pubmed.ncbi.nlm.nih.gov/16512313/)。499 名 14 至 94 岁受访者。年龄与多项时间感受的关联最多解释约 10% 的差异。499 个光点转为百分格时，统计单位由人切换为解释的方差比例。金色十格表示上限，并非有一成人觉得时间变快。横断面问卷不证明因果，更不代表每个人都会随年龄增长觉得时间变快。\n\n两项研究不能证明生活重复会造成所有人的年龄效应。本片给出一种可能的解释。'}
}





