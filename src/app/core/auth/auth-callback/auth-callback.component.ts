import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-auth-callback',
  imports: [],
  templateUrl: './auth-callback.component.html',
  styleUrl: './auth-callback.component.css',
})
export class AuthCallbackComponent implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly cookieService = inject(CookieService);

  createSessionDataForUser(): void {
    const requestToken = localStorage.getItem('request_token');

    if (!requestToken) {
      this.router.navigate(['/register']);
      return;
    }

    console.log('Request Token:', requestToken);

    this.authService.createSessionforuser(requestToken).subscribe({
      next: (res) => {
        console.log(res);

        if (res.success) {
          this.cookieService.set('session_id', res.session_id);
          

          localStorage.removeItem('request_token');

          this.router.navigate(['/home']);
        }
      },

      error: (err) => {
        console.log(err);
        this.router.navigate(['/register']);
      },
    });
  }

  ngOnInit(): void {
    this.createSessionDataForUser();
  }
}