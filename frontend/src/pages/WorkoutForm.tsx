import { Link, useParams } from 'react-router-dom';
import { Box, Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography } from '@mui/material';
import PageHeader from '../shared/ui/PageHeader';
import { exerciseName, workouts } from '../entities/mocks';

export default function WorkoutForm() {
  const { id } = useParams();
  const w = workouts.find((x) => String(x.id) === id);
  return (
    <>
      <PageHeader title={w ? 'Редактирование тренировки' : 'Новая тренировка'} />
      <Paper sx={{ p: 2, mb: 2 }}>
        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '2fr 1fr 1fr' }, mb: 2 }}>
          <TextField label="Название" defaultValue={w?.title} />
          <TextField label="Дата" type="date" defaultValue={w?.date} InputLabelProps={{ shrink: true }} />
          <TextField label="Длительность, мин" type="number" defaultValue={w?.durationMin} />
        </Box>
        <TextField label="Заметка" defaultValue={w?.note} fullWidth multiline minRows={2} />
      </Paper>
      <Typography variant="h6" gutterBottom>Упражнения</Typography>
      <TableContainer component={Paper} sx={{ mb: 2 }}>
        <Table>
          <TableHead>
            <TableRow><TableCell>Упражнение</TableCell><TableCell align="right">Подходы</TableCell><TableCell align="right">Повторы</TableCell><TableCell align="right">Вес, кг</TableCell></TableRow>
          </TableHead>
          <TableBody>
            {(w?.entries ?? []).map((e, i) => (
              <TableRow key={i}>
                <TableCell>{exerciseName(e.exerciseId)}</TableCell>
                <TableCell align="right">{e.sets}</TableCell>
                <TableCell align="right">{e.reps}</TableCell>
                <TableCell align="right">{e.weight}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
        <Button variant="outlined">Добавить упражнение</Button>
        <Button variant="contained">Сохранить</Button>
        <Button component={Link} to="/workouts">Отмена</Button>
      </Box>
    </>
  );
}
