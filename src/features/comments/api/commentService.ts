import apiClient from '@/lib/apiClient';
import { CommentsResponse } from '../types'; 



export const getCommentsForPost = (slug: string): Promise<CommentsResponse> => {
  return apiClient
    .get<CommentsResponse>(`/articles/${slug}/comments`)
    .then(res => res.data);
};