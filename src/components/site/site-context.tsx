import {createContext,useContext,useState,useEffect,type ReactNode} from 'react';
import {queryOptions,useSuspenseQuery} from '@tanstack/react-query';
import {useRouter} from '@tanstack/react-router';
import {supabase} from '@/integrations/supabase/client';
import type {User} from '@supabase/supabase-js';
import {readSite,mediaUrl} from '@/lib/site.functions';
import {dictionary,mergeSettings,type Language,type SiteSettings} from '@/lib/site-data';
export const siteQuery=queryOptions({queryKey:['site-settings'],queryFn:()=>readSite(),staleTime:30000});
type SiteContextType={settings:SiteSettings;language:Language;setLanguage:(l:Language)=>void;t:(key:string)=>string;d:typeof dictionary.en;user:User|null;authReady:boolean;resolveMedia:(url:string)=>string};
const SiteContext=createContext<SiteContextType|null>(null);
export function SiteProvider({children}:{children:ReactNode}){const {data}=useSuspenseQuery(siteQuery);const settings=mergeSettings(data);const mediaUrls=('_mediaUrls' in data ? data['_mediaUrls'] : {}) as Record<string,string>;const resolveMedia=(url:string)=>mediaUrls[url]||url;const [language,setLanguage]=useState<Language>('en');const [user,setUser]=useState<User|null>(null);const [authReady,setAuthReady]=useState(false);const router=useRouter();
 useEffect(()=>{const lang=localStorage.getItem('la-genre-language');if(lang==='tr')setLanguage('tr');const {data:listener}=supabase.auth.onAuthStateChange((event,session)=>{setUser(session?.user||null);setAuthReady(true);if(['SIGNED_IN','SIGNED_OUT','USER_UPDATED'].includes(event))router.invalidate();});supabase.auth.getUser().then(({data})=>{setUser(data.user);setAuthReady(true);});return ()=>listener.subscription.unsubscribe();},[router]);
 useEffect(()=>{document.documentElement.lang=language;localStorage.setItem('la-genre-language',language);},[language]);
 useEffect(()=>{const r=document.documentElement;r.style.setProperty('--primary',settings.primary);r.style.setProperty('--background',settings.background);r.style.setProperty('--font-heading',settings.headingFont);r.style.setProperty('--font-body',settings.bodyFont);if(settings.favicon){const link=document.querySelector<HTMLLinkElement>('link[rel="icon"]');if(link)link.href=resolveMedia(settings.favicon);}},[settings.primary,settings.background,settings.headingFont,settings.bodyFont,settings.favicon]);
 const d={...dictionary[language]};for(const k of Object.keys(d) as (keyof typeof d)[]){const text=settings.texts[`ui-${k}`]?.[language];if(text)d[k]=text;}
 return <SiteContext.Provider value={{settings,language,setLanguage,t:(key)=>settings.texts[key]?.[language]||key,d,user,authReady,resolveMedia}}>{children}</SiteContext.Provider>;
}
export function useSite(){const value=useContext(SiteContext);if(!value)throw new Error('Site context is missing.');return value;}
export function SiteImage({path,src,alt,className}:{path?:string;src:string;alt:string;className?:string}){const {resolveMedia,user}=useSite();const resolved=resolveMedia(src);const [url,setUrl]=useState(resolved);useEffect(()=>{if(!src.startsWith('media:')){setUrl(src);return;}if(resolved!==src){setUrl(resolved);return;}const storagePath=path||src.slice(6);if(user){supabase.storage.from('site-media').createSignedUrl(storagePath,3600).then(({data})=>{if(data)setUrl(data.signedUrl);});}else mediaUrl({data:{path:storagePath}}).then(setUrl).catch(()=>setUrl(''));},[path,src,resolved,user?.id]);return <img src={url||undefined} alt={alt} className={className} loading="lazy"/>;}
