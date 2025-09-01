'use client';
import { Comment } from '../types';
import CommentCard from './CommentCard';
import { Box, Typography } from '@mui/material';

export default function CommentList({ comments }: { comments: Comment[] }) {
  return (
    <Box sx={{ mt: 5 }}>
      <Typography variant="h5" gutterBottom>Comments : </Typography>
      {comments.length > 0 ? (
        comments.map((comment) => <CommentCard key={comment.id} comment={comment} />)
      ) : (
        <Typography>No data.</Typography>
      )}
    </Box>
  );
}