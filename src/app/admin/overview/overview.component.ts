import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService, DashboardStats, RecentActivity } from '../admin.service';

@Component({
  selector: 'app-overview',
  imports: [CommonModule],
  templateUrl: './overview.component.html',
})
export class OverviewComponent implements OnInit {
  stats: DashboardStats | null = null;
  recentActivity: RecentActivity[] = [];
  loading = true;
  error = '';

  statCards: { label: string; key: keyof DashboardStats; icon: string; color: string }[] = [
    { label: 'Total Users',    key: 'totalUsers',    icon: '👥', color: 'primary' },
    { label: 'Trees Pledged',  key: 'treesPledged',  icon: '🌳', color: 'success' },
    { label: 'Nurseries',      key: 'nurseries',     icon: '🌱', color: 'warning' },
    { label: 'Active Pledges', key: 'activePledges', icon: '🤝', color: 'info' },
  ];

  getStat(key: keyof DashboardStats): number | string {
    return this.stats ? this.stats[key] : '—';
  }

  constructor(private adminService: AdminService) {}

  ngOnInit() {
    this.adminService.getStats().subscribe({
      next: data => { this.stats = data; this.loading = false; },
      error: () => { this.error = 'Failed to load stats'; this.loading = false; }
    });

    this.adminService.getRecentActivity().subscribe({
      next: data => this.recentActivity = data,
      error: () => {}
    });
  }
}
