import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent implements OnInit {
  isLoggedIn = false;
  userName = '';

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  ngOnInit() {
    // Set initial state
    this.isLoggedIn = this.authService.isLoggedIn();
    
    // Subscribe to auth state changes
    this.authService.isLoggedInObservable.subscribe((isLoggedIn) => {
      this.isLoggedIn = isLoggedIn;
    });
    
    // Subscribe to user data changes
    this.authService.userData$.subscribe((user) => {
      this.userName = user?.fullName || '';
    });
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
