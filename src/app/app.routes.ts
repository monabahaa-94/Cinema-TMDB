import { Routes } from '@angular/router';

import { AuthLayoutComponent } from './core/layouts/auth-layout/auth-layout.component';
import { BlankLayoutComponent } from './core/layouts/blank-layout/blank-layout.component';

import { HomeComponent } from './features/home/home.component';
import { MoviesComponent } from './features/movies/movies.component';
import { MoviescategoryComponent } from './features/moviescategory/moviescategory.component';
import { NotfoundComponent } from './features/notfound/notfound.component';
import { DetailsComponent } from './features/details/details.component';
import { MoviecastComponent } from './features/details/components/moviecast/moviecast.component';
import { SimilermoviesComponent } from './features/similermovies/similermovies.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },

  {
    path: '',
    component: BlankLayoutComponent,
    children: [
      {
        path: 'home',
        component: HomeComponent,
        title: 'Home Page'
      },
      {
        path: 'movies',
        component: MoviesComponent,
        title: 'Movie Page'
      },
      {
        path: 'moviescategory',
        component: MoviescategoryComponent,
        title: 'Movies Category Page'
      },
      {
        path: 'details/:id',
        component: DetailsComponent,
        title: 'Details Page'
      },
      {
        path: 'moviecast/:id',
        component: MoviecastComponent,
        title: 'Movie Cast Page'
      },
      {
        path: 'similermovies/:id',
        component: SimilermoviesComponent,
        title: 'Similar Movies Page'
      }
    ]
  },

  {
    path: '**',
    component: NotfoundComponent,
    title: 'Not Found Page'
  }
];