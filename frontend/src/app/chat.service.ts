import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ChatRequest, ChatResponse } from './chat.types';

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://127.0.0.1:8000/api/v1/chat';

  sendMessage(message: string): Observable<ChatResponse> {
    const payload: ChatRequest = { message };
    return this.http.post<ChatResponse>(this.apiUrl, payload);
  }
}
