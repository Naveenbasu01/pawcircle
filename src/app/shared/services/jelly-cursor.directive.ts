import {
  Directive,
  ElementRef,
  Renderer2,
  OnInit,
  AfterViewInit,
} from '@angular/core';
import gsap from 'gsap';

@Directive({
  selector: '[appJellyCursor]',
})
export default class JellyCursorDirective implements OnInit, AfterViewInit {
  private cursor!: HTMLElement;
  private pos = { x: 0, y: 0 };
  private vel = { x: 0, y: 0 };
  private targetPos = { x: 0, y: 0 };
  private isHoveringClickable = false;
  private isTouchDevice = 'ontouchstart' in window;

  private setX: any;
  private setY: any;
  private setRotation: any;
  private setScaleX: any;
  private setScaleY: any;
  private setOpacity: any;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnInit(): void {
    this.cursor = this.el.nativeElement;

    // Use gsap.quickSetter for optimized property setting
    this.setX = gsap.quickSetter(this.cursor, 'x', 'px');
    this.setY = gsap.quickSetter(this.cursor, 'y', 'px');
    this.setRotation = gsap.quickSetter(this.cursor, 'rotate', 'deg');
    this.setScaleX = gsap.quickSetter(this.cursor, 'scaleX');
    this.setScaleY = gsap.quickSetter(this.cursor, 'scaleY');
    this.setOpacity = gsap.quickSetter(this.cursor, 'opacity');
  }

  ngAfterViewInit(): void {
    if (!this.isTouchDevice) {
      this.animate();
      this.attachGlobalListeners();
    }
  }

  private getScale(diffX: number, diffY: number): number {
    const distance = Math.sqrt(diffX ** 2 + diffY ** 2);
    return Math.min(distance / 100, 0.25);
  }

  private getAngle(diffX: number, diffY: number): number {
    return (Math.atan2(diffY, diffX) * 180) / Math.PI;
  }

  private update(): void {
    const rotation = this.getAngle(this.vel.x, this.vel.y);
    const scale = this.getScale(this.vel.x, this.vel.y);

    this.setX(this.pos.x);
    this.setY(this.pos.y);
    this.setRotation(rotation);

    if (!this.isHoveringClickable) {
      this.setScaleX(1 + scale);
      this.setScaleY(1 - scale);
    }
  }

  private animate(): void {
    const loop = () => {
      const speed = 0.35;
      this.pos.x += (this.targetPos.x - this.pos.x) * speed;
      this.pos.y += (this.targetPos.y - this.pos.y) * speed;
      this.vel.x = this.targetPos.x - this.pos.x;
      this.vel.y = this.targetPos.y - this.pos.y;

      this.update();
      requestAnimationFrame(loop);
    };
    loop();
  }

  private handleCursorHover(isHovering: boolean): void {
    this.isHoveringClickable = isHovering;

    gsap.to(this.cursor, {
      scale: isHovering ? 0.5 : 1,
      duration: 0.3,
      ease: 'power2.out',
    });
  }

  private hideCursor(): void {
    gsap.to(this.cursor, {
      opacity: 0,
      duration: 0.7,
      ease: 'power2.out',
    });
  }

  private showCursor(): void {
    gsap.to(this.cursor, {
      opacity: 1,
      duration: 0.7,
      ease: 'power2.out',
    });
  }

  private attachGlobalListeners(): void {
    // Mouse movement
    window.addEventListener('mousemove', (e) => {
      this.targetPos.x = e.clientX;
      this.targetPos.y = e.clientY;
      this.update();
    });

    // Clickables
    // document.querySelectorAll('a, button , svg').forEach((element) => {
    //   console.log('element', element);

    //   element.addEventListener('mouseenter', () =>
    //     this.handleCursorHover(true)
    //   );
    //   element.addEventListener('mouseleave', () =>
    //     this.handleCursorHover(false)
    //   );
    // });

    document.addEventListener('mouseover', (event: Event) => {
      const target = event.target as HTMLElement;
      if (target.closest('a, button, svg')) {
        this.handleCursorHover(true);
      }
    });

    document.addEventListener('mouseout', (event: Event) => {
      const target = event.target as HTMLElement;
      if (target.closest('a, button, svg')) {
        this.handleCursorHover(false);
      }
    });

    // Viewport leave/enter
    document.addEventListener('mouseleave', () => this.hideCursor());
    document.addEventListener('mouseenter', () => this.showCursor());

    // iFrame support
    document.querySelectorAll('iframe').forEach((iframe) => {
      iframe.addEventListener('mouseenter', () => this.hideCursor());
      iframe.addEventListener('mouseleave', () => this.showCursor());
    });
  }
}
