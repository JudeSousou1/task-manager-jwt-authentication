// task.service.ts
import { Injectable } from '@angular/core';
import { model } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasks: model[] = [];

  constructor() {}

  getTasks(): model[] {
    return this.tasks;
  }

  addTask(task: model): void {
    this.tasks.push(task);
  }

}
