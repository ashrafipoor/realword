import React from 'react';
import { render, screen } from '@testing-library/react';
import PostCard from './PostCard';
import { Article } from '../types';

// 1. Arrange: Create a mock data object for the post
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
    // 2. Act: Render the component with the mock data
    render(<PostCard post={mockPost} />);

    // 3. Assert: Check if the content is displayed on the screen
    // Check for the title
    expect(screen.getByText('This is a Test Title')).toBeInTheDocument();
    
    // Check for the author's username
    expect(screen.getByText('testuser')).toBeInTheDocument();

    // Check for the description
    expect(screen.getByText('This is a test description for the post.')).toBeInTheDocument();

    // Check for one of the tags
    expect(screen.getByText('react')).toBeInTheDocument();
  });
});