// /src/features/posts/components/PostList.tsx
'use client';

import React from 'react';
import PostCard from './PostCard';
import { Grid, Container } from '@mui/material';
import { Article } from '../types';

// تعریف Props برای کامپوننت
interface PostListProps {
    posts: Article[];
}

export default function PostList({ posts }: PostListProps) {
    return (
        <Container sx={{ py: 4 }} maxWidth="lg">
            <Grid container spacing={4}>
                {posts.map((post) => (
                    <Grid key={post.slug} size={{ xs: 12, sm: 6, md: 4 }} >
                        <PostCard post={post} />
                    </Grid>
                ))}
            </Grid>
        </Container>
    );
}