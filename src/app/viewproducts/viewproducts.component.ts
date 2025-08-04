import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductservicesService} from '../productservices.service';
import {NgIf,NgFor,NgStyle} from '@angular/common';

@Component({
  selector: 'app-viewproducts',
  standalone: true,
  imports: [CommonModule, RouterModule, NgIf, NgFor, NgStyle],
  templateUrl: './viewproducts.component.html',
  styleUrl: './viewproducts.component.css'
})
export class ViewproductsComponent implements OnInit {

  products:any[]= [];  // Stores all the list of products from the API
  loading = true;  // Used to show 'LOADING...' while fethcing data 

  constructor(private productService: ProductservicesService) {}
  // Injects the product service to access API methods

  ngOnInit(): void {
    this.productService.getAllProducts().subscribe({ // Call the getAllProducts() method from the service
      next: (data) => {
        this.products = data; // Store received products into array
        this.loading = false;  // Hide loading message
      },

      error: (err) => {
        console.error('Error loading products:', err);
        this.loading = false; // Stop loading if there's an error
      }
    })
  }

}
