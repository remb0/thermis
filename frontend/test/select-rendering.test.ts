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
