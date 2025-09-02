import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import PostDetailView from './PostDetailView';
import { Article } from '../types';


const mockedRouterBack = jest.fn();
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    back: mockedRouterBack,
  }),
}));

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
    render(<PostDetailView article={mockArticle} />);

    const backButton = screen.getByRole('button', { name: /Back to Posts/i });
    fireEvent.click(backButton);

    expect(mockedRouterBack).toHaveBeenCalled();
    expect(mockedRouterBack).toHaveBeenCalledTimes(1); 
  });
});