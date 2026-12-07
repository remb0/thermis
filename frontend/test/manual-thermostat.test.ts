// @vitest-environment jsdom
import {describe,it,expect,vi} from 'vitest';
import {ManualThermostat} from '../src/manual-thermostat';
describe('explicit human thermostat control',()=>{
 it('does not send on render, and sends only bounded explicit input to the selected climate',async()=>{
  const card=new ManualThermostat();const callWS=vi.fn(async(_msg:Record<string,unknown>)=>({}));
  card.entity='climate.example';card.hass={language:'nl',states:{'climate.example':{state:'heat',attributes:{temperature:20,min_temp:7,max_temp:30}}},callWS:async<T>(msg:Record<string,unknown>)=>{await callWS(msg);return {} as T;}};
  document.body.append(card);await card.updateComplete;expect(callWS).not.toHaveBeenCalled();
  card.value=40;await card.apply();expect(callWS).not.toHaveBeenCalled();
  card.value=21;await card.apply();expect(callWS).toHaveBeenCalledWith({type:'call_service',domain:'climate',service:'set_temperature',service_data:{entity_id:'climate.example',temperature:21}});card.remove();
 });
});
