import {createFileRoute} from '@tanstack/react-router';
import {AdminPage} from '@/components/site/admin-page';
import {metadata} from '@/lib/site-data';
export const Route=createFileRoute('/admin')({head:()=>metadata('Owner studio','Manage La Genre appearance, content, galleries, Pookie and connected design settings.'),component:AdminPage});
