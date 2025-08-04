import { Injectable } from '@angular/core'; // Marks this class as injectable so that it can be used in components
import { HttpClient } from '@angular/common/http'; // Allows me to make HTTP requests (GET,POST)
import { Observable } from 'rxjs'; // Used to work with API responses

@Injectable({
  providedIn: 'root'
})

export class ProductservicesService {
  private readonly API_URL = 'https://api.escuelajs.co/api/v1/products'
   // The base URL for getting products from Platzi Fake API

  constructor(private http: HttpClient) { }
   // Injects HttpClient to make HTTP requests


  getAllProducts(): Observable<any[]> {
    return this.http.get<any[]>(this.API_URL);
  }
  // Sends a Get request to fetch all products from the API
   // Returns a stream of product array from the API


  getProductById(id:number): Observable<any> {
    return this.http.get<any>(`${this.API_URL}/${id}`);
  }
  // Sends a Get request to fetch a single product using its ID

  
    createProduct(productData: any): Observable<any> {
    return this.http.post<any>(this.API_URL, productData);
    }
    // Sends a POST request to create a new product

    getCategories(): Observable<any[]> {
      return this.http.get<any[]>('https://api.escuelajs.co/api/v1/categories');
    }
    // Gets different categories from The Api

    updateProduct(id: number, data: any): Observable<any> {
      return this.http.put(`https://api.escuelajs.co/api/v1/products/${id}`, data);
    }
    // Sends a PUT request to update an existing product by ID


  
}


