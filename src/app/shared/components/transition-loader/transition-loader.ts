import { Component, effect, inject } from '@angular/core';
import { gsap } from 'gsap/gsap-core';
import { Transition } from '../../services/transition';
@Component({
  selector: 'app-transition-loader',
  imports: [],
  templateUrl: './transition-loader.html',
  styleUrl: './transition-loader.scss',
})
export class TransitionLoader {
  transitionSt = inject(Transition);
  constructor() {
    effect(() => {
      const state = this.transitionSt.transitionState();
      // console.log('Transition state changed to:', state);
      this.pageTransition();
    });
  }

  pageTransition() {
    let tl = gsap.timeline();
    if (this.transitionSt.transitionState()) {
      tl.to('ul.transition li', {
        scaleX: 1,
        transformOrigin: 'right',
        duration: 1.5,
        ease: 'power4.inOut',
        stagger: 0.1,
      });
    } else {
      tl.to('ul.transition li', {
        scaleX: 0,
        transformOrigin: 'right',
        duration: 1.5,
        ease: 'power4.inOut',
        stagger: 0.1,
      });
    }
  }
}
