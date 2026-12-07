// @vitest-environment jsdom
import {describe,it,expect} from 'vitest';
import {segments} from '../src/timeline';
import {parseNumber,resolveEntity} from '../src/settings-edit';
import {language,t} from '../src/i18n';
describe('chart and input boundaries',()=>{
 it('does not bridge missing data',()=>{expect(segments([{at:0,value:1},{at:1,value:null},{at:2,value:2}],0,3,0,3)).toHaveLength(2);});
 it('rejects invalid numbers and accepts decimal comma',()=>{expect(parseNumber('1,5','nl')).toBe(1.5);expect(parseNumber('NaN','nl')).toBeNull();});
 it('does not resolve ambiguous friendly names',()=>{expect(resolveEntity('Room',[{id:'sensor.a',name:'Room'},{id:'sensor.b',name:'Room'}])).toBeNull();});
 it('has real Dutch and English labels',()=>{expect(language('nl-NL')).toBe('nl');expect(t('nl','settings')).toBe('Instellingen');expect(t('en','settings')).toBe('Settings');});
});
