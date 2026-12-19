// Each point remembers the branch it belongs to and its place in a spiral galaxy.
const scatterButton=document.querySelector('#scatter');
const dust=[],swags=[];
const cloudShift={x:0,y:0,factor:1};
let spread=0,target=0,cloudTime=0;
const rose=sprite('255,93,121'),aqua=sprite('90,224,255');
function seedCloud(){
 const colors=[gold,white,ice,rose,aqua];
 for(const part of parts){
  const pine=part.type==='pine';
  for(let j=0;j<(pine?4:2);j++){
   const radius=42+Math.pow(rng(),.78)*415;
   const angle=(dust.length%5)*TAU/5+radius*.0105+(rng()-.5)*(.28+radius*.0021);
   const size=rng();
   dust.push({
    x:part.x+(rng()-.5)*(pine?part.size:5),
    y:part.y+(rng()-.5)*(pine?part.size*.6:6),
    z:part.z+(rng()-.5)*(pine?part.size:5),
    angle,radius,lift:(rng()+rng()-1)*(80+radius*.38),
    phase:rng()*TAU,delay:rng()*.25,
    tile:pine?colors[Math.floor(rng()*5)]:(part.red?rose:gold),
    size:1+size**4*4.7
   })
  }
 }
 for(let i=0;i<7;i++){
  const f=.15+i*.13;
  for(let j=0;j<260;j++){
   const a=j*TAU/260;
   const wave=Math.cos(a*5+i*1.6);
   const y=431-376*f+wave*(7+11*f);
   const p=polar(a,13+(431-y)*.42,y);
   swags.push({...p,type:'bead',large:j%13===0,phase:a+i})
  }
 }
 parts.push(...swags)
}
function toggleCloud(){
 if(!spread&&!target){
  if(aim().z>range-260||Math.abs(left+aim().x*zoom-width/2)>width*.48)home();
  cloudShift.x=width*.5-(left+aim().x*zoom);
  cloudShift.y=height*.5-(offsetY+aim().y*zoom);
  cloudShift.factor=clamp(Math.min(width/(width<650?690:1280),height/910)/zoom,.27,1)
 }
 target=1-target;
 scatterButton.textContent=target?'Gather':'Scatter';
 scatterButton.setAttribute('aria-pressed',String(!!target));
 if(paused){paused=false;restart()}
 controls()
}
scatterButton.onclick=toggleCloud;
function glint(x,y,r,opacity){
 ctx.save();ctx.globalAlpha=opacity;
 ctx.fillStyle='#fff5d6';ctx.beginPath();
 ctx.moveTo(x,y-r);ctx.lineTo(x+r*.11,y-r*.1);ctx.lineTo(x+r*.69,y);
 ctx.lineTo(x+r*.11,y+r*.1);ctx.lineTo(x,y+r);
 ctx.lineTo(x-r*.11,y+r*.1);ctx.lineTo(x-r*.69,y);ctx.lineTo(x-r*.11,y-r*.1);
 ctx.closePath();ctx.fill();ctx.restore()
}
function renderCloud(){
 if(spread<=0)return;
 ctx.save();ctx.globalCompositeOperation='lighter';
 const intensity=Math.min(1,spread*3);
 const mobile=width<650;
 for(let i=0;i<dust.length;i++){
  const p=dust[i];
  const t=clamp((spread-p.delay)/(1-p.delay),0,1);
  const k=t*t*(3-2*t);
  const a=p.angle+cloudTime*.19+(1-k)*2.8;
  const radius=p.radius*(mobile?.54:1);
  const x=p.x*(1-k)+k*radius*Math.sin(a);
  const z=p.z*(1-k)+k*radius*Math.cos(a);
  const y=p.y*(1-k)+k*(235+p.lift+radius*.37*Math.sin(a+.6)+12*Math.sin(p.phase+cloudTime));
  const q=project({x,y,z});
  if(q.z>range-100)continue;
  const pulse=.64+.35*Math.sin(p.phase+elapsed*2);
  const r=p.size*q.scale;
  shine(p.tile,q.x,q.y,r*1.45,intensity*(.33+.64*pulse));
  if(p.size>4.5){
   shine(white,q.x,q.y,r*.42,intensity*.93);
   if(i%9===0)glint(q.x,q.y,r*2.4,intensity*pulse)
  }
 }
 ctx.restore()
}
function drawBow(x,y,r){
 ctx.save();ctx.translate(x,y);ctx.scale(r/10,r/10);
 for(const sign of [-1,1]){
  ctx.save();ctx.scale(sign,1);
  const red=ctx.createLinearGradient(0,-8,0,9);
  red.addColorStop(0,'#ff9a7e');red.addColorStop(.3,'#db243a');red.addColorStop(.8,'#750d24');red.addColorStop(1,'#ff775a');
  ctx.fillStyle=red;ctx.beginPath();ctx.moveTo(0,0);
  ctx.lineTo(5,15);ctx.lineTo(8,11);ctx.lineTo(13,14);ctx.lineTo(4,-1);ctx.fill();
  ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(12,-13,17,-8,14,4);
  ctx.quadraticCurveTo(10,8,0,1);ctx.fill();
  ctx.strokeStyle='#ffc781';ctx.lineWidth=.75;ctx.stroke();ctx.restore()
 }
 spot(ctx,0,0,3,'#ffcc71');ctx.restore()
}
