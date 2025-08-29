import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Api, Supplier } from '../../core/api';

@Component({
  selector: 'app-suppliers',
  imports: [CommonModule, FormsModule],
  templateUrl: './suppliers.html',
  styleUrl: './suppliers.scss'
})
export class SuppliersComponent implements OnInit {
  suppliers: Supplier[] = [];
  currentSupplier: Supplier = { name: '', contact: '' };
  isEditing = false;
  showForm = false;

  constructor(private api: Api) {}

  ngOnInit() {
    this.loadSuppliers();
  }

  loadSuppliers() {
    this.api.getSuppliers().subscribe({
      next: (suppliers) => this.suppliers = suppliers,
      error: (error) => console.error('Error loading suppliers:', error)
    });
  }

  openForm(supplier?: Supplier) {
    if (supplier) {
      this.currentSupplier = { ...supplier };
      this.isEditing = true;
    } else {
      this.currentSupplier = { name: '', contact: '' };
      this.isEditing = false;
    }
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
    this.currentSupplier = { name: '', contact: '' };
    this.isEditing = false;
  }

  saveSupplier() {
    console.log('Saving supplier:', this.currentSupplier);
    
    if (this.isEditing && this.currentSupplier.id) {
      console.log('Updating supplier with ID:', this.currentSupplier.id);
      this.api.updateSupplier(this.currentSupplier.id, this.currentSupplier)
        .subscribe({
          next: (result) => {
            console.log('Supplier updated successfully:', result);
            this.loadSuppliers();
            this.closeForm();
            alert('Supplier updated successfully!');
          },
          error: (error) => {
            console.error('Error updating supplier:', error);
            console.error('Error details:', {
              status: error.status,
              message: error.message,
              error: error.error
            });
            alert('Failed to update supplier. Please check the console for details.');
          }
        });
    } else {
      console.log('Creating new supplier:', this.currentSupplier);
      this.api.createSupplier(this.currentSupplier)
        .subscribe({
          next: (result) => {
            console.log('Supplier created successfully:', result);
            this.loadSuppliers();
            this.closeForm();
            alert('Supplier created successfully!');
          },
          error: (error) => {
            console.error('Error creating supplier:', error);
            console.error('Error details:', {
              status: error.status,
              message: error.message,
              error: error.error
            });
            alert('Failed to create supplier. Please check the console for details.');
          }
        });
    }
  }

  deleteSupplier(id: number) {
    if (confirm('Are you sure you want to delete this supplier?')) {
      console.log('Deleting supplier with ID:', id);
      this.api.deleteSupplier(id)
        .subscribe({
          next: () => {
            console.log('Supplier deleted successfully');
            this.loadSuppliers();
            alert('Supplier deleted successfully!');
          },
          error: (error) => {
            console.error('Error deleting supplier:', error);
            console.error('Delete error details:', {
              status: error.status,
              message: error.message,
              error: error.error
            });
            alert('Failed to delete supplier. Please check the console for details.');
          }
        });
    }
  }
}
