import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  board: string[] = Array(9).fill('');
  player: 'X' | 'O' = 'X';
  winner: string | null = null;

  makeMove(index: number) {
    if (!this.board[index] && !this.winner) {
      this.board[index] = this.player;
      if (this.checkWinner()) {
        this.winner = this.player;
      } else {
        this.player = this.player === 'X' ? 'O' : 'X';
      }
    }
  }

  checkWinner(): boolean {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
      [0, 4, 8], [2, 4, 6]             // diagonals
    ];
    return lines.some(([a, b, c]) => 
      this.board[a] && this.board[a] === this.board[b] && this.board[a] === this.board[c]
    );
  }

  reset() {
    this.board = Array(9).fill('');
    this.player = 'X';
    this.winner = null;
  }
}
