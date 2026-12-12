import {createFileRoute} from '@tanstack/react-router';
import {ResetPasswordPage} from '@/components/site/auth-page';
import {metadata} from '@/lib/site-data';
export const Route=createFileRoute('/reset-password')({head:()=>metadata('Reset your password','Securely reset your La Genre account password.'),component:ResetPasswordPage});
