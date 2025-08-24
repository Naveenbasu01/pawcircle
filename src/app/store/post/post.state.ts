export interface postSt {
  image: any;
  post: string;
  postId: string;
  author: string;
  authorId: number;
  postKey: string;
  comments: commentSt[];
}

export interface commentSt {
  comment: string;
  author: string;
  commentId: string;
  authorId: number;
  reply: replySt[];
  type: string;
}
export interface replySt {
  commentId: string;
  replyId: string;
  author: string;
  authorId: number;
  text: string;
  type: string;
}
