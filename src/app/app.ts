import { Component, inject } from '@angular/core';
import { ScreenSize } from './shared/services/screen-size';
import JellyCursorDirective from './shared/services/jelly-cursor.directive';
import { TransitionLoader } from './shared/components/transition-loader/transition-loader';
import { Transition } from './shared/services/transition';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [JellyCursorDirective, TransitionLoader, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected title = 'pawcircle';
  deviceCheck = inject(ScreenSize);
  private transitionSt = inject(Transition);

  openMenu(event: any) {
    if (!this.transitionSt.transitionState()) {
      this.transitionSt.start();
      this.changeBtn();
    } else {
      this.transitionSt.stop();
      this.changeBtn();
    }
  }

  changeBtn() {
    const div: any = document.getElementById('clickWrapper');
    if (div.childNodes[0].classList.contains('close')) {
      div.childNodes[0].className = 'menu animate';
    } else {
      div.childNodes[0].className = 'close animate';
    }
  }
}

// @HostListener('window:resize', ['$event'])
// detectScreenSize() {
//   const size = this.deviceCheck.deviceIdentifier();
//   this.screenType = size;
// }
