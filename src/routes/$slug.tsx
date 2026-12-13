import {createFileRoute,notFound} from '@tanstack/react-router';
import {siteQuery} from '@/components/site/site-context';
import {CodePage} from '@/components/site/code-page';
import {mergeSettings,metadata} from '@/lib/site-data';

export const Route=createFileRoute('/$slug')({
 loader:async({params,context})=>{const settings=mergeSettings(await context.queryClient.ensureQueryData(siteQuery));const page=settings.websiteCode?.pages[params.slug];if(!page?.published)throw notFound();return page;},
 head:({loaderData})=>metadata(loaderData?.title||'Page not found',loaderData?.description||'A page from La Genre.'),
 component:()=>{const page=Route.useLoaderData();return <CodePage page={page}/>;},
});