import { Component, AfterViewInit, input, Input, inject } from '@angular/core';
import { Router,RouterLink, RouterLinkActive } from '@angular/router';
import { initFlowbite } from 'flowbite';
import { AuthService } from '../../../core/auth/services/auth.service';

@Component({
  selector: 'app-navbar',
  imports:[RouterLink,RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements AfterViewInit {
   private readonly authService = inject(AuthService);
    private readonly router = inject(Router);
  @Input({required:true})islogin!:boolean

  ngAfterViewInit(): void {
    initFlowbite();
  }
  logout(): void {
  this.authService.logout().subscribe({
    next: (res) => {
      console.log('Logout:', res);

      this.authService.clearSession();

      this.islogin = false;

      this.router.navigate(['/login']);
    },

    error: (err) => {
      console.log(err);

      this.authService.clearSession();

      this.islogin = false;

      this.router.navigate(['/login']);
    },
  });
}


}