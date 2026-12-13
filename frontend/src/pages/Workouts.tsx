import { Link } from 'react-router-dom';
import { Button, IconButton, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import PageHeader from '../shared/ui/PageHeader';
import { workoutVolume, workouts } from '../entities/mocks';

export default function Workouts() {
  return (
    <>
      <PageHeader
        title="Дневник тренировок"
        action={<Button component={Link} to="/workouts/new" variant="contained" startIcon={<AddIcon />}>Добавить</Button>}
      />
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Дата</TableCell><TableCell>Название</TableCell>
              <TableCell align="right">Минут</TableCell><TableCell align="right">Объём, кг</TableCell>
              <TableCell align="right">Действия</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {workouts.map((w) => (
              <TableRow key={w.id} hover>
                <TableCell>{w.date}</TableCell>
                <TableCell>{w.title}</TableCell>
                <TableCell align="right">{w.durationMin}</TableCell>
                <TableCell align="right">{workoutVolume(w)}</TableCell>
                <TableCell align="right">
                  <IconButton component={Link} to={`/workouts/${w.id}`} aria-label="Изменить"><EditIcon /></IconButton>
                  <IconButton aria-label="Удалить"><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}
