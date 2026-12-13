import type { ReactNode } from 'react';
import { Box, Typography } from '@mui/material';

export default function PageHeader({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1, mb: 3 }}>
      <Typography variant="h4" component="h1" sx={{ fontSize: { xs: '1.6rem', md: '2.1rem' } }}>{title}</Typography>
      {action}
    </Box>
  );
}
