'use client';
import { Comment } from '../types';
import { Avatar, Box, Paper, Stack, Typography } from '@mui/material';

export default function CommentCard({ comment }: { comment: Comment }) {
  return (
    <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
      <Stack direction="row" spacing={2} alignItems="center">
        <Avatar src={comment.author.image} alt={comment.author.username} />
        <Box>
          <Typography variant="subtitle2" component="p" sx={{ fontWeight: 'bold' }}>
            {comment.author.username}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {new Date(comment.createdAt).toLocaleDateString()}
          </Typography>
        </Box>
      </Stack>
      <Typography variant="body2" sx={{ mt: 1.5, pl: 7 }}>
        {comment.body}
      </Typography>
    </Paper>
  );
}