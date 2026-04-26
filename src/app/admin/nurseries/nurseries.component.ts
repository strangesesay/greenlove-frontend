import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-nurseries',
  imports: [CommonModule, FormsModule],
  templateUrl: './nurseries.component.html',
})
export class NurseriesComponent {
  search = '';

  nurseries = [
    { id: 1, name: 'Freetown Green Hub',  location: 'Freetown', trees: 1200, contact: 'hub@greenlove.sl',    active: true },
    { id: 2, name: 'Bo Forest Nursery',   location: 'Bo',       trees: 850,  contact: 'bo@greenlove.sl',     active: true },
    { id: 3, name: 'Kenema Tree Farm',    location: 'Kenema',   trees: 640,  contact: 'kenema@greenlove.sl', active: false },
    { id: 4, name: 'Makeni Seedlings',    location: 'Makeni',   trees: 430,  contact: 'makeni@greenlove.sl', active: true },
  ];

  get filtered() {
    return this.nurseries.filter(n =>
      n.name.toLowerCase().includes(this.search.toLowerCase()) ||
      n.location.toLowerCase().includes(this.search.toLowerCase())
    );
  }
}
