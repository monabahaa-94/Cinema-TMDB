
import { Component, inject, OnInit } from '@angular/core';
import { GenresService } from '../../core/services/genres/genres.service';
import { Genres } from '../../core/models/genres/genres.interface';
import { Movies } from '../../core/models/movies/movies.interface';

@Component({
  selector: 'app-moviescategory',
  imports: [],
  templateUrl: './moviescategory.component.html',
  styleUrl: './moviescategory.component.css',
})
export class MoviescategoryComponent implements OnInit {
  private readonly genresService=inject (GenresService)
  genreslist:Genres[]=[]
  relatedmovies:Movies[]=[]
  getallgenresdata():void{
    this.genresService.getmoviesgenres().subscribe({
      next:(res)=>{
console.log(res)
this.genreslist=res.genres
      },
      error:(err)=>{
console.log(err)
      }
    })
  }
getrelatedmoviesbycategory(id:string):void{
  this.genresService.getrelatedmoviebycategory(id).subscribe({
next:(res)=>{
  console.log(res.results)
  this.relatedmovies=res.results

},
error:(err)=>{
  console.log(err)
}
  });
}
ngOnInit(): void {
    this.getallgenresdata()
}
}
