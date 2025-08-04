import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductservicesService } from '../productservices.service';
import { Router, RouterModule } from '@angular/router';
import { NgIf, NgFor } from '@angular/common';


@Component({
  selector: 'app-createproduct',
  standalone: true,
  imports: [NgIf, RouterModule, ReactiveFormsModule, NgFor],
  templateUrl: './createproduct.component.html',
  styleUrl: './createproduct.component.css'
})
export class CreateproductComponent implements OnInit {

  productForm!: FormGroup;
  successMessage = '';
  errorMessage = '';
  categories: any[] = [];

  constructor(
    private fb: FormBuilder, // Used to build the reactive form
    private productService: ProductservicesService,// Injects the product service API
    private router: Router // Used to navigate to another page after success
  ) {

    this.productForm = this.fb.group({ // Creates the form with controls and validations
      title: ['', Validators.required], // Title is required
      price: [null, [Validators.required, Validators.min(1)]], // Price must be at least one
      description: ['', Validators.required], // Description is required
      categoryId: ['', Validators.required], // CategoryId is required
      imageUrl: ['', Validators.required] // ImageUrl is required
    });
  }

  ngOnInit(): void {
    this.productService.getCategories().subscribe({
      next: (res) => {
        this.categories = res;
      },
      error: () => {
        this.errorMessage = 'Failed to load categories'
      }
    })
  }

  createProduct() {

    const formValue = this.productForm.value; // Gets all the form input values

    const payload = { // Formats the data to match what the API expects
      title: formValue.title, // Title from form
      price: formValue.price, // Price from form
      description: formValue.description, // Description from form
      categoryId: Number(formValue.categoryId), // Category from form
      images: [formValue.imageUrl] // Images from form
    };

    this.productService.createProduct(payload).subscribe({ // Call API and subscribe to response
      next: () => {
        this.successMessage = 'Product created  successfully';
        this.errorMessage = '';
        setTimeout(() => this.router.navigate(['/products']), 1500); // Goes back to products after 1.5sec
      },
      error: () => {
        this.errorMessage = 'Failed to create product.';
        this.successMessage = '';
      }
    })
  }

}
