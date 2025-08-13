import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap'; // Import NgbModule


import { AppComponent } from './app.component';
import { NewTaskComponent } from './Components/new-task/new-task.component';
import {StoreModule} from "@ngrx/store";
import {taskReducer} from "./reducers"; // Adjust path as per your component location

@NgModule({
  declarations: [

  ],
  imports: [
    BrowserModule,
    FormsModule,
    BrowserAnimationsModule,
    NewTaskComponent,
    AppComponent,
    NgbModule,
    StoreModule.forRoot({ tasks: taskReducer }),
  ],
  providers: [],
  bootstrap: []
})
export class AppModule { }
