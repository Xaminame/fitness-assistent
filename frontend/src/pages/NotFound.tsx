import { Link } from 'react-router-dom';
import { Box, Button, Typography } from '@mui/material';

export default function NotFound() {
  return (
    <Box sx={{ textAlign: 'center', mt: 8 }}>
      <Typography variant="h2" color="primary">404</Typography>
      <Typography sx={{ mb: 2 }}>Такой страницы не существует</Typography>
      <Button component={Link} to="/" variant="contained">На главную</Button>
    </Box>
  );
}
