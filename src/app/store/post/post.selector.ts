import { createFeatureSelector, createSelector } from '@ngrx/store';
import { dataSt } from './post.reducer';

export const selectData = createFeatureSelector<dataSt>('post');

export const selectPost = (postId: string) =>
  createSelector(
    selectData,
    (state: dataSt) =>
      state.posts.find((post) => post.postId === postId) || null
  );

export const selectAllPost = createSelector(selectData, (state) => state.posts);
