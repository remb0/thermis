import {LitElement,html,css,svg} from 'lit';
import type {Observation,Point} from './types';
export function segments(rows:{at:number;value:number|null}[],start:number,end:number,min:number,max:number,width=900):string[]{
 const result:string[]=[];let run:string[]=[];let previous:number|null=null;
 for(const r of rows){
  if(r.at<start||r.at>end)continue;
  if(r.value===null||!Number.isFinite(r.value)||previous!==null&&r.at-previous>7200){if(run.length)result.push(run.join(' '));run=[];}
  if(r.value!==null&&Number.isFinite(r.value))run.push(`${((r.at-start)/(end-start)*width).toFixed(2)},${(180-(r.value-min)/(max-min||1)*160).toFixed(2)}`);
  previous=r.at;
 }
 if(run.length)result.push(run.join(' '));return result;
}
export class Timeline extends LitElement{
 static properties={history:{attribute:false},forecast:{attribute:false},zone:{},hours:{type:Number},now:{type:Number},metric:{},locale:{},timezone:{},hover:{state:true},plotWidth:{state:true}};
 history:Observation[]=[];forecast:Point[]=[];zone='';hours=24;now=Date.now()/1000;metric='temperature';locale='en';timezone='UTC';hover='';plotWidth=900;private resize?:ResizeObserver;
 firstUpdated(){this.resize=new ResizeObserver(()=>{this.plotWidth=Math.max(220,this.clientWidth-72);});this.resize.observe(this);}
 disconnectedCallback(){super.disconnectedCallback();this.resize?.disconnect();}
 static styles=css`:host{display:block}svg{width:100%;height:auto;min-height:180px;overflow:visible}.measured{stroke:var(--z-charge,#1f5fc4);stroke-width:2.5;fill:none}.predicted{stroke:var(--z-charge,#1f5fc4);stroke-width:2;stroke-dasharray:6 5;fill:none}.target{stroke:var(--z-deliver,#f0a04b);stroke-dasharray:3 5;fill:none}.band{fill:var(--z-charge,#1f5fc4);opacity:.12}.now{stroke:var(--z-muted);stroke-dasharray:3 4}.axis{fill:var(--z-muted);font:12px Inter,system-ui}rect.event{fill:var(--z-charge,#1f5fc4);opacity:.10}.footer{font-size:12px;min-height:1.5em;color:var(--z-muted)}`;
 render(){
  const width=this.plotWidth;const past=this.history.filter(r=>r.zone===this.zone);const future=this.forecast;
  const end=this.metric==='water_flow'?this.now:this.now+this.hours*3600/2,start=end-this.hours*3600;
  const rows=past.map(r=>({at:r.at,value:this.metric==='temperature'?r.temperature??null:this.metric==='water_flow'?r.water_flow??null:r.humidity??null}));
  const forecasts=future.map(r=>({at:Date.parse(r.at)/1000,value:(this.metric==='temperature'?r.temperature:r.humidity)??null}));
  const vals=[...rows,...forecasts,...future.flatMap(r=>[{at:Date.parse(r.at)/1000,value:r.low},{at:Date.parse(r.at)/1000,value:r.high}])].filter(r=>r.at>=start&&r.at<=end).flatMap(r=>r.value===null?[]:[r.value]);
  const min=vals.length?Math.floor(Math.min(...vals)-2):0,max=vals.length?Math.ceil(Math.max(...vals)+2):100;
  const paths=segments(rows,start,end,min,max,width),ahead=segments(forecasts,start,end,min,max,width);
  const target=segments(past.map(r=>({at:r.at,value:this.metric==='temperature'?r.desired:this.metric==='water_flow'?null:r.humidity_target??null})),start,end,min,max,width);
  const valid=future.filter(r=>Date.parse(r.at)/1000>=start&&Date.parse(r.at)/1000<=end);
  const band=valid.map(r=>({at:Date.parse(r.at)/1000,value:r.high})).concat([...valid].reverse().map(r=>({at:Date.parse(r.at)/1000,value:r.low})));
  const polygon=band.map(r=>`${(r.at-start)/(end-start)*width},${180-(r.value-min)/(max-min||1)*160}`).join(' ');
  const statusRuns:{at:number;end:number;shower:boolean|null;status:string|null}[]=[];
  for(let i=0;i<past.length;i++){const point=past[i],finish=Math.min(end,point.at+180,past[i+1]?.at??this.now);if(finish<=start||point.at>end)continue;const previous=statusRuns.at(-1);const status=point.shower_status??null;if(previous&&previous.shower===point.shower&&previous.status===status&&point.at-previous.end<=300){previous.end=finish;}else statusRuns.push({at:Math.max(start,point.at),end:finish,shower:point.shower,status});}
  const clock=(ts:number)=>new Date(ts*1000).toLocaleString(this.locale,{timeZone:this.timezone,weekday:'short',hour:'2-digit',minute:'2-digit'});
  return html`<svg viewBox=${`-42 0 ${width+80} 285`} role="img" aria-label=${this.metric} @pointermove=${(e:PointerEvent)=>{const rect=(e.currentTarget as SVGElement).getBoundingClientRect();const at=start+(e.clientX-rect.left)/rect.width*(end-start);const near=[...rows,...forecasts].filter(r=>r.value!==null).sort((a,b)=>Math.abs(a.at-at)-Math.abs(b.at-at))[0];this.hover=near?`${clock(near.at)} · ${near.value?.toFixed(1)} ${this.metric==='temperature'?'°C':this.metric==='water_flow'?'L/min':'%'}`:'';}}>
   ${[0,1,2,3,4].map(i=>svg`<line x1="0" x2=${width} y1=${20+i*40} y2=${20+i*40} stroke="currentColor" opacity=".07"/><text class="axis" x="-38" y=${24+i*40}>${(max-(max-min)*i/4).toFixed(0)}</text>`)}
   ${past.filter(r=>r.at>=start&&r.at<=end&&(r.shower||r.heating||r.presence===false)).map(r=>svg`<rect class="event" x=${(r.at-start)/(end-start)*width} y="20" width=${Math.max(1,60/(end-start)*width)} height="160"><title>${r.shower?'Shower':r.heating?'Heating':'Away'} · ${clock(r.at)}</title></rect>`)}
   ${polygon?svg`<polygon class="band" points=${polygon}/>`:''}
   ${target.map(p=>svg`<polyline class="target" points=${p}/>`)}${paths.map(p=>svg`<polyline class="measured" points=${p}/>`)}${ahead.map(p=>svg`<polyline class="predicted" points=${p}/>`)}
   <line class="now" x1=${(this.now-start)/(end-start)*width} x2=${(this.now-start)/(end-start)*width} y1="16" y2="185"/>
   ${(width<500?[0,2,4]:[0,1,2,3,4]).map(i=>svg`<text class="axis" x=${i*width/4} y="207" text-anchor=${i===0?'start':i===4?'end':'middle'}>${clock(start+(end-start)*i/4)}</text>`)}
   <text class="axis" x="-38" y="239">${this.locale.startsWith('nl')?'Douche':'Shower'}</text>
   ${statusRuns.map(r=>svg`<rect x=${(r.at-start)/(end-start)*width} y="226" width=${Math.max(1,(r.end-r.at)/(end-start)*width)} height="16" fill=${r.shower===true?'#2082ad':r.shower===false?'#88918d':'#ce9e30'} opacity=".55"><title>${this.locale.startsWith('nl')?'Douche-detectie':'Shower detection'}: ${r.shower===null?'?':r.shower?'on':'off'} · ${clock(r.at)}</title></rect>`)}
   <text class="axis" x="-38" y="263">${this.locale.startsWith('nl')?'Status':'Status'}</text>
   ${statusRuns.map(r=>svg`<rect x=${(r.at-start)/(end-start)*width} y="250" width=${Math.max(1,(r.end-r.at)/(end-start)*width)} height="16" fill="#2082ad" opacity=${r.status?'.15':'.04'}><title>${r.status??(this.locale.startsWith('nl')?'Onbekend':'Unknown')} · ${clock(r.at)}</title></rect>${(r.end-r.at)/(end-start)*width>85?svg`<text class="axis" x=${(r.at-start)/(end-start)*width+3} y="262">${r.status??'?'}</text>`:''}`)}
  </svg><div class="footer" aria-live="polite">${this.hover}</div>`;
 }
}
if(!customElements.get('thermis-timeline'))customElements.define('thermis-timeline',Timeline);
