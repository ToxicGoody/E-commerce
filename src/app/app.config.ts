import { ApplicationConfig, importProvidersFrom, provideZoneChangeDetection } from '@angular/core';
import { provideRouter} from '@angular/router';
import { ViewproductsComponent } from './viewproducts/viewproducts.component';
import { ViewproductbyidComponent } from './viewproductbyid/viewproductbyid.component';
import { ReactiveFormsModule } from '@angular/forms';




import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { CreateproductComponent } from './createproduct/createproduct.component';
import { UpdateproductComponent } from './updateproduct/updateproduct.component';


export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }), 
    provideHttpClient(),
    importProvidersFrom(ReactiveFormsModule),
    provideRouter([
      { path: '', redirectTo: 'products', pathMatch: 'full' }, // Redirects root path to product
      { path: 'products', component: ViewproductsComponent }, // SHows all products
      { path: 'products/:id', component: ViewproductbyidComponent}, // Shows one product by its id
      { path: 'create-products', component: CreateproductComponent}, // Redirects you to create product page
      { path: 'update-products/:id', component: UpdateproductComponent},
    ]), 
    provideClientHydration(withEventReplay()),
  ]
};
