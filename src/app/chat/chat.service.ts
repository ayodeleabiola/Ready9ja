import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Message } from '../shared/models/message.model';

@Injectable({ providedIn: 'root' })
export class ChatService {
  private messagesSubject = new BehaviorSubject<Message[]>([
    { id: 1, senderId: 1, receiverId: 2, text: 'Hi, is it available?', timestamp: new Date() },
    { id: 2, senderId: 2, receiverId: 1, text: 'Yes, it is 👍', timestamp: new Date() },
  ]);
  messages$ = this.messagesSubject.asObservable();

  sendMessage(senderId: number, receiverId: number, text: string) {
    const m: Message = { id: Date.now(), senderId, receiverId, text, timestamp: new Date() };
    this.messagesSubject.next([...this.messagesSubject.value, m]);
  }
}
