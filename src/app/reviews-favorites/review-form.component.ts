import { Component } from '@angular/core';
import { ReviewService } from './review.service';

@Component({
  selector: 'app-review-form',
  templateUrl: './review-form.component.html'
})
export class ReviewFormComponent {
  model = { productId: 1, userId: 1, rating: 5, comment: '' };
  constructor(private rs: ReviewService) {}
  submit(){
    if (!this.model.comment.trim()) return;
    this.rs.addReview(this.model);
    this.model = { productId: 1, userId: 1, rating: 5, comment: '' };
  }
}
