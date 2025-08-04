import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductservicesService } from '../productservices.service';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-updateproduct',
  standalone: true,
  imports: [RouterModule, ReactiveFormsModule, CommonModule],
  templateUrl: './updateproduct.component.html',
  styleUrl: './updateproduct.component.css'
})
export class UpdateproductComponent implements OnInit {

  productForm!: FormGroup; // Holds the structure of the update form
  productId: number = 0; // Stores the ID of the product I want to update
  successMessage = '';
  errorMessage = '';

  constructor (
    private route: ActivatedRoute, // Gets product ID from the route URL
    private fb: FormBuilder, // Used to create the form structure
    private productService: ProductservicesService, // This service handles the API request to update a product
    private router: Router // Router allows navigation back to the products page
  ) {}

  ngOnInit() {
    
     const idParam = Number(this.route.snapshot.paramMap.get('id')); // Reads the product ID from the URL and converts it to a number

     if (!idParam) {
      this.errorMessage = 'No product ID provided in the URL';
      return;
     }

     this.productId = idParam; // Stores the ID so we can use it in the update call

     this.initForm(); // Initialize the form so user can fill in product details

     this.productService.getProductById(this.productId).subscribe({
      next: (product) => {
        this.productForm.patchValue({
          title: product.title,
          price: product.price,
          description: product.description,
          categoryId: product.category?.id || '',
          imageUrl: product.images[0] || ''
        });
      },
      error: () => {
        this.errorMessage = 'Falied To Load Product'
      }
     })
  }

  initForm() {
    this.productForm = this.fb.group({
      title: ['', Validators.required],
      price: [null, [Validators.required, Validators.min(1)]],
      description: ['', Validators.required],
      categoryId: ['', Validators.required],
      imageUrl: ['', Validators.required]
    })
  }


  updateProduct () {
   if (this.productForm.invalid) {
    this.errorMessage = 'Please fill all required fields correctly';
    return;
  }

  const formValue = this.productForm.value

    const payload = {
      title: formValue.title,
      price: formValue.price,
      description: formValue.description,
      categoryId: Number(formValue.categoryId),
      images: [formValue.imageUrl]
    };

      console.log('Payload:', payload);

    this.productService.updateProduct(this.productId,payload).subscribe({
      next: () => {
        this.successMessage = 'Product Updated Successfully';
        setTimeout(() => this.router.navigate(['/products']), 1500);
      },
      error: () => {
        this.errorMessage = 'Failed To Update Products';
      }
    })
  }
  
}
