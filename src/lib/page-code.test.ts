import {describe,it,expect} from 'vitest';
import {pageSlugSchema,pageCodeSchema,googleModelId,googleError,pageDocument} from './page-code';
import {sanitizePage} from './page-code.server';
describe('Owner page rules',()=>{
 it('allows full pages at new addresses but reserves account and existing addresses',()=>{expect(pageSlugSchema.parse('sewing-workshops')).toBe('sewing-workshops');for(const slug of ['admin','auth','profile','about','api','../admin'])expect(pageSlugSchema.safeParse(slug).success).toBe(false);});
 it('preserves complete page HTML and CSS while removing executable content',()=>{const page=pageCodeSchema.parse({title:'Workshop',html:'<main><h1>Workshop</h1><img src="https://example.com/photo.jpg" onerror="alert(1)"><script>alert(1)</script></main>',css:'main { display: grid; }',published:true});const clean=sanitizePage(page);expect(clean.html).toContain('<h1>Workshop</h1>');expect(clean.html).not.toContain('onerror');expect(clean.html).not.toContain('<script');expect(clean.css).toBe('main { display: grid; }');});
 it('blocks scripts, forms and account access in rendered code pages',()=>{const doc=pageDocument('<h1>Hello</h1>','h1 { font-size: 40px; }');expect(doc).toContain("script-src 'none'");expect(doc).toContain("connect-src 'none'");expect(doc).toContain("form-action 'none'");});
});
describe('Google model rules',()=>{
 it('accepts future generation model IDs from Google without an outdated whitelist',()=>{expect(googleModelId('models/gemini-3.1-pro-preview')).toBe('gemini-3.1-pro-preview');expect(googleModelId('models/gemini-4-flash')).toBe('gemini-4-flash');});
 it('identifies exhausted Google quota separately from a retired model',()=>{expect(googleError(429)).toContain('quota');expect(googleError(404)).toContain('no longer available');expect(googleError(403)).toContain('denied access');});
});
