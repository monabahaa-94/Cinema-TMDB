import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class GenresService {
  private readonly httpClient= inject(HttpClient)
  getmoviesgenres():Observable<any>{
    return this.httpClient.get(environment.baseurl+'genre/movie/list'+environment.apikey)
  }
  getrelatedmoviebycategory(with_genres:string|null):Observable<any>{
   return this.httpClient.get(environment.baseurl + `discover/movie?with_genres=${with_genres}&api_key=78f40f59f7fb4cd14c57df0c12b86db8`)
  }
}
