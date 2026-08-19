import { Component } from '@angular/core';
import { NowplayingComponent } from './components/nowplaying/nowplaying.component';
import { PopularComponent } from './components/popular/popular.component';
import { TopratedComponent } from './components/toprated/toprated.component';
import { UpcomingComponent } from './components/upcoming/upcoming.component';
import { RouterLink } from "@angular/router";
import { SearchPipe } from '../../shared/pipes/search-pipe';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-movies',
  imports: [NowplayingComponent, PopularComponent, TopratedComponent, UpcomingComponent,  FormsModule,RouterLink,SearchPipe],
  templateUrl: './movies.component.html',
  styleUrl: './movies.component.css',
})
export class MoviesComponent {
  searchWord = '';

scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({
    behavior: 'smooth'
  });
}
}
