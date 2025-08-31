import { Author } from '@/features/posts/types';

export interface Comment {
  id: number;
  createdAt: string;
  updatedAt: string;
  body: string;
  author: Author;
}

export interface CommentsResponse {
  comments: Comment[];
}