import {createFileRoute} from '@tanstack/react-router';
import {AboutPage} from '@/components/site/content-pages';
import {metadata} from '@/lib/site-data';
export const Route=createFileRoute('/about')({head:()=>metadata('Our story','Meet La Genre: a hopeful community giving clothes a longer life and our planet a little more love.'),component:AboutPage});
