import { createReducer, on } from '@ngrx/store';
import { model } from '../models/task.model';
import * as TaskActions from '../actions/task.actions';

export interface TaskState {
  tasks: model[];
  loading: boolean;
  error: string | null;
}

const initialState: TaskState = {
  tasks: [],
  loading: false,
  error: null
};

export const taskReducer = createReducer(
  initialState,
  on(TaskActions.loadTasks, state => ({
    ...state,
    loading: true,
    error: null
  })),
  on(TaskActions.loadTasksSuccess, (state, { tasks }) => ({
    ...state,
    tasks: tasks,
    loading: false,
    error: null
  })),
  on(TaskActions.addTask, (state, { task }) => ({
    ...state,
    tasks: [...state.tasks, task],
    error: null
  })),
  on(TaskActions.editTask, (state, { task }) => ({
    ...state,
    tasks: state.tasks.map(t => t.id === task.id ? { ...t, ...task } : t),
    error: null
  })),
  on(TaskActions.deleteTask, (state, { id }) => ({
    ...state,
    tasks: state.tasks.filter(t => t.id !== id),
    error: null
  })),
);
