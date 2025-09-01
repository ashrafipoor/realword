import { getArticleBySlug } from '@/features/posts/api/postService';
import { getCommentsForPost } from '@/features/comments/api/commentService';
import PostDetailView from '@/features/posts/components/PostDetailView';
import CommentList from '@/features/comments/components/CommentList';
import { Container, Divider } from '@mui/material';

interface PostPageProps {
  params: {
    slug: string;
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = params;

  const [articleData, commentsData] = await Promise.all([
    getArticleBySlug(slug),
    getCommentsForPost(slug)
  ]);

  const  article  = articleData;
  const { comments } = commentsData;

  return (
    <Container maxWidth="md" sx={{ my: 5 }}>
      <PostDetailView article={article.article} />
      <Divider sx={{ my: 5 }} />
      <CommentList comments={comments} />
    </Container>
  );
}