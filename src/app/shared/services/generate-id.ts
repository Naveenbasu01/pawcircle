import { Injectable } from '@angular/core';
import { commentSt, postSt } from '../../store/post/post.state';

@Injectable({
  providedIn: 'root',
})
export class GenerateID {
  generateCommentId(post: postSt): string {
    const prefix = post.postKey || 'activity';
    if (!post.comments || post.comments.length === 0) return `${prefix}-1`;

    // Extract numeric suffixes for this prefix
    const numbers = post.comments.map((c) => {
      const parts = c.commentId.split('-');
      const num = parseInt(parts[1], 10);
      return isNaN(num) ? 0 : num;
    });

    const nextNum = Math.max(...numbers) + 1;
    return `${prefix}-${nextNum}`;
  }
  generateReplyId(comment: commentSt): string {
    if (!comment.reply || comment.reply.length === 0)
      return `${comment.commentId}-r1`;

    const numbers = comment.reply.map((r) => {
      const parts = r.replyId.split('-r');
      const num = parseInt(parts[1], 10);
      return isNaN(num) ? 0 : num;
    });

    const nextNum = Math.max(...numbers) + 1;
    return `${comment.commentId}-r${nextNum}`;
  }

  generatePostId(posts: { postId: string }[]): string {
    if (!posts.length) return 'p-1';

    const lastPostId = `p-${posts.length}`;
    const lastNum = parseInt(lastPostId.split('-')[1], 10);
    return `p-${lastNum + 1}`;
  }

  generatePostKey(post: string): string {
    if (!post) return '';
    return post.trim().split(' ')[0].toLowerCase();
  }
}
