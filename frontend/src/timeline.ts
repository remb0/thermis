import {LitElement,html,css,svg,nothing} from 'lit';
import type {Observation,Point} from './types';
import {language,t} from './i18n';
export function segments(rows:{at:number;value:number|null}[],start:number,end:number,min:number,max:number,width=900,maxGap=7200):string[]{
 const result:string[]=[];let run:string[]=[];let previous:number|null=null;
 for(const r of rows){
  if(r.at<start||r.at>end)continue;
  if(r.value===null||!Number.isFinite(r.value)||previous!==null&&r.at-previous>maxGap){if(run.length)result.push(run.join(' '));run=[];}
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
 static styles=css`:host{display:block}svg{width:100%;height:auto;min-height:180px;overflow:visible}.measured{stroke:var(--z-charge,#1f5fc4);stroke-width:2.5;fill:none}.predicted{stroke:var(--z-charge,#1f5fc4);stroke-width:2;stroke-dasharray:6 5;fill:none}.setpoint{stroke:var(--z-export,#168979);stroke-width:2;fill:none}.heating{fill:var(--z-export,#168979);opacity:.28}.target{stroke:var(--z-deliver,#f0a04b);stroke-dasharray:3 5;fill:none}.band{fill:var(--z-charge,#1f5fc4);opacity:.12}.now{stroke:var(--z-muted);stroke-dasharray:3 4}.axis{fill:var(--z-muted);font:12px Inter,system-ui}rect.event{fill:var(--z-charge,#1f5fc4);opacity:.10}.footer,.legend{font-size:12px;color:var(--z-muted)}.footer{min-height:1.5em}.legend{display:flex;flex-wrap:wrap;gap:8px 18px}.legend i{display:inline-block;width:20px;margin-right:5px;border-top:2px solid var(--z-charge,#1f5fc4);vertical-align:middle}.legend .setpoint-key{border-color:var(--z-export,#168979)}.legend .heating-key{border-top-width:7px;border-color:var(--z-export,#168979);opacity:.5}.legend .dash{border-top-style:dashed}.legend .goal{border-color:var(--z-deliver,#f0a04b);border-top-style:dashed}`;
 render(){
  const width=this.plotWidth, nl=this.locale.startsWith('nl');
  const label=(dutch:string,english:string)=>nl?dutch:english;
  const isTemperature = this.metric === 'temperature';
  const lang = language(this.locale);
  const past=this.history.filter(r=>r.zone===this.zone);
  const start=this.now-this.hours*3600;
  const future=this.metric==='water_flow'?[]:this.forecast.filter(r=>{
   const hoursAhead=(Date.parse(r.at)/1000-this.now)/3600;
   return hoursAhead>0&&hoursAhead<=Math.max(1,this.hours/2);
  });
  const end=Math.max(this.now,...future.map(r=>Date.parse(r.at)/1000));
  const hasShower=past.some(r=>r.at>=start&&typeof r.shower==='boolean');
  const hasStatus=past.some(r=>r.at>=start&&r.shower_status);

  const rows=past.map(r=>({at:r.at,value:this.metric==='temperature'?r.temperature??null:this.metric==='water_flow'?r.water_flow??null:r.humidity??null}));
  const forecasts=future.map(r=>({at:Date.parse(r.at)/1000,value:(this.metric==='temperature'?r.temperature:r.humidity)??null}));
  const goals=past.map(r=>({at:r.at,value:this.metric==='temperature'?r.desired:this.metric==='water_flow'?null:r.humidity_target??null}));
  const actualGoals = isTemperature ? past.map(r => ({at: r.at, value: r.actual ?? null})) : [];
  const nextGoals=this.metric==='temperature'?future.map(r=>({at:Date.parse(r.at)/1000,value:r.target})):[];
  const vals=[...rows,...goals,...actualGoals,...forecasts,...nextGoals,...future.flatMap(r=>[{at:Date.parse(r.at)/1000,value:r.low},{at:Date.parse(r.at)/1000,value:r.high}])]
   .filter(r=>r.at>=start&&r.at<=end).flatMap(r=>r.value!==null&&Number.isFinite(r.value)?[r.value]:[]);
  const min=vals.length?Math.floor(Math.min(...vals)-2):0,max=vals.length?Math.ceil(Math.max(...vals)+2):100;
  const paths=segments(rows,start,end,min,max,width,300);
  const latest=rows.filter(r=>r.at<=this.now&&this.now-r.at<=300).at(-1);
  const ahead=segments(latest?.value!=null&&forecasts.length?[{at:this.now,value:latest.value},...forecasts]:forecasts,start,end,min,max,width);
  const target=segments(goals,start,end,min,max,width,300);
  const setpoint = segments(actualGoals,start,end,min,max,width,300);
  const heating = isTemperature ? past.flatMap((row, i) => {
   const from = Math.max(start, row.at);
   const to = Math.min(this.now, row.at + 180, past[i + 1]?.at ?? this.now);
   return row.heating === true && to > from ? [{from, to}] : [];
  }) : [];
  const currentGoal=goals.filter(r=>r.at<=this.now&&this.now-r.at<=300).at(-1);
  const futureTarget=segments(currentGoal?.value!=null&&nextGoals.length?[{at:this.now,value:currentGoal.value},...nextGoals]:nextGoals,start,end,min,max,width);
  const gap=paths.length>1||rows.some(r=>r.at>=start&&r.at<=this.now&&r.value===null);
  const valid=future.filter(r=>Date.parse(r.at)/1000>=start&&Date.parse(r.at)/1000<=end);
  const band=valid.map(r=>({at:Date.parse(r.at)/1000,value:r.high})).concat([...valid].reverse().map(r=>({at:Date.parse(r.at)/1000,value:r.low})));
  const polygon=band.map(r=>`${(r.at-start)/(end-start)*width},${180-(r.value-min)/(max-min||1)*160}`).join(' ');
  const statusRuns:{at:number;end:number;shower:boolean|null;status:string|null}[]=[];
  for(let i=0;i<past.length;i++){const point=past[i],finish=Math.min(end,point.at+180,past[i+1]?.at??this.now);if(finish<=start||point.at>end)continue;const previous=statusRuns.at(-1);const status=point.shower_status??null;if(previous&&previous.shower===point.shower&&previous.status===status&&point.at-previous.end<=300){previous.end=finish;}else statusRuns.push({at:Math.max(start,point.at),end:finish,shower:point.shower,status});}
  const clock=(ts:number)=>new Date(ts*1000).toLocaleString(this.locale,{timeZone:this.timezone,weekday:'short',hour:'2-digit',minute:'2-digit'});
  const height=hasStatus?285:hasShower?250:220;
  const trace=(points:string,style:string)=>{
   const [x,y]=points.split(',');
   return points.includes(' ')?svg`<polyline class=${style} points=${points}/>`:svg`<circle class=${style} cx=${x} cy=${y} r="1.5"/>`;
  };
  return html`<svg viewBox=${`-42 0 ${width+80} ${height}`} role="img" aria-label=${this.metric==='temperature'?label('Temperatuurgrafiek','Temperature chart'):this.metric==='water_flow'?label('Waterdebiet','Water flow'):label('Luchtvochtigheid','Humidity')} @pointerleave=${() => { this.hover = ''; }} @pointermove=${(event: PointerEvent) => {
   const rect = (event.currentTarget as SVGElement).getBoundingClientRect();
   const svgX = (event.clientX - rect.left) / rect.width * (width + 80) - 42;
   const at = start + svgX / width * (end - start);
   if (isTemperature && at <= this.now) {
    const near = past.reduce<Observation | undefined>((best, row) =>
     !best || Math.abs(row.at - at) < Math.abs(best.at - at) ? row : best, undefined);
    if (!near || Math.abs(near.at - at) > 300) {
     this.hover = label('Geen waarneming op dit tijdstip', 'No observation at this time');
     return;
    }
    const value = (n: number | null) => n == null ? '—' : new Intl.NumberFormat(this.locale,{maximumFractionDigits:2}).format(n) + ' °C';
    const reason = near.reason ? t(lang, 'reasons.' + near.reason) : '';
    const blocker = near.blocked && near.blocked !== near.reason && near.blocked !== 'shadow' ? t(lang, 'reasons.' + near.blocked) : '';
    this.hover = [
     clock(near.at),
     label('Gemeten', 'Measured') + ' ' + value(near.temperature),
     label('Thermostaat stond op', 'Thermostat set to') + ' ' + value(near.actual),
     label('Thermis adviseerde', 'Thermis advised') + ' ' + value(near.desired),
     near.heating == null ? label('Cv-activiteit onbekend', 'Heating activity unknown') : near.heating ? label('Cv verwarmde', 'Heating active') : label('Cv verwarmde niet', 'Heating inactive'),
     reason, blocker,
    ].filter(Boolean).join(' · ');
    return;
   }
   const near = [...rows,...forecasts].filter(r=>r.value!==null).sort((a,b)=>Math.abs(a.at-at)-Math.abs(b.at-at))[0];
   this.hover = near ? `${clock(near.at)} · ${near.value?.toFixed(1)} ${isTemperature?'°C':this.metric==='water_flow'?'L/min':'%'}` : '';
  }}>
   ${[0,1,2,3,4].map(i=>svg`<line x1="0" x2=${width} y1=${20+i*40} y2=${20+i*40} stroke="currentColor" opacity=".07"/><text class="axis" x="-38" y=${24+i*40}>${(max-(max-min)*i/4).toFixed(0)}</text>`)}
   ${past.filter(r=>r.at>=start&&r.at<=end&&(r.shower||(!isTemperature&&r.heating)||r.presence===false)).map(r=>svg`<rect class="event" x=${(r.at-start)/(end-start)*width} y="20" width=${Math.max(1,60/(end-start)*width)} height="160"><title>${r.shower?label('Douche','Shower'):!isTemperature&&r.heating?label('Verwarming','Heating'):label('Afwezig','Away')} · ${clock(r.at)}</title></rect>`)}
   ${heating.map(({from,to}) => svg`<rect class="heating" x=${(from-start)/(end-start)*width} y="171" width=${(to-from)/(end-start)*width} height="9"><title>${label('Cv verwarmde','Heating active')} · ${clock(from)}–${clock(to)}</title></rect>`)}
   ${polygon?svg`<polygon class="band" points=${polygon}/>`:''}
   ${setpoint.map(p=>trace(p,"setpoint"))}${[...target,...futureTarget].map(p=>trace(p,"target"))}${paths.map(p=>trace(p,"measured"))}${ahead.map(p=>trace(p,"predicted"))}
   <line class="now" x1=${(this.now-start)/(end-start)*width} x2=${(this.now-start)/(end-start)*width} y1="16" y2="185"/>
   ${(width<500?[0,2,4]:[0,1,2,3,4]).map(i=>svg`<text class="axis" x=${i*width/4} y="207" text-anchor=${i===0?'start':i===4?'end':'middle'}>${clock(start+(end-start)*i/4)}</text>`)}
   ${hasShower?svg`<text class="axis" x="-38" y="239">${label('Douche','Shower')}</text>
   ${statusRuns.map(r=>svg`<rect x=${(r.at-start)/(end-start)*width} y="226" width=${Math.max(1,(r.end-r.at)/(end-start)*width)} height="16" fill=${r.shower===true?'#2082ad':r.shower===false?'#88918d':'#ce9e30'} opacity=".55"><title>${r.shower===null?label('Geen douchemeting','Shower data missing'):r.shower?label('Douche actief','Shower active'):label('Douche uit','Shower off')} · ${clock(r.at)}</title></rect>`)}`:nothing}
   ${hasStatus?svg`<text class="axis" x="-38" y="263">Status</text>
   ${statusRuns.filter(r=>r.status).map(r=>svg`<rect x=${(r.at-start)/(end-start)*width} y="250" width=${Math.max(1,(r.end-r.at)/(end-start)*width)} height="16" fill="#2082ad" opacity=".15"><title>${r.status} · ${clock(r.at)}</title></rect>`)}`:nothing}
  </svg>
  <div class="legend">
   ${paths.length?html`<span><i></i>${label('Gemeten','Measured')}</span>`:html`<span>${label('Geen metingen in deze periode','No measurements in this period')}</span>`}
   ${setpoint.length?html`<span><i class="setpoint-key"></i>${label('Ingestelde thermostaattemperatuur','Observed thermostat setpoint')}</span>`:nothing}
   ${target.length||futureTarget.length?html`<span><i class="goal"></i>${label('Thermis-advies','Thermis advice')}</span>`:nothing}
   ${heating.length?html`<span><i class="heating-key"></i>${label('Cv verwarmde','Heating active')}</span>`:nothing}
   ${ahead.length?html`<span><i class="dash"></i>${label('Voorspelling met onzekerheidsmarge','Forecast with uncertainty band')}</span>`:nothing}
   ${gap?html`<span>${label('Onderbreking: geldige metingen ontbreken','Gap: valid measurements missing')}</span>`:nothing}
  </div>
  <div class="footer">${this.hover}</div>`;

 }
}
if(!customElements.get('thermis-timeline'))customElements.define('thermis-timeline',Timeline);
