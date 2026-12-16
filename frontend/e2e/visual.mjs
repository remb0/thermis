import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import {chromium} from '../node_modules/playwright-core/index.mjs';

const root=path.resolve(process.cwd(),'..');
const server=http.createServer(async(req,res)=>{
 try{
  const u=new URL(req.url,'http://localhost');const parts=u.pathname.split('/').filter(Boolean);
  if(parts[0]==='assets'){
   const domain=parts[1];if(!['thermis','aeris'].includes(domain))throw Error('domain');
   const file=path.join(root,'custom_components',domain,'frontend',...parts.slice(2));
   if(!file.startsWith(path.join(root,'custom_components',domain,'frontend')))throw Error('path');
   res.setHeader('content-type',file.endsWith('.js')?'text/javascript':file.endsWith('.woff2')?'font/woff2':'text/plain');res.end(await fs.readFile(file));return;
  }
  if(u.pathname.endsWith('.woff2')){const domain=u.pathname.includes('thermis')?'thermis':'aeris';const file=path.join(root,'custom_components',domain,'frontend/fonts',path.basename(u.pathname));res.setHeader('content-type','font/woff2');res.end(await fs.readFile(file));return;}
  const domain=u.searchParams.get('domain')==='aeris'?'aeris':'thermis';
  const fields=JSON.parse(await fs.readFile(path.join(root,'frontend/e2e/settings-fixture.json'),'utf8'));
  const now=Date.now()/1000;const actual=domain==='thermis'?20:33;
  const history=Array.from({length:241},(_,i)=>({at:now-(240-i)*180,zone:'example_living',temperature:19+Math.sin(i/50)*.5,humidity:57+Math.sin(i/40)*3,actual,desired:domain==='thermis'?20:33,shower:i>140&&i<155,shower_status:i>140&&i<155?'Douchen':'Normaal',shower_evidence:i>180?'motion_supported_inference':'external_unassessed',water_flow:i>140&&i<155?8:0,humidity_target:55,presence:i<180,heating:i<120}));
  const forecast=domain==='thermis'?Array.from({length:12},(_,i)=>({at:new Date((now+(i+1)*3600)*1000).toISOString(),temperature:20+Math.sin(i/3)*.4,low:19.5,high:21,target:20,heating:i<3,reason:'comfort',kind:'predicted'})):Array.from({length:9},(_,i)=>({at:new Date((now+(i+1)*300)*1000).toISOString(),humidity:58-i*.3,low:54-i*.3,high:62-i*.3,target:55,reason:'observed_drying',kind:'predicted'}));
  const zone={id:'example_living',name:'Voorbeeldruimte',temperature:19.4,humidity:58,co2:740,voc:null,absolute_humidity:9.4,dew_point:11.2,actuator:domain==='thermis'?'climate.example':'select.example',decision:{desired:actual,actual,reason:domain==='thermis'?'comfort':'base_ventilation',blocked:'shadow'},forecast,rates:domain==='thermis'?{heating:{ready:true,value:.4,samples:42},cooling:{ready:true,value:.2,samples:46}}:{}};
  const snapshot={domain,version:'0.6.0-beta.11',at:new Date().toISOString(),mode:'shadow',armed:false,control:'shadow',timezone:'Europe/Amsterdam',proposals:[],water:{today_liters:120,flow_l_min:0,status:'Normaal',today_source:'existing_daily_counter',scope:'whole_house_not_shower_only'},outside:6.4,presence:true,vacation:false,shower:false,price:domain==='thermis'?1.5:.3,zones:[zone],history,totals:{amount_observed_today:domain==='thermis'?2.74:.28,cost_observed_today:domain==='thermis'?4.11:.084,reference_method:'not_yet_calibrated'},issues:[{code:'source_missing_invalid_or_stale',role:'voc',entity:'sensor.example_voc'}],events:[{at:new Date().toISOString(),code:'action_blocked',zone:'example_living',reason:'shadow',value:actual}],tariffs:[{start:new Date((now-3600)*1000).toISOString(),end:new Date((now+82800)*1000).toISOString(),price:1.5}],weather:[]};
  snapshot.daily_coverage=[{day:'2026-12-01',gas:3.26,closed:true,complete:true,meter_coverage:.99,weather_coverage:1,context_coverage:1,comfort_coverage:1},{day:'2026-12-02',gas:2.41,closed:true,complete:false,meter_coverage:1,weather_coverage:.72,context_coverage:1,comfort_coverage:.98}];
  zone.external_check={exposed:['conversation'],nest:{online:true,schedule:'empty',flags:{learning_mode:'off',heat_control:'off'},preset:'none'}};
  zone.external_note={at:snapshot.at,text:'Voorbeeldcontrole · fysieke bediening blijft uit.'};
  zone.owners={external:'none',reviewed:true,blocked:true,owners:[],uncertain:['automation.example'],signatures:{'automation.example':'example'}};
  snapshot.maintenance=[{code:'sustained_source_outage',entity:'sensor.example',since:now-7200,minutes:120}];
  snapshot.inspection_sources=['sensor.example_temperature','sensor.example_humidity'];
  snapshot.cv_comparison_sources=[];
  snapshot.price_info={source:'sensor.example_price',reason:null};
  snapshot.shower_detection={active:false,status:'Normaal',reason:'awaiting_motion',maximum_minutes:45,evidence:'motion_supported_inference'};
  snapshot.journal={enabled:false,export_enabled:false,external_writers:['automation.example'],today:null,records:[{record_id:'gas-dag-2026-12-01',datum:'2026-12-01',status:'Definitief',verbruik_m3:2.1,kosten_variabel_eur:3.15,meetdekking:100}],months:[],delivery:{},counters:{proposals:3},validation:{status:'ok',issues:[]}};
  snapshot.presence_status={person_home:false,occupied:false,motion_recent:false,office_expected_away:true,basis:'person_away'};snapshot.decision_log={enabled:true,pending:0,uncertain:0,sent:12,worksheet:'Voorbeeld beslislog'};
  snapshot.airco={enabled:true,control:'shadow',armed:false,labels:{airco_learning:'Nog onvoldoende gemeten cycli',airco_too_warm:'Koelen wegens te hoge temperatuur'},units:[{id:'ac_example',name:'Voorbeeld airco',zone:'living',actual_mode:'off',actual_target:24,temperature:27,humidity:60,energy:{meter_kwh:1.2,observed_today_kwh:.4,observed_cost_eur:.12,power_w:220},samples:{},decision:{mode:'cool',target:24,humidity_target:58,reason:'airco_too_warm',blocked:null,needs_change:true},forecast:{ready:false,reason:'airco_learning',minutes:null,metric:'temperature',points:[]},schedule:[{days:[0,1,2,3,4],start:'09:00',end:'22:00',mode:'auto',target:24}]}],proposals:[],history:Array.from({length:120},(_,i)=>({unit:'ac_example',at:now-(120-i)*60,actual_mode:i<60?'off':'cool',temperature:28-i/120,humidity:65-i/24})),log:{enabled:true,sent:2,pending:0,worksheet:'Voorbeeld_Airco'}};
  const settings=Object.fromEntries(fields.map(f=>[f.key,f.default]));settings.electricity_price_source='zephyr';settings.vacation_when_away=true;settings.office_schedule_enabled=true;settings.zones=[{floor:'eerste_verdieping',id:'example_living',name:'Voorbeeldruimte',temperature:'sensor.example_temperature',humidity:'sensor.example_humidity',actuator:zone.actuator}];
  res.setHeader('content-type','text/html; charset=utf-8');res.end(`<!doctype html><html lang="nl"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0}aside{font:12px system-ui;padding:8px 18px;background:#ffe8b5;color:#422600}</style><aside>LOKALE UI-TEST · UITSLUITEND FICTIEVE VOORBEELDGEGEVENS · GEEN LIVE HOME ASSISTANT</aside><${domain}-panel></${domain}-panel><script type="module">
  import '/assets/${domain}/${domain}-panel.js';
  const snapshot=${JSON.stringify(snapshot)},fields=${JSON.stringify(fields)},settings=${JSON.stringify(settings)};
  const app=document.querySelector('${domain}-panel');app.hass={language:'nl',themes:{darkMode:${u.searchParams.get('dark')==='1'}},user:{is_admin:true},states:{'select.example':{state:'Stand 1',attributes:{friendly_name:'Voorbeeld ventilator',options:['Stand 1','Stand 2','Stand 3','Stand 4']}},'climate.example':{state:'heat',attributes:{friendly_name:'Voorbeeld thermostaat',temperature:20,current_temperature:19.4,min_temp:7,max_temp:30}},'sensor.example_temperature':{state:'19.4',attributes:{friendly_name:'Voorbeeld temperatuur',device_class:'temperature'}},'sensor.example_humidity':{state:'58',attributes:{friendly_name:'Voorbeeld vochtigheid',device_class:'humidity'}}},callWS:async(msg)=>{if(msg.type==='call_service'){window.lastService=msg;return {};}if(msg.type.endsWith('/preview'))return {valid:true,changes:[],effects:['authority_revoked'],zone_count:1,physical_commands:0};if(msg.view==='setup')return {candidates:[],writes:0};if(msg.type.endsWith('/mutate')){window.lastMutation=msg;return {ok:true};}if(!msg.entry_id)return {entries:[{id:'example'}]};if(msg.view==='settings')return {fields,settings,timezone:'Europe/Amsterdam',notification_services:['notify.mobile_app_example'],config:{domain:'${domain}',version:1,settings}};if(msg.view==='diagnostics')return {mode:'shadow',armed:false};if(msg.view==='csv')return {csv:'start,amount,cost\\n'};return snapshot;}};
  </script></html>`);
 }catch(err){res.statusCode=404;res.end('Fixture resource unavailable');}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const port=server.address().port;
const browser=await chromium.launch({headless:true});const report=[];
try{
 for(const domain of ['thermis']){
  const folder=path.join(root,'docs/screenshots');await fs.mkdir(folder,{recursive:true});
  for(const [device,width,height] of [['desktop',1440,1000],['tablet',820,1180],['mobile',390,844]]){
   for(const dark of [false,true]){
    const page=await browser.newPage({viewport:{width,height},colorScheme:dark?'dark':'light'});const errors=[];page.on('pageerror',e=>errors.push(String(e)));
    await page.goto(`http://127.0.0.1:${port}/?domain=${domain}&dark=${dark?'1':'0'}`);await page.locator(domain+'-panel').getByRole('heading',{name:'Voorbeeldruimte',exact:true,level:2}).waitFor();
    const overflow=await page.evaluate(d=>{const el=document.querySelector(d+'-panel');const main=el.shadowRoot.querySelector('main');return main.scrollWidth>main.clientWidth+1;},domain);
    if(overflow)throw Error(domain+' '+device+' horizontal overflow');
    await page.screenshot({path:path.join(folder,`${device}-${dark?'dark':'light'}.png`),fullPage:true});
    for(const tab of ['Thermostaat','Airco','Ventilatie','Besparing','Instellingen','Diagnose']){
     const button=page.locator(domain+'-panel').getByRole('button',{name:tab,exact:true});if(!await button.count())continue;await button.click();
     if(tab==='Thermostaat'){
      await page.getByRole('button',{name:'Overnemen · simulatie'}).click();
      if((await page.evaluate(()=>window.lastMutation))?.action!=='simulate_advice')throw Error('Shadow advice did not use simulation');
      const card=page.locator('thermis-manual-thermostat');await card.getByRole('heading',{name:'Thermostaat · handbediening'}).waitFor();
      if(await page.evaluate(()=>window.lastService))throw Error('Thermostat sent without user action');
      await card.getByLabel('Handmatig gewenst').fill('21');await card.getByRole('button',{name:'Bestaande thermostaat instellen'}).click();
      const service=await page.evaluate(()=>window.lastService);if(service?.service_data?.temperature!==21||service?.service_data?.entity_id!=='climate.example')throw Error('Manual dummy thermostat failed');
     }
     if(tab==='Ventilatie'){
      await page.locator(domain+'-panel').getByRole('heading',{name:'Waterverbruik en douche',exact:true}).waitFor();
      const card=page.locator('aeris-manual-ventilation');
      if(await page.evaluate(()=>window.lastService))throw Error('Ventilation service sent on render');
      await card.getByRole('button',{name:'Stand 3',exact:true}).click();
      const service=await page.evaluate(()=>window.lastService);
      if(service?.service_data?.option!=='Stand 3'||service?.service_data?.entity_id!=='select.example')throw Error('Manual dummy ventilation failed');
     }
     if(tab==='Besparing'&&domain==='thermis') {
      const day=page.locator('thermis-panel .day summary').first();
      await day.click();
      if(await day.evaluate(el=>el.clientWidth<180||el.scrollHeight>el.clientHeight+1))throw Error('Coverage summary clips text');
      if(device!=='tablet')await page.screenshot({path:path.join(folder,`savings-${device}-${dark?'dark':'light'}.png`),fullPage:true});
      await page.locator('thermis-panel summary').filter({hasText:'Gasdagboek en overdracht'}).click();
      await page.locator(domain+'-panel').getByRole('heading',{name:'Gasdagboek en overdracht',exact:true}).waitFor();}
     if(tab==='Airco'){
      await page.evaluate(()=>{window.lastService=null;window.lastMutation=null;});
      const ac=page.locator('thermis-airco-page');await ac.getByRole('heading',{name:'Airco · plan en bediening',exact:true}).waitFor();
      await ac.getByRole('button',{name:'Tijdelijk plan toepassen',exact:true}).click();
      const mutation=await page.evaluate(()=>window.lastMutation);
      if(mutation?.action!=='airco_override'||mutation.data.mode!=='auto')throw Error('AC temporary plan lost its separate API');
      if(await page.evaluate(()=>window.lastService))throw Error('AC temporary plan sent a direct physical service');
      await page.evaluate(()=>{window.lastMutation=null;});
      if(device==='desktop'||device==='mobile')await page.screenshot({path:path.join(folder,`airco-${device}-${dark?'dark':'light'}.png`),fullPage:true});
     }
     if(tab==='Instellingen'){
      await page.locator(domain+'-panel').getByRole('button',{name:'Instellingen opslaan',exact:true}).waitFor();
      const panel=page.locator(domain+'-panel');
      if(device==='desktop'){
       await page.setViewportSize({width,height:700});
       const nav=panel.getByRole('navigation',{name:'Instellingencategorieën'});
       await nav.getByRole('button').last().scrollIntoViewIfNeeded();
       const clipped=await nav.evaluate(el=>el.scrollHeight>el.clientHeight&&getComputedStyle(el).overflowY!=='auto');
       if(clipped)throw Error('Settings category menu clips lower categories');
       await page.setViewportSize({width,height});
      }
      await panel.getByRole('searchbox').fill('');
      await panel.getByRole('searchbox').fill('');
      const savedChoices=await panel.getByLabel('Bedrijfsmodus',{exact:true}).evaluate(el=>el.value);
      await panel.getByRole('searchbox').fill('elektriciteit');
      const sourceChoice=await panel.getByLabel('Bron elektriciteitstarieven',{exact:true}).evaluate(el=>el.value);
      if(savedChoices!=='shadow'||sourceChoice!=='zephyr')throw Error('Displayed select choice differs from stored settings');
      await panel.getByRole('searchbox').fill('');
      await panel.getByRole('navigation',{name:'Instellingencategorieën'}).getByRole('button',{name:/^Aanwezigheid/}).click();
      if(await panel.locator('.weekday-choices input:checked').count()!==2)throw Error('Office weekday choices not restored');
      await panel.getByRole('navigation',{name:'Instellingencategorieën'}).getByRole('button',{name:'Beslislog en spreadsheet',exact:false}).click();
      const sheetPicker=await page.evaluate(d=>Array.from(document.querySelector(d+'-panel').shadowRoot.querySelectorAll('ha-selector')).some(el=>el.selector?.config_entry?.integration==='google_sheets'),domain);
      if(!sheetPicker)throw Error('Missing native spreadsheet selector');
      await panel.getByRole('searchbox').fill('');
      await panel.getByRole('navigation',{name:'Instellingencategorieën'}).getByRole('button',{name:'Vakantie',exact:false}).click();
      const vacation=panel.getByLabel('Vakantie als niemand thuis is',{exact:true});
      if(!await vacation.isChecked())throw Error('Vacation stored choice not displayed');
      await panel.locator('.field').filter({has:page.getByRole('checkbox',{name:'Vakantie als niemand thuis is',exact:true})}).getByRole('button',{name:'terug naar de standaard (uit)',exact:true}).click();
      if(await vacation.isChecked())throw Error('Vacation default reset failed');
      if(await page.evaluate(()=>window.lastMutation))throw Error('Reset saved before explicit Save');

      await panel.getByRole('button',{name:'Wijzigingen bekijken',exact:true}).click();await panel.getByRole('heading',{name:'Gevolgen van wijzigingen',exact:true}).waitFor();
      await panel.getByRole('navigation',{name:'Instellingencategorieën'}).getByRole('button',{name:'Vakantie',exact:false}).click();
      await page.evaluate(()=>window.scrollTo(0,0));
      await page.evaluate(()=>new Promise(requestAnimationFrame));
      if(device==='desktop'||device==='mobile')await page.screenshot({path:path.join(folder,`settings-${device}-${dark?'dark':'light'}.png`),fullPage:true});
      await panel.getByLabel('Vakantie vanaf',{exact:true}).fill('2026-12-20T08:00');
      await panel.getByLabel('Vakantie tot',{exact:true}).fill('2026-12-28T18:00');
      await panel.getByRole('navigation',{name:'Instellingencategorieën'}).getByRole('button',{name:'Ruimtes en apparaten',exact:false}).click();
      const selected=await page.evaluate(d=>{
       const app=document.querySelector(d+'-panel');
       const selectors=Array.from(app.shadowRoot.querySelectorAll('ha-selector'));
       const picker=selectors.find(p=>p.selector?.entity?.multiple&&p.selector.entity.device_class==='temperature');
       if(!picker)throw Error('Missing native multi-source picker');
       picker.dispatchEvent(new CustomEvent('value-changed',{detail:{value:['sensor.example_temperature','sensor.second_temperature']}}));
       return true;
      },domain);
      if(!selected)throw Error('Native picker interaction failed');
      await panel.getByRole('button',{name:'Instellingen opslaan',exact:true}).click();
      const mutation=await page.evaluate(()=>window.lastMutation);
      if(mutation.data.vacation_when_away!==false)throw Error('Vacation reset not saved');
      if(mutation.data.vacation_start!=='2026-12-20T08:00'||mutation.data.zones[0].temperature_sources.length!==2)throw Error('Date or source selection not saved');
      await page.locator(domain+'-panel').getByRole('searchbox').fill('Basisventilatie');
      await page.locator(domain+'-panel').getByRole('searchbox').fill('');
      await panel.getByRole('navigation',{name:'Instellingencategorieën'}).getByRole('button',{name:'Ruimtes en apparaten',exact:false}).click();
      await page.locator(domain+'-panel').getByRole('button',{name:'+ Zone toevoegen'}).click();
      const count=await page.locator(domain+'-panel').locator('.zone-editor').count();if(count!==2)throw Error('Zone editor did not add zone');
     }
     if(await page.evaluate(d=>{const m=document.querySelector(d+'-panel').shadowRoot.querySelector('main');return m.scrollWidth>m.clientWidth+1;},domain))throw Error('Horizontal overflow on '+tab+' '+device+' '+JSON.stringify(await page.evaluate(d=>Array.from(document.querySelector(d+'-panel').shadowRoot.querySelectorAll('*')).filter(e=>e.getBoundingClientRect().right>innerWidth).slice(0,12).map(e=>({tag:e.tagName,cls:e.className,w:e.getBoundingClientRect().width,right:e.getBoundingClientRect().right,text:e.textContent.slice(0,45)})),domain)));
     if(tab==='Diagnose'){
      await page.getByText('Leeg op alle zeven dagen',{exact:true}).waitFor();
      await page.getByText('Instellingen op de Nest',{exact:true}).click();
      await page.getByText('Automatisch leren',{exact:true}).waitFor();
     }
     if(tab==='Diagnose'&&device==='desktop')await page.screenshot({path:path.join(folder,`diagnostics-${dark?'dark':'light'}.png`),fullPage:true});
    }
    if(errors.length)throw Error(errors.join('\n'));report.push({domain,device,dark,errors:0,overflow:false,tabs:'passed'});await page.close();
   }
  }
 }
}finally{await browser.close();await new Promise(r=>server.close(r));}
await fs.writeFile(path.join(root,'frontend/e2e/visual-report.json'),JSON.stringify(report,null,2));console.log(JSON.stringify({scenarios:report.length,result:'passed'}));
