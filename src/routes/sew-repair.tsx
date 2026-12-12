import {createFileRoute} from '@tanstack/react-router';
import {SewPage} from '@/components/site/content-pages';
import {metadata} from '@/lib/site-data';
export const Route=createFileRoute('/sew-repair')({head:()=>metadata('Sew and repair','Beginner sewing and mending guides, practical upcycling tips and a gallery of handmade inspiration.'),component:SewPage});
