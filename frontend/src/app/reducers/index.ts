import { ActionReducerMap } from '@ngrx/store';
import { taskReducer, TaskState } from './task.reducer'; // Import your task reducer and state

// Define the root state interface
export interface AppState {
  tasks: TaskState; // Include all state slices here
}

// Define the root reducer map
export const reducers: ActionReducerMap<AppState> = {
  tasks: taskReducer, // Add all reducers here
};

// Export the selectors if needed
export * from './task.reducer'; // Export selectors from task.reducer if any
