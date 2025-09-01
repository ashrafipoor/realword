import PaginatedPostList from '@/features/posts/components/PaginatedPostList';
import { getPosts } from '@/features/posts/api/postService';

const PAGE_SIZE = 9;

export default async function PostsPage() {
  const initialData = await getPosts({ limit: PAGE_SIZE, offset: 0 });

  return (
    <div>
      <PaginatedPostList 
        initialPosts={initialData.articles} 
        initialTotalCount={initialData.articlesCount} 
      />
    </div>
  );
}