
import { getArticleBySlug } from '@/features/posts/api/postService';
import { getCommentsForPost } from '@/features/comments/api/commentService';
import PostDetailView from '@/features/posts/components/PostDetailView';
import CommentList from '@/features/comments/components/CommentList';
import { Container, Divider, Typography } from '@mui/material';

;

export default async function PostPage({
    params,
}: {
    params: Promise<{ slug: string }>
}) {
    try {
        const { slug } = await params

        const [articleData, commentsData] = await Promise.all([
            getArticleBySlug(slug),
            getCommentsForPost(slug),
        ]);

        const { article } = articleData;
        const { comments } = commentsData;

        return (
            <Container maxWidth="md" sx={{ my: 5 }}>
                <PostDetailView article={article} />
                <Divider sx={{ my: 5 }} />
                <CommentList comments={comments} />
            </Container>
        );
    } catch {
        return (
            <Container maxWidth="md" sx={{ my: 5 }}>
                <Typography variant="h4" color="error" align="center">
                    Article not found!
                </Typography>
            </Container>
        );
    }
}