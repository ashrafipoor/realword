// /src/features/comments/api/mockData.ts
import { Author } from '@/features/posts/types';
import { Comment } from '../types';

const mockAuthors: Omit<Author, 'following'>[] = [
  {
    username: 'sara_reads',
    bio: 'Just a passionate reader and learner.',
    image: 'https://randomuser.me/api/portraits/women/68.jpg',
  },
  {
    username: 'alex_dev',
    bio: 'Web developer.',
    image: 'https://randomuser.me/api/portraits/men/75.jpg',
  },
  {
    username: 'mary_ux',
    bio: 'UX designer.',
    image: 'https://randomuser.me/api/portraits/women/78.jpg',
  },
  {
    username: 'kevin_tech',
    bio: 'Just a tech geek.',
    image: 'https://randomuser.me/api/portraits/men/80.jpg',
  },
];

const mockCommentBodies: string[] = [
  'This was an excellent and informative article. Thanks!',
  'I completely agree with this section. Great point.',
  'Could you please explain more about this topic?',
  'I had a similar experience, and this solution really works.',
  'Thanks for sharing this useful content.',
  'This was great, looking forward to your next articles.',
  'This is exactly what I was looking for.',
];


export const generateMockComments = (slug: string): Comment[] => {
  const comments: Comment[] = [];
  const commentCount = (slug.length % 4) + 2;

  for (let i = 1; i <= commentCount; i++) {
    const authorIndex = (slug.length + i) % mockAuthors.length;
    const bodyIndex = (slug.length * i) % mockCommentBodies.length;
    const date = new Date(Date.now() - i * 1000 * 60 * 60 * 24); 

    comments.push({
      id: i,
      createdAt: date.toISOString(),
      updatedAt: date.toISOString(),
      body: mockCommentBodies[bodyIndex],
      author: {
        ...mockAuthors[authorIndex],
        following: i % 2 === 0,
      },
    });
  }

  return comments;
};