import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Api } from '../../core/api';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class DashboardComponent implements OnInit {
  stats = {
    totalProducts: 0,
    totalCategories: 0,
    totalSuppliers: 0,
    lowStockProducts: 0
  };

  recentProducts: any[] = [];

  constructor(private api: Api) {}

  ngOnInit() {
    this.loadDashboardData();
  }

  loadDashboardData() {
    // Load products to calculate stats
    this.api.getProducts(0, 100).subscribe({
      next: (response) => {
        this.stats.totalProducts = response.totalElements;
        this.stats.lowStockProducts = response.content.filter(p => p.quantity < 10).length;
        this.recentProducts = response.content.slice(0, 5);
      },
      error: (error) => console.error('Error loading products:', error)
    });

    // Load categories
    this.api.getCategories().subscribe({
      next: (categories) => this.stats.totalCategories = categories.length,
      error: (error) => console.error('Error loading categories:', error)
    });

    // Load suppliers
    this.api.getSuppliers().subscribe({
      next: (suppliers) => this.stats.totalSuppliers = suppliers.length,
      error: (error) => console.error('Error loading suppliers:', error)
    });
  }
}
