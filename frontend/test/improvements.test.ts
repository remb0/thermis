// @vitest-environment jsdom
import {describe,it,expect} from 'vitest';
import {datetimeInZone} from '../src/settings-edit';
describe('HA timezone picker',()=>{
 it('renders winter and summer independently of browser timezone',()=>{
  expect(datetimeInZone('2026-12-20T07:00:00Z','Europe/Amsterdam')).toBe('2026-12-20T08:00');
  expect(datetimeInZone('2026-07-20T07:00:00Z','Europe/Amsterdam')).toBe('2026-07-20T09:00');
 });
 it('preserves local edited values for server DST validation and supports clearing',()=>{
  expect(datetimeInZone('2026-10-25T02:30','Europe/Amsterdam')).toBe('2026-10-25T02:30');
  expect(datetimeInZone('','Europe/Amsterdam')).toBe('');
 });
});
