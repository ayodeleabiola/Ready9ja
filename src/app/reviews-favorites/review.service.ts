import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Review } from '../shared/models/review.model';

@Injectable({ providedIn: 'root' })
export class ReviewService {
  private reviewsSubject = new BehaviorSubject<Review[]>([]);
  reviews$ = this.reviewsSubject.asObservable();

  addReview(r: Omit<Review,'id'|'createdAt'>) {
    const review: Review = { ...r, id: Date.now(), createdAt: new Date() };
    this.reviewsSubject.next([...this.reviewsSubject.value, review]);
  }
}
