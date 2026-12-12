import {createFileRoute} from '@tanstack/react-router';
import {ProfilePage} from '@/components/site/profile-page';
import {metadata} from '@/lib/site-data';
export const Route=createFileRoute('/profile')({head:()=>metadata('My account','Manage your La Genre profile and account.'),component:ProfilePage});
