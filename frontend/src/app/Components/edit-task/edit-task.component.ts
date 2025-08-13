import {Component, Injectable, Input} from '@angular/core';
import { CommonModule } from '@angular/common';
import {FormsModule} from "@angular/forms";
import {model} from "../../models/task.model";
import {TaskService} from "../../services/services.component";

@Injectable({
  providedIn: 'root'
})
@Component({
  selector: 'app-edit-task',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-task.component.html',
  styleUrl: './edit-task.component.css'
})
export class EditTaskComponent {

  constructor(private taskService: TaskService) {}

  get tasks(): model[] {
    return this.taskService.getTasks();
  }

  public editTask(idx: number){
    let content = this.tasks[idx].content;
    let result = prompt("Edit The Task", content);
    if (result !== null && result !== ""){
      this.tasks[idx].content = result;
    }
  }

}
