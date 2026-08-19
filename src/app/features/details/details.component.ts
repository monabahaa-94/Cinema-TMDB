import { MoviecastComponent } from './components/moviecast/moviecast.component';
import { Component, inject, Input, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MoviedetailsService } from './services/moviedetails.service';
import { Genres } from '../../core/models/genres/genres.interface';
import { Moviedetails } from './models/moviedetails.interface';
import { initFlowbite } from 'flowbite';
import { MoviecastService } from './services/moviecast.service';
import { Moviecast } from './models/moviecast.interface';

@Component({
  selector: 'app-details',
  imports: [MoviecastComponent, RouterLink],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css',
})
export class DetailsComponent implements OnInit{
private readonly activatedRoute=inject(ActivatedRoute)
private readonly moviedetailsService=inject(MoviedetailsService)
private readonly moviecastService=inject(MoviecastService)
id:string|null=null
showCast = false;
@Input({required:true})genreslist:Genres[]=[]
moviedetails:Moviedetails={}as Moviedetails;
moviecast:Moviecast={}as Moviecast;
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
this.id=urlparams.get('id')
    }
  })
}
getalldetailsmoviedata():void{
this.moviedetailsService.getallmoviedetails(this.id).subscribe({
  next:(res)=>{
console.log(res)
this.moviedetails=res;
  },
  error:(err)=>{
console.log(err)
  }
})
}
getallmoviecastdata():void{
  this.moviecastService.getallmoviecast(this.id).subscribe({
    next:(res)=>{
console.log(res.cast)
this.moviecast=res.cast
    },
    error:(err)=>{
      console.log(err.cast)
    }
  })
}
ngOnInit(): void {
    this.getmovieid()
    this.getalldetailsmoviedata()
    initFlowbite();
}
}
