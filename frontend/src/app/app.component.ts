import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {HeaderComponent} from "./Components/header/header.component";
import {NewTaskComponent} from "./Components/new-task/new-task.component";
import {TaskListComponent} from "./Components/task-list/task-list.component";
import {EditTaskComponent} from "./Components/edit-task/edit-task.component";
// import {TaskDetailComponent} from "./Components/task-detail/task-detail.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, NewTaskComponent, TaskListComponent, EditTaskComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'task-manager-app';
}
