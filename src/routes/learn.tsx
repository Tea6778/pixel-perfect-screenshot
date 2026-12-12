import {createFileRoute} from '@tanstack/react-router';
import {LearnPage} from '@/components/site/content-pages';
import {metadata} from '@/lib/site-data';
export const Route=createFileRoute('/learn')({head:()=>metadata('Learn the impact','Understand fast fashion, water use, microplastics and textile waste — and the small choices that help.'),component:LearnPage});
