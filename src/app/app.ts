import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class AppComponent {
  displayedMessage = 'Hello World';

  updateMessage(newMessage: string): void {
    this.displayedMessage = newMessage.trim() || 'Hello World';
  }
}

