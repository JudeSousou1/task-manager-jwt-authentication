// src/app/actions/task.actions.ts

import { createAction, props } from '@ngrx/store';
import { model } from '../models/task.model';

export const loadTasks = createAction('[Task] Load Tasks');
export const loadTasksSuccess = createAction('[Task] Load Tasks Success', props<{ tasks: model[] }>());
export const addTask = createAction('[Task] Add Task', props<{ task: model }>());
export const editTask = createAction('[Task] Update Task', props<{ task: model }>());
export const deleteTask = createAction('[Task] Delete Task', props<{ id: number }>());
