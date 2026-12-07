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
