import { Component, inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router, RouterLink } from '@angular/router';


@Component({
  selector: 'app-login',
  imports: [RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  private readonly authService=inject(AuthService)
    private readonly router = inject(Router);
loginWithTMDB(): void {
  if (this.authService.isLoggedIn()) {
    this.router.navigate(['/home']);
  }
}
createtokendataforuser(): void {
  this.authService.createtokenforuser().subscribe({
    next: (res) => {
      console.log(res);

      const requestToken = res.request_token;

      localStorage.setItem('request_token', requestToken);

      window.location.href =`https://www.themoviedb.org/authenticate/${requestToken}` +`?redirect_to=${encodeURIComponent('http://localhost:4200/auth-callback')}`;
    },

    error: (err) => {
      console.log(err);
    },
  });
}
}
