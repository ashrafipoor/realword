'use client';

import Link from 'next/link';
import { Box, Button, Container, Typography } from '@mui/material';

export default function Home() {
  return (
    <Container maxWidth="md">
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          minHeight: '70vh',
        }}
      >
        <Typography
          variant="h2"
          component="h1"
          gutterBottom
          sx={{
            fontWeight: 'bold',
          }}
        >
          Welcome to Blogify
        </Typography>
        <Typography variant="h5" color="text.secondary" paragraph>
          A modern platform for sharing your ideas and stories.
        </Typography>
        <Button
          component={Link}
          href="/posts"
          variant="contained"
          size="large"
          sx={{ mt: 3 }}
        >
          View Latest Posts
        </Button>
      </Box>
    </Container>
  );
}