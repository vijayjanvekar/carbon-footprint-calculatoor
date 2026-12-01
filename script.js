const form=document.querySelector('#footprint-form');
const $=id=>document.getElementById(id);
const names=['Electricity','Car / taxi','Motorbike','Bus / train','LPG','Food','Shopping'];
const colors=['#367c5c','#5d9b76','#8bb99a','#b4d2b4','#d1e2cf','#7aab8b','#a5c2a4'];
const factors={electricity:.716,car:.192,bike:.072,bus:.045,lpg:3.0};
let lastData=null;
function n(id){return Math.max(0,Number($(id).value)||0)}
function getData(){
 const values=[n('electricity')*factors.electricity,n('car')*factors.car,n('bike')*factors.bike,n('bus')*factors.bus,n('lpg')*factors.lpg,n('diet')*30,n('shopping')];
 const total=values.reduce((a,b)=>a+b,0);
 return {values,total,goal:Math.min(90,Math.max(1,n('goal')))};
}
function fitCanvas(canvas){
 const rect=canvas.getBoundingClientRect(),dpr=window.devicePixelRatio||1;
 canvas.width=Math.max(1,Math.round(rect.width*dpr));canvas.height=Math.max(1,Math.round(rect.height*dpr));
 const ctx=canvas.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);return {ctx,w:rect.width,h:rect.height};
}
function drawDonut(values,total){
 const {ctx,w,h}=fitCanvas($('donut'));ctx.clearRect(0,0,w,h);
 const cx=w/2,cy=h/2,r=Math.min(w,h)*.42,thick=Math.min(w,h)*.16;
 ctx.lineWidth=thick;ctx.lineCap='butt';ctx.strokeStyle='#edf1eb';ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.stroke();
 if(total<=0)return;
 let angle=-Math.PI/2;
 values.forEach((v,i)=>{if(v<=0)return;const end=angle+v/total*Math.PI*2;ctx.strokeStyle=colors[i];ctx.beginPath();ctx.arc(cx,cy,r,angle,end);ctx.stroke();angle=end;});
}
function drawBars(values){
 const {ctx,w,h}=fitCanvas($('bars'));ctx.clearRect(0,0,w,h);
 const max=Math.max(...values,1),left=95,right=35,top=8,row=28,barH=11,plot=w-left-right;
 ctx.font='10px DM Sans';ctx.textBaseline='middle';
 values.forEach((v,i)=>{const y=top+i*row;ctx.fillStyle='#68786e';ctx.textAlign='left';ctx.fillText(names[i],0,y+barH/2, left-9);ctx.fillStyle='#eef2ec';roundRect(ctx,left,y,plot,barH,5);ctx.fill();ctx.fillStyle=colors[i];roundRect(ctx,left,y,Math.max(v?4:0,plot*v/max),barH,5);ctx.fill();ctx.fillStyle='#24382e';ctx.textAlign='right';ctx.font='600 10px DM Sans';ctx.fillText(Math.round(v).toLocaleString('en-IN'),w,y+barH/2);ctx.font='10px DM Sans';});
}
function roundRect(ctx,x,y,w,h,r){w=Math.max(0,w);ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function drawProjection(total){
 const {ctx,w,h}=fitCanvas($('projection'));ctx.clearRect(0,0,w,h);
 const left=38,right=16,top=16,bottom=28,plotW=w-left-right,plotH=h-top-bottom;
 const goal=total*(Math.min(90,Math.max(1,n('goal')))/100);
 const max=Math.max(total,1),step=plotW/12,bw=Math.min(20,step*.62);
 ctx.font='10px DM Sans';ctx.fillStyle='#7c8b80';ctx.textAlign='right';ctx.textBaseline='middle';
 for(let i=0;i<=4;i++){let y=top+plotH*i/4;ctx.strokeStyle='#edf1eb';ctx.beginPath();ctx.moveTo(left,y);ctx.lineTo(w-right,y);ctx.stroke();ctx.fillText(Math.round(max*(4-i)/4),left-7,y);}
 for(let i=0;i<12;i++){let x=left+i*step+(step-bw)/2,bh=total/max*plotH;ctx.fillStyle='#4f936d';roundRect(ctx,x,top+plotH-bh,bw,bh,4);ctx.fill();ctx.fillStyle='#7c8b80';ctx.textAlign='center';ctx.font='9px DM Sans';ctx.fillText(['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][i],x+bw/2,h-10);}
 // Reduction target is a horizontal reference line in the same kg CO2e unit.
 const gy=top+plotH-goal/max*plotH;ctx.strokeStyle='#a5c2a4';ctx.lineWidth=2;ctx.setLineDash([5,4]);ctx.beginPath();ctx.moveTo(left,gy);ctx.lineTo(w-right,gy);ctx.stroke();ctx.setLineDash([]);
 ctx.fillStyle='#63866b';ctx.textAlign='right';ctx.font='600 10px DM Sans';ctx.fillText('Goal '+Math.round(goal)+' kg',w-right,Math.max(10,gy-9));
}
function renderLegend(values,total){
 $('legend').innerHTML=names.map((name,i)=>`<div class="legend-row"><i class="legend-dot" style="background:${colors[i]}"></i><span class="legend-name">${name}</span><span class="legend-value">${total?Math.round(values[i]/total*100):0}%</span></div>`).join('');
}
const advice={
 'Electricity':['Home energy','Switch off idle appliances, use LED lighting, and set air conditioning efficiently.','Try one electricity-saving habit this week.'],
 'Car / taxi':['Private car travel','Combine errands, carpool, or replace short trips with walking or public transport.','Plan trips together to reduce kilometres.'],
 'Motorbike':['Two-wheeler travel','Combine nearby trips and keep tyres properly inflated for efficient riding.','Combine two short rides into one.'],
 'Bus / train':['Travel choices','You already have public travel in your inputs. Replacing a private trip with a bus or train can lower emissions.','Try public transport for one regular journey.'],
 'LPG':['Cooking fuel','Use a covered pan, match flame size to cookware, and check burners for efficient cooking.','Cook with lids on when possible.'],
 'Food':['Food choices','Add more plant-based meals and reduce food waste where practical.','Try one extra plant-based meal each week.'],
 'Shopping':['Shopping habits','Repair, reuse, borrow, or choose durable goods before buying new items.','Pause before buying and consider reuse.']
};
function update(){
 const d=getData(),total=d.total,annual=total*12/1000,target=total*d.goal/100;
 lastData=d;
 $('monthly').textContent=Math.round(total).toLocaleString('en-IN');
 $('annual').textContent=annual.toFixed(2);
 $('daily').textContent=(total/30).toFixed(1);
 $('target').textContent=Math.round(target).toLocaleString('en-IN');
 $('target-caption').textContent=d.goal+'% reduction from current estimate';
 $('monthly-status').textContent=total<250?'A lighter monthly estimate':total<500?'A moderate monthly estimate':'Consider focusing on your top category';
 $('donut-total').textContent=Math.round(total).toLocaleString('en-IN');
 renderLegend(d.values,total);drawDonut(d.values,total);drawBars(d.values);drawProjection(total);
 $('goal-percent').textContent=d.goal+'%';
 $('goal-value').textContent=Math.round(target).toLocaleString('en-IN')+' kg CO₂e to reduce';
 $('progress-fill').style.width=d.goal+'%';
 $('goal-message').textContent=`Reducing your estimate by ${d.goal}% means aiming to avoid about ${Math.round(target).toLocaleString('en-IN')} kg CO₂e each month, or ${(target*12/1000).toFixed(2)} tonnes per year.`;
 const idx=d.values.indexOf(Math.max(...d.values)),name=names[idx],tip=advice[name];
 $('top-title').textContent=tip[0];
 $('top-description').textContent=`${name} contributes about ${Math.round(total?d.values[idx]/total*100:0)}% of your estimated monthly emissions. ${tip[1]}`;
 $('habit-title').textContent='A realistic next step';
 $('habit-description').textContent=tip[2];
 $('estimate-title').textContent=total>0?`Your estimate: ${Math.round(total)} kg/month`:'Your estimate is ready';
 $('estimate-description').textContent='This is a simplified lifestyle estimate using illustrative emission factors. Actual emissions vary by location, energy source, vehicle, occupancy and habits.';
}
form.addEventListener('submit',e=>{e.preventDefault();update();$('dashboard').scrollIntoView({behavior:'smooth',block:'start'});});
form.addEventListener('reset',()=>setTimeout(update,0));
window.addEventListener('resize',()=>{if(lastData){drawDonut(lastData.values,lastData.total);drawBars(lastData.values);drawProjection(lastData.total);}});
update();