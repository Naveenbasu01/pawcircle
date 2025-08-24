import { createReducer, on } from '@ngrx/store';
import * as pcAction from './post.actions';
import { postSt } from './post.state';
import { localPosts } from '../../shared/constants/post';

export interface dataSt {
  posts: postSt[];
  loading: boolean;
  error: null;
}

export const dataInitialState: dataSt = {
  posts: [...localPosts.posts],
  loading: false,
  error: null,
};

export const postReducer = createReducer(
  dataInitialState,

  // Add Post

  on(pcAction.addPost, (state, { post }) => ({
    ...state,
    posts: [post, ...state.posts],
    loading: false,
    error: null,
  })),

  // Update Post

  on(pcAction.updatePost, (state, { postId, changes }) => ({
    ...state,
    posts: state.posts.map((post) =>
      post.postId === postId ? { ...post, ...changes } : post
    ),
  })),

  //  Delete Post
  on(pcAction.deletePost, (state, { postId }) => ({
    ...state,
    posts: state.posts.filter((post) => post.postId !== postId),
  })),

  //  Add Comment
  on(pcAction.addComment, (state, { postId, comment }) => ({
    ...state,
    posts: state.posts.map((post) =>
      post.postId === postId
        ? { ...post, comments: [comment, ...post.comments] }
        : post
    ),
  })),

  // Update Comment
  on(pcAction.updateComment, (state, { postId, commentId, comment }) => ({
    ...state,
    posts: state.posts.map((post) =>
      post.postId === postId
        ? {
            ...post,
            comments: post.comments.map((c) =>
              c.commentId === commentId ? { ...c, comment } : c
            ),
          }
        : post
    ),
  })),

  //  Delete Comment
  on(pcAction.deleteComment, (state, { postId, commentId }) => ({
    ...state,
    posts: state.posts.map((post) =>
      post.postId === postId
        ? {
            ...post,
            comments: post.comments.filter((c) => c.commentId !== commentId),
          }
        : post
    ),
  })),

  //  Add Reply
  on(pcAction.addReply, (state, { postId, commentId, reply }) => ({
    ...state,
    posts: state.posts.map((post) =>
      post.postId === postId
        ? {
            ...post,
            comments: post.comments.map((c) =>
              c.commentId === commentId
                ? { ...c, reply: [reply, ...c.reply] }
                : c
            ),
          }
        : post
    ),
  })),

  //  Update Reply
  on(pcAction.updateReply, (state, { postId, commentId, replyId, text }) => ({
    ...state,
    posts: state.posts.map((post) =>
      post.postId === postId
        ? {
            ...post,
            comments: post.comments.map((c) =>
              c.commentId === commentId
                ? {
                    ...c,
                    reply: c.reply.map((r) =>
                      r.replyId === replyId ? { ...r, text } : r
                    ),
                  }
                : c
            ),
          }
        : post
    ),
  })),

  // Delete Reply
  on(pcAction.deleteReply, (state, { postId, commentId, replyId }) => ({
    ...state,
    posts: state.posts.map((post) =>
      post.postId === postId
        ? {
            ...post,
            comments: post.comments.map((c) =>
              c.commentId === commentId
                ? {
                    ...c,
                    reply: c.reply.filter((r) => r.replyId !== replyId),
                  }
                : c
            ),
          }
        : post
    ),
  }))
);
