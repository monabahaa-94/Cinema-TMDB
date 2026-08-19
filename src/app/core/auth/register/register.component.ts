import { Component, inject } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-register',
  imports: [],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  private readonly authService=inject(AuthService)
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
