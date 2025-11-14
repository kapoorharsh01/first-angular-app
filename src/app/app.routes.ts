import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { PostsComponent } from './posts/posts.component';
import { ProfileComponent } from './profile/profile.component';
import { HomeComponent } from './home/home.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { UserComponent } from './user/user.component';
// import { AdminComponent } from './admin/admin.component';

export const routes: Routes = [
    // {path:'', component: HomeComponent},
    {path:'login', component:LoginComponent},
    {path:'posts', component: PostsComponent},
    {path:'profile', component: ProfileComponent, data:{name:'Harsh Kapoor'}},
    {path:'user/:id/:name', component: UserComponent},
    // {path:'admin', component: AdminComponent},
    {path:'admin', loadComponent:()=>import('./admin/admin.component').then((c)=>c.AdminComponent)}, // lazy loading
    // {path:'**', component: PageNotFoundComponent}
];
 