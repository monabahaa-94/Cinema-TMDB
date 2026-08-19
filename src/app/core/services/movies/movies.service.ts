import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class MoviesService {
  private readonly httpClient=inject(HttpClient)
  getallnowplayingmovies():Observable<any>{
    return this.httpClient.get(environment.baseurl+'movie/now_playing'+environment.apikey)
  }
getallpopularmovies():Observable<any>{
  return this.httpClient.get(environment.baseurl+'movie/popular'+environment.apikey)
}
getalltopratedmovies():Observable<any>{
  return this.httpClient.get(environment.baseurl+'movie/top_rated'+environment.apikey)
}
getallupcomingmovies():Observable<any>{
  return this.httpClient.get(environment.baseurl+'movie/upcoming'+environment.apikey)
}
getallsimilarmovies(movieid:number):Observable<any>{
  return this.httpClient.get(environment.baseurl+`movie/${movieid}/similar`+environment.apikey)
}
}
