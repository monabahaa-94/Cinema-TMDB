import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly httpClient=inject(HttpClient)
  private readonly cookieService = inject(CookieService);
  getSessionId(): string {
  return this.cookieService.get('session_id');
}
isLoggedIn(): boolean {
  return this.cookieService.check('session_id');
}
clearSession(): void {
  this.cookieService.delete('session_id');
}
  createtokenforuser():Observable<any>{
    return this.httpClient.get(environment.baseurl+'authentication/token/new'+environment.apikey)
  }
  createSessionforuser(requestToken: string): Observable<any> {
  return this.httpClient.post(environment.baseurl +'authentication/session/new' +environment.apikey,
    {
      request_token: requestToken,
    }
  );
}
getaccountdetails(): Observable<any> {
  const sessionid = this.getSessionId();

  return this.httpClient.get(
    `${environment.baseurl}account?session_id=${sessionid}${environment.apikey}`
  );
}
logout(): Observable<any> {
  const sessionId = this.cookieService.get('session_id');

  return this.httpClient.delete(
    `${environment.baseurl}authentication/session${environment.apikey}`,
    {
      body: {
        session_id: sessionId,
      },
    }
  );
}
}
