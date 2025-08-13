import {Component, ViewChild, AfterViewInit, Injectable} from '@angular/core';
import {CommonModule, formatDate} from '@angular/common';
import {FormsModule} from "@angular/forms";
import {model} from "../../models/task.model";
import {TaskService} from "../../services/services.component";
import { NgModule } from '@angular/core';
import {EditTaskComponent} from "../edit-task/edit-task.component";
import {TaskDetailComponent} from "../task-detail/task-detail.component";
import {NgbCalendar, NgbDatepicker, NgbDateStruct} from "@ng-bootstrap/ng-bootstrap";
import {HighlightOverdueDirective} from "../../directives/highlight-overdue.directive";

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule, EditTaskComponent, TaskDetailComponent, NgbDatepicker, HighlightOverdueDirective],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent{
  constructor(private taskService: TaskService, private taskEditComponent: EditTaskComponent, private taskDescription: TaskDetailComponent, private calendar: NgbCalendar) {}

  // showDatePicker = false;
  // selectedDate!: Date;
  //
  // onDateSelect(id: number, date: Date) {
  //     this.selectedDate = date;
  //     this.showDatePicker = false; // Hide date picker after selection
  //
  // }
  //
  // formatDate(date: Date): string {
  //   if (!date) return '';
  //
  //   return jsDate.toLocaleDateString(); // Format date as per locale
  // }
  //
  // setDueDateForTask(taskId: number): void {
  //   const taskToUpdate = this.tasks.find(task => task.id === taskId);
  //   if (taskToUpdate && this.selectedDate) {
  //     taskToUpdate.dueDate = this.selectedDate;
  //   }
  // }

  editTask(id: number){
    this.taskEditComponent.editTask(id);

  }

  addDescription(id: number){
    this.taskDescription.addDescription(id);
  }

  get tasks(): model[] {
    return this.taskService.getTasks();
  }

  toggleDone(id: number) {
    this.tasks[id].completed = !this.tasks[id].completed;

  }

  deleteTask(id: number) {
    this.tasks.splice(id, 1);
  }

}
