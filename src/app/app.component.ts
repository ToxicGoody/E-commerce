import { Component } from '@angular/core';
import { NavbarComponent } from './navbar/navbar.component';
import { ViewproductsComponent } from './viewproducts/viewproducts.component';
import { ViewproductbyidComponent } from './viewproductbyid/viewproductbyid.component';
import { RouterModule } from '@angular/router';



@Component({
  selector: 'app-root',
  imports: [NavbarComponent, ViewproductsComponent, ViewproductbyidComponent, RouterModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'e-commerce';
}
