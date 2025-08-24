import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CommonModule, DecimalPipe, DatePipe } from '@angular/common';
// app.module.ts
import { ReviewListComponent } from './reviews/review-list.component';

@NgModule({
  imports: [
    BrowserModule,
    ReviewListComponent,  // <--- import standalone components here
    // other imports...
  ],
  bootstrap: [AppComponent]
})



// Angular Material
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';

// Components
import { AppComponent } from './app.component';
import { ProductCardComponent } from './marketplace/product-card.component';
import { SearchComponent } from './marketplace/search.component';
import { FavoritesComponent } from './reviews-favorites/favorites.component';
import { ReviewFormComponent } from './reviews-favorites/review-form.component';
import { ReviewListComponent } from './reviews-favorites/review-list.component';

@NgModule({
  declarations: [
    AppComponent,

    ProductCardComponent,
    SearchComponent,
    FavoritesComponent,
    ReviewFormComponent,
    ReviewListComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule,
    CommonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatListModule,
    MatMenuModule
  ],
  providers: [DecimalPipe, DatePipe],
  bootstrap: [AppComponent]
})
export class AppModule { }
