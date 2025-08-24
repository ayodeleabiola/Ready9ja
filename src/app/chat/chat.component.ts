import { Component } from '@angular/core';
import { AuthService } from '../auth/auth.service';
import { ChatService } from './chat.service';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css']
})
// ...existing code...
export class ChatComponent {
  text = '';
  receiverId = 2; // mock other user
  user$: any;
  messages$: any;

  constructor(private chat: ChatService, private auth: AuthService) {
    this.user$ = this.auth.currentUser$;
    this.messages$ = this.chat.messages$;
  }

  send(userId: number) {
    if (!this.text.trim()) return;
    this.chat.sendMessage(userId, this.receiverId, this.text.trim());
    this.text = '';
  }
}
// ...existing code...