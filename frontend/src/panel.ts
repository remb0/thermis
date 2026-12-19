import './airco';
import {brandMark} from './brand';
import {shellStyle} from './shell-style';
import './context-sources';
import {LitElement,html,css,nothing,type PropertyValues} from 'lit';
import {theme} from './theme';import {language,t,type Lang} from './i18n';
import {datetimeInZone,parseNumber} from './settings-edit';
import type {HA,Snapshot,SettingsView,Field,SettingsImpact,SetupView,SampleGroup} from './types';import './timeline';import './manual-thermostat';
const thermis:string='thermis';
function download(name:string,data:string,type:string){const url=URL.createObjectURL(new Blob([data],{type}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);}

export class Panel extends LitElement{
 static properties={hass:{attribute:false},narrow:{type:Boolean},panel:{attribute:false},data:{state:true},view:{state:true},entry:{state:true},error:{state:true},settingsView:{state:true},draft:{state:true},query:{state:true},hours:{state:true},notice:{state:true},busy:{state:true},selectedControl:{state:true},floorFilter:{state:true},wizardStep:{state:true},impact:{state:true},setupView:{state:true},settingsSection:{state:true}};
 hass?:HA;narrow=false;panel?:unknown;data?:Snapshot;view='plan';entry='';error='';settingsView?:SettingsView;draft:Record<string,unknown>={};query='';hours=24;notice='';busy=false;selectedControl='shadow';floorFilter='';wizardStep=-1;impact?:SettingsImpact;setupView?:SetupView;settingsSection='general';private controlEdited=false;
 private timer?:number;private fetching=false;
 get lang():Lang{return language(this.hass?.language);}
 tr(key:string):string{return t(this.lang,key);}
 reason(code:string|null){return code?this.tr('reasons.'+code):'—';}
 num(value:unknown,unit=''){return typeof value==='number'&&Number.isFinite(value)?new Intl.NumberFormat(this.lang,{maximumFractionDigits:2}).format(value)+(unit?' '+unit:''):this.tr('unknown');}
 bool(value:boolean|null|undefined){return value===null||value===undefined?this.tr('unknown'):this.tr(value?'yes':'no');}
 connectedCallback(){super.connectedCallback();this.timer=window.setInterval(()=>{if(!document.hidden)void this.load();},30000);}
 disconnectedCallback(){super.disconnectedCallback();clearInterval(this.timer);}
 protected updated(changed:PropertyValues){if(changed.has('hass')){this.toggleAttribute('dark',this.hass?.themes?.darkMode??false);if(!this.data&&!this.fetching)void this.load();}if(changed.has('view')&&this.view==='settings'&&!this.settingsView)void this.loadSettings();}
 private async ws<T>(type:string,extra:Record<string,unknown>={}):Promise<T>{if(!this.hass)throw Error('Home Assistant unavailable');return this.hass.callWS<T>({type:thermis+'/'+type,...(this.entry?{entry_id:this.entry}:{}),...extra});}
 async load(){if(!this.hass||this.fetching)return;this.fetching=true;try{if(!this.entry){const r=await this.ws<{entries:{id:string}[]}>('read');this.entry=r.entries[0]?.id??'';}if(!this.entry){this.error=this.tr('no_entry');return;}this.data=await this.ws<Snapshot>('read');if(this.floorFilter&&!this.data.zones.some(z=>!z.excluded&&z.floor===this.floorFilter))this.floorFilter='';if(this.view==='airco'&&!this.data.airco?.enabled)this.view='plan';if(!this.controlEdited)this.selectedControl=this.data.control??'shadow';this.error='';}catch(err){this.error=String((err as Error).message??err);}finally{this.fetching=false;}}
 async loadSettings(){try{this.settingsView=await this.ws<SettingsView>('read',{view:'settings'});this.draft=structuredClone(this.settingsView.settings);}catch(err){this.error=String((err as Error).message??err);}}
 async mutate(action:string,data:Record<string,unknown>={}){this.busy=true;this.notice='';try{const result=await this.ws<{blocked?:string}>('mutate',{action,data});if(action==='control')this.controlEdited=false;this.notice=result.blocked?this.reason(result.blocked):this.tr('saved');await this.load();if(this.view==='settings')await this.loadSettings();}catch(err){this.error=String((err as Error).message??err);}finally{this.busy=false;}}
 private change(key:string,value:unknown){this.impact=undefined;this.draft={...this.draft,[key]:value};}
 private zones():Record<string,unknown>[]{return (this.draft.zones??[]) as Record<string,unknown>[];}
 private updateZone(index:number,key:string,value:unknown){this.change('zones',this.zones().map((z,i)=>i===index?{...z,[key]:value}:z));}
 static styles=[theme,css`
 :host{display:block;background:var(--z-bg);color:var(--z-text);font-family:var(--z-font);min-height:100vh;--accent:#bd5620;--tint:#fff2e9}*{box-sizing:border-box}main{max-width:1440px;margin:auto;padding:28px 32px 64px}header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:20px}h1,h2,h3{font-family:var(--z-font-head);margin:0 0 12px}h1{font-size:30px;letter-spacing:-1px}h2{font-size:20px}h3{font-size:16px}p{line-height:1.55}.eyebrow{font-size:11px;text-transform:uppercase;letter-spacing:2px;color:var(--accent);font-weight:700;margin-bottom:7px}.badge{display:inline-flex;align-items:center;gap:8px;background:var(--z-card);border:1px solid var(--z-border);border-radius:24px;padding:8px 13px;font-size:12px}.badge::before{content:'';width:7px;height:7px;background:var(--accent);border-radius:50%}nav{display:flex;gap:4px;padding:6px;border:1px solid var(--z-border);border-radius:14px;background:var(--z-card);margin-bottom:26px;overflow:auto}button{font:inherit;cursor:pointer;border:1px solid var(--z-border);border-radius:9px;background:var(--z-card);color:var(--z-text);padding:10px 15px;min-height:42px}button:hover{border-color:var(--accent)}button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--accent);outline-offset:3px}button:disabled{opacity:.5;cursor:wait}nav button{flex:1;border:0;white-space:nowrap}nav button.active,.primary{background:var(--accent);color:white}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px}.card{background:var(--z-card);border:1px solid var(--z-border);border-radius:16px;padding:22px;margin-bottom:18px;min-width:0}.metric .value{font-family:var(--z-font-head);font-size:30px;letter-spacing:-1px;margin:12px 0}.muted{color:var(--z-muted);font-size:13px}.row{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}.actions{display:flex;flex-wrap:wrap;gap:8px}.pill{border-radius:8px;padding:5px 9px;background:var(--z-info-bg);font-size:12px}.legend{display:flex;gap:18px;font-size:12px;color:var(--z-muted);flex-wrap:wrap}.line{display:inline-block;width:25px;border-top:3px solid var(--accent);margin-right:6px}.dash{border-top-style:dashed}.banner{border-left:3px solid var(--accent);background:var(--z-card);padding:12px 16px;border-radius:8px;margin-bottom:18px}.error{color:var(--z-bad-text);background:var(--z-bad-bg);padding:14px;border-radius:10px;overflow-wrap:anywhere}table{width:100%;border-collapse:collapse;font-size:13px}th,td{text-align:left;padding:12px 9px;border-bottom:1px solid var(--z-border)}th{color:var(--z-muted);font-weight:500}.table-scroll{overflow:auto}input,select{font:inherit;background:var(--z-bg);color:var(--z-text);border:1px solid var(--z-border);border-radius:8px;padding:10px;min-height:42px;max-width:100%;width:100%}input[type=checkbox]{width:22px;min-height:22px;accent-color:var(--accent)}label{display:block;font-size:13px;line-height:1.5}.field{display:grid;grid-template-columns:minmax(180px,1fr) minmax(160px,1fr) 32px;gap:16px;align-items:start;padding:15px 0;border-bottom:1px solid var(--z-border)}details{position:relative}summary{cursor:pointer;list-style:none;border:1px solid var(--z-border);border-radius:50%;width:25px;height:25px;text-align:center;line-height:23px;font-weight:bold}details p{background:var(--z-info-bg);padding:14px;border-radius:10px;font-size:13px}details[open]{grid-column:1/-1}details[open] p{width:100%}.zone-editor{border:1px solid var(--z-border);border-radius:12px;padding:16px;margin:16px 0}.zone-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}.search{max-width:460px;margin:16px 0}.empty{padding:40px 20px;text-align:center;color:var(--z-muted)}footer{color:var(--z-muted);font-size:11px;margin-top:24px}.good{color:var(--z-good-text)}.source-ok{color:var(--z-good-text);font-weight:600}.source-attention{color:var(--z-bad-text);font-weight:600}.reset-field{min-height:28px;padding:2px 6px;font-size:12px;border:0;text-decoration:underline}.owner-details>summary{width:auto;height:auto;border-radius:8px;padding:8px;text-align:left}.automatic-advice{border-left:3px solid var(--z-border);padding-left:12px;margin:18px 0}.control-row{display:flex;gap:10px;align-items:end;flex-wrap:wrap}.control-row label{min-width:120px}.stat{display:flex;justify-content:space-between;gap:20px;padding:10px 0;border-bottom:1px solid var(--z-border)}.preview{color:var(--accent)}a{color:var(--accent)}.source-summary summary{width:auto;height:auto;border-radius:8px;text-align:left;padding:8px;line-height:1.5}.zone-fields small{display:block}select[multiple]{min-height:110px}.field>*{min-width:0;overflow-wrap:anywhere}.advanced-zone{margin-top:16px}.advanced-zone>summary{width:auto;height:auto;border-radius:8px;padding:8px;text-align:left}.schedule-row{border:1px solid var(--z-border);border-radius:8px;padding:12px;margin:12px 0}.schedule-row .actions label{display:flex;align-items:center;gap:6px}
 @media(max-width:700px){main{padding:18px 14px 40px}header{align-items:flex-start;flex-direction:column}h1{font-size:26px}.card{padding:17px}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.metric .value{font-size:24px}nav button{padding:10px}.field{grid-template-columns:1fr 32px}.field>label{grid-column:1}.field>input,.field>select,.field>div,.field>ha-selector{grid-column:1}.field>details{grid-column:2;grid-row:auto}.badge{font-size:11px}.row{align-items:flex-start}}
 .learning-room{min-width:0;padding:16px;border:1px solid var(--z-border);border-radius:12px}
 .learning-room dl{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:10px 14px;font-size:14px}
 .learning-room dt{color:var(--z-muted)}.learning-room dd{margin:0;overflow-wrap:anywhere}
 .learning-room details{margin-top:12px}.learning-room li{margin:6px 0}
 .learning-actions{border-top:1px solid var(--z-border);padding-top:12px}.learning-actions p{margin:8px 0}
 .learning-actions button{margin:4px 0 0 6px}
 .explain{margin:8px 0;color:var(--z-muted)}.explain summary{list-style:none;display:grid;place-items:center;cursor:pointer;width:26px;height:26px;border:1px solid currentColor;border-radius:50%;font-weight:700}
 .explain p{max-width:70ch;line-height:1.55}.review,.day{border-top:1px solid var(--z-border);padding:14px 0;overflow-wrap:anywhere}.review{display:grid;gap:6px;justify-items:start}.review small,.day small{color:var(--z-muted)}
 details>summary:not([aria-label]){width:auto;height:auto;line-height:1.5;border:0;border-radius:0;text-align:left}
 .day summary,.measure{display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer}.day summary span:before{content:'▸  '}.day[open] summary span:before{content:'▾  '}.measure{margin-top:12px;cursor:auto}.measure meter{min-width:30px;flex:1;max-width:280px}.accept{margin-top:12px;white-space:normal}
 @media(max-width:360px){.grid{grid-template-columns:1fr}}
 `,shellStyle];
 render(){const d=this.data;return html`<header class="app-header"><div class="brand">${brandMark(thermis)}<h1>${thermis.toUpperCase()}</h1></div><nav class="app-tabs" aria-label="Navigation">${['plan','control','airco','savings','decision_history','settings','diagnostics'].filter(v=>v!=='airco'||d?.airco?.enabled).map(v=>html`<button class=${this.view===v?'active':''} aria-current=${this.view===v?'page':nothing} @click=${()=>{this.notice='';this.view=v;}}>${v==='control'?(thermis==='thermis'?(this.lang==='nl'?'Thermostaat':'Thermostat'):(this.lang==='nl'?'Ventilatie':'Ventilation')):this.tr(v)}</button>`)}</nav><div class="header-tools"><span class="header-status" title=${d?.armed?this.reason(d.mode):this.tr('shadow')}>${this.headerStatus(d)}</span><button class="header-refresh" aria-label=${this.tr('refresh')} @click=${()=>this.load()}>↻</button><details class="version-details"><summary aria-label=${this.lang==='nl'?'Versie en updates':'Version and updates'}>v${d?.version??'—'}</summary><div class="version-popover"><strong>${thermis.toUpperCase()}</strong><p>${this.tr('beta')}</p>${this.versionCheck()}</div></details></div></header><main>
  ${this.error?html`<p class="error" role="alert">${this.tr('failed')}: ${this.error}</p>`:nothing}${this.notice?html`<p class="banner" role="status">${this.notice}</p>`:nothing}
  ${!d?html`<p class="empty">${this.tr('loading')}</p>`:this.view==='plan'?this.plan(d):this.view==='control'?this.control(d):this.view==='airco'?html`<thermis-airco-page .hass=${this.hass} .data=${d.airco} .locale=${this.lang} .timezone=${d.timezone??'Europe/Amsterdam'} @airco-action=${(e:CustomEvent)=>this.mutate(e.detail.action,e.detail.data)}></thermis-airco-page>`:this.view==='savings'?this.savings(d):this.view==='decision_history'?this.decisionLogView(d):this.view==='settings'?this.settings():this.diagnostics(d)}
  <footer>${thermis.toUpperCase()} · ${this.headerStatus(d)} · ${d?.at?new Date(d.at).toLocaleString(this.lang):''}</footer></main>`;}
 private headerStatus(d?:Snapshot){const cv=d?.armed?(d.control==='without_notifications'?'Auto':this.lang==='nl'?'Op toestemming':'Approval'):'Shadow';const ac=d?.airco?.control==='without_notifications'?'Auto':d?.airco?.control==='with_notifications'?(this.lang==='nl'?'Op toestemming':'Approval'):'Shadow';return d?.airco?.enabled?`CV: ${cv} · Airco: ${ac}`:cv==='Shadow'?'Shadow Mode':cv;}
 private priceCard(d:Snapshot){const nl=this.lang==='nl',info=d.price_info;return html`<div class="card metric"><span class="muted">${nl?'Gastarief · all-in':'Gas tariff · all-in'}</span><div class="value">${this.num(d.price,'€/m³')}</div><small>${nl?'Bron':'Source'}: ${info?.source&&info.source!=='manual'?this.entityName(info.source):nl?'Handmatig ingesteld':'Manually configured'}</small>${d.price===null?html`<p class="error">${this.reason(info?.reason??'tariff_unavailable')}</p>`:info?.valid_to?html`<p class="muted">${nl?'Geldig tot':'Valid until'} ${this.clock(info.valid_to)}</p>`:nothing}</div>`;}
 private metric(label:string,value:unknown,unit=''){return html`<div class="card metric"><span class="muted">${label}</span><div class="value">${typeof value==='boolean'?this.bool(value):this.num(value,unit)}</div></div>`;}
 private journalView(d:Snapshot){const j=d.journal;if(!j)return nothing;const today=j.today;const tr=(nl:string,en:string)=>this.lang==='nl'?nl:en;return html`<section class="card"><h2>${tr('Gasdagboek en overdracht','Gas journal and migration')}</h2>${this.info(tr('Gemeten verbruik, conservatieve classificatie en comfort. Vaste referentie- en woningmodellen blijven voorlopig; verschillen zijn geen bewezen besparing. Definitieve historische records blijven ongewijzigd.','Measured consumption, conservative classification and comfort. Fixed reference and dwelling models remain provisional; differences are not proven savings. Final historical records remain unchanged.'))}<p>${tr('Eigen dagboek','Owned journal')}: ${this.bool(j.enabled)} · ${tr('Export','Export')}: ${this.bool(j.export_enabled)}${j.external_writers.length?html` · ${tr('Wacht op andere schrijvers','Waiting for other writers')}: ${j.external_writers.map(e=>this.entityName(e)).join(', ')}`:nothing}</p>
 ${today?html`<div class="grid">${this.metric(tr('Gas vandaag','Gas today'),today.verbruik_m3,'m³')}${this.metric(tr('Variabele kosten','Variable cost'),today.kosten_variabel_eur,'€')}${this.metric(tr('Verwarming','Heating'),today.verwarming_m3,'m³')}${this.metric(tr('Douche','Shower'),today.douche_m3,'m³')}${this.metric(tr('Overig tapwater','Other hot water'),today.tapwater_overig_m3,'m³')}${this.metric(tr('Onbekend','Unknown'),today.onbekend_m3,'m³')}</div><div class="zone-fields">${[['comfort_graaduren','Comforttekort','Comfort deficit','K·h'],['minuten_onder_comfort','Onder comfort','Below comfort','min'],['warmtevraag_min','Warmtevraag','Heat demand','min'],['warmtevraag_cycli','Warmtecycli','Heat cycles',''],['korte_cycli','Korte cycli','Short cycles',''],['max_cyclus_min','Langste cyclus','Longest cycle','min'],['retour_gem_verwarming','Gemiddelde CV-retour','Mean heating return','°C'],['meetdekking','Meetdekking volledige dag','Full-day coverage','%'],['referentie_m3','Vorige vaste referentie','Previous fixed reference','m³'],['gesimuleerd_m3','Vorige woningmodelsimulatie','Previous dwelling simulation','m³']].map(([key,nl,en,unit])=>html`<div class="stat"><span>${tr(nl,en)}</span><strong>${this.num(today[key],unit)}</strong></div>`)}</div>`:nothing}
 ${j.annual?html`<p>${tr('Overgenomen jaarteller','Imported annual counter')} ${j.annual.year}: <strong>${this.num(j.annual.gas,'m³')}</strong> · ${tr('Dekking vóór de overdracht is niet opnieuw vastgesteld.','Coverage before migration has not been re-established.')}</p>`:nothing}${j.tomorrow?html`<p>${tr('Weersverwachting morgen','Tomorrow forecast')}: ${this.num(j.tomorrow.mean,'°C')} · ${tr('Vaste referentie (voorlopig)','Fixed reference (provisional)')}: ${this.num(j.tomorrow.reference_m3,'m³')}</p>`:nothing}<h3>${tr('Dag- en maandrecords','Daily and monthly records')}</h3><div class="table-scroll"><table><thead><tr><th>${tr('Periode','Period')}</th><th>${tr('Status','Status')}</th><th>m³</th><th>€</th><th>${tr('Referentie','Reference')}</th><th>${tr('Simulatie','Simulation')}</th><th>${tr('Dekking','Coverage')}</th><th>Export</th></tr></thead><tbody>${[...j.records,...j.months].sort((a,b)=>String(b.record_id).localeCompare(String(a.record_id))).slice(0,100).map(row=>{const rid=String(row.record_id),delivery=j.delivery[rid];return html`<tr><td>${String(row.datum??row.maand??rid)}</td><td>${String(row.status??'—')}</td><td>${this.num(row.verbruik_m3)}</td><td>${this.num(row.kosten_variabel_eur)}</td><td>${this.num(row.referentie_m3)}</td><td>${this.num(row.gesimuleerd_m3)}</td><td>${this.num(row.meetdekking,'%')}</td><td>${delivery?.status??'—'}${this.hass?.user?.is_admin&&['uncertain','inflight'].includes(delivery?.status??'')?html`<button @click=${()=>{if(confirm(tr('Controleer eerst in Google Sheets dat dit record al is ontvangen. Daarna wordt het lokaal als geëxporteerd gemarkeerd.','First verify in Google Sheets that this record was received. Then it is marked exported locally.')))void this.mutate('journal_delivery',{record_id:rid,choice:'already_exported'});}}>${tr('Ontvangst bevestigd','Receipt verified')}</button><button @click=${()=>{if(confirm(tr('Alleen opnieuw proberen nadat je in Google Sheets hebt vastgesteld dat dit record ontbreekt. Een verkeerde keuze kan een dubbele rij maken.','Retry only after verifying that this record is missing in Google Sheets. An incorrect choice can create a duplicate row.')))void this.mutate('journal_delivery',{record_id:rid,choice:'retry_after_verification'});}}>${tr('Ontbreekt · opnieuw proberen','Missing · retry')}</button>`:nothing}</td></tr>`;})}</tbody></table></div>
 ${j.migration_metadata?html`<details><summary>${tr('Overgenomen uitvoeringsstatus','Imported execution status')}</summary>${Object.entries(j.migration_metadata).map(([key,value])=>html`<p>${this.reason(key)}: ${value??'—'}</p>`)}</details>`:nothing}<h3>${tr('Advies en handbediening','Advice and manual operation')}</h3><div class="zone-fields">${Object.entries(j.counters).map(([key,value])=>html`<div class="stat"><span>${this.reason(key)}</span><strong>${this.num(value)}</strong></div>`)}</div><p>${tr('Laatste export','Last export')}: ${j.last_success?this.clock(j.last_success):'—'} · ${tr('Laatste fout','Last error')}: ${j.last_error??'—'}</p><p>${tr('Validatie','Validation')}: ${j.validation.status}${j.validation.issues.length?' · '+j.validation.issues.map(i=>this.reason(i)).join(', '):''}</p><div class="actions"><button @click=${()=>download('thermis-journal.json',JSON.stringify(j,null,2),'application/json')}>${tr('Dagboek downloaden','Download journal')}</button><button @click=${async()=>{try{const result=await this.ws<{csv:string}>('read',{view:'journal_csv'});download('thermis-day-month-records.csv',result.csv,'text/csv');}catch(err){this.error=String(err);}}}>CSV</button></div>
 ${this.hass?.user?.is_admin?html`<h3>${tr('Ontbrekende dag reconstrueren','Reconstruct a missing day')}</h3>${this.info(tr('Een reconstructie uit Recorder blijft voorlopig. Definitieve records worden nooit overschreven; ontbrekende dekking of tarieven worden niet ingevuld.','A reconstruction from Recorder remains provisional. Final records are never overwritten; missing coverage or prices are not invented.'))}<form class="control-row" @submit=${(event:SubmitEvent)=>{event.preventDefault();const form=new FormData(event.target as HTMLFormElement);void this.mutate('journal_repair',{day:String(form.get('day'))});}}><label>${tr('Datum','Date')}<input type="date" name="day" required></label><button ?disabled=${this.busy}>${tr('Dag reconstrueren','Reconstruct day')}</button></form><h3>${tr('Ontbrekende graaddagen aanvullen','Fill missing degree days')}</h3>${this.info(tr('Bestaande externe statistiek-ID’s blijven behouden. Alleen ontbrekende dagen toevoegen; geen bestaande statistieken overschrijven.','Existing external statistic IDs are retained. Add missing days only; never overwrite existing statistics.'))}<form class="control-row" @submit=${(event:SubmitEvent)=>{event.preventDefault();const form=new FormData(event.target as HTMLFormElement);void this.mutate('journal_degree_days',{from_day:String(form.get('day'))});}}><label>${tr('Vanaf','From')}<input type="date" name="day" required></label><button ?disabled=${this.busy}>${tr('Ontbrekende dagen aanvullen','Fill missing days')}</button></form>`:nothing}</section>`;}

 private zoneInsights(z:Snapshot['zones'][number]){
  const nl=this.lang==='nl', details=(dutch:string,english:string)=>nl?dutch:english;
  const temp=z.samples?.temperature, model=z.environment_model, scores=z.forecast_validation;
  const sourceMissing=temp?.sources.length&&temp.value===null;
  const owner=z.owners;
  const activeOwners=owner?.owners.map(e=>this.entityName(e))??[];
  const state=!z.actuator||z.control_enabled===false?details('Alleen meten','Observation only'):
   activeOwners.length?details('Bestaande regeling actief','Existing controller active'):
   owner?.blocked?details('Overname geblokkeerd','Handover blocked'):
   details('Regeling gecontroleerd','Controller reviewed');
  return html`
   ${sourceMissing?html`<p class="source-attention">${details('Temperatuur ontbreekt','Temperature missing')} · ${temp?.valid_sources}/${temp?.required_sources} ${details('benodigde sensoren.','required sensors.')}</p>`:nothing}
   ${z.manual_hold?html`<p>${this.tr('manual_until')} ${this.clock(z.manual_hold.until*1000)}
    ${this.hass?.user?.is_admin?html`<button ?disabled=${this.busy} @click=${()=>this.mutate('resume_zone',{zone:z.id})}>${this.tr('resume_program')}</button>`:nothing}</p>`:nothing}
   <details class="source-summary"><summary>${details('Model en regeling','Model and control')}</summary>
    ${model?html`<p><b>${this.tr('response_model')}</b> · ${this.reason(model.reason)} · ${model.samples??0} ${this.lang==='nl'?'metingen':this.tr('samples')}
     ${model.features?.length?' · '+model.features.map(f=>this.reason(f)).join(', '):''}</p>`:nothing}
    ${scores?html`<p>${scores.samples?html`${this.tr('forecast_validation')} · ${scores.samples} ${this.lang==='nl'?'metingen':this.tr('samples')} · ${details('Gemiddelde afwijking','Mean absolute error')} ${this.num(scores.mae,scores.unit)} · ${this.tr('band_coverage')} ${this.num(scores.band_coverage===null?null:scores.band_coverage*100,'%')}`:
     details('Nog geen voorspelling met een latere meting kunnen vergelijken.','No issued forecast has been matched with a later measurement yet.')}</p>`:nothing}
    ${owner?html`<p><b>${state}</b>${activeOwners.length?' · '+activeOwners.join(', '):''}
     ${owner.blocked&&z.actuator?html`<button @click=${()=>this.view='diagnostics'}>${this.tr('diagnostics')}</button>`:nothing}</p>`:nothing}
    ${z.planning?.next?html`<p>${this.tr('next_target')} · ${this.clock(z.planning.next.at)} · ${this.num(z.planning.next.target,'°C')}
     ${z.planning.lead_minutes!=null?' · '+this.tr('preheat_lead')+' '+this.num(z.planning.lead_minutes,'min'):''}</p>`:nothing}
    ${z.planning?.advice_estimate?html`<p>${details('Opwarmadvies (schatting)','Warm-up advice (estimate)')} · ${this.num(z.planning.advice_estimate.warming_minutes,'min')} · ${this.num(z.planning.advice_estimate.gas_m3,'m³')} · ${this.num(z.planning.advice_estimate.cost_eur,'€')}</p>`:nothing}
   </details>`;
 }
 private openLearningSettings(section: 'zones' | 'sources') {
  this.settingsSection = section;
  this.query = '';
  this.wizardStep = -1;
  this.view = 'settings';
 }
 private learningCard(zones: Snapshot['zones']) {
  if (!zones.length) return nothing;
  return html`<section class="card learning-card">
   <h2>${this.tr('learning.title')}</h2>
   <div class="grid">${zones.map(zone => {
    const model = zone.environment_model;
    const nl=this.lang==='nl';
    const names:Record<string,string>=nl?{heating:'Opwarming',loss:'Warmteverlies',wind_loss:'Windverlies',cloud_solar_proxy:'Zonnewinst',simple:'Eenvoudig model',environment:'Woningmodel'}:{heating:'Heating',loss:'Heat loss',wind_loss:'Wind loss',cloud_solar_proxy:'Solar gain',simple:'Simple model',environment:'Home model'};
    const score=zone.model_scores?.environment;
    const scores = zone.model_scores?.[zone.forecast_model ?? 'environment'] ?? zone.forecast_validation;
    const block=zone.decision?.blocked;
    const authority=!zone.actuator || zone.control_enabled===false ? (nl?'Alleen analyse':'Analysis only')
     : !zone.owners || zone.owners.blocked || !zone.owners.reviewed || zone.owners.external!=='none' ? (nl?'Controleer eigenaar en andere regelaars':'Review ownership and other controllers')
     : block ? this.reason(block) : this.data?.armed && this.data.control==='without_notifications' ? (nl?'Automatisch actief':'Automatic control active') : (nl?'Niet vrijgegeven':'Not armed');
    const progress = model?.progress;
    const status = zone.forecast_status;
    const temp = zone.samples?.temperature;
    const humidity = zone.samples?.humidity;
    const missingRoomSource = temp?.value == null || Boolean(humidity?.sources.length && humidity.value == null);
    const missingWeather = status === 'weather_missing';
    const forecast = zone.forecast.length > 0;
    const waitsForEvidence = !model?.ready || !forecast || !scores?.ready;
    const forecastReason = status ? this.tr('learning.forecast_reasons.' + status) : '';
    const canConfigure = this.hass?.user?.is_admin;
    return html`<article class="learning-room">
     <h3>${zone.name || zone.id}</h3>
     <dl>
      <dt>${this.tr('learning.sources')}</dt>
      <dd>${this.num(temp?.value ?? zone.temperature, '°C')}${humidity?.sources.length ? html` · ${this.num(humidity.value, '%')}` : nothing}</dd>
      <dt>${this.tr('learning.model')}</dt>
      <dd>${this.tr(model?.ready ? 'learning.ready' : 'learning.collecting')}${progress ? html` · ${t(this.lang, 'learning.intervals', {count: progress.intervals.observed, minimum: progress.intervals.required})}` : nothing}</dd>
      ${model?.reason&&!model.ready?html`<dt>${this.tr('reason')}</dt><dd>${this.reason(model.reason)}</dd>`:nothing}
      <dt>${nl?'Zelfstandig regelen':'Automatic control'}</dt>
      <dd>${authority} · ${nl?'Na herstart opnieuw vrijgeven':'Re-arm after restart'}</dd>
      <dt>${nl?'Controle huidig advies':'Current proposal check'}</dt>
      <dd>${zone.control_check?.would_send ? (nl?'Uitvoerbaar bij vrijgave':'Eligible if armed') : zone.control_check?.blocked ? this.reason(zone.control_check.blocked) : (nl?'Geen toetsbaar advies':'No proposal to check')}</dd>
      <dt>${nl?'Woningmodel getoetst':'Home model validation'}</dt>
      <dd>${model?.ready && score?.ready && zone.forecast_model==='environment' ? (nl?'Voldoende vergelijkingen':'Sufficient comparisons') : (nl?'Nog onvoldoende bewijs':'Insufficient evidence')}</dd>
      <dt>${nl?'Meetvenster':'Measurement window'}</dt>
      <dd>10–15 min${model?.tau_seconds != null ? html` · ${nl?'Thermische tijdconstante':'Thermal time constant'} ${model.tau_seconds/60} min` : nothing}</dd>
      ${model?.violations?.length?html`<dt>${nl?'Afgekeurde waarden':'Rejected values'}</dt><dd>
       <details><summary>${names[model.violations[0].feature]} · ${nl?'bekijk grenzen':'show limits'}</summary>
       ${model.violations.map(v=>html`<p>${v.features.map(k=>names[k]).join(' + ')} · τ ${v.tau_minutes} min<br>
        ${names[v.feature]} = ${v.value?.toPrecision(4)??'—'} · 0 ${['loss','heating'].includes(v.feature)?'<':'≤'} x ≤ ${v.maximum}</p>`)}
       </details></dd>`:nothing}
      <dt>${this.tr('learning.forecast')}</dt>
      <dd>${this.tr(forecast ? 'learning.available' : 'learning.waiting')}${!forecast && forecastReason && forecastReason !== 'learning.forecast_reasons.' + status ? html` · ${forecastReason}` : nothing}</dd>
      ${zone.model_scores ? Object.entries(zone.model_scores).map(([key,v])=>html`
       <dt>${names[key]}${zone.forecast_model===key?(nl?' · in gebruik':' · in use'):''}</dt>
       <dd>${v.samples} / 30 · ${v.mae==null?this.tr('learning.validation_empty'):t(this.lang,'learning.validation_error',{error:this.num(v.mae,v.unit)})}</dd>`) : html`
      <dt>${this.tr('learning.validation')}</dt>
      <dd>${scores?.samples ? t(this.lang, 'learning.validation_count', {count: scores.samples, minimum: scores.minimum ?? 30}) : this.tr('learning.validation_empty')}
       ${scores?.samples ? html` · ${t(this.lang, 'learning.validation_error', {error: this.num(scores.mae, scores.unit)})}` : nothing}</dd>
      `}
     </dl>
     ${zone.learning_start ? html`<p class="muted">${t(this.lang, 'learning.started.' + zone.learning_start.reason, {date: this.clock(zone.learning_start.at)})}</p>` : nothing}
     ${(missingRoomSource || missingWeather || waitsForEvidence) ? html`
      <div class="learning-actions"><strong>${this.tr('learning.next')}</strong>
       ${missingRoomSource ? html`<p>${this.tr('learning.room_source_missing')}
        ${canConfigure ? html`<button @click=${() => this.openLearningSettings('zones')}>${this.tr('learning.open_room_sources')}</button>` : nothing}</p>` : nothing}
       ${missingWeather ? html`<p>${this.tr('learning.weather_missing')}
        ${canConfigure ? html`<button @click=${() => this.openLearningSettings('sources')}>${this.tr('learning.open_weather')}</button>` : nothing}</p>` : nothing}
       ${!missingRoomSource && !missingWeather && model?.violations?.length ? html`<p>${nl?"Controleer of cv-activiteit en kamertemperatuur bij dezelfde ruimte horen. Bekijk de afgekeurde waarden hierboven.":"Check the room temperature and heating source against the rejected values above."}</p>` : !missingRoomSource && !missingWeather && waitsForEvidence ? html`<p>${this.tr(!model?.ready ? 'learning.wait_for_model' : !forecast ? 'learning.wait_for_forecast' : 'learning.wait_for_validation')}</p>` : nothing}
      </div>` : nothing}
     ${progress ? html`<details class="source-summary">
      <summary>${this.tr('learning.details')}</summary>
      <ul>${Object.entries(progress).map(([key, evidence]) => html`<li>
       ${this.tr('learning.criteria.' + key)} · ${this.num(evidence.observed)} / ${this.num(evidence.required)}
       ${evidence.observed >= evidence.required ? ' ✓' : ''}
      </li>`)} </ul>
     </details>` : nothing}
    </article>`;
   })}</div>
  </section>`;
 }
 private notificationStatus(d:Snapshot){
  const n=d.heating_notifications,nl=this.lang==='nl';
  if(d.mode!=='shadow'||!n)return nothing;
  const state=!n.enabled?(nl?'Simulatiemeldingen staan uit.':'Simulation alerts are off.'):
   !n.available?(nl?'Kies een beschikbare telefoon.':'Select an available phone.'):
   n.last?.delivery==='failed'?(nl?'De laatste melding is mislukt.':'The last alert failed.'):
   n.last?.delivery==='phone_service_accepted'?(nl?'Laatste advies aan telefoonservice aangeboden':'Last advice submitted to phone service')+' · '+this.clock(n.last.at):
   (nl?'Meldingen staan aan. Thermis wacht op een afwijkend cv-advies.':'Alerts are on. Thermis is waiting for heating advice that differs from the current setting.');
  return html`<aside class="card row"><span><strong>${nl?'Cv in simulatiemodus':'Heating in simulation mode'}</strong> · ${state}</span>
   ${this.hass?.user?.is_admin?html`<button @click=${()=>{this.settingsSection='notifications';this.view='settings';}}>${nl?'Meldingen':'Notifications'}</button>`:nothing}</aside>`;
 }
 private clock(value:string|number){return new Date(value).toLocaleString(this.lang,{timeZone:this.data?.timezone??this.settingsView?.timezone??'UTC'});}
 private sourceHealth(group: SampleGroup) {
  const enough = group.valid_sources >= group.required_sources;
  return html`<span class=${enough ? 'source-ok' : 'source-attention'}>${enough ? '✓' : '⚠'} ${t(this.lang, enough ? 'sources_ready' : 'sources_insufficient', {valid: group.valid_sources, required: group.required_sources})}</span>`;
 }
 private sourceSpread(role: string, group: SampleGroup) {
  if (group.valid_sources < 2 || group.spread == null) return nothing;
  const unit = {temperature: '°C', humidity: '%', co2: 'ppm', voc: 'µg/m³'}[role] ?? '';
  return html` · ${this.num(group.spread, unit)} ${this.tr('spread')}`;
 }
 private overview(d: Snapshot) {
  return html`<section class="card"><h2>${this.tr('source_overview')}</h2><div class="zone-fields">${d.zones.map(zone => html`
   <div><h3>${zone.name || zone.id}</h3>
    <span>${zone.floor ? this.tr(zone.floor) : this.tr('unassigned')}${zone.excluded ? ' · ' + this.tr('excluded') : ''}</span>
    ${Object.entries(zone.samples ?? {}).filter(([, group]) => group.sources.length).map(([role, group]) => html`
     <p class="muted">${this.tr(role)} · ${this.sourceHealth(group)}${this.sourceSpread(role, group)}</p>`)}
   </div>`)}</div></section>`;
 }
 private practiceView(d:Snapshot){return html`<section class="card"><h2>${this.tr('practice')}</h2>${this.info(this.tr('practice_help'))}<div class="zone-fields">${['sent','accepted','skipped','expired'].map(key=>{const step=d.practice?.[key];return html`<div class="stat"><span>${this.tr('practice_'+key)}</span><strong>${step?.verified?this.clock(step.at)+(step.via?' · '+this.reason(step.via):''):this.tr('not_tested')}</strong></div>`;})}</div>${this.info(this.tr('phone_delivery_meaning'))}</section>`;}
 private auditView(d:Snapshot){return html`${this.practiceView(d)}<section class="card"><h2>${this.tr('action_verification')}</h2>${d.action_audit?.length?html`<div class="table-scroll"><table><thead><tr><th>${this.tr('now')}</th><th>${this.tr('zone')}</th><th>${this.tr('desired')}</th><th>${this.tr('actual')}</th><th>${this.tr('status')}</th></tr></thead><tbody>${[...d.action_audit].reverse().map(a=>html`<tr><td>${this.clock(a.sent_at*1000)}</td><td>${d.zones.find(z=>z.id===a.zone)?.name??a.zone}</td><td>${this.num(a.requested)}</td><td>${this.num(a.actual)}</td><td>${this.reason(a.status)}</td></tr>`)}</tbody></table></div>`:html`<p>${this.tr('no_physical_actions')}</p>`}</section>${d.shower_history?.length?html`<section class="card"><h2>${this.tr('shower_history')}</h2>${[...d.shower_history].reverse().slice(0,10).map(e=>html`<p>${d.zones.find(z=>z.id===e.zone)?.name??e.zone} · ${this.clock(e.started*1000)} · ${this.tr('peak')}: ${this.num(e.peak,'%')} · ${this.tr('drying_time')}: ${this.num(e.dry_minutes,'min')} · ${this.reason(e.origin)} · ${this.reason(e.reason??'learning')}</p>`)}</section>`:nothing}`;}
 private info(text:string){
  return html`<details class="explain"><summary aria-label=${this.tr('help')}>i</summary><p>${text}</p></details>`;
 }
 private externalControl(d:Snapshot,z:Snapshot['zones'][number]){
  const nl=this.lang==='nl',check=z.external_check,nest=check?.nest,note=z.external_note;
  const labels:Record<string,string>=nl?{learning_mode:'Automatisch leren',auto_away_enable:'Automatisch afwezig',preconditioning_enabled:'Voorverwarmen',heat_control:'Warmtevraag via Home Assistant',act_as_thermostat:'Thermostaatfunctie',away_temperature_low_enabled:'Afwezigheidsgrens',on:'Aan',off:'Uit',none:'Geen',empty:'Leeg op alle zeven dagen',active:'Tijdstippen aanwezig',unknown:'Onbekend'}:{learning_mode:'Learning',auto_away_enable:'Auto away',preconditioning_enabled:'Preheat',heat_control:'HA heating control',act_as_thermostat:'Thermostat function',away_temperature_low_enabled:'Away threshold',empty:'Empty on all seven days',active:'Time slots present'};
  const changes=(d.events??[]).filter(e=>e.zone===z.id&&e.code==='manual_control_detected'&&(!e.actuator||e.actuator===z.actuator)&&Date.parse(e.at)>=Date.parse(d.at)-7*86400000).reverse();
  const users=changes.filter(e=>e.source==='manual_user').length;
  return html`<div class="external-check">
   <h3>${nl?'Externe regeling':'External control'} · ${z.name}</h3>
   ${nest?html`<div class="stat"><strong>Nest · ${nl?'Weekprogramma':'Schedule'}</strong><span>${nest.online?labels[nest.schedule]??nest.schedule:nl?'Niet bereikbaar':'Offline'}</span></div>
    <details class="owner-details"><summary>${nl?'Instellingen op de Nest':'Nest settings'}</summary>
    ${Object.entries(nest.flags).map(([k,v])=>html`<div class="stat"><span>${labels[k]??k}</span><b>${labels[v]??v}</b></div>`)}
    <div class="stat"><span>Preset</span><b>${labels[nest.preset??'unknown']??nest.preset??'—'}</b></div></details>`:nothing}
   ${check?.exposed.length?html`<p>${nl?'Beschikbaar via':'Exposed to'} ${check.exposed.map(k=>({'cloud.google_assistant':'Google Assistant',conversation:'Home Assistant Assist'} as Record<string,string>)[k]??k).join(', ')}</p>`:nothing}
   ${this.info(nl?'De Nest-instellingen zijn actuele metingen. Spraaktoegang bewijst geen aansturing. In het bewaarde logboek kunnen wijzigingen zonder gebruikerscontext ook van de thermostaat zelf komen. De controle wijzigt geen bevoegdheden.':'Voice access does not prove control. Changes without a user context may be local. No authority is granted here.')}
   <details class="owner-details"><summary>${nl?'Logboek · afgelopen 7 dagen':'Log · last 7 days'} · ${users} ${nl?'met gebruikerscontext':'with user context'} · ${changes.length-users} ${nl?'onbekend':'unknown'}</summary>
    ${changes.map(e=>html`<div class="review"><b>${this.clock(e.at)} · ${this.num(e.value,'°C')}</b><small>${e.source==='manual_user'?(nl?'HA-gebruikerscontext':'HA user context'):(nl?'Apparaat of externe bron':'Device or external source')} ${e.mode?` · ${e.previous_mode} → ${e.mode}`:''}</small></div>`)}
   </details>
   ${note?html`<p style="white-space:pre-wrap;overflow-wrap:anywhere"><strong>${nl?'Controle':'Review'} · ${this.clock(note.at)}</strong><br>${note.text}</p>`:nothing}
   ${this.hass?.user?.is_admin&&d.mode==='shadow'&&!d.armed?html`<details class="owner-details"><summary>${nl?'Controlenotitie bewerken':'Edit review note'}</summary><form @submit=${(e:SubmitEvent)=>{e.preventDefault();void this.mutate('external_note',{actuator:z.actuator,note:new FormData(e.target as HTMLFormElement).get('note')});}}>
    <textarea style="width:100%" name="note" aria-label="Notitie" maxlength="1200" rows="5" .value=${note?.text??''}></textarea>
    <button ?disabled=${this.busy}>${nl?'Notitie opslaan':'Save note'}</button></form></details>`:nothing}
  </div>`;
 }
 private ownershipDetails(d:Snapshot){
  const nl=this.lang==='nl';
  const labels:Record<string,string>=nl?{read:'Alleen uitlezen',display:'Alleen weergave',unrelated:'Geen invloed',reset:'Opnieuw beoordelen'}:{read:'Read only',display:'Display only',unrelated:'No impact',reset:'Reset review'};
  return html`<section class="card"><h2>${nl?'Regelverantwoordelijkheid':'Controller ownership'}</h2>
   ${this.info(nl?'Controleer de acties en aangeroepen scripts. Beoordeel alleen onzekere verwijzingen in simulatiemodus. Bij gewijzigde configuratie vervalt de beoordeling. Directe sturing blijft blokkeren.':'Review actions and scripts in Shadow mode. Changes invalidate reviews. Direct control remains blocking.')}
   ${d.zones.filter(z=>z.actuator&&z.owners).map(z=>{
    const report=z.owners!, assessed=report.assessed??{};
    return html`${this.externalControl(d,z)}<details class="owner-details"><summary>${z.name} · ${report.owners.length} ${nl?'direct':'direct'} · ${report.uncertain.length} ${nl?'onzeker':'uncertain'} · ${Object.keys(assessed).length} ${nl?'beoordeeld':'reviewed'}</summary>
     <p>${z.actuator} · ${this.reason(report.external)} · ${report.reviewed?this.tr('reviewed'):this.tr('not_reviewed')}</p>
     ${report.owners.map(id=>html`<p class="error">${this.entityName(id)} · ${id}</p>`)}
     ${[...report.uncertain,...Object.keys(assessed)].map(id=>{
      const signature=report.signatures?.[id];
      return html`<div class="review"><strong>${this.entityName(id)}</strong><small>${id}</small>
       ${assessed[id]?html`<span>${labels[assessed[id]]}</span>`:nothing}
       ${!signature?html`<small>${nl?'Configuratie ontbreekt. Controleer de integratie.':'Configuration unavailable. Check integration.'}</small>`:
       this.hass?.user?.is_admin&&d.mode==='shadow'&&!d.armed?html`<div class="actions">${(assessed[id]?['reset']:['read','display','unrelated']).map(choice=>html`<button ?disabled=${this.busy} @click=${()=>{if(window.confirm(this.entityName(id)+' · '+labels[choice]+'?'))void this.mutate('controller_review',{zone:z.id,controller:id,choice,signature});}}>${labels[choice]}</button>`)}</div>`:nothing}</div>`;
     })}</details>`;
   })}</section>`;
 }
 private maintenanceView(d:Snapshot){
  const nl=this.lang==='nl';
  return html`<section class="card"><h2>${this.tr('maintenance')}</h2>
   ${d.maintenance?.length?d.maintenance.map(i=>{
    const shared=i.code==='shared_physical_source';
    return html`<div class="review"><strong>${i.recovered?(nl?'Hersteld':'Recovered'):shared?(nl?'Informatie':'Information'):(nl?'Actief':'Active')} · ${i.entity?this.entityName(i.entity):d.zones.find(z=>z.id===i.zone)?.name}</strong>
    <small>${i.entity}</small>
    ${i.recovered?nothing:this.reason(i.code)}
    ${i.since?html`<span>${nl?'Sinds':'Since'} ${this.clock(i.since*1000)} · ${i.recovered?this.clock(i.recovered*1000):this.num(i.minutes,'min')}</span>`:nothing}
    ${i.last_valid?html`<small>${nl?'Laatste geldige meting':'Last valid reading'} ${this.clock(i.last_valid*1000)}</small>`:nothing}
    ${i.code==='sustained_source_outage'?html`<span>${nl?'Controleer apparaat en laatste meting. Kies bij vervanging de actuele sensor.':'Check device and last reading. Select the current sensor after replacement.'}</span>${this.hass?.user?.is_admin?html`<button @click=${()=>this.openLearningSettings('zones')}>${this.tr('learning.open_room_sources')}</button>`:nothing}`:nothing}</div>`;
   }):html`<p class="good">${this.tr('no_maintenance')}</p>`}</section>`;
 }
 private coverage(d:Snapshot){
  const nl=this.lang==='nl', rows=[...(d.daily_coverage??[])].reverse();
  if(!rows.length)return nothing;
  return html`<h3>${this.tr('data_coverage')}</h3>
   ${this.info(nl?'Een afgesloten dag vereist 95% meterdata, 90% weer, aanwezigheid en comfort, en één leerconfiguratie. Onderbrekingen boven vijf minuten tellen voor de omgevingsmetingen niet mee.':'Closed days require 95% meter, 90% weather, presence and comfort coverage, and a consistent model context.')}
   ${rows.slice(0,7).map(row=>{
    const fields:[string,number|undefined,number,string][]=[
     [this.tr('meter_coverage'),row.meter_coverage,.95,nl?'Controleer de gasmeter en rapportagefrequentie.':'Check gas meter reports.'],
     [this.tr('weather_coverage'),row.weather_coverage,.9,nl?'Controleer de buitentemperatuur.':'Check outdoor temperature.'],
     [nl?'Aanwezigheid':'Presence',row.context_coverage,.9,nl?'Controleer de aanwezigheidsbron.':'Check presence.'],
     ['Comfort',row.comfort_coverage,.9,nl?'Controleer het temperatuurdoel per zone.':'Check room targets.']];
    return html`<details class="day"><summary><span>${row.day}</span><small>${row.gas!=null?this.num(row.gas,'m³'):''}</small><b class=${row.complete?'good':''}>${row.closed===false?(nl?'Lopend':'In progress'):this.tr(row.complete?'complete':'partial')}</b></summary>
     ${fields.map(([name,value,min,help])=>html`<div class="measure"><span>${name}</span><meter min="0" max="1" low=${min} optimum="1" value=${value??0}></meter><b>${value==null?'—':this.num(value*100,'%')}</b></div>
     ${row.closed&&value!=null&&value<min?html`<small>${help} · min. ${min*100}%</small>`:nothing}`)}
     ${row.gaps?.map(g=>html`<p>${fields[g.index][0]} · ${this.clock(g.start*1000)} – ${this.clock(g.end*1000)}</p>`)}
     ${row.context_stable===false?html`<p>${nl?'Leerconfiguratie gewijzigd of onbekend. Laat de instellingen een volledige dag gelijk.':'Changed or missing model context. Keep settings stable for a day.'}</p>`:nothing}</details>`;
   })}`;
 }
 private acceptAdvice(d:Snapshot,z:Snapshot['zones'][number]){
  if(!this.hass?.user?.is_admin||!z.actuator||z.control_enabled===false||z.decision.desired==null)return nothing;
  const shadow=d.mode==='shadow'&&!d.armed;
  const proposal=d.proposals?.find(p=>p.zone===z.id&&p.simulation===shadow&&p.value===z.decision.desired&&p.expires>Date.now()/1000);
  return html`<button class="accept" ?disabled=${this.busy||(!shadow&&(!proposal||!d.armed))} @click=${()=>proposal?this.mutate('respond',{id:proposal.id,choice:'accept'}):shadow?this.mutate('simulate_advice',{zone:z.id,value:z.decision.desired}):undefined}>${this.lang==='nl'?'Overnemen':'Accept'}${shadow?(this.lang==='nl'?' · simulatie':' · simulation'):''}</button>`;
 }
 private referenceView(d:Snapshot){const r=d.reference;return html`<section class="card"><h2>${this.tr('reference_comparison')}</h2>${this.info(this.tr('reference_help'))}<p>${this.reason(r?.reason??'learning')} · ${r?.qualified_days??0}/${r?.required_days??15} ${this.tr('qualified_days')}</p>${r?.comparison?html`<div class="grid">${this.metric(this.tr('observed'),r.comparison.observed,r.comparison.unit??'m³')}${this.metric(this.tr('reference'),r.comparison.reference,r.comparison.unit??'m³')}${this.metric(this.tr('reference_difference'),r.comparison.difference,r.comparison.unit??'m³')}</div><p class="muted">${r.comparison.day} · ${this.tr('reference_before')}: ${r.comparison.reference_before} · ${this.tr('reference_band')}: ${this.num(r.comparison.low)}–${this.num(r.comparison.high,r.comparison.unit??'m³')}</p>`:nothing}${r?.backtest?html`<p class="muted">${this.tr('walk_forward')}: ${r.backtest.days} ${this.tr('days')} · MAE ${this.num(r.backtest.mae,'m³')}</p>`:nothing}
 ${this.coverage(d)}
 ${d.stage_models&&Object.keys(d.stage_models).length?html`<h3>${this.tr('stage_power')}</h3>${Object.entries(d.stage_models).map(([stage,m])=>html`<p>${stage}% · ${this.num(m.watts,'W')} · ${this.num(m.covered_minutes,'min')} · ${this.tr(m.ready?'ready':'not_ready')}</p>`)}`:nothing}</section>`;}
 private advancedZone(z:Record<string,unknown>,index:number){const rows=(z.schedule??[]) as {days:number[];start:string;end:string;target:number}[];return html`<details class="advanced-zone"><summary>${this.tr('planning_and_ownership')}</summary><div class="zone-fields">
 <label>${this.tr('zone_calendar')}${this.entityPicker(z.calendar,['calendar'],v=>this.updateZone(index,'calendar',v))}</label>
 <label>${this.tr('calendar_policy')}<select @change=${(e:Event)=>this.updateZone(index,'calendar_policy',(e.target as HTMLSelectElement).value)}>${['observe','away','comfort'].map(value=>html`<option value=${value} .selected=${(z.calendar_policy??'observe')===value}>${this.reason(value)}</option>`)}</select></label>
 <label>${this.tr('planned_return')}<input type="datetime-local" .value=${datetimeInZone(String(z.planned_return??''),this.settingsView?.timezone??'UTC')} @change=${(e:Event)=>this.updateZone(index,'planned_return',(e.target as HTMLInputElement).value)}></label>
 <label>${this.tr('return_target')}<input type="number" min="5" max=${thermis==='thermis'?32:100} step="0.5" .value=${String(z.return_target??(thermis==='thermis'?20:25))} @change=${(e:Event)=>this.updateZone(index,'return_target',Number((e.target as HTMLInputElement).value))}></label>
 ${z.actuator?html`<label>${this.tr('external_controller')}<select @change=${(e:Event)=>this.updateZone(index,'external_controller',(e.target as HTMLSelectElement).value)}>${['unknown','none','node_red','other'].map(value=>html`<option value=${value} .selected=${(z.external_controller??'unknown')===value}>${this.reason(value)}</option>`)}</select></label><label><input type="checkbox" .checked=${z.ownership_reviewed===true} @change=${(e:Event)=>this.updateZone(index,'ownership_reviewed',(e.target as HTMLInputElement).checked)}> ${this.tr('ownership_reviewed')}</label>`:nothing}
 </div>${this.info(this.tr('calendar_help')+' '+this.tr('ownership_help'))}<h3>${this.tr('weekly_schedule')}</h3>
 ${rows.map((row,j)=>html`<div class="schedule-row"><div class="actions">${['mon','tue','wed','thu','fri','sat','sun'].map((day,k)=>html`<label><input type="checkbox" .checked=${row.days.includes(k)} @change=${(e:Event)=>this.updateZone(index,'schedule',rows.map((r,n)=>n===j?{...r,days:(e.target as HTMLInputElement).checked?[...r.days,k].sort():r.days.filter(d=>d!==k)}:r))}>${this.tr(day)}</label>`)}</div><div class="zone-fields"><label>${this.tr('from')}<input type="time" .value=${row.start} @change=${(e:Event)=>this.updateSchedule(index,j,'start',(e.target as HTMLInputElement).value)}></label><label>${this.tr('until')}<input type="time" .value=${row.end} @change=${(e:Event)=>this.updateSchedule(index,j,'end',(e.target as HTMLInputElement).value)}></label><label>${this.tr('desired')}<input type="number" min="5" max=${thermis==='thermis'?32:100} step="0.5" .value=${String(row.target)} @change=${(e:Event)=>this.updateSchedule(index,j,'target',Number((e.target as HTMLInputElement).value))}></label></div><button @click=${()=>this.updateZone(index,'schedule',rows.filter((_,n)=>n!==j))}>${this.tr('remove')}</button></div>`)}
 <button @click=${()=>this.updateZone(index,'schedule',[...rows,{days:[0,1,2,3,4],start:'06:30',end:'21:00',target:thermis==='thermis'?20:25}])}>${this.tr('add_schedule')}</button><div class="zone-fields"><label><input type="checkbox" .checked=${Boolean(z.hvac_program_enabled)} @change=${(e:Event)=>this.updateZone(index,'hvac_program_enabled',(e.target as HTMLInputElement).checked)}>${this.lang==='nl'?'Oud aan/uit-programma gebruiken (optioneel)':'Use previous on/off programme (optional)'}</label><label>${this.lang==='nl'?'Verwarmen vanaf':'Heat from'}<input type="time" .value=${String(z.hvac_on_time??'06:30')} @change=${(e:Event)=>this.updateZone(index,'hvac_on_time',(e.target as HTMLInputElement).value)}></label><label>${this.lang==='nl'?'Uit vanaf':'Off from'}<input type="time" .value=${String(z.hvac_off_time??'21:00')} @change=${(e:Event)=>this.updateZone(index,'hvac_off_time',(e.target as HTMLInputElement).value)}></label><label>${this.lang==='nl'?'Programmatemperatuur':'Programme temperature'}<input type="number" min="5" max="32" step="0.5" .value=${String(z.hvac_program_temperature??19)} @change=${(e:Event)=>this.updateZone(index,'hvac_program_temperature',Number((e.target as HTMLInputElement).value))}></label></div><p class="muted">${this.lang==='nl'?'Dit programma was gekoppeld aan de oude thermostaat. Overname blijft uitgeschakeld tot je het bewust kiest; automatische bevoegdheid blijft afzonderlijk nodig.':'This programme belonged to the previous thermostat. It stays disabled until explicitly selected; automatic authority is still separately required.'}</p></details>`;}
 private updateSchedule(index:number,row:number,key:string,value:unknown){const rows=(this.zones()[index].schedule??[]) as Record<string,unknown>[];this.updateZone(index,'schedule',rows.map((r,n)=>n===row?{...r,[key]:value}:r));}
 async previewSettings(){try{this.impact=await this.ws<SettingsImpact>('preview',{data:this.draft});this.error='';}catch(err){this.error=String((err as Error).message??err);this.impact=undefined;}}
 async startWizard(){this.wizardStep=0;try{this.setupView=await this.ws<SetupView>('read',{view:'setup'});}catch(err){this.error=String(err);}}
 private wizard(){return html`<section class="card"><div class="row"><h2>${this.tr('setup_wizard')}</h2><button @click=${()=>this.wizardStep=-1}>${this.tr('all_settings')}</button></div><div class="actions">${['wizard_sources','wizard_zones','wizard_owners','wizard_check','wizard_review'].map((label,i)=>html`<button class=${this.wizardStep===i?'primary':''} @click=${()=>{this.wizardStep=i;if(i===4)void this.previewSettings();}}>${i+1}. ${this.tr(label)}</button>`)}</div><p>${this.tr('wizard_unsaved')}</p>
 ${this.wizardStep===1?html`<h3>${this.tr('discovered_rooms')}</h3>${this.setupView?.candidates?.map(candidate=>html`<div class="stat"><span>${candidate.name} · ${candidate.temperature_sources.length} ${this.tr('temperature')} · ${candidate.humidity_sources.length} ${this.tr('humidity')}</span><button ?disabled=${this.zones().some(z=>z.id===candidate.id)} @click=${()=>this.change('zones',[...this.zones(),{id:candidate.id,name:candidate.name,area:candidate.area,temperature_sources:candidate.temperature_sources,humidity_sources:candidate.humidity_sources,co2_sources:candidate.co2_sources,voc_sources:candidate.voc_sources,actuator:candidate.actuators.length===1?candidate.actuators[0]:'',control_enabled:false,external_controller:'unknown',ownership_reviewed:false}])}>${this.tr('add')}</button></div>`)??this.tr('no_candidates')}`:nothing}
 ${this.wizardStep===3&&this.data?this.overview(this.data):nothing}${this.wizardStep===4?this.impactView():nothing}
 <div class="actions"><button ?disabled=${this.wizardStep<=0} @click=${()=>this.wizardStep--}>${this.tr('previous')}</button><button ?disabled=${this.wizardStep>=4} @click=${()=>{this.wizardStep++;if(this.wizardStep===4)void this.previewSettings();}}>${this.tr('next')}</button></div></section>`;}
 private settingValue(value:unknown){if(Array.isArray(value))return `${value.length} ${this.tr('items')}`;if(value&&typeof value==='object')return JSON.stringify(value);const string=String(value??'—');return this.hass?.states[string]?this.entityName(string):string;}
 private impactView(){const impact=this.impact;return impact?html`<section class="card"><h2>${this.tr('settings_impact')}</h2><p>${impact.effects.map(e=>this.reason(e)).join(' · ')}</p>${impact.changes.map(c=>html`<p><b>${this.settingsView?.fields.find(f=>f.key===c.key)?.label[this.lang]??c.key}</b>: ${this.settingValue(c.before)} → ${this.settingValue(c.after)}</p>`)}${!impact.changes.length?html`<p>${this.tr('no_changes')}</p>`:nothing}</section>`:nothing;}

 private visibleZones(d:Snapshot){return d.zones.filter(z=>!z.excluded&&(!this.floorFilter||z.floor===this.floorFilter));}
 private floorChoice(){return html`<label class="search">${this.tr('display_floor')}<select .value=${this.floorFilter} @change=${(e:Event)=>this.floorFilter=(e.target as HTMLSelectElement).value}>${['','begane_grond','eerste_verdieping','zolder'].filter(f=>!f||this.data?.zones.some(z=>!z.excluded&&z.floor===f)).map(f=>html`<option value=${f} .selected=${this.floorFilter===f}>${this.tr(f||'all_floors')}</option>`)}</select></label>`;}
 private plan(d:Snapshot){const zones=this.visibleZones(d);return html`${this.notificationStatus(d)}${this.floorChoice()}${this.learningCard(zones)}<div class="grid">${this.metric(this.tr('outside'),d.outside,'°C')}${this.priceCard(d)}${this.metric(this.tr('presence'),d.presence)}${this.metric(this.tr('shower'),d.shower)}${thermis==='thermis'&&['zephyr','zonneplan'].includes(d.electricity_source??'')?this.metric(d.electricity_source==='zonneplan'?'Zonneplan · kWh':this.tr('electricity_zephyr'),d.electricity_price,'€/kWh'):nothing}</div>
  <div class="row"><h2>${this.tr('table')}</h2>${this.hourRange()}</div>
  ${!zones.length?html`<p class="card empty">${this.tr('no_visible_rooms')}</p>`:zones.map(z=>html`<article class="card plan-zone" data-state=${z.control_enabled===false?'ignored':z.decision.desired!==null&&z.decision.actual!==null&&z.decision.desired>z.decision.actual?'active':'hold'}><div class="row"><div><h2>${z.name||z.id}</h2>${z.floor?html`<span class="muted">${this.tr(z.floor)}</span>`:nothing}<div class="muted">${this.num(z.temperature,'°C')} · ${this.num(z.humidity,'%')} · ${this.num(z.co2,'ppm')}</div></div><span class="pill">${this.reason(z.decision.reason)}</span></div>
   <thermis-timeline .timezone=${d.timezone??'UTC'} .history=${d.history} .forecast=${z.forecast} .zone=${z.id} .hours=${this.hours} .now=${Date.parse(d.at)/1000} .metric=${thermis==='thermis'?'temperature':'humidity'} .locale=${this.lang}></thermis-timeline>
   ${this.zoneInsights(z)}</article>`)}
   ${(d.tariffs.filter(r=>Date.parse(r.start)<=Date.parse(d.at)&&Date.parse(r.end)>Date.parse(d.at))).map(r=>html`<p class="muted">${this.tr('tariff_period')}: ${new Date(r.start).toLocaleString(this.lang)} → ${new Date(r.end).toLocaleString(this.lang)}</p>`)}`;}
 private control(d:Snapshot){return html`${this.authority(d)}${this.floorChoice()}<p class="banner">${d.armed?this.tr('active_control_notice'):this.lang==='nl'?'Thermis simuleert. De thermostaat volgt je huidige regeling.':'Thermis is simulating. Your current controller remains in charge.'}</p>${this.visibleZones(d).map(z=>html`<section class="card"><div class="row"><h2>${z.name||z.id}</h2>${z.floor?html`<span class="muted">${this.tr(z.floor)}</span>`:nothing}<span class="pill">${this.reason(z.decision.blocked)}</span></div><div class="grid">${this.metric(this.tr('actual'),z.decision.actual,thermis==='thermis'?'°C':'%')}<div class="card metric"><span>${this.tr('desired')}</span><div class="value">${this.num(z.decision.desired,'°C')}</div>${this.acceptAdvice(d,z)}</div></div>${z.control_enabled!==false&&z.actuator?.startsWith('climate.')?html`<thermis-manual-thermostat .hass=${this.hass} .entity=${z.actuator}></thermis-manual-thermostat>`:nothing}<div class="automatic-advice"><h3>${this.lang==='nl'?'Automatisch advies':'Automatic advice'}</h3><p>${this.reason(z.decision.reason)}</p></div>${this.sourceSummary(z)}${this.zoneInsights(z)}${this.hass?.user?.is_admin?html`<button ?disabled=${this.busy} @click=${()=>this.mutate('test_proposal',{zone:z.id})}>${this.tr('test_notification')}</button>`:nothing}
  <details class="source-summary"><summary>${this.lang==='nl'?'Binnenklimaat en warmteverlies':'Indoor conditions and heat loss'}</summary><div class="stat"><span>${this.tr('humidity')}</span><span>${this.num(z.humidity,'%')} · ${this.num(z.absolute_humidity,'g/m³')}</span></div><div class="stat"><span>${this.tr('co2')} / ${this.tr('voc')}</span><span>${this.num(z.co2,'ppm')} / ${this.num(z.voc,'µg/m³')}</span></div>
  ${z.heat_loss_w_estimated!==null&&z.heat_loss_w_estimated!==undefined?html`<div class="stat"><span>${this.tr('heat_loss')}</span><span>${this.num(z.heat_loss_w_estimated,'W')}</span></div>`:nothing}
  </details>${z.rates?html`<h3>${this.tr('model')}</h3>
  ${this.info(this.lang==='nl'?'Opwarmen meet temperatuurstijging tijdens verwarmen. Afkoelen meet natuurlijk warmteverlies met de verwarming uit. Stabiele temperaturen tellen niet mee. Bij nul metingen controleer je de thermostaat en de verwarmingsstatus.':'Heating measures warming with heat on. Cooling measures natural loss with heat off. Check the thermostat and heating state if no samples qualify.')}
  <small>${z.actuator} · ${z.hvac_action??this.tr('unknown')}</small>
  ${Object.entries(z.rates).map(([k,r])=>html`<div class="stat"><strong>${this.lang==='nl'?(k==='heating'?'Opwarmen':'Afkoelen'):k}</strong><span>${r.ready?this.num(r.value,'°C/h'):this.tr('not_ready')} · ${r.samples}/${r.minimum??'—'} ${this.lang==='nl'?'metingen':this.tr('samples')}</span></div>`)}`:nothing}
  ${this.hass?.user?.is_admin?html`<form class="control-row" @submit=${(e:SubmitEvent)=>{e.preventDefault();const f=new FormData(e.target as HTMLFormElement);void this.mutate('override',{zone:z.id,value:Number(f.get('value')),minutes:Number(f.get('minutes'))});}}><label>${this.tr('override')}<input name="value" type="number" step="0.5" min=${thermis==='thermis'?5:10} max=${thermis==='thermis'?32:100} .value=${String(z.decision.desired??(thermis==='thermis'?20:30))} required></label><label>${this.tr('minutes')}<input name="minutes" type="number" min="1" max="1440" value="60" required></label><button ?disabled=${this.busy}>${this.tr('apply')}</button><button type="button" @click=${()=>this.mutate('clear_override',{zone:z.id})}>${this.tr('clear')}</button></form>`:nothing}</section>`)}${this.auditView(d)}`;}
 private presenceInfo(d:Snapshot){const p=d.presence_status;if(!p)return nothing;const nl=this.lang==='nl';return html`<p class="muted presence-evidence">${nl?'Persoon thuis':'Person home'}: <strong>${this.bool(p.person_home)}</strong> · ${nl?'Woning bezet':'House occupied'}: ${this.bool(p.occupied)}${p.motion_recent?html` · ${nl?'Recente binnenbeweging':'Recent indoor motion'}`:nothing}${p.motion_details?.length?html`<details class="owner-details"><summary>${nl?'Bewegingsbronnen':'Motion sources'} · ${p.motion_details.filter(m=>m.available).length}/${p.motion_details.length}</summary>${p.motion_details.map(m=>html`<p>${m.name}: ${m.state} ${m.recent?'✓':''}</p>`)}</details>`:nothing}${p.office_expected_away?html` · ${nl?'Kantoor verwacht (geen bewijs van afwezigheid)':'Office expected (not proof of absence)'}`:nothing}</p>`;}
 private hourRange() {
  return html`<label class="search">${this.tr('hour_range')} <select
    @change=${(event: Event) => this.hours = Number((event.target as HTMLSelectElement).value)}>
    ${[1, 2, 4, 6, 8, 12, 24, 48, 72].map(hours => html`<option value=${hours} .selected=${hours === this.hours}>
      ${hours} h
    </option>`)}
  </select></label>`;
 }

 private isNotificationField(key: string) {
  return key === 'notification_service' || key === 'airco_notification_service';
 }

 private notificationPreview(key: string) {
  const example = this.settingsView?.notification_example;
  const service = String(this.draft[key] ?? '');
  const available = this.settingsView?.notification_services?.includes(service);
  return html`<div class="card">
   <h3>${this.tr('notification_example')}</h3>
   ${example ? html`<p style="white-space:pre-line"><strong>${example.title}</strong><br>${example.message}</p>` : nothing}
   <button ?disabled=${this.busy || !available} @click=${() => this.sendTestNotification(service)}>
    ${this.tr('notification_send_test')}
   </button>
  </div>`;
 }

 private async sendTestNotification(service: string) {
  if (this.busy) return;
  this.busy = true;
  this.error = '';
  this.notice = '';
  try {
   await this.ws('mutate', {action: 'test_notification', data: {service}});
   this.notice = this.tr('notification_test_sent');
  } catch (error) {
   const message = (error as Error).message ?? String(error);
   this.error = message === 'notification_service_unavailable' ? this.reason(message) : message;
  } finally {
   this.busy = false;
  }
 }

 private localDecisionHistory(data: Snapshot) {
  const excluded = new Set(data.zones.filter(zone => zone.excluded).map(zone => zone.id));
  const activeAirco = new Set(data.airco?.enabled ? data.airco.units.filter(unit => !excluded.has(unit.zone)).map(unit => 'airco:' + unit.id) : []);
  const rows = (data.decision_history ?? []).filter(row =>
   row.zone_id.startsWith('airco:') ? activeAirco.has(row.zone_id) : !excluded.has(row.zone_id));

  const display = (value: number | null, mode?: string | null) => {
   const temperature = typeof value === 'number' ? this.num(value, '°C') : '';
   return [mode ? this.tr('decision_modes.' + mode) : '', temperature].filter(Boolean).join(' · ') || this.tr('unknown');
  };
  return html`<section class="card">
   <h2>${this.tr('decision_history')}</h2>
   <details><summary>${this.tr('decision_explanation_title')}</summary><p>${this.tr('decision_explanation')}</p></details>
   ${rows.length ? rows.map(row => {
    const advice = row.advice == null && !row.advice_mode ? null : display(row.advice, row.advice_mode);
    const proposed = row.proposed == null && !row.proposed_mode ? null : display(row.proposed, row.proposed_mode);
    const actual = display(row.actual, row.actual_mode);
    return html`<article class="stat decision-entry">
    <div><time datetime=${row.at}>${this.clock(row.at)}</time> · ${this.reason(row.mode)}</div>
    <div><strong>${row.name}</strong> · ${this.reason(row.reason)}
    ${row.policy_reason && row.policy_reason !== row.reason ? html`<p>${this.reason(row.policy_reason)}</p>` : nothing}
    ${row.blocked && row.blocked !== row.reason ? html`<p>${this.tr('decision_blocked')} · ${this.reason(row.blocked)}</p>` : nothing}</div>
    <div>
     <div><strong>${this.tr('decision_actual')}</strong> · ${actual}</div>
     ${advice !== null && advice === proposed
      ? html`<div><strong>${this.tr('decision_same')}</strong> · ${advice}</div>`
      : html`<div><strong>${this.tr('decision_advice')}</strong> · ${advice ?? this.tr('decision_no_target')}</div>
        <div><strong>${this.tr('decision_proposed')}</strong> · ${proposed ?? this.tr('decision_no_target')}</div>`}
    </div>
   </article>`;}) : html`<p>${this.tr('decision_history_empty')}</p>`}
  </section>`;
 }

 private decisionLogView(d:Snapshot){const log=d.decision_log;if(!log)return this.localDecisionHistory(d);const nl=this.lang==='nl';return html`${this.localDecisionHistory(d)}<section class="card"><h2>${nl?'Beslislog en spreadsheet':'Decision log and spreadsheet'}</h2><p>${log.enabled?(nl?'Adviezen en onderbouwing worden vastgelegd, ook in Shadow Mode.':'Advice and evidence are recorded, including in Shadow Mode.'):(nl?'Schakel spreadsheetexport in via Instellingen om adviezen ook naar je spreadsheet te schrijven.':'Enable spreadsheet export in Settings to also write advice to your spreadsheet.')}</p><p>${nl?'Bevestigd in spreadsheet':'Confirmed in spreadsheet'}: ${log.sent} · ${nl?'Wachtrij':'Queue'}: ${log.pending} · ${nl?'Ontvangst onzeker':'Receipt uncertain'}: ${log.uncertain}</p>${log.last_success?html`<p class="muted">${nl?'Laatst bevestigd':'Last confirmed'}: ${this.clock(log.last_success)}</p>`:nothing}${log.last_error||log.overflow?html`<p class="error">${log.last_error??''} ${log.overflow?`${nl?'Logregels niet opgenomen wegens volle wachtrij':'Rows not recorded due to full queue'}: ${log.overflow}`:''}</p>`:nothing}<p class="muted">${nl?'Controleer de regel in je spreadsheet als de ontvangst onzeker is.':'Check the row in your spreadsheet if delivery is uncertain.'}</p><div class="actions">${log.spreadsheet_url?.startsWith('https://docs.google.com/spreadsheets/d/')?html`<a href=${log.spreadsheet_url} target="_blank" rel="noopener">${nl?'Open beslislog':'Open decision log'}</a>`:nothing}${this.hass?.user?.is_admin?html`<button @click=${async()=>{try{const result=await this.ws<{rows:unknown[]}>('read',{view:'decision_log'});download(thermis+'-decision-evidence.json',JSON.stringify(result,null,2),'application/json');}catch(error){this.error=String(error);}}}>${nl?'Loggegevens downloaden':'Download evidence'}</button>`:nothing}</div></section>`;}
 private savings(d:Snapshot){return html`<div class="grid">${this.metric(this.tr('consumption'),d.totals.amount_observed_today,thermis==='thermis'?'m³':'kWh')}${this.metric(this.tr('cost'),d.totals.cost_observed_today,'€')}</div>${this.referenceView(d)}<details class="card"><summary>${this.lang==='nl'?'Gasdagboek en overdracht':'Gas journal and migration'}</summary>${this.journalView(d)}</details><section class="card">${this.info(this.tr('coverage'))}<button @click=${async()=>{try{const r=await this.ws<{csv:string}>('read',{view:'csv'});download(thermis+'-intervals.csv',r.csv,'text/csv');}catch(e){this.error=String(e);}}}>${this.tr('csv')}</button></section>`;}
 private entityPicker(value:unknown,domains:string[],change:(value:unknown)=>void,multiple=false,deviceClass?:string){return html`<ha-selector .hass=${this.hass} .selector=${{entity:{domain:domains,...(deviceClass?{device_class:deviceClass}:{}),multiple}}} .value=${value??(multiple?[]:'')} @value-changed=${(e:CustomEvent)=>{e.stopPropagation();change(e.detail.value??(multiple?[]:''));}}></ha-selector>`;}
 private field(f:Field){const value=this.draft[f.key];const label=f.label[this.lang];
  const input=f.kind==='airco_units'?html`<thermis-airco-editor .hass=${this.hass} .locale=${this.lang} .zones=${this.zones()} .value=${value??[]} @value-changed=${(e:CustomEvent)=>this.change(f.key,e.detail.value)}></thermis-airco-editor>`:(f.kind==='choices'||f.kind==='zone_choices')?html`<div class="weekday-choices">${(f.kind==='zone_choices'?this.zones().map(z=>String(z.id)):f.options??[]).map(choice=>html`<label><input type="checkbox" .checked=${((value??[]) as string[]).includes(choice)} @change=${(e:Event)=>this.change(f.key,(e.target as HTMLInputElement).checked?[...((value??[]) as string[]),choice]:((value??[]) as string[]).filter(v=>v!==choice))}>${f.kind==='zone_choices'?this.zones().find(z=>z.id===choice)?.name??choice:this.tr(choice)}</label>`)}</div>`:f.kind==='sheet_entry'?html`<ha-selector aria-label=${label} .hass=${this.hass} .selector=${{config_entry:{integration:'google_sheets'}}} .value=${String(value??'')} @value-changed=${(e:CustomEvent)=>this.change(f.key,e.detail.value??'')}></ha-selector>`:f.kind==='weekdays'?html`<div class="weekday-choices">${(f.options??[]).map(day=>html`<label><input type="checkbox" .checked=${((value??[]) as string[]).includes(day)} @change=${(e:Event)=>this.change(f.key,(e.target as HTMLInputElement).checked?[...((value??[]) as string[]),day]:((value??[]) as string[]).filter(v=>v!==day))}>${this.tr(day)}</label>`)}</div>`:f.kind==='integration'?html`<ha-selector .hass=${this.hass} .selector=${{config_entry:{integration:'google_sheets'}}} .value=${value??''} @value-changed=${(e:CustomEvent)=>this.change(f.key,e.detail.value??'')}></ha-selector>`:f.kind==='entities'?this.entityPicker(value,f.domains??[],v=>this.change(f.key,v),true):f.kind==='entity'?this.entityPicker(value,f.domains??[],v=>this.change(f.key,v)):this.isNotificationField(f.key)?html`<select aria-label=${label} .value=${String(value??'')} @change=${(e:Event)=>this.change(f.key,(e.target as HTMLSelectElement).value)}><option value="" .selected=${!value}>${this.tr('panel_only')}</option>${this.settingsView?.notification_services?.map(service=>html`<option value=${service} .selected=${value===service}>${service.replace('notify.mobile_app_','')}</option>`)}</select>`:f.kind==='boolean'?html`<input type="checkbox" aria-label=${label} .checked=${Boolean(value)} @change=${(e:Event)=>this.change(f.key,(e.target as HTMLInputElement).checked)}>`:f.kind==='select'?html`<select aria-label=${label} .value=${String(value??'')} @change=${(e:Event)=>this.change(f.key,(e.target as HTMLSelectElement).value)}>${f.options?.map(o=>html`<option value=${o} .selected=${value===o}>${this.reason(o)}</option>`)}</select>`:html`<div><input aria-label=${label} type=${f.kind==='time'?'time':f.kind==='datetime'?'datetime-local':f.kind==='number'?'number':'text'} step=${f.kind==='number'?'any':nothing} min=${f.minimum??nothing} max=${f.maximum??nothing} .value=${f.kind==='datetime'?datetimeInZone(String(value??''),this.settingsView?.timezone??this.data?.timezone??'UTC'):String(value??'')} @change=${(e:Event)=>{const v=(e.target as HTMLInputElement).value;this.change(f.key,f.kind==='number'?parseNumber(v,this.lang):v);}}>${f.kind==='datetime'?html`<small class="muted">${this.settingsView?.timezone??this.data?.timezone??'UTC'} · ${this.tr('date_example')}</small>`:nothing}</div>`;
  const own=JSON.stringify(value)!==JSON.stringify(f.default);const defaultValue=typeof f.default==='boolean'?(this.lang==='nl'?(f.default?'aan':'uit'):(f.default?'on':'off')):Array.isArray(f.default)?f.default.length?JSON.stringify(f.default):'—':String(f.default??'—');
  return html`<div class=${f.kind==='airco_units'?'field airco-units-field':'field'}><div class="field-copy"><div class="field-title"><label>${label}</label><details class="field-info"><summary aria-label=${this.tr('help')}>i</summary><p>${f.help[this.lang]}<br><br>${this.tr('recommended')}: ${defaultValue} ${f.unit??''}${f.minimum!==undefined?html`<br>${this.tr('allowed')}: ${f.minimum}–${f.maximum} ${f.unit??''}`:nothing}</p></details></div><p class="field-help">${f.help[this.lang]}</p><small class="field-default">${own?(this.lang==='nl'?'Eigen waarde':'Own value'):(this.lang==='nl'?'Standaardwaarde':'Default value')}${own?html` · <button type="button" class="reset-field" @click=${()=>this.change(f.key,structuredClone(f.default))}>${this.lang==='nl'?'terug naar de standaard':'back to default'} (${defaultValue})</button>`:nothing}</small></div><div class="field-control"><div>${input}</div>${f.unit?html`<span class="field-unit">${f.unit}</span>`:nothing}</div></div>`;}

 private zoneEditor(z:Record<string,unknown>,index:number){
  return html`<div class="zone-editor"><div class="row"><h3>${String(z.name||z.id)}</h3><button @click=${()=>this.change('zones',this.zones().filter((_,i)=>i!==index).map(other=>({...other,control_zones:((other.control_zones??[]) as string[]).filter(id=>id!==z.id)})))}>${this.tr('remove')}</button></div><div class="zone-fields">
  <label>${this.tr('name')}<input .value=${String(z.name??'')} @change=${(e:Event)=>this.updateZone(index,'name',(e.target as HTMLInputElement).value)}></label>
  <label>${this.tr('floor')}<select .value=${String(z.floor??'')} @change=${(e:Event)=>this.updateZone(index,'floor',(e.target as HTMLSelectElement).value)}>${['','begane_grond','eerste_verdieping','zolder'].map(f=>html`<option value=${f} .selected=${(z.floor??'')===f}>${this.tr(f||'unassigned')}</option>`)}</select></label>
  <label><input type="checkbox" .checked=${z.control_enabled!==false} @change=${(e:Event)=>this.updateZone(index,'control_enabled',(e.target as HTMLInputElement).checked)}> ${this.tr('control_enabled')}</label>
  ${['temperature','humidity','co2','voc'].map(role=>html`<label>${this.tr(role)}${this.entityPicker(z[role+'_sources']??(z[role]?[z[role]]:[]),['sensor'],v=>{this.updateZone(index,role+'_sources',v);this.updateZone(index,role,'');},true,role==='voc'?undefined:role==='co2'?'carbon_dioxide':role)}</label>`)}
  <label>${this.tr('aggregation')}<select .value=${String(z.aggregation??'mean')} @change=${(e:Event)=>this.updateZone(index,'aggregation',(e.target as HTMLSelectElement).value)}>${['mean','median'].map(v=>html`<option value=${v} .selected=${(z.aggregation??'mean')===v}>${this.tr(v)}</option>`)}</select></label>
  <label>${this.tr('minimum_sources')}<input type="number" min="1" max="20" .value=${String(z.minimum_sources??1)} @change=${(e:Event)=>this.updateZone(index,'minimum_sources',Number((e.target as HTMLInputElement).value))}></label>
  <label>${this.tr('actuator')}${this.entityPicker(z.actuator,thermis==='thermis'?['climate']:['fan','select','number'],v=>this.updateZone(index,'actuator',v))}</label>
  <label>${this.tr('window')}${this.entityPicker(z.window,['binary_sensor','input_boolean'],v=>this.updateZone(index,'window',v))}</label>
  ${thermis==='aeris'&&z.actuator?html`<label>${this.tr('control_zones')}<select multiple .value=${''} @change=${(e:Event)=>this.updateZone(index,'control_zones',Array.from((e.target as HTMLSelectElement).selectedOptions).map(o=>o.value))}>${this.zones().map(other=>html`<option value=${String(other.id)} .selected=${((z.control_zones??[]) as string[]).includes(String(other.id))}>${String(other.name||other.id)}</option>`)}</select><small>${this.tr('all_when_empty')}</small></label>`:nothing}
  ${thermis==='aeris'?['select_options','number_min','number_max'].map(key=>html`<label>${this.tr(key)}<input .value=${Array.isArray(z[key])?(z[key] as string[]).join(', '):String(z[key]??(key==='number_min'?0:key==='number_max'?100:''))} @change=${(e:Event)=>{const value=(e.target as HTMLInputElement).value;this.updateZone(index,key,key==='select_options'?value.split(',').map(s=>s.trim()).filter(Boolean):Number(value));}}></label>`):nothing}
  </div><details><summary aria-label=${this.tr('help')}>i</summary><p>${this.tr('source_age_help')}</p><div class="zone-fields">${[...new Set(['temperature','humidity','co2','voc'].flatMap(role=>(z[role+'_sources']??(z[role]?[z[role]]:[])) as string[]))].map(entity=>html`<label>${this.entityName(entity)}<small class="muted">${entity}</small><input type="number" min="60" max="86400" .value=${String((z.source_max_age as Record<string,number>|undefined)?.[entity]??this.draft.stale_seconds??900)} @change=${(e:Event)=>this.updateZone(index,'source_max_age',{...(z.source_max_age as Record<string,number>??{}),[entity]:Number((e.target as HTMLInputElement).value)})}></label>`)}</div></details>${this.advancedZone(z,index)}</div>`;
 }
 private entityName(entity:string){return String(this.hass?.states[entity]?.attributes.friendly_name??entity);}
 private versionCheck(){const update=this.hass?.states['update.'+thermis];const attrs=update?.attributes;return html`<p class="muted">${this.tr('installed')}: ${this.data?.version??'—'} · ${attrs?html`${this.tr('latest')}: ${String(attrs.latest_version??'—')} · ${this.tr(update?.state==='on'?'update_available':'up_to_date')}`:this.tr('version_unavailable')} <a href="/config/marketplace">Marketplace</a>${typeof attrs?.release_url==='string'&&attrs.release_url.startsWith('https://github.com/remb0/')?html` · <a href=${attrs.release_url} target="_blank" rel="noopener">${this.tr('release_notes')}</a>`:nothing}</p>`;}
 private authority(d:Snapshot){return html`<section class="card"><h2>${this.tr('armed')}</h2>${this.info(this.tr('authority_help'))}${this.hass?.user?.is_admin?html`<div class="control-row"><label>${this.tr('armed')}<select .value=${this.selectedControl} @change=${(e:Event)=>{this.selectedControl=(e.target as HTMLSelectElement).value;this.controlEdited=true;}}>${['shadow','without_notifications','with_notifications'].map(v=>html`<option value=${v} .selected=${this.selectedControl===v}>${this.tr('authority_'+v)}</option>`)}</select></label><button ?disabled=${this.busy} @click=${()=>this.mutate('control',{control:this.selectedControl})}>${this.tr('apply')}</button></div>`:nothing}<p>${this.tr('active_authority')}: ${this.tr('authority_'+(d.control??'shadow'))}</p></section>
  ${(d.proposals??[]).map(p=>html`<section class="card"><h3>${p.simulation?this.tr('simulation'):this.tr('proposal')} · ${p.name}</h3><p>${this.num(p.value,thermis==='thermis'?'°C':'%')} ${p.hvac_mode??''} · ${this.tr('expires')}: ${new Date(p.expires*1000).toLocaleString(this.lang)}</p>${this.hass?.user?.is_admin?html`<div class="actions"><button ?disabled=${this.busy} @click=${()=>this.mutate('respond',{id:p.id,choice:'accept'})}>${this.tr(p.automatic_preview?'apply':p.simulation?'simulate':'execute')}</button><button ?disabled=${this.busy} @click=${()=>this.mutate('respond',{id:p.id,choice:'skip'})}>${this.tr('skip')}</button></div>`:nothing}</section>`)}`;}
 private sourceSummary(zone: Snapshot['zones'][number]) {
  return html`${Object.entries(zone.samples ?? {}).filter(([, group]) => group.sources.length).map(([role, group]) => html`
   <details class="source-summary">
    <summary>${this.tr(role)} · ${this.sourceHealth(group)}${this.sourceSpread(role, group)}</summary>
    <p>${this.tr('source_confidence')}: ${this.num((group.confidence ?? 0) * 100, '%')}</p>
    ${group.sources.map(source => html`<p>${source.name}: ${this.num(source.value)} ·
     ${this.tr(source.included ? 'included' : 'excluded')} ·
     ${this.tr('sample_age')}: ${this.num(source.age_seconds === null ? null : source.age_seconds / 60, 'min')} / ${this.num(source.maximum_age_seconds / 60, 'min')}
     ${source.flags?.length ? html` · ${source.flags.map(flag => this.reason(flag)).join(', ')}` : nothing}</p>`)}
   </details>`)}`;
 }
 private settingGroup(f:Field){return f.key.startsWith('vacation')||f.key==='home_zone'?'vacation':f.group;}
 private groupDescription(group:string){const descriptions:Record<string,[string,string]>={presence:['persoon, beweging en kantoor','person, motion and office'],decision_log:['adviezen, onderbouwing en export','advice, evidence and export'],general:['modus, meldingen, pauze','mode, notifications, pause'],sources:['sensoren, weer en aanwezigheid','sensors, weather and presence'],tariffs:['leverancier, prijzen en kosten','supplier, prices and costs'],comfort:['temperaturen en tijdvakken','temperatures and schedules'],ventilation:['standen, capaciteit en grenzen','stages, capacity and limits'],drying:['vocht, douche en nadrogen','humidity, shower and drying'],air_quality:['CO₂ en luchtkwaliteit','CO₂ and air quality'],shower:['beweging, water en maximale duur','motion, water and maximum duration'],vacation:['niemand thuis, begin en einde','nobody home, start and end'],zones:['ruimtes, verdiepingen en apparaten','rooms, floors and devices'],model:['leren, kwaliteit en referentie','learning, quality and reference'],safety:['bevoegdheid en grenzen','authority and limits'],journal:['dagrecords, export en herstel','day records, export and recovery'],previous_model:['oude modellen en aannames','previous models and assumptions'],arrival:['thuiskomst en opwarmen','arrival and warming'],physics:['woning en luchtstromen','house and airflow'],airflow:['ventilatie en luchtstromen','ventilation and airflow'],advanced:['overige instellingen','other settings']};return descriptions[group]?.[this.lang==='nl'?0:1]??'';}
 private groupLabel(group:string){return group==='vacation'?this.tr('vacation'):group==='zones'?(this.lang==='nl'?'Ruimtes en apparaten':'Rooms and devices'):this.tr('groups.'+group);}
 private settings(){const v=this.settingsView;if(!v)return html`<p>${this.tr('loading')}</p>`;
  const order=['general','notifications','airco','exclusions','presence','sources','tariffs','comfort','ventilation','shower','vacation','zones','drying','air_quality','model','journal','decision_log','previous_model','arrival','physics','airflow','safety','advanced'];
  const groups=[...new Set(v.fields.filter(f=>f.kind!=='zones').map(f=>this.settingGroup(f))),'zones'].sort((a,b)=>(order.includes(a)?order.indexOf(a):99)-(order.includes(b)?order.indexOf(b):99));
  const selected=groups.includes(this.settingsSection)?this.settingsSection:groups[0];
  const searching=Boolean(this.query.trim());
  return html`<div class="settings-top"><div><h2>${this.tr('settings')}</h2><p class="muted">${this.lang==='nl'?'Wijzigingen worden bewaard met Instellingen opslaan.':'Changes persist when you Save settings.'}</p></div><input class="search" type="search" aria-label=${this.tr('search')} placeholder=${this.tr('search')} .value=${this.query} @input=${(e:Event)=>this.query=(e.target as HTMLInputElement).value}></div><div class="settings-layout"><nav class="settings-nav" aria-label=${this.lang==='nl'?'Instellingencategorieën':'Settings categories'}>${groups.map(group=>html`<button class=${!searching&&selected===group?'active':''} aria-current=${!searching&&selected===group?'page':nothing} @click=${()=>{this.settingsSection=group;this.query='';this.wizardStep=-1;}}><strong>${this.groupLabel(group)}</strong><small>${this.groupDescription(group)}</small></button>`)}</nav><div class="settings-content"><div class="settings-tools">${this.wizardStep>=0?this.wizard():html`<button @click=${()=>this.startWizard()}>${this.tr('setup_wizard')}</button>`}</div>${this.impactView()}
  ${(this.wizardStep<0||this.wizardStep===0?groups:[]).filter(g=>g!=='zones'&&(searching||g===selected)).map(group=>{const fields=v.fields.filter(f=>f.kind!=='zones'&&this.settingGroup(f)===group&&(!searching||(f.label[this.lang]+' '+f.help[this.lang]).toLowerCase().includes(this.query.toLowerCase())));return fields.length?html`<section class="card"><h2>${this.groupLabel(group)}</h2>${fields.map(f=>html`${this.field(f)}${this.isNotificationField(f.key)?this.notificationPreview(f.key):nothing}`)}</section>`:nothing;})}
  ${(this.wizardStep<0&&(selected==='zones'||searching)||[1,2].includes(this.wizardStep))?html`<section class="card"><h2>${this.tr('zone')}</h2>${this.zones().map((z,index)=>this.zoneEditor(z,index))}<button @click=${()=>this.change('zones',[...this.zones(),{id:'zone_'+crypto.randomUUID().replaceAll('-','').slice(0,12),name:this.tr('default_name')}])}>+ ${this.tr('add')}</button></section>`:nothing}
  <div class="settings-actions"><button @click=${()=>this.previewSettings()}>${this.tr('preview_changes')}</button><button class="primary" ?disabled=${this.busy} @click=${()=>this.mutate('settings',this.draft)}>${this.tr('save')}</button><button @click=${()=>download(thermis+'-config.json',JSON.stringify({domain:thermis,version:1,settings:this.draft},null,2),'application/json')}>${this.tr('export')}</button><label><button @click=${()=>this.renderRoot.querySelector<HTMLInputElement>('#import')?.click()}>${this.tr('import_config')}</button><input id="import" type="file" accept="application/json" hidden @change=${async(e:Event)=>{try{const file=(e.target as HTMLInputElement).files?.[0];if(!file)return;if(file.size>500000)throw Error('Configuration too large');await this.mutate('import',JSON.parse(await file.text()));}catch(err){this.error=String(err);}}}></label><button @click=${()=>{if(confirm(this.tr('confirm_reset')))void this.mutate('reset');}}>${this.tr('reset')}</button></div></div></div>`;}

 private diagnostics(d:Snapshot){return html`<thermis-context-sources .hass=${this.hass} .entities=${d.context_sources??[]} .cvEntities=${d.cv_comparison_sources??[]}></thermis-context-sources>${this.notificationStatus(d)}${this.overview(d)}${this.presenceInfo(d)}${this.maintenanceView(d)}${this.ownershipDetails(d)}${this.practiceView(d)}<section class="card"><h2>${this.tr('diagnostics')}</h2><div class="stat"><span>${this.tr('mode')}</span><strong>${this.reason(d.mode)}</strong></div><div class="stat"><span>${this.tr('armed')}</span><strong>${this.tr('authority_'+(d.control??'shadow'))}</strong></div><button @click=${async()=>{try{const result=await this.ws<Record<string,unknown>>('read',{view:'diagnostics'});download(thermis+'-diagnostics.json',JSON.stringify(result,null,2),'application/json');}catch(err){this.error=String(err);}}}>${this.tr('diagnostic_export')}</button></section>
  <section class="card"><h2>${this.tr('issues')}</h2>${d.issues.length?d.issues.map(i=>html`<p class="banner">${this.tr(i.role??'source')} · ${i.entity?this.entityName(i.entity):i.zone??''}<br><span class="muted">${this.reason(i.code)}${i.age_seconds!==undefined?html` · ${this.tr('sample_age')}: ${this.num(i.age_seconds/60,'min')} / ${this.num((i.maximum_age_seconds??0)/60,'min')}`:nothing}${i.required_sources!==undefined?html` · ${i.valid_sources}/${i.required_sources}`:nothing}</span></p>`):html`<p class="good">${this.tr('no_issues')}</p>`}</section><section class="card"><h2>${this.tr('events')}</h2><div class="table-scroll"><table><thead><tr><th>${this.tr('now')}</th><th>${this.tr('zone')}</th><th>${this.tr('reason')}</th></tr></thead><tbody>${[...d.events].reverse().map(e=>html`<tr><td>${new Date(e.at).toLocaleString(this.lang)}</td><td>${e.zone??'—'}</td><td>${e.code} · ${this.reason(e.reason??null)}</td></tr>`)}</tbody></table>${!d.events.length?html`<p class="muted">${this.tr('no_events')}</p>`:nothing}</div></section>`;}
}
function fonts(){const id=thermis+'-fonts';if(document.getElementById(id))return;const style=document.createElement('style');style.id=id;style.textContent=[['Inter',400,'inter-latin-400-normal.woff2'],['Inter',600,'inter-latin-600-normal.woff2'],['Inter',700,'inter-latin-700-normal.woff2'],['Space Grotesk',700,'space-grotesk-latin-700-normal.woff2']].map(([family,weight,file])=>`@font-face{font-family:'${family}';font-weight:${weight};font-display:swap;src:url('/${thermis}_static/fonts/${file}') format('woff2')}`).join('');document.head.append(style);}
fonts();if(!customElements.get(thermis+'-panel'))customElements.define(thermis+'-panel',Panel);

class Card extends LitElement{
 static properties={hass:{attribute:false},data:{state:true},config:{attribute:false},error:{state:true}};hass?:HA;data?:Snapshot;config:{entry_id?:string;zone?:string}={};error='';private timer?:number;
 setConfig(config:{entry_id?:string;zone?:string}){this.config=config;}
 getCardSize(){return 3;}
 connectedCallback(){super.connectedCallback();this.timer=window.setInterval(()=>void this.load(),30000);}
 disconnectedCallback(){super.disconnectedCallback();clearInterval(this.timer);}
 protected updated(changed:PropertyValues){if(changed.has('hass')&&!this.data)void this.load();}
 async load(){if(!this.hass)return;try{let entry=this.config.entry_id;if(!entry){const r=await this.hass.callWS<{entries:{id:string}[]}>({type:thermis+'/read'});entry=r.entries[0]?.id;}if(entry)this.data=await this.hass.callWS<Snapshot>({type:thermis+'/read',entry_id:entry});}catch(err){this.error=String(err);}}
 render(){const zones=this.data?.zones.filter(z=>!this.config.zone||z.id===this.config.zone)??[];return html`<ha-card header=${thermis.toUpperCase()}><div style="padding:16px"><p>${t(language(this.hass?.language),this.data?.armed?'reasons.'+this.data.mode:'shadow')}</p>${this.error?html`<p>${this.error}</p>`:nothing}${zones.map(z=>html`<p><b>${z.name||z.id}</b> · ${z.temperature??'—'} °C · ${z.humidity??'—'} %<br>${t(language(this.hass?.language),'desired')}: ${z.decision.desired??'—'} · ${t(language(this.hass?.language),'reasons.'+z.decision.reason)}</p>`)}</div></ha-card>`;}
}
if(!customElements.get(thermis+'-card'))customElements.define(thermis+'-card',Card);
const win=window as unknown as {customCards?:{type:string;name:string;description:string}[]};win.customCards=win.customCards??[];if(!win.customCards.some(c=>c.type===thermis+'-card'))win.customCards.push({type:thermis+'-card',name:thermis.toUpperCase(),description:'Qualified observations and shadow proposals'});
