import { Component, inject, OnInit } from '@angular/core';
import { MoviesService } from '../../core/services/movies/movies.service';
import { Movies } from '../../core/models/movies/movies.interface';
import { GenresService } from '../../core/services/genres/genres.service';
import { Genres } from '../../core/models/genres/genres.interface';
import { CardComponent } from "../../shared/components/card/card.component";

@Component({
  selector: 'app-home',
  imports: [CardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit{
private readonly moviesService=inject(MoviesService)
private readonly genresService=inject(GenresService)
movieslist:Movies[]=[]
genreslist:Genres[]=[]

getallnowplayingmoviesdata():void{
this.moviesService.getallnowplayingmovies().subscribe({
  next:(res)=>{
console.log(res.results)
this.movieslist=res.results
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
    this.getallnowplayingmoviesdata()
    this.getmoviesgenresdata()
}
}
