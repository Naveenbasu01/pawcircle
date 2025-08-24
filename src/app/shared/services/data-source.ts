import { inject, Injectable } from '@angular/core';
import { GenerateID } from './generate-id';
import { postSt } from '../../store/post/post.state';

@Injectable({
  providedIn: 'root',
})
export class DataSource {
  private generateService = inject(GenerateID);
  author = 'zoodle';
  authorId = 66;
  // construct reply - comment - post

  constructReply(
    commentId: string,
    type: string,
    text: string,
    cmt: any,
    postId: string
  ) {
    const replyId = this.generateService.generateReplyId(cmt);
    const data = {
      commentId: commentId,
      replyId: replyId,
      author: this.author,
      authorId: this.authorId,
      text: text,
      type: type,
    };
    return {
      postId: postId,
      commentId: commentId,
      reply: data,
    };
  }

  constructComment(postId: string, input: string, post: postSt) {
    const commentId = this.generateService.generateCommentId(post);
    const data = {
      comment: input,
      author: this.author,
      commentId: commentId,
      authorId: this.authorId,
      reply: [],
      type: 'comment',
    };
    return {
      postId: postId,
      comment: data,
    };
  }

  constructPost(post: string, image: any, allPost: postSt[]) {
    const postId = this.generateService.generatePostId(allPost);
    const postKey = this.generateService.generatePostKey(post);
    return {
      image: image,
      post: post,
      postId: postId,
      author: this.author,
      authorId: this.authorId,
      postKey: postKey,
      comments: [],
    };
  }
}
