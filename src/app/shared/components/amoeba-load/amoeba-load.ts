import {
  AfterViewInit,
  Component,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
} from '@angular/core';
import { gsap } from 'gsap';
import * as comment from '../../constants/comments';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-amoeba-load',
  imports: [CommonModule],
  templateUrl: './amoeba-load.html',
  styleUrl: './amoeba-load.scss',
})
export class AmoebaLoad implements OnChanges {
  @Input() btnPosition: any;
  @Input() currentType!: keyof typeof comment.topComments;
  constantComments: any[] = [];
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['btnPosition']) {
      if (this.btnPosition) {
        console.log(this.btnPosition);
        this.amoebaTransition();
        this.initialScroll();
      }
      if (this.currentType) {
        this.constantComments = comment.topComments[this.currentType];
      }
    }
  }

  initialScroll() {
    const content = document.querySelector('.content');
    if (content) {
      setTimeout(() => {
        content.scrollTo({ top: 0, behavior: 'smooth' });
      }, 0);
    }
  }

  private amoebaTl: gsap.core.Tween | null = null;
  private amoebaOpen = false;

  amoebaTransition() {
    const loader = document.querySelector('.circle-loader') as HTMLElement;

    const centerX = this.btnPosition.left + this.btnPosition.width / 2;
    const centerY = this.btnPosition.top + this.btnPosition.height / 2;

    if (this.amoebaOpen) {
      this.animateForm('close');
      return;
    }

    gsap.set('.page', { zIndex: 6 });
    gsap.set(loader, {
      x: centerX - 50,
      y: centerY - 50,
      transformOrigin: 'center center',
      scale: 0,
    });

    const maxDist = Math.hypot(window.innerWidth, window.innerHeight) / 50;

    this.amoebaTl = gsap.to(loader, {
      scale: maxDist,
      duration: 1.2,
      ease: 'power4.inOut',
      onComplete: () => {
        this.animateForm('open');
        //complete
      },
    });

    this.amoebaOpen = true;
  }

  animateForm(type: any) {
    const replyInput = document.querySelector('.input-action');
    const gForm = document.querySelector('.g-form');
    const inputs = document.querySelectorAll('.input-box');
    const otherActions = document.querySelectorAll('.input-action');
    let tl = gsap.timeline();
    if (type == 'open') {
      gsap.set(replyInput, { zIndex: 6 });
      tl.set(gForm, { zIndex: 6, opacity: 1 }).fromTo(
        [inputs, otherActions],
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.2, stagger: 0.1, ease: 'power2.out' }
      );
    } else {
      gsap.to([inputs, otherActions], {
        y: 50,
        opacity: 0,
        duration: 0.2,
        stagger: 0.05,
        ease: 'power2.in',
        onComplete: () => {
          gsap.set([gForm, replyInput], { opacity: 0, zIndex: 0 });
          this.amoebaTl?.reverse();
          this.amoebaOpen = false;
          setTimeout(() => {
            gsap.set('.page', { zIndex: -1 });
          }, 1000);
        },
      });
    }
  }
}
