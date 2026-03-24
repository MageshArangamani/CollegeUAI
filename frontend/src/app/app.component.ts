import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { ChatService } from './chat.service';
import { ChatMessage, ChatResponse } from './chat.types';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  private readonly chatService = inject(ChatService);

  readonly messages = signal<ChatMessage[]>([
    { sender: 'bot', text: 'Hello,' },
  ]);
  readonly input = signal('');
  readonly sending = signal(false);
  readonly error = signal('');

  sendMessage(): void {
    const message = this.input().trim();

    if (!message || this.sending()) {
      return;
    }

    this.messages.update((current: ChatMessage[]) => [...current, { sender: 'user', text: message }]);
    this.input.set('');
    this.error.set('');
    this.sending.set(true);

    this.chatService.sendMessage(message).subscribe({
      next: (response: ChatResponse) => {
        this.messages.update((current: ChatMessage[]) => [...current, { sender: 'bot', text: response.reply }]);
        this.sending.set(false);
      },
      error: () => {
        this.error.set('Unable to reach the API.');
        this.sending.set(false);
      },
    });
  }
}
