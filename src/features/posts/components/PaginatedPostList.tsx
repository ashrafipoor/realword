'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Article } from '@/features/posts/types';
import PostList from './PostList';
import { getPosts } from '../api/postService';
import { Pagination, Box, CircularProgress, Typography } from '@mui/material';

const PAGE_SIZE = 9;

// کامپوننت دیتای اولیه را به عنوان props می‌پذیرد
interface PaginatedPostListProps {
  initialPosts: Article[];
  initialTotalCount: number;
}

export default function PaginatedPostList({ initialPosts, initialTotalCount }: PaginatedPostListProps) {
  const [posts, setPosts] = useState<Article[]>(initialPosts);
  const [pageCount, setPageCount] = useState(Math.ceil(initialTotalCount / PAGE_SIZE));
  const [isLoading, setIsLoading] = useState(false); // در بارگذاری اولیه loading نداریم
  const [error, setError] = useState<string | null>(null);

  const searchParams = useSearchParams();
  const router = useRouter();
  const currentPage = Number(searchParams.get('page')) || 1;

  useEffect(() => {
    // فقط برای صفحات غیر از صفحه اول دیتا را واکشی می‌کنیم
    if (currentPage > 1) {
      const fetchPosts = async () => {
        setIsLoading(true);
        setError(null);
        try {
          const offset = (currentPage - 1) * PAGE_SIZE;
          const response = await getPosts({ limit: PAGE_SIZE, offset });
          setPosts(response.articles);
          setPageCount(Math.ceil(response.articlesCount / PAGE_SIZE));
        } catch (err) {
          setError('خطا در بارگذاری مقالات.'+err);
        } finally {
          setIsLoading(false);
        }
      };
      fetchPosts();
    } else {
      setPosts(initialPosts);
    }
  }, [currentPage, initialPosts]);

  const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
    router.push(`/posts?page=${value}`);
  };

  return (
    <>
      {isLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 10 }}><CircularProgress /></Box>
      ) : error ? (
        <Typography color="error" align="center" sx={{ my: 10 }}>{error}</Typography>
      ) : (
        <PostList posts={posts} />
      )}
      
      <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
        <Pagination
          count={pageCount}
          page={currentPage}
          onChange={handlePageChange}
          color="primary"
          size="large"
        />
      </Box>
    </>
  );
}