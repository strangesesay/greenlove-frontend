import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  sidebarOpen = true;

  navItems = [
  { label: 'Overview',  icon: 'bi bi-speedometer2', route: '/admin' },
  { label: 'Users',     icon: 'bi bi-people-fill', route: '/admin/users' },
  { label: 'Trees',     icon: 'bi bi-tree-fill', route: '/admin/trees' },
  { label: 'Pledges',   icon: 'bi bi-hand-thumbs-up-fill', route: '/admin/pledges' },
  { label: 'Nurseries', icon: 'bi bi-flower1', route: '/admin/nurseries' },
];

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }
}
