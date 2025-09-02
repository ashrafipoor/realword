import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PaginatedPostList from './PaginatedPostList';
import { mockPosts } from '../api/mockData';

const mockedRouterPush = jest.fn();
const mockedGetPosts = jest.fn();

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockedRouterPush,
  }),
  useSearchParams: () => ({
    get: () => '1', 
  }),
}));

jest.mock('../api/postService', () => ({
  getPosts: () => mockedGetPosts(),
}));

const initialPosts = mockPosts.articles.slice(0, 9);
const totalCount = mockPosts.articles.length; // 24

describe('PaginatedPostList Component', () => {

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render initial posts and correct pagination', () => {
    render(
      <PaginatedPostList
        initialPosts={initialPosts}
        initialTotalCount={totalCount}
      />
    );

    expect(screen.getByText(initialPosts[0].title)).toBeInTheDocument();


    expect(screen.getByRole('button', { name: /go to page 3/i })).toBeInTheDocument();
  });

  it('should call router.push with the correct page number when pagination is clicked', async () => {
    render(
      <PaginatedPostList
        initialPosts={initialPosts}
        initialTotalCount={totalCount}
      />
    );

    const pageTwoButton = screen.getByRole('button', { name: /go to page 2/i });
    await userEvent.click(pageTwoButton);

    expect(mockedRouterPush).toHaveBeenCalledTimes(1);
    expect(mockedRouterPush).toHaveBeenCalledWith('/posts?page=2');
  });
});