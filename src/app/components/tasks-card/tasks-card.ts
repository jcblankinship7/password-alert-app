import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-tasks-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tasks-card.html',
  styleUrl: './tasks-card.scss',
})
export class TasksCard {
  @Input() tasks: string[] | undefined = [];
  
  get safeTasks(): string[] {
    return this.tasks || [];
  }
}