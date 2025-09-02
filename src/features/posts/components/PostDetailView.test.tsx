import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import PostDetailView from './PostDetailView';
import { Article } from '../types';

// 1. Mock the next/navigation module
const mockedRouterBack = jest.fn(); // This is our spy function
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    back: mockedRouterBack, // We provide our spy function here
  }),
}));

// Mock data for the article prop
const mockArticle: Article = {
  slug: 'test-article',
  title: 'A Detailed Test Article',
  description: 'This is the description.',
  body: 'This is the main body of the article.',
  tagList: ['testing', 'jest'],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  favorited: false,
  favoritesCount: 10,
  author: {
    username: 'testauthor',
    bio: null,
    image: '',
    following: false,
  },
};

describe('PostDetailView Component', () => {
  it('should call router.back when the back button is clicked', () => {
    // Arrange: Render the component
    render(<PostDetailView article={mockArticle} />);

    // Act: Find the button and simulate a click
    const backButton = screen.getByRole('button', { name: /Back to Posts/i });
    fireEvent.click(backButton);

    // Assert: Check if our mock function was called
    expect(mockedRouterBack).toHaveBeenCalled();
    expect(mockedRouterBack).toHaveBeenCalledTimes(1); // Optional: be more specific
  });
});