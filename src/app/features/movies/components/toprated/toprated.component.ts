import { Component, inject, Input, OnInit } from '@angular/core';
import { CardComponent } from '../../../../shared/components/card/card.component';
import { MoviesService } from '../../../../core/services/movies/movies.service';
import { GenresService } from '../../../../core/services/genres/genres.service';
import { Movies } from '../../../../core/models/movies/movies.interface';
import { Genres } from '../../../../core/models/genres/genres.interface';
import { SearchPipe } from '../../../../shared/pipes/search-pipe';

@Component({
  selector: 'app-toprated',
  imports: [CardComponent,SearchPipe],
  templateUrl: './toprated.component.html',
  styleUrl: './toprated.component.css',
})
export class TopratedComponent implements OnInit{
private readonly moviesService=inject(MoviesService)
private readonly genresService=inject(GenresService)
topratedmovieslist:Movies[]=[]
genreslist:Genres[]=[]
 @Input() searchWord = '';
getalltopratedmoviesdata():void{
this.moviesService.getalltopratedmovies().subscribe({
  next:(res)=>{
console.log(res.results)
this.topratedmovieslist=res.results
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
    this.getalltopratedmoviesdata()
    this.getmoviesgenresdata()
}
}
