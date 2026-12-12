import {createFileRoute} from '@tanstack/react-router';
import {AuthPage} from '@/components/site/auth-page';
import {metadata} from '@/lib/site-data';
export const Route=createFileRoute('/auth')({head:()=>metadata('Join the story','Sign in or create your La Genre account and join a more thoughtful fashion community.'),component:AuthPage});
