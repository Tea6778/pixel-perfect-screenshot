import {createFileRoute} from '@tanstack/react-router';
import {RecyclePage} from '@/components/site/content-pages';
import {metadata} from '@/lib/site-data';
export const Route=createFileRoute('/recycle')({head:()=>metadata('Recycle thoughtfully','Sort, repair, donate, swap and recycle your clothing with a simple practical guide.'),component:RecyclePage});
