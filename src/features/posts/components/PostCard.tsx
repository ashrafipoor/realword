// /src/features/posts/components/PostCard.tsx
'use client';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import React from 'react';
import Link from 'next/link';
import {
    Card,
    CardContent,
    Typography,
    Box,
    Avatar,
    Chip,
    Stack,
    Button,
    CardActions,
    Divider,
} from '@mui/material';
import { Article } from '../types';


interface PostCardProps {
    post: Article;
}

export default function PostCard({ post }: PostCardProps) {
    return (
        <Card
            sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 6,
                },
            }}
        >
            <CardContent sx={{ flexGrow: 1 }}>

                <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
                    <Avatar
                        src={post.author.image}
                        alt={post.author.username}
                        sx={{ width: 40, height: 40 }}
                    />
                    <Box>
                        <Typography variant="body1" component="p" sx={{ fontWeight: 'bold' }}>
                            {post.author.username}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            {new Date(post.createdAt).toLocaleDateString()}
                        </Typography>
                    </Box>
                </Stack>


                <Typography variant="h5" component="h2" gutterBottom sx={{ fontWeight: 'bold' }}>
                    {post.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    {post.description}
                </Typography>


                <Box sx={{ mt: 2 }}>
                    {post.tagList.map((tag) => (
                        <Chip key={tag} label={tag} size="small" className='opacity-40' sx={{ mr: 0.5, mb: 0.5 }} />
                    ))}
                </Box>
            </CardContent>
            <Divider />
            <CardActions>
                <Button
                    component={Link}
                    href={`/posts/${post.slug}`}
                    size="small"
                    fullWidth
                >
                    <div className='flex justify-between w-full'>
                        <span className='mr-auto'>more... </span>
                        <ArrowForwardIcon className='ml-auto' />
                    </div>

                </Button>
            </CardActions>
        </Card>
    );
}