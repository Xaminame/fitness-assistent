import { Link } from 'react-router-dom';
import { Box, Button, Card, CardContent, Typography } from '@mui/material';
import PageHeader from '../shared/ui/PageHeader';
import StatCard from '../shared/ui/StatCard';
import { advices, exerciseName, workoutVolume, workouts } from '../entities/mocks';

export default function Dashboard() {
  const last = workouts[workouts.length - 1];
  const total = workouts.reduce((s, w) => s + workoutVolume(w), 0);
  return (
    <>
      <PageHeader title="Главная" />
      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' }, mb: 2 }}>
        <StatCard label="Тренировок за неделю" value={workouts.length} />
        <StatCard label="Общий объём, кг" value={total} />
        <StatCard label="Серия без пропусков, дней" value={5} />
      </Box>
      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>Последняя тренировка</Typography>
            <Typography>{last.title}, {last.date}</Typography>
            <Typography color="text.secondary" sx={{ mb: 2 }}>
              {last.entries.map((e) => exerciseName(e.exerciseId)).join(', ')}
            </Typography>
            <Button component={Link} to={`/workouts/${last.id}`} variant="outlined">Открыть</Button>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>Совет ИИ</Typography>
            <Typography sx={{ mb: 2 }}>{advices[0].text}</Typography>
            <Button component={Link} to="/recommendations" variant="outlined">Все советы</Button>
          </CardContent>
        </Card>
      </Box>
    </>
  );
}
