import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Transition {
  readonly transitionState = signal(false);
  readonly amoebaState = signal(false);
  start() {
    this.transitionState.set(true);
  }
  stop() {
    this.transitionState.set(false);
  }

  startAmoeba() {
    this.amoebaState.set(true);
  }
  stopAmoeba() {
    this.amoebaState.set(false);
  }
}
