import {
  ChangeDetectorRef,
  Component,
  inject,
  Input,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import { gsap } from 'gsap';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { selectPost } from '../../../store/post/post.selector';
import { FormsModule } from '@angular/forms';
import {
  addComment,
  addReply,
  deleteComment,
  deleteReply,
  updateComment,
  updateReply,
} from '../../../store/post/post.actions';
import { DataSource } from '../../services/data-source';
import { Acknowledge } from '../acknowledge/acknowledge';
import { MatDialog } from '@angular/material/dialog';
import { IconService } from '../../services/icon.service';
import { Transition } from '../../services/transition';
@Component({
  selector: 'app-amoeba-load',
  imports: [CommonModule, FormsModule],
  templateUrl: './amoeba-load.html',
  styleUrl: './amoeba-load.scss',
})
export class AmoebaLoad implements OnChanges {
  ourAuthorId = 66;
  @Input() btnPosition: any;
  @Input() currentId!: string;
  private cdr = inject(ChangeDetectorRef);
  private transitionSt = inject(Transition);
  private store = inject(Store);
  private dialog = inject(MatDialog);
  private amoebaTl: gsap.core.Tween | null = null;
  private dataSource = inject(DataSource);
  private amoebaOpen = false;
  private icons = inject(IconService);
  postById: any;
  constantComments: any[] = [];
  inputValue!: string;
  inputAuthor!: string;
  currentType!: string;
  commentId!: string;
  replyId!: string;
  isEdit!: boolean;
  editIcon = this.icons.edit();
  deleteIcon = this.icons.delete();
  cancelIcon = this.icons.cancel();
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['btnPosition']) {
      if (this.btnPosition) {
        this.amoebaTransition();
        this.initialScroll();
      }
      if (this.currentId) {
        this.store.select(selectPost(this.currentId)).subscribe((post) => {
          if (post) {
            this.postById = post;
            this.constantComments = post.comments;
          }
        });
      }
    }
  }
  reFetch() {
    this.store.select(selectPost(this.currentId)).subscribe((post) => {
      if (post) {
        this.postById = post;
        this.constantComments = post.comments;
        this.cdr.detectChanges();
      }
    });
  }

  initialScroll() {
    const content = document.querySelector('.content');
    if (content) {
      setTimeout(() => {
        content.scrollTo({ top: 0, behavior: 'smooth' });
      }, 0);
    }
  }

  // submit comments

  selectReply(selectedValue: string, type: string, commentId?: string) {
    this.inputAuthor = selectedValue;
    this.currentType = type;
    commentId ? (this.commentId = commentId) : '';
  }

  deselectReply() {
    this.inputAuthor = '';
  }

  submitComment() {
    if (this.inputValue.length) {
      this.transitionSt.startDefLoader();
      if (!this.isEdit) {
        if (this.currentType === 'reply') {
          const cmt = this.constantComments.find(
            (comment) => comment.commentId === this.commentId
          );
          const data: any = this.dataSource.constructReply(
            this.commentId,
            this.currentType,
            this.inputValue,
            cmt,
            this.currentId
          );
          this.store.dispatch(addReply(data));
          this.inputValue = '';
          this.inputAuthor = '';
          this.currentType = '';
        } else {
          const data: any = this.dataSource.constructComment(
            this.currentId,
            this.inputValue,
            this.postById
          );
          this.store.dispatch(addComment(data));
          this.inputValue = '';
        }
      } else {
        if (this.currentType == 'reply') {
          this.store.dispatch(
            updateReply({
              postId: this.currentId,
              commentId: this.commentId,
              replyId: this.replyId,
              text: this.inputValue,
            })
          );
        } else {
          this.store.dispatch(
            updateComment({
              postId: this.currentId,
              commentId: this.commentId,
              comment: this.inputValue,
            })
          );
        }
      }
      this.resetAll();
    }
  }

  resetAll() {
    this.inputValue = '';
    this.isEdit = false;
    this.currentType = '';
    this.inputAuthor = '';
  }

  // edit - reply

  editInput(value: string, type: string, commentId: string, replyId?: string) {
    this.inputValue = value;
    this.currentType = type;
    this.commentId = commentId;
    replyId ? (this.replyId = replyId) : '';
    this.isEdit = true;
  }

  // open pop-up for delete

  openPopup(type: string, id: string, rId?: string) {
    const dialog = this.dialog.open(Acknowledge);
    this.resetAll();
    dialog.afterClosed().subscribe((result: boolean) => {
      if (result === true) {
        if (type === 'comment') {
          this.transitionSt.startDefLoader();
          setTimeout(() => {
            this.store.dispatch(
              deleteComment({ postId: this.currentId, commentId: id })
            );
          }, 100);
        } else {
          if (rId) {
            this.transitionSt.startDefLoader();

            setTimeout(() => {
              this.store.dispatch(
                deleteReply({
                  postId: this.currentId,
                  commentId: id,
                  replyId: rId,
                })
              );
            }, 100);
          }
        }
        this.reFetch();
      }
    });
  }

  // amoeba transition

  amoebaTransition() {
    this.resetAll();
    const loader = document.querySelector('.circle-loader') as HTMLElement;

    const centerX = this.btnPosition.left + this.btnPosition.width / 2;
    const centerY = this.btnPosition.top + this.btnPosition.height / 2;

    if (this.amoebaOpen) {
      this.animateForm('close');
      return;
    }

    gsap.set('.page', { zIndex: 6, height: '100dvh' });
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
            gsap.set('.page', { zIndex: -2, height: 0 });
          }, 1000);
        },
      });
    }
  }
}
