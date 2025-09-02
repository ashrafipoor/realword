import PaginatedPostList from '@/features/posts/components/PaginatedPostList';
import { getPosts } from '@/features/posts/api/postService';
import { Suspense } from 'react';
import { Box, CircularProgress } from '@mui/material';

const PAGE_SIZE = 9;

export default async function PostsPage() {
  const initialData = await getPosts({ limit: PAGE_SIZE, offset: 0 });

  return (
    <div>

      <Suspense fallback={
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 10 }}>
          <CircularProgress />
        </Box>
      }>
        <PaginatedPostList
          initialPosts={initialData.articles}
          initialTotalCount={initialData.articlesCount}
        />
      </Suspense>
    </div>
  );
}