import apiClient from '@/lib/apiClient';
import { CommentsResponse } from '../types';
import { generateMockComments } from './mockData';

export const getCommentsForPost = async (slug: string): Promise<CommentsResponse> => {
  if (process.env.NEXT_PUBLIC_USE_MOCK_DATA === 'true') {
    await new Promise(resolve => setTimeout(resolve, 400));

    return {
      comments: generateMockComments(slug),
    };
  }

  return apiClient
    .get<CommentsResponse>(`/articles/${slug}/comments`)
    .then(res => res.data);
};