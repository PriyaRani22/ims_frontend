import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Api, Category } from '../../core/api';

@Component({
  selector: 'app-categories',
  imports: [CommonModule, FormsModule],
  templateUrl: './categories.html',
  styleUrl: './categories.scss'
})
export class CategoriesComponent implements OnInit {
  categories: Category[] = [];
  currentCategory: Category = { name: '' };
  isEditing = false;
  showForm = false;

  constructor(private api: Api) {}

  ngOnInit() {
    this.loadCategories();
  }

  loadCategories() {
    this.api.getCategories().subscribe({
      next: (categories) => this.categories = categories,
      error: (error) => console.error('Error loading categories:', error)
    });
  }

  openForm(category?: Category) {
    if (category) {
      this.currentCategory = { ...category };
      this.isEditing = true;
    } else {
      this.currentCategory = { name: '' };
      this.isEditing = false;
    }
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
    this.currentCategory = { name: '' };
    this.isEditing = false;
  }

  saveCategory() {
    console.log('Saving category:', this.currentCategory);
    
    if (this.isEditing && this.currentCategory.id) {
      console.log('Updating category with ID:', this.currentCategory.id);
      this.api.updateCategory(this.currentCategory.id, this.currentCategory)
        .subscribe({
          next: (result) => {
            console.log('Category updated successfully:', result);
            this.loadCategories();
            this.closeForm();
            alert('Category updated successfully!');
          },
          error: (error) => {
            console.error('Error updating category:', error);
            console.error('Error details:', {
              status: error.status,
              message: error.message,
              error: error.error
            });
            alert('Failed to update category. Please check the console for details.');
          }
        });
    } else {
      console.log('Creating new category:', this.currentCategory);
      this.api.createCategory(this.currentCategory)
        .subscribe({
          next: (result) => {
            console.log('Category created successfully:', result);
            this.loadCategories();
            this.closeForm();
            alert('Category created successfully!');
          },
          error: (error) => {
            console.error('Error creating category:', error);
            console.error('Error details:', {
              status: error.status,
              message: error.message,
              error: error.error
            });
            alert('Failed to create category. Please check the console for details.');
          }
        });
    }
  }

  deleteCategory(id: number) {
    if (confirm('Are you sure you want to delete this category?')) {
      console.log('Deleting category with ID:', id);
      this.api.deleteCategory(id)
        .subscribe({
          next: () => {
            console.log('Category deleted successfully');
            this.loadCategories();
            alert('Category deleted successfully!');
          },
          error: (error) => {
            console.error('Error deleting category:', error);
            console.error('Delete error details:', {
              status: error.status,
              message: error.message,
              error: error.error
            });
            alert('Failed to delete category. Please check the console for details.');
          }
        });
    }
  }
}
