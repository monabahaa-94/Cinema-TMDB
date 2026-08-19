import { Component, inject, Input } from '@angular/core';
import { Movies } from '../../../core/models/movies/movies.interface';
import { Genres } from '../../../core/models/genres/genres.interface';
import { ActivatedRoute, RouterLink } from "@angular/router";
import { MoviesService } from '../../../core/services/movies/movies.service';

@Component({
  selector: 'app-card',
  imports: [RouterLink],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css',
})
export class CardComponent {
  private readonly activatedRoute=inject(ActivatedRoute)
  private readonly moviesService=inject(MoviesService)
@Input({required:true})genreslist:Genres[]=[]
@Input({required:true}) movie:Movies={} as Movies;
id:number|null=null
getGenreNames(ids: number[]): string {
  return ids
    .map(id => this.genreslist.find(genre => genre.id === id)?.name)
    .filter(name => name)
    .join(', ');
}
getmovieid():void{
  this.activatedRoute.paramMap.subscribe({
    next:(urlparams)=>{
console.log(urlparams)
this.id=Number(urlparams.get('id'))
    }
  })
}
getallsimilermoviedata(id:number):void{
  this.moviesService.getallsimilarmovies(id).subscribe({
    next:(res)=>{
console.log(res)
    },
    error:(err)=>{
      console.log(err)
    }
  })
}
}
