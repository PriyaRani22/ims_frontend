import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Api, Product, Category, Supplier, PageResponse } from '../../core/api';

@Component({
  selector: 'app-products',
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.scss'
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];
  suppliers: Supplier[] = [];
  
  currentProduct: Product = { name: '', quantity: 0, price: 0 };
  isEditing = false;
  searchTerm = '';
  
  showForm = false;
  totalElements = 0;
  currentPage = 0;
  pageSize = 10;
  
  Math = Math;

  constructor(private api: Api) {}

  ngOnInit() {
    this.loadProducts();
    this.loadCategories();
    this.loadSuppliers();
  }

  loadProducts() {
    this.api.getProducts(this.currentPage, this.pageSize, this.searchTerm)
      .subscribe({
        next: (response: PageResponse<Product>) => {
          this.products = response.content;
          this.totalElements = response.totalElements;
        },
        error: (error) => console.error('Error loading products:', error)
      });
  }

  loadCategories() {
    this.api.getCategories().subscribe({
      next: (categories) => this.categories = categories,
      error: (error) => console.error('Error loading categories:', error)
    });
  }

  loadSuppliers() {
    this.api.getSuppliers().subscribe({
      next: (suppliers) => this.suppliers = suppliers,
      error: (error) => console.error('Error loading suppliers:', error)
    });
  }

  onSearch() {
    this.currentPage = 0;
    this.loadProducts();
  }

  openForm(product?: Product) {
    if (product) {
      this.currentProduct = { ...product };
      this.isEditing = true;
    } else {
      this.currentProduct = { name: '', quantity: 0, price: 0 };
      this.isEditing = false;
    }
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
    this.currentProduct = { name: '', quantity: 0, price: 0 };
    this.isEditing = false;
  }

  saveProduct() {
    console.log('Saving product:', this.currentProduct);
    
    if (this.isEditing && this.currentProduct.id) {
      console.log('Updating product with ID:', this.currentProduct.id);
      this.api.updateProduct(this.currentProduct.id, this.currentProduct)
        .subscribe({
          next: (result) => {
            console.log('Product updated successfully:', result);
            this.loadProducts();
            this.closeForm();
          },
          error: (error) => {
            console.error('Error updating product:', error);
            alert('Failed to update product. Please check the console for details.');
          }
        });
    } else {
      console.log('Creating new product:', this.currentProduct);
      this.api.createProduct(this.currentProduct)
        .subscribe({
          next: (result) => {
            console.log('Product created successfully:', result);
            this.loadProducts();
            this.closeForm();
          },
          error: (error) => {
            console.error('Error creating product:', error);
            console.error('Error details:', {
              status: error.status,
              message: error.message,
              error: error.error
            });
            alert('Failed to create product. Please check the console for details.');
          }
        });
    }
  }

  deleteProduct(id: number) {
    if (confirm('Are you sure you want to delete this product?')) {
      console.log('Deleting product with ID:', id);
      this.api.deleteProduct(id)
        .subscribe({
          next: () => {
            console.log('Product deleted successfully');
            this.loadProducts();
          },
          error: (error) => {
            console.error('Error deleting product:', error);
            console.error('Delete error details:', {
              status: error.status,
              message: error.message,
              error: error.error
            });
            alert('Failed to delete product. Please check the console for details.');
          }
        });
    }
  }

  getCategoryName(categoryId?: number): string {
    if (!categoryId) return 'No Category';
    const category = this.categories.find(c => c.id === categoryId);
    return category ? category.name : 'Unknown Category';
  }

  getSupplierName(supplierId?: number): string {
    if (!supplierId) return 'No Supplier';
    const supplier = this.suppliers.find(s => s.id === supplierId);
    return supplier ? supplier.name : 'Unknown Supplier';
  }

  nextPage() {
    if ((this.currentPage + 1) * this.pageSize < this.totalElements) {
      this.currentPage++;
      this.loadProducts();
    }
  }

  prevPage() {
    if (this.currentPage > 0) {
      this.currentPage--;
      this.loadProducts();
    }
  }
}
