import { Component, OnInit } from '@angular/core';
import { CommonModule} from '@angular/common';
import { RouterModule } from '@angular/router';
import { ActivatedRoute } from '@angular/router'; // Helps me to read the ID from the route
import { ProductservicesService } from '../productservices.service';
import { NgIf, NgFor, NgStyle } from '@angular/common';

@Component({
  selector: 'app-viewproductbyid',
  standalone: true,
  imports: [CommonModule, RouterModule, NgIf, NgFor, NgStyle],
  templateUrl: './viewproductbyid.component.html',
  styleUrl: './viewproductbyid.component.css'
})
export class ViewproductbyidComponent implements OnInit {

  products: any = null;  // Will hold product data
  loading = true;       // Show while loading
  error: string ='';   // Store error message if fetch fails
  

  constructor(
    private route: ActivatedRoute,  // Lets me access the product ID  from the URL
    private productService: ProductservicesService // Gives me access to the method that fetches product by ID
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id')); //Read the product id from the route
    if (!id) {
      this.loading = false;
      return;
    }

    this.productService.getProductById(id).subscribe({
      next: (data) => {
        this.products = data; // Saves the product to displpay it
        this.loading = false;
      },
      error: () => {
        this.error = 'Product not found';
        this.loading = false;
      }
    });
  }
}


