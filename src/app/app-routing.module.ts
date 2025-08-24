import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './auth/login.component';
import { SearchComponent } from './marketplace/search.component';
import { ProductListComponent } from './products/product-list.component';
import { DashboardComponent } from './admin-dashboard/dashboard.component';
import { OrderListComponent } from './orders/order-list.component';
import { ChatComponent } from './chat/chat.component';
import { FavoritesComponent } from './reviews-favorites/favorites.component';
import { ReviewListComponent } from './reviews-favorites/review-list.component';
import { ReviewFormComponent } from './reviews-favorites/review-form.component';
import { AuthGuard } from './auth/auth.guard';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'marketplace', component: SearchComponent, canActivate: [AuthGuard] },
  { path: 'products', component: ProductListComponent, canActivate: [AuthGuard] },
  { path: 'orders', component: OrderListComponent, canActivate: [AuthGuard] },
  { path: 'chat', component: ChatComponent, canActivate: [AuthGuard] },
  { path: 'favorites', component: FavoritesComponent, canActivate: [AuthGuard] },
  { path: 'reviews', component: ReviewListComponent, canActivate: [AuthGuard] },
  { path: 'review/new', component: ReviewFormComponent, canActivate: [AuthGuard] },
  { path: 'admin', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
