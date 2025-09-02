import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PaginatedPostList from './PaginatedPostList';
import { mockPosts } from '../api/mockData'; // Assuming you have your mock data here

// 1. Mock the Next.js hooks and the service
const mockedRouterPush = jest.fn();
const mockedGetPosts = jest.fn();

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockedRouterPush,
  }),
  useSearchParams: () => ({
    get: () => '1', // Assume we are always on page 1 initially
  }),
}));

jest.mock('../api/postService', () => ({
  getPosts: () => mockedGetPosts(),
}));

// A smaller slice of mock data for the initial render
const initialPosts = mockPosts.articles.slice(0, 9);
const totalCount = mockPosts.articles.length; // 24

describe('PaginatedPostList Component', () => {

  // Reset mocks before each test to ensure isolation
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render initial posts and correct pagination', () => {
    // Arrange: Render the component with initial data
    render(
      <PaginatedPostList
        initialPosts={initialPosts}
        initialTotalCount={totalCount}
      />
    );

    // Assert: Check that the first post's title is visible
    expect(screen.getByText(initialPosts[0].title)).toBeInTheDocument();

    // Assert: Check that the pagination control is rendered
    // With 24 items and a page size of 9, we expect 3 pages (24 / 9 = 2.66 -> 3)
    // We can find the button for the last page
    expect(screen.getByRole('button', { name: /go to page 3/i })).toBeInTheDocument();
  });

  it('should call router.push with the correct page number when pagination is clicked', async () => {
    // Arrange: Render the component
    render(
      <PaginatedPostList
        initialPosts={initialPosts}
        initialTotalCount={totalCount}
      />
    );

    // Act: Find the button for page 2 and click it
    const pageTwoButton = screen.getByRole('button', { name: /go to page 2/i });
    await userEvent.click(pageTwoButton);

    // Assert: Check that the router's push function was called with the correct URL
    expect(mockedRouterPush).toHaveBeenCalledTimes(1);
    expect(mockedRouterPush).toHaveBeenCalledWith('/posts?page=2');
  });
});