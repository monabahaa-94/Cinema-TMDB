import { Component, inject, Input, OnInit } from '@angular/core';
import { MoviecastService } from '../../services/moviecast.service';
import { Moviecast } from '../../models/moviecast.interface';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-moviecast',
  imports: [],
  templateUrl: './moviecast.component.html',
  styleUrl: './moviecast.component.css',
})
export class MoviecastComponent implements OnInit{
private readonly moviecastService=inject(MoviecastService)
private readonly activatedRoute=inject(ActivatedRoute)
@Input() id:string|null=null;
moviecast: Moviecast[] = [];
getmovieid():void {

    this.activatedRoute.paramMap.subscribe({

      next:(urlparams)=>{

        this.id = urlparams.get('id');

        this.getallmoviecastdata();

      }

    });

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
    this.getmovieid();
  }

}
