import { AuthCallbackComponent } from './core/auth/auth-callback/auth-callback.component';
import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './core/layouts/auth-layout/auth-layout.component';
import { BlankLayoutComponent } from './core/layouts/blank-layout/blank-layout.component';
import { LoginComponent } from './core/auth/login/login.component';
import { RegisterComponent } from './core/auth/register/register.component';
import { MoviesComponent } from './features/movies/movies.component';
import { MoviescategoryComponent } from './features/moviescategory/moviescategory.component';
import { HomeComponent } from './features/home/home.component';
import { NotfoundComponent } from './features/notfound/notfound.component';
import { DetailsComponent } from './features/details/details.component';
import { NowplayingComponent } from './features/movies/components/nowplaying/nowplaying.component';
import { TopratedComponent } from './features/movies/components/toprated/toprated.component';
import { PopularComponent } from './features/movies/components/popular/popular.component';
import { UpcomingComponent } from './features/movies/components/upcoming/upcoming.component';
import { MoviecastComponent } from './features/details/components/moviecast/moviecast.component';
import { FavoriteComponent } from './features/favorite/favorite.component';
import { SimilermoviesComponent } from './features/similermovies/similermovies.component';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
    {path:'',redirectTo:'home',pathMatch:'full'},
    {path:'',component:AuthLayoutComponent,children:[
        {path:'login',component:LoginComponent,title:"Login Page"},
        {path:'register',component:RegisterComponent,title:"Register Page"},
        {path: 'auth-callback',component:AuthCallbackComponent,title:"Auth Call Back"}
    ]},
    {path:'',component:BlankLayoutComponent,canActivate:[authGuard],children:[
        {path:'home',component:HomeComponent,title:"Home Page"},
        {path:'movies',component:MoviesComponent,title:"Movie Page"},
        {path:'moviescategory',component:MoviescategoryComponent,title:"Movies category Page"},
        {path:'details/:id',component:DetailsComponent,title:"Details Page"},
        {path:'moviecast/:id',component:MoviecastComponent,title:"Movie Cast Page"},
        {path:'similermovies/:id',component:SimilermoviesComponent,title:"Similer Movies page"}
    ]},
    {path:'**',component:NotfoundComponent,title:"Not Found Page"}
];
