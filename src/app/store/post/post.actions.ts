import { createAction, props } from '@ngrx/store';
import { postSt, replySt } from './post.state';

// add post

export const addPost = createAction(
  '[Post] Adding Post',
  props<{ post: postSt }>()
);

// update post

export const updatePost = createAction(
  '[Post] Update Post',
  props<{ changes: any; postId: string }>()
);

// delete post

export const deletePost = createAction(
  '[Post] Delete Post',
  props<{ postId: string }>()
);

// add comment

export const addComment = createAction(
  '[Comment] Adding Comment',
  props<{ comment: any; postId: string }>()
);

// update comment

export const updateComment = createAction(
  '[Post] Update Comment',
  props<{ postId: string; commentId: string; comment: string }>()
);

// delete comment

export const deleteComment = createAction(
  '[Post] Delete Comment',
  props<{ postId: string; commentId: string }>()
);

// add reply

export const addReply = createAction(
  '[Post] Add Reply',
  props<{ postId: string; commentId: string; reply: replySt }>()
);

// update reply

export const updateReply = createAction(
  '[Post] Update Reply',
  props<{ postId: string; commentId: string; replyId: string; text: string }>()
);

// delete reply

export const deleteReply = createAction(
  '[Post] Delete Reply',
  props<{ postId: string; commentId: string; replyId: string }>()
);
