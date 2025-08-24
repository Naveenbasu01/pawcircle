import { ChangeDetectorRef, Component, inject } from '@angular/core';
import Observer from 'gsap/Observer';
import SplitText from 'gsap/SplitText';
import { gsap } from 'gsap';
import { Transition } from '../../shared/services/transition';
import { AmoebaLoad } from '../../shared/components/amoeba-load/amoeba-load';
import { IconService } from '../../shared/services/icon.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [AmoebaLoad, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export default class Home {
  private observer?: Observer;
  private transitionSt = inject(Transition);
  private currentIndex = -1;
  private animating = false;
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);
  private sections!: NodeListOf<HTMLElement>;
  private images!: NodeListOf<HTMLElement>;
  private icons = inject(IconService);
  current = 0;
  max = 4;
  currentType: any;
  venueDetails = [
    {
      type: '',
      venue: '',
      author: '',
    },
    {
      type: 'p-1',
      venue: 'Is your pup feeling lonely or low?',
      author: 'Naveen',
    },
    {
      type: 'p-2',
      venue: 'Raw food vs. kibble – what do you feed your pet?',
      author: 'Sanjay',
    },
    {
      type: 'p-3',
      venue: 'How often should I bathe my dog or cat?',
      author: 'Anita',
    },
    {
      type: 'p-4',
      venue: 'Any hacks for best grooming ?',
      author: 'Kiran',
    },
  ];

  sectionsArray = [
    'first section',
    'second section',
    'third section',
    'fourth section',
  ];
  PrevTimeIndex: number = 0;
  private sectionBackgrounds: string[] = [
    '#064232',
    '#3B060A',
    '#644A07',
    '#212121',
  ];

  private outerWrappers: HTMLElement[] = [];
  private innerWrappers: HTMLElement[] = [];

  rsvpPosition: any;

  heartIcon = this.icons.heart();
  shareIcon = this.icons.share();
  profileIcon = this.icons.profile();

  ngAfterViewInit(): void {
    gsap.registerPlugin(Observer);
    this.scrollObserver();
  }

  openMenu(event: any) {
    if (!this.transitionSt.transitionState()) {
      this.transitionSt.start();
    } else {
      this.transitionSt.stop();
    }
  }

  routeToAll() {
    this.transitionSt.start();
    setTimeout(() => {
      this.transitionSt.stop();
      this.observer?.disable();

      this.router.navigate(['all-post']);
    }, 1500);
  }

  scrollObserver() {
    this.sections = document.querySelectorAll('.section');
    this.images = document.querySelectorAll('.bg');

    this.outerWrappers = gsap.utils.toArray('.outer');
    this.innerWrappers = gsap.utils.toArray('.inner');

    gsap.set(this.outerWrappers, { yPercent: 100 });
    gsap.set(this.innerWrappers, { yPercent: -100 });

    this.gotoSection(0, 1);

    this.observer = Observer.create({
      type: 'wheel,touch,pointer',
      wheelSpeed: -1,
      onDown: () =>
        !this.animating && this.gotoSection(this.currentIndex - 1, -1),
      onUp: () => !this.animating && this.gotoSection(this.currentIndex + 1, 1),
      tolerance: 10,
      preventDefault: true,
    });
  }

  private wrap(index: number): number {
    return (index + this.sections.length) % this.sections.length;
  }

  private gotoSection(index: number, direction: number) {
    index = this.wrap(index);
    this.animating = true;
    const count = document.getElementById('count');
    const fromTop = direction === -1;
    const dFactor = fromTop ? -1 : 1;
    // change bg & count
    if (count) {
      count.textContent = (index + 1).toString();
    }
    const color = this.sectionBackgrounds[index] || '#ffffff';
    this.changeCount(dFactor);
    this.changeBg(color);
    const tl = gsap.timeline({
      defaults: { duration: 1.25, ease: 'power1.inOut' },
      onComplete: () => {
        this.animating = false;
      },
    });

    if (this.currentIndex >= 0) {
      gsap.set(this.sections[this.currentIndex], { zIndex: 0 });
      tl.to(this.images[this.currentIndex], { yPercent: -15 * dFactor }).set(
        this.sections[this.currentIndex],
        { autoAlpha: 0 }
      );
    }

    gsap.set(this.sections[index], { autoAlpha: 1, zIndex: 1 });

    tl.fromTo(
      [this.outerWrappers[index], this.innerWrappers[index]],
      {
        yPercent: (i: number) => (i ? -100 * dFactor : 100 * dFactor),
      },
      { yPercent: 0 },
      0
    ).fromTo(
      this.images[index],
      { yPercent: 15 * dFactor },
      { yPercent: 0 },
      0
    );

    this.currentIndex = index;
  }

  changeBg(color: string) {
    gsap.to('.intro', {
      backgroundColor: color,
      duration: 1.25,
      ease: 'power1.inOut',
    });
  }

  changeCount(direction: any) {
    // console.log('current', direction);
    // this.changeText(direction);
    const oldCount = this.current;
    this.PrevTimeIndex = oldCount;
    this.current += direction;
    this.cdr.detectChanges();
    if (this.current < 1) this.current = this.max;
    if (this.current > this.max) this.current = 1;
    if (this.current === oldCount) return;
    this.locationTxt(direction);

    const currentEl: any = document.getElementById('current-count');
    const prevEl: any = document.getElementById('prev-count');
    if (prevEl && currentEl) {
      prevEl.textContent = oldCount;
      currentEl.textContent = this.current;
    }

    gsap.set(prevEl, {
      y: 0,
      opacity: 1,
    });

    gsap.set(currentEl, {
      y: direction === 1 ? 20 : -20,
      opacity: 0,
    });

    const tl = gsap.timeline();

    tl.to(prevEl, {
      y: direction === 1 ? -20 : 20,
      opacity: 0,
      duration: 0.75,
      ease: 'power2.out',
    });

    tl.to(
      currentEl,
      {
        y: 0,
        opacity: 1,
        duration: 0.75,
        ease: 'power2.out',
      },
      '-=0.5'
    );
  }

  locationTxt(direction: any) {
    const names = document.querySelectorAll<HTMLElement>('.name');

    const venue = document.querySelector('.venue-link') as HTMLElement;

    if (venue) {
      gsap.set(venue, { '--underline-scale': 0 });
      venue.textContent = this.venueDetails[this.current].venue;
      this.currentType = this.venueDetails[this.current].type;
      //  'venue :\u00A0' +
    }
    if (names) {
      names.forEach((el) => {
        el.textContent = this.venueDetails[this.current].author;
      });
    }

    let split = SplitText.create('.venue-link', { type: 'lines' });
    const type = direction == 1 ? '10px' : '-20px';

    const tl = gsap.timeline();
    tl.fromTo(
      names,
      { y: 50, autoAlpha: 0 }, // start position
      { y: 0, autoAlpha: 1, duration: 0.5, ease: 'power2.out', stagger: 0.05 }, // animate each .name with a delay
      0.3
    );
    tl.from(split.lines, {
      duration: 0.5,
      y: type,
      autoAlpha: 0,
      stagger: 0.05,
    }).to(
      venue,
      {
        '--underline-scale': 1,
        duration: 0.5,
        ease: 'power2.out',
      },
      0.2
    );
  }

  openRsvp(event: any) {
    const button = document.querySelector('.venue-link') as HTMLElement;
    const closeBtn = document.querySelector('.close-amoeba') as HTMLElement;
    if (!this.transitionSt.amoebaState()) {
      this.observer?.disable();
      this.rsvpPosition = button.getBoundingClientRect();
      this.transitionSt.startAmoeba();
      setTimeout(() => {
        gsap.set(closeBtn, { zIndex: 6, opacity: 1 });
      }, 1500);
    } else {
      this.observer?.enable();
      this.rsvpPosition = closeBtn.getBoundingClientRect();
      this.transitionSt.stopAmoeba();
      setTimeout(() => {
        gsap.set(closeBtn, { zIndex: -1, opacity: 0 });
      }, 1200);
    }
  }
}
