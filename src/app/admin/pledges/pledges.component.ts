import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminService, AdminPledge } from '../admin.service';

@Component({
  selector: 'app-pledges',
  imports: [CommonModule, FormsModule],
  templateUrl: './pledges.component.html',
})
export class PledgesComponent implements OnInit {
  search = '';
  pledges: AdminPledge[] = [];
  loading = true;
  error = '';

  statusColor: Record<string, string> = {
    Confirmed: 'success',
    Pending:   'warning',
    Cancelled: 'danger',
  };

  constructor(private adminService: AdminService) {}

  ngOnInit() {
    this.adminService.getPledges().subscribe({
      next: data => { this.pledges = data; this.loading = false; },
      error: () => { this.error = 'Failed to load pledges'; this.loading = false; }
    });
  }

  get filtered() {
    return this.pledges.filter(p =>
      p.user.toLowerCase().includes(this.search.toLowerCase()) ||
      p.tree.toLowerCase().includes(this.search.toLowerCase())
    );
  }
}
