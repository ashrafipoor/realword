import React from 'react';
import { render, screen } from '@testing-library/react';
import PostCard from './PostCard';
import { Article } from '../types';

const mockPost: Article = {
  slug: 'test-post-slug',
  title: 'This is a Test Title',
  description: 'This is a test description for the post.',
  tagList: ['react', 'testing'],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  favorited: false,
  favoritesCount: 42,
  author: {
    username: 'testuser',
    bio: 'A test user bio.',
    image: 'https://i.stack.imgur.com/xHWG8.jpg',
    following: false,
  },
};

describe('PostCard Component', () => {
  it('should render the post title, author, and description correctly', () => {
    render(<PostCard post={mockPost} />);

    expect(screen.getByText('This is a Test Title')).toBeInTheDocument();
    
    expect(screen.getByText('testuser')).toBeInTheDocument();

    expect(screen.getByText('This is a test description for the post.')).toBeInTheDocument();

    expect(screen.getByText('react')).toBeInTheDocument();
  });
});