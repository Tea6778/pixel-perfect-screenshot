import {describe,it,expect} from 'vitest';
import {ownerEligible,chatWithinLimit} from './site-data';
describe('La Genre access rules',()=>{it('only confirmed tea7888@protonmail.com is owner-eligible',()=>{expect(ownerEligible('tea7888@protonmail.com',true)).toBe(true);expect(ownerEligible('tea7888@protonmail.com',false)).toBe(false);expect(ownerEligible('visitor@example.com',true)).toBe(false);});it('limits Pookie to ten requests per minute',()=>{expect(chatWithinLimit(10)).toBe(true);expect(chatWithinLimit(11)).toBe(false);});});
