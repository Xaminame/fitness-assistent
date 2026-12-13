import { Box, Button, Paper, TextField } from '@mui/material';
import PageHeader from '../shared/ui/PageHeader';
import { user } from '../entities/mocks';

export default function Profile() {
  return (
    <>
      <PageHeader title="Профиль" />
      <Paper sx={{ p: 2, maxWidth: 600 }}>
        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
          <TextField label="Имя" defaultValue={user.name} />
          <TextField label="Email" defaultValue={user.email} />
          <TextField label="Рост, см" type="number" defaultValue={user.heightCm} />
          <TextField label="Вес, кг" type="number" defaultValue={user.weightKg} />
          <TextField label="Цель" defaultValue={user.goal} sx={{ gridColumn: { sm: '1 / -1' } }} />
        </Box>
        <Button variant="contained" sx={{ mt: 2 }}>Сохранить</Button>
      </Paper>
    </>
  );
}
