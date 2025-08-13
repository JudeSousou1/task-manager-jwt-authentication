import { Injectable } from '@angular/core';
import { webSocket, WebSocketSubject } from 'rxjs/webSocket'; // Importing necessary functions from rxjs/webSocket
import { Store } from '@ngrx/store';
import { AppState } from '../actions/app.state'; // Importing the AppState interface from state/app.state
import { updateTask } from '../actions/task.actions'; // Importing the updateTask action from state/task.actions

@Injectable({
  providedIn: 'root'
})
export class WebsocketService {
  private socket$: WebSocketSubject<any>; // Private WebSocketSubject to manage the WebSocket connection
  private readonly WS_ENDPOINT = 'ws://localhost:8080'; // Replace with your WebSocket server endpoint

  constructor(private store: Store<AppState>) {
    this.socket$ = webSocket(this.WS_ENDPOINT); // Creating a WebSocketSubject with the provided endpoint

    this.socket$.subscribe(
      msg => {
        // Handling incoming WebSocket messages
        if (msg.type === 'task_update') { // Checking the type of WebSocket message
          this.store.dispatch(updateTask({ task: msg.task })); // Dispatching the updateTask action with the received task
        }
        // Add more message types handling as needed
      },
      err => console.error('WebSocket error:', err), // Handling WebSocket errors
      () => console.log('WebSocket connection closed') // Handling WebSocket connection closing
    );
  }

  // Optional: Method to send messages through WebSocket
  send(message: any) {
    this.socket$.next(message); // Sending a message through the WebSocketSubject
  }

  // Optional: Method to close WebSocket connection
  close() {
    this.socket$.complete(); // Closing the WebSocketSubject
  }
}
