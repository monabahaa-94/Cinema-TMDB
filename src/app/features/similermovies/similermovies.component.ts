import { Component, inject, OnInit } from '@angular/core';
import { MoviesService } from '../../core/services/movies/movies.service';
import { ActivatedRoute } from '@angular/router';
import { Movies } from '../../core/models/movies/movies.interface';

@Component({
  selector: 'app-similermovies',
  imports: [],
  templateUrl: './similermovies.component.html',
  styleUrl: './similermovies.component.css',
})
export class SimilermoviesComponent implements OnInit{
private readonly moviesService=inject(MoviesService)
private readonly activatedRoute=inject(ActivatedRoute)
id:number|null=null
  similarMovies: Movies[] = [];
  getmovieid():void{
  this.activatedRoute.paramMap.subscribe({
    next:(urlparams)=>{
console.log(urlparams)
this.id=Number(urlparams.get('id'))
this.getallsimilermoviedata(this.id)
    }
  })
}
getallsimilermoviedata(id:number):void{
  this.moviesService.getallsimilarmovies(id).subscribe({
    next:(res)=>{
console.log(res.results)
this.similarMovies=res.results

    },
    error:(err)=>{
      console.log(err)
    }
  })
}
ngOnInit(): void {
    this.getmovieid()

}

}
