import {Component, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import {FormsModule} from "@angular/forms";
import {model} from "../../models/task.model";
import {TaskService} from "../../services/services.component";
import {AutoFocusDirective} from "../../directives/auto-focus.directive";
import {HighlightOverdueDirective} from "../../directives/highlight-overdue.directive";


@Component({
  selector: 'app-new-task',
  standalone: true,
  imports: [CommonModule, FormsModule, AutoFocusDirective, HighlightOverdueDirective],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css'
})
export class NewTaskComponent {
  inputTodo: string = '';
  dueDate!: Date;

  constructor(private taskService: TaskService) {
  }

  addTodo() {
    if (this.inputTodo.trim() !== '') {
      const newTask: model = {
        id: this.taskService.getTasks().length + 1,
        content: this.inputTodo,
        completed: false,
        dueDate: this.dueDate,
        description: ''
      };
      this.taskService.addTask(newTask);
      this.inputTodo = '';
    }
  }


}

  // toggleDone(id: number) {
  //   this.todos.map((v, i) => {
  //     if (i == id) v.completed = !v.completed;
  //     return v;
  //   })
  // }
  //
  // deleteTodo(id: number){
  //   this.todos = this.todos.filter((v,i) => i !== id);
  // }

//}
