import {pageDocument,type PageCode} from '@/lib/page-code';
import {useSite} from './site-context';

export function CodePage({page}:{page:PageCode}){
 const {language,settings}=useSite();
 return <iframe className="website-code-frame" title={language==='tr'?(page.titleTr||page.title):page.title} sandbox="" referrerPolicy="no-referrer" srcDoc={pageDocument(language==='tr'?(page.htmlTr||page.html):page.html,`${page.css}\n${settings.websiteCode?.globalCss||''}`)}/>;
}