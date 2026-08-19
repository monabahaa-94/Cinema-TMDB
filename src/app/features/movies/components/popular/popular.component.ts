import { Component, inject, Input, OnInit } from '@angular/core';
import { MoviesService } from '../../../../core/services/movies/movies.service';
import { GenresService } from '../../../../core/services/genres/genres.service';
import { Movies } from '../../../../core/models/movies/movies.interface';
import { Genres } from '../../../../core/models/genres/genres.interface';
import { CardComponent } from '../../../../shared/components/card/card.component';
import { SearchPipe } from '../../../../shared/pipes/search-pipe';

@Component({
  selector: 'app-popular',
  imports: [CardComponent,SearchPipe],
  templateUrl: './popular.component.html',
  styleUrl: './popular.component.css',
})
export class PopularComponent implements OnInit{
private readonly moviesService=inject(MoviesService)
private readonly genresService=inject(GenresService)
popularmovieslist:Movies[]=[]
genreslist:Genres[]=[]
 @Input() searchWord = '';
getallpopularmoviesdata():void{
this.moviesService.getallpopularmovies().subscribe({
  next:(res)=>{
console.log(res.results)
this.popularmovieslist=res.results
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
    this.getallpopularmoviesdata()
    this.getmoviesgenresdata()
}
}
