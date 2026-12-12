// @vitest-environment jsdom
import {describe,it,expect} from 'vitest';
import {render} from 'lit';
import {Panel} from '../src/panel';
import type {Snapshot,Field} from '../src/types';

function fixture(){
 const panel=new Panel();
 panel.data={version:'test',mode:'shadow',armed:false,zones:[],tariffs:[],issues:[],events:[],history:[]} as unknown as Snapshot;
 panel.hass={language:'nl',user:{is_admin:true},states:{},callWS:async<T>()=>({} as T)};
 return panel;
}
describe('saved choices at initial render',()=>{
 it('renders saved source, phone, mode, floor and aggregation rather than first option',()=>{
  const panel=fixture();panel.view='settings';
  const field=(key:string,options?:string[])=>({key,kind:options?'select':'text',label:{nl:key,en:key},help:{nl:'help',en:'help'},group:'general',default:'',options}) as Field;
  panel.settingsView={fields:[field('mode',['monitoring','shadow','automatic']),field('electricity_price_source',['entity','zephyr']),field('notification_service')],settings:{},config:{},notification_services:['notify.mobile_app_example']};
  panel.draft={mode:'shadow',electricity_price_source:'zephyr',notification_service:'notify.mobile_app_example',zones:[{id:'room',name:'Room',floor:'eerste_verdieping',aggregation:'median'}]};
  const root=document.createElement('div');render(panel.render(),root);
  const value=(label:string)=>(root.querySelector(`select[aria-label="${label}"]`) as HTMLSelectElement).value;
  expect(value('mode')).toBe('shadow');expect(value('electricity_price_source')).toBe('zephyr');expect(value('notification_service')).toBe('notify.mobile_app_example');
  panel.settingsSection='zones';render(panel.render(),root);
  const selects=Array.from(root.querySelectorAll<HTMLSelectElement>('.zone-editor select'));
  expect(selects[0].value).toBe('eerste_verdieping');expect(selects[1].value).toBe('median');
 });
 it('renders actual authority as selected without granting or mutating it',()=>{
  const panel=fixture();panel.view='control';panel.selectedControl='with_notifications';
  const root=document.createElement('div');render(panel.render(),root);
  expect(root.querySelector<HTMLSelectElement>('.control-row select')?.value).toBe('with_notifications');
  expect(panel.data?.armed).toBe(false);
 });
});

it('resets an own vacation value in the draft to the explicit off default',()=>{
 const panel=fixture();panel.view='settings';
 const f={key:'vacation_when_away',kind:'boolean',label:{nl:'Vakantie als niemand thuis is',en:'Vacation'},help:{nl:'Na 24 uur',en:'After 24 hours'},group:'general',default:false} as Field;
 panel.settingsView={fields:[f],settings:{vacation_when_away:true},config:{}};
 panel.draft={vacation_when_away:true,zones:[]};
 const root=document.createElement('div');render(panel.render(),root);
 const reset=root.querySelector<HTMLButtonElement>('.reset-field')!;
 expect(reset.textContent).toContain('terug naar de standaard (uit)');
 expect(root.textContent).toContain('Eigen waarde');
 reset.click();
 expect(panel.draft.vacation_when_away).toBe(false);
 expect(panel.settingsView.settings.vacation_when_away).toBe(true);
 expect(panel.data?.armed).toBe(false);
});

it('shows a product mark, current version and sidebar categories while preserving edits',()=>{
 const panel=fixture();panel.view='settings';
 const field=(key:string,group:string)=>({key,kind:'text',group,label:{nl:key,en:key},help:{nl:'help',en:'help'},default:''}) as Field;
 panel.settingsView={fields:[field('example','general'),field('source','sources')],settings:{},config:{}};
 panel.draft={example:'draft',source:'sensor.example',zones:[]};
 const root=document.createElement('div');render(panel.render(),root);
 expect(root.querySelector('.brand-mark')?.getAttribute('role')).toBe('img');
 expect(root.querySelector('.app-tabs button.active')?.textContent).toBe('Instellingen');
 expect(root.querySelector('.version-details summary')?.textContent).toContain('vtest');
 expect(root.querySelector('.settings-nav')).not.toBeNull();
 const sourceButton=Array.from(root.querySelectorAll<HTMLButtonElement>('.settings-nav button')).find(b=>b.textContent?.includes('Bronnen'))!;
 sourceButton.click();render(panel.render(),root);
 expect(root.querySelector('input[aria-label="source"]')).not.toBeNull();
 expect(root.querySelector('input[aria-label="example"]')).toBeNull();
 expect(panel.draft.example).toBe('draft');
 expect(panel.data?.armed).toBe(false);
});

it('hides excluded rooms from Plan and the decision log',()=>{
 const panel=fixture();
 const zones=[
  {id:'living',name:'Woonkamer',floor:'begane_grond',decision:{actual:19,desired:20,reason:'comfort'},forecast:[]},
  {id:'office',name:'Kantoor',floor:'eerste_verdieping',excluded:true,decision:{actual:17,desired:20,reason:'comfort'},forecast:[]},
 ];
 const decision_history=zones.map(zone=>({at:'2026-12-11T19:00:00Z',zone_id:zone.id,name:zone.name,actual:19,advice:20,proposed:20,blocked:null,mode:'shadow',reason:'comfort'}));
 panel.data={...panel.data,zones,decision_history,at:'2026-12-11T19:00:00Z'} as unknown as Snapshot;
 const root=document.createElement('div');
 render(panel.render(),root);
 expect(Array.from(root.querySelectorAll('.plan-zone h2'),heading=>heading.textContent)).toEqual(['Woonkamer']);
 panel.view='decision_history';
 render(panel.render(),root);
 expect(root.querySelector('.decision-entry')?.textContent).toContain('Advies en voorgesteld doel');
 expect(root.textContent).not.toContain('Kantoor');
});

it('uses the required minimum for source warnings and hides spread for a single source',()=>{
 const panel=fixture();
 panel.view='diagnostics';
 const source={entity:'sensor.nest',name:'Nest',value:20,included:true,age_seconds:10,maximum_age_seconds:1800};
 const backup={...source,entity:'sensor.backplate',included:false,flags:['shared_physical_source']};
 panel.data={...panel.data,zones:[{id:'living',name:'Woonkamer',samples:{
  temperature:{value:20,valid_sources:1,required_sources:1,sources:[source,backup],spread:0},
  humidity:{value:null,valid_sources:0,required_sources:1,sources:[{...source,included:false}],spread:0},
  co2:{value:500,valid_sources:2,required_sources:2,sources:[source,{...source,entity:'sensor.second'}],spread:40},
 }}]} as unknown as Snapshot;
 const root=document.createElement('div');
 render(panel.render(),root);
 expect(Array.from(root.querySelectorAll('.source-ok'),el=>el.textContent?.trim())).toContain('✓ 1 geldig · minimaal 1 nodig');
 expect(root.querySelector('.source-attention')?.textContent).toContain('0 geldig · minimaal 1 nodig');
 expect(root.textContent).not.toContain('0 °C spreiding');
 expect(root.textContent).toContain('40 ppm spreiding');
});
