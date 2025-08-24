import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  inject,
} from '@angular/core';
import Observer from 'gsap/Observer';
import { gsap } from 'gsap';
import { Router } from '@angular/router';
import { Transition } from '../../shared/services/transition';
import { IconService } from '../../shared/services/icon.service';
import { Store } from '@ngrx/store';
import { selectAllPost } from '../../store/post/post.selector';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataSource } from '../../shared/services/data-source';
import { addPost, deletePost, updatePost } from '../../store/post/post.actions';
import { Acknowledge } from '../../shared/components/acknowledge/acknowledge';
import { MatDialog } from '@angular/material/dialog';
import { postSt } from '../../store/post/post.state';
import { AmoebaLoad } from '../../shared/components/amoeba-load/amoeba-load';

@Component({
  selector: 'app-all-posts',
  imports: [CommonModule, FormsModule, AmoebaLoad],
  templateUrl: './all-posts.html',
  styleUrl: './all-posts.scss',
})
export default class AllPosts implements AfterViewInit {
  private router = inject(Router);
  private transitionSt = inject(Transition);
  private icons = inject(IconService);
  private store = inject(Store);
  private cdr = inject(ChangeDetectorRef);
  private dataSource = inject(DataSource);
  private dialog = inject(MatDialog);
  private observer?: Observer;
  previewUrl: string | ArrayBuffer | null = null;
  currentType!: string;
  allPost: any[] = [];
  inputValue!: string;
  isEdit!: boolean;
  isSelectedId!: string;
  isSelectedPost: any;
  rsvpPosition: any;
  imageIcon = this.icons.image();
  sendIcon = this.icons.send();
  profileIcon = this.icons.profile();
  heartIcon = this.icons.heart();
  shareIcon = this.icons.share();
  commentIcon = this.icons.comment();
  editIcon = this.icons.editWhite();
  deleteIcon = this.icons.deleteWhite();
  cancelIcon = this.icons.cancel();

  ngAfterViewInit(): void {
    gsap.registerPlugin(Observer);
    this.loadPosts();
  }

  // load post

  loadPosts() {
    this.store.select(selectAllPost).subscribe((posts) => {
      if (posts) {
        this.allPost = posts;
        console.log(this.allPost);

        this.cdr.detectChanges();
      }
    });
  }

  // navigate

  navigateToHome() {
    this.resetAll();
    this.transitionSt.start();
    setTimeout(() => {
      this.transitionSt.stop();
      setTimeout(() => {
        this.router.navigate(['']);
      }, 500);
    }, 1500);
  }

  // open comments

  openRsvp(event: any, postId?: any) {
    this.currentType = postId;
    const button = document.querySelector('.home-nav') as HTMLElement;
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

  // input functions

  onFileSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.previewUrl = reader.result as string;
        this.cdr.detectChanges();
      };
      reader.readAsDataURL(file);
    }
  }

  // reset all

  resetAll() {
    this.inputValue = '';
    this.previewUrl = '';
    (this.isSelectedPost = null),
      (this.isEdit = false),
      (this.isSelectedId = '');
  }

  // remove image

  removeImg() {
    this.previewUrl = '';
  }

  // submit post

  submitPost() {
    if (this.inputValue.length) {
      this.transitionSt.startDefLoader();
      if (this.isEdit) {
        if (
          this.isSelectedPost.post != this.inputValue ||
          this.isSelectedPost.image != this.previewUrl
        ) {
          const changes = {
            post: this.inputValue,
            image: this.previewUrl,
          };
          this.store.dispatch(
            updatePost({ changes, postId: this.isSelectedId })
          );
        }
      } else {
        const data = this.dataSource.constructPost(
          this.inputValue,
          this.previewUrl,
          this.allPost
        );
        this.store.dispatch(addPost({ post: data }));
      }
    }

    this.resetAll();
  }

  // edit post

  editPost(post: postSt) {
    this.isEdit = true;
    this.isSelectedId = post.postId;
    this.isSelectedPost = post;
    this.inputValue = post.post;
    this.previewUrl = post.image;
  }

  // delete post

  deletePost(postId: string) {
    const dialog = this.dialog.open(Acknowledge);
    this.resetAll();
    dialog.afterClosed().subscribe((result: boolean) => {
      if (result === true) {
        this.transitionSt.startDefLoader();

        setTimeout(() => {
          this.store.dispatch(deletePost({ postId }));
        }, 100);
      }
    });
  }
}
