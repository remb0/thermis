// @vitest-environment jsdom
import {describe,it,expect} from 'vitest';
import {render} from 'lit';
import {Panel} from '../src/panel';
import {Timeline} from '../src/timeline';
import type {Snapshot,HA,SettingsView} from '../src/types';

describe('new insight and setup flows',()=>{
 it('discovers a room without enabling it and previews without writing settings',async()=>{
  const calls:Record<string,unknown>[]=[];const panel=new Panel();panel.view='settings';
  panel.data={version:'test',mode:'shadow',armed:false,zones:[],tariffs:[],issues:[],events:[],history:[]} as unknown as Snapshot;
  panel.settingsView={fields:[],settings:{},config:{}} as SettingsView;panel.draft={zones:[]};
  panel.hass={language:'nl',user:{is_admin:true},states:{},callWS:async<T>(msg:Record<string,unknown>)=>{calls.push(msg);return (msg.type?.toString().endsWith('/preview')?{valid:true,changes:[],effects:['authority_revoked'],zone_count:1,physical_commands:0}:{candidates:[{id:'room',name:'Room',area:'room',temperature_sources:['sensor.t'],humidity_sources:[],co2_sources:[],voc_sources:[],actuators:['climate.example']}],writes:0}) as T;}} as HA;
  await panel.startWizard();panel.wizardStep=1;
  const root=document.createElement('div');render(panel.render(),root);
  const add=Array.from(root.querySelectorAll('button')).find(b=>b.textContent?.trim()==='Zone toevoegen');
  expect(add).toBeDefined();add?.click();
  const zones=panel.draft.zones as Record<string,unknown>[];
  expect(zones).toHaveLength(1);expect(zones[0].control_enabled).toBe(false);expect(zones[0].ownership_reviewed).toBe(false);
  await panel.previewSettings();expect(calls.some(c=>String(c.type).endsWith('/preview'))).toBe(true);
  expect(calls.some(c=>String(c.type).endsWith('/mutate')||c.type==='call_service')).toBe(false);
 });
 it('plots humidity forecasts and real shower status in separate lanes',()=>{
  const chart=new Timeline();chart.metric='humidity';chart.zone='room';chart.now=600;chart.hours=2;chart.locale='nl';chart.timezone='Europe/Amsterdam';
  chart.history=[0,60].map(at=>({at,zone:'room',temperature:20,humidity:60,actual:25,desired:75,shower:true,shower_status:'Douchen',presence:true,heating:false,humidity_target:55,water_flow:8}));
  chart.forecast=[{at:new Date(900000).toISOString(),humidity:58,low:56,high:60,target:55,reason:'observed_drying',kind:'predicted'},{at:new Date(1200000).toISOString(),humidity:57,low:55,high:59,target:55,reason:'observed_drying',kind:'predicted'}];
  const root=document.createElement('div');render(chart.render(),root);
  expect(root.querySelectorAll('.predicted').length).toBeGreaterThan(0);expect(root.textContent).toContain('Douchen');
  expect(root.querySelector('svg')?.getAttribute('viewBox')).toContain('285');
  chart.metric='water_flow';chart.forecast=[];render(chart.render(),root);
  expect(root.querySelectorAll('.measured').length).toBeGreaterThan(0);expect(root.querySelectorAll('.target')).toHaveLength(0);
 });
});

it('shows actionable source problems and learning evidence in Plan',()=>{
 const panel=new Panel();
 panel.hass={language:'nl',user:{is_admin:true},states:{},callWS:async<T>()=>({} as T)};
 const decision={desired:20,actual:19,reason:'comfort'};
 panel.data={version:'test',mode:'shadow',armed:false,tariffs:[],issues:[],events:[],history:[],zones:[
  {id:'living',name:'Woonkamer',forecast:[],forecast_status:'temperature_missing',decision,
   environment_model:{ready:false,progress:{intervals:{observed:12,required:60}}},
   learning_start:{at:'2026-12-12T06:00:00Z',reason:'sources_changed'}},
  {id:'office',name:'Kantoor',excluded:true,forecast:[],decision},
 ]} as unknown as Snapshot;
 const root=document.createElement('div');render(panel.render(),root);
 const card=root.querySelector('.learning-card')!;
 expect(card.textContent).toContain('12 bruikbare intervallen · minimaal 60');
 expect(card.textContent).toContain('wijziging in de meetbronnen');
 expect(card.textContent).not.toContain('Kantoor');
 card.querySelector('button')!.click();
 expect(panel.view).toBe('settings');
 expect(panel.settingsSection).toBe('zones');
});

it('plots the actual thermostat setting, advice and heating separately',()=>{
 const chart=new Timeline();
 chart.zone='room'; chart.now=600; chart.metric='temperature'; chart.locale='nl';
 chart.history=[0,60].map(at=>({at,zone:'room',temperature:19,humidity:60,actual:20,desired:21,
  shower:null,presence:true,heating:at===0,reason:'comfort',blocked:'shadow'}));
 const root=document.createElement('div');render(chart.render(),root);
 expect(root.querySelectorAll('polyline.setpoint')).toHaveLength(1);
 expect(root.querySelectorAll('polyline.target')).toHaveLength(1);
 expect(root.querySelectorAll('rect.heating')).toHaveLength(1);
 expect(root.textContent).toContain('Ingestelde thermostaattemperatuur');
 expect(root.textContent).toContain('Thermis-advies');
});

it('separates model scores, authority and physical limits',()=>{
 const panel=new Panel();
 panel.hass={language:'nl',user:{is_admin:true},states:{},callWS:async<T>()=>({} as T)};
 panel.data={mode:'shadow',armed:false,tariffs:[],issues:[],events:[],history:[],zones:[
  {id:'living',name:'Woonkamer',actuator:'climate.test',forecast:[],decision:{blocked:'shadow',reason:'comfort'},
   model_scores:{simple:{samples:118,mae:0.3,unit:'°C'},environment:{samples:0,mae:null,unit:'°C'}},
   environment_model:{ready:false,violations:[{feature:'loss',value:-0.02,maximum:2,tau_minutes:5,features:['heating','loss']}]}}
 ]} as unknown as Snapshot;
 const root=document.createElement('div');render(panel.render(),root);
 const text=root.querySelector('.learning-card')!.textContent;
 for(const part of ['118 / 30','0 / 30','Warmteverlies','-0.02000','Controleer eigenaar','Nog onvoldoende bewijs']) expect(text).toContain(part);
});
