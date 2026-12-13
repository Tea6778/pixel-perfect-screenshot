import sanitizeHtml from 'sanitize-html';
import type {PageCode} from './page-code';

export function sanitizePage(page:PageCode):PageCode{
 const options:sanitizeHtml.IOptions={
  allowedTags:[...sanitizeHtml.defaults.allowedTags,'img','style','link','section','article','header','footer','main','nav','aside','figure','figcaption','details','summary','video','source'],
  allowedAttributes:{'*':['id','class','style','title','role','aria-*','data-*','lang','dir'],a:['href','target','rel'],img:['src','alt','width','height','loading'],link:['rel','href'],video:['src','controls','poster','width','height'],source:['src','type']},
  allowedSchemes:['https','http','mailto','tel'],allowedSchemesByTag:{img:['https','http','data']},
  allowVulnerableTags:true,
  transformTags:{a:sanitizeHtml.simpleTransform('a',{rel:'noopener noreferrer'})},
 };
 return {...page,html:sanitizeHtml(page.html,options),htmlTr:sanitizeHtml(page.htmlTr,options)};
}
// Raw source stays in a server-only module; only verified owners receive it.
export function websiteSources(){return import.meta.glob('../**/*.{tsx,css}',{query:'?raw',import:'default',eager:true}) as Record<string,string>;}