import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class FavoriteService {
  private readonly httpClient=inject(HttpClient)
  changefavorite(
    accountid: number,
    sessionid: string,
    movieid: number,
    favorite: boolean
  ): Observable<any> {
    return this.httpClient.post(
      `${environment.baseurl}account/${accountid}/favorite?session_id=${sessionid}${environment.apikey}`,
      {
        media_type: 'movie',
        media_id: movieid,
        favorite: favorite,
      }
    );
  }
  getfavoritemovies(
  accountid: number,
  sessionid: string
): Observable<any> {
  return this.httpClient.get(
    `${environment.baseurl}account/${accountid}/favorite/movies?session_id=${sessionid}${environment.apikey}`
  );
}
}
