import { Component } from '@angular/core';
import { ReviewService } from './review.service';

@Component({
  selector: 'app-review-list',
  templateUrl: './review-list.component.html'
})
export class ReviewListComponent {
  reviews$: typeof this.rs.reviews$;
  constructor(private rs: ReviewService) {
    this.reviews$ = this.rs.reviews$;
  }
}
