// src/features/posts/components/PostDetailView.tsx
'use client';
import { useRouter } from 'next/navigation';
import { Article } from '../types';
import { Avatar, Box, Chip, Divider, Stack, Typography, CircularProgress, Button } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export default function PostDetailView({ article }: { article: Article }) {
    // ✅ Guard Clause: If article doesn't exist yet, show a loading spinner.
    if (!article) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', my: 10 }}>
                <CircularProgress />
            </Box>
        );
    }
const router = useRouter(); 
    return (
        <Box>
            <Button
                startIcon={<ArrowBackIcon />}
                onClick={() => router.back()}
                sx={{ mb: 3 }}
            >
Return            </Button>
            <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold', fontSize: '2.2rem' }}>
                {article.title}
            </Typography>

            <Stack direction="row" spacing={2} alignItems="center" sx={{ my: 3 }}>
                <Avatar src={article.author.image} alt={article.author.username} sx={{ width: 56, height: 56 }} />
                <Box>
                    <Typography variant="h6" component="p">
                        {article.author.username}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Published on {new Date(article.createdAt).toLocaleDateString()}
                    </Typography>
                </Box>
            </Stack>

            <Divider sx={{ my: 3 }} />

            <Typography variant="body1" sx={{ lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>
                {article.description}
            </Typography>

            <Box sx={{ mt: 4 }}>
                {article.tagList.map((tag) => (
                    <Chip className='opacity-45' key={tag} label={tag} sx={{ mr: 1, mb: 1 }} />
                ))}
            </Box>
        </Box>
    );
}