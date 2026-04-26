import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminService, AdminTree } from '../admin.service';

@Component({
  selector: 'app-trees',
  imports: [CommonModule, FormsModule],
  templateUrl: './trees.component.html',
})
export class TreesComponent implements OnInit {
  search = '';
  trees: AdminTree[] = [];
  loading = true;
  error = '';

  constructor(private adminService: AdminService) {}

  ngOnInit() {
    this.adminService.getTrees().subscribe({
      next: data => { this.trees = data; this.loading = false; },
      error: () => { this.error = 'Failed to load trees'; this.loading = false; }
    });
  }

  get filtered() {
    return this.trees.filter(t =>
      t.name.toLowerCase().includes(this.search.toLowerCase()) ||
      t.location.toLowerCase().includes(this.search.toLowerCase())
    );
  }
}
