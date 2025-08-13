import {Component, Input, Output, EventEmitter, Injectable} from '@angular/core';
import {FormsModule} from "@angular/forms";
import {TaskService} from "../../services/services.component";
import {model} from "../../models/task.model";

@Injectable({
  providedIn: 'root'
  }
)
@Component({
  selector: 'app-task-detail',
  templateUrl: './task-detail.component.html',
  standalone: true,
  imports: [
    FormsModule
  ],
  styleUrls: ['./task-detail.component.css']
})
export class TaskDetailComponent {


  constructor(private taskService: TaskService) {}

  get tasks(): model[] {
    return this.taskService.getTasks();
  }

  public addDescription(idx: number){
    let content = this.tasks[idx].content;
    let result = prompt("Add Description", content);
    if (result !== null && result !== ""){
      this.tasks[idx].description = result;
    }
  }


}
