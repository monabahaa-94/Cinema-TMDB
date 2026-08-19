import { Component, inject, Input, OnInit } from '@angular/core';
import { CardComponent } from '../../../../shared/components/card/card.component';
import { MoviesService } from '../../../../core/services/movies/movies.service';
import { GenresService } from '../../../../core/services/genres/genres.service';
import { Movies } from '../../../../core/models/movies/movies.interface';
import { Genres } from '../../../../core/models/genres/genres.interface';
import { SearchPipe } from '../../../../shared/pipes/search-pipe';

@Component({
  selector: 'app-upcoming',
  imports: [CardComponent,SearchPipe],
  templateUrl: './upcoming.component.html',
  styleUrl: './upcoming.component.css',
})
export class UpcomingComponent implements OnInit{
private readonly moviesService=inject(MoviesService)
private readonly genresService=inject(GenresService)
upcomingmovieslist:Movies[]=[]
genreslist:Genres[]=[]
 @Input() searchWord = '';
getallupcomingmoviesdata():void{
this.moviesService.getallupcomingmovies().subscribe({
  next:(res)=>{
console.log(res.results)
this.upcomingmovieslist=res.results
  },
  error:(err)=>{
console.log(err)
  }
})
}
getmoviesgenresdata():void{
  this.genresService.getmoviesgenres().subscribe({
     next:(res)=>{
console.log(res.genres)
this.genreslist=res.genres
  },
  error:(err)=>{
console.log(err)
  }
  })
}
getGenreNames(ids: number[]): string {
  return ids
    .map(id => this.genreslist.find(genre => genre.id === id)?.name)
    .filter(name => name)
    .join(', ');
}
ngOnInit(): void {
    this.getallupcomingmoviesdata()
    this.getmoviesgenresdata()
}
}
