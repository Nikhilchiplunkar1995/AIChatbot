import {
  Component,
  ChangeDetectionStrategy,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';

import { ChatService } from '../../chat.service';

import { marked } from 'marked';
import DOMPurify from 'dompurify';

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './chatbot.html',
  styleUrls: ['./chatbot.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Chatbot {

  chatForm: FormGroup;

  messages: { role: string; content: string }[] = [];

  constructor(
    private fb: FormBuilder,
    private chatService: ChatService,
    private cdr: ChangeDetectorRef
  ) {

    this.chatForm = this.fb.group({
      message: ['', [Validators.required]]
    });

  }

  getFormattedMessage(content: string): string {
    return DOMPurify.sanitize(marked.parse(content) as string);
  }

  sendMessage(): void {

    if (this.chatForm.invalid) {
      return;
    }

    let message = this.chatForm.value.message.trim();

    if (!message) {
      return;
    }

    this.messages.push({
      role: 'user',
      content: message
    });

    this.cdr.detectChanges();

    this.chatForm.reset();

    this.chatService.sendMessage(this.messages).subscribe({

      next: (res: any) => {
        this.messages.push({
          role: 'assistant',
          content: res.reply
        });

        this.cdr.detectChanges();
      },

      error: (err) => {
        this.messages.push({
          role: 'assistant',
          content: err.error?.error || 'Something went wrong.'
        });

        this.cdr.detectChanges();
      }

    });

  }

}