import {z} from 'zod';

export const builtInPages = ['/', '/learn', '/sew-repair', '/recycle', '/about'];
export const reservedSlugs = ['admin','auth','profile','reset-password','learn','sew-repair','recycle','about','api'];
export const pageCodeSchema = z.object({
  title:z.string().trim().min(1).max(120), titleTr:z.string().max(120).default(''),
  description:z.string().max(300).default(''), descriptionTr:z.string().max(300).default(''),
  html:z.string().max(500000), htmlTr:z.string().max(500000).default(''),
  css:z.string().max(200000), published:z.boolean(), showInNav:z.boolean().default(true),
});
export const pageSlugSchema=z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase letters, numbers and hyphens.').max(80).refine(s=>!reservedSlugs.includes(s),'This address belongs to an existing website page.');
export type PageCode=z.infer<typeof pageCodeSchema>;
export type WebsiteCode={globalCss:string;pages:Record<string,PageCode>;overrides:Record<string,PageCode>};
export function emptyWebsiteCode():WebsiteCode{return {globalCss:'',pages:{},overrides:{}};}
export function pageDocument(html:string,css:string){
 const policy="default-src 'none'; img-src https: data:; style-src 'unsafe-inline' https:; font-src https: data:; script-src 'none'; connect-src 'none'; form-action 'none'; base-uri 'none'; frame-src 'none'";
 return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="Content-Security-Policy" content="${policy}"><style>${css.replace(/<\/style/gi,'<\\/style')}</style></head><body>${html}</body></html>`;
}
export function googleModelId(value:string){return value.replace(/^models\//,'');}
export function googleError(status:number,tr=false){
 const en:Record<number,string>={400:'Google rejected this request. Check that the selected model supports text chat.',401:'Google rejected the API key. Save a valid Google AI Studio key.',403:'Google denied access. Check your API key restrictions and access to this model.',404:'This model is no longer available. Refresh Google models in the owner studio and select an available text model.',429:'Google’s quota for this model is exhausted. Check billing or quota in Google AI Studio, or choose another available model.'};
 const turkish:Record<number,string>={400:'Google isteği reddetti. Seçilen modelin metin sohbetini desteklediğini kontrol et.',401:'Google API anahtarını reddetti. Geçerli bir Google AI Studio anahtarı kaydet.',403:'Google erişimi reddetti. API anahtarı kısıtlamalarını ve model erişimini kontrol et.',404:'Bu model artık kullanılamıyor. Sahip stüdyosunda Google modellerini yenile ve kullanılabilir bir metin modeli seç.',429:'Bu modelin Google kotası doldu. Google AI Studio’da faturalandırmayı veya kotayı kontrol et ya da başka bir model seç.'};
 return (tr?turkish:en)[status]||(tr?'Google şu an yanıt veremiyor. Lütfen daha sonra tekrar dene.':'Google is temporarily unavailable. Please try again shortly.');
}