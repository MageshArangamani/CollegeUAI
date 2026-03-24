export interface ChatRequest {
  message: string;
}

export interface ChatResponse {
  reply: string;
}

export interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
}
