import { useState } from 'react';
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Box, Card, CardContent, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';
import PageHeader from '../shared/ui/PageHeader';
import StatCard from '../shared/ui/StatCard';
import { benchProgress, weeklyVolume } from '../entities/mocks';

export default function Progress() {
  const [period, setPeriod] = useState('month');
  return (
    <>
      <PageHeader
        title="Прогресс и нагрузки"
        action={
          <ToggleButtonGroup size="small" exclusive value={period} onChange={(_, v) => v && setPeriod(v)}>
            <ToggleButton value="week">Неделя</ToggleButton>
            <ToggleButton value="month">Месяц</ToggleButton>
            <ToggleButton value="all">Всё время</ToggleButton>
          </ToggleButtonGroup>
        }
      />
      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' }, mb: 2 }}>
        <StatCard label="Рекорд: жим лёжа, кг" value={60} />
        <StatCard label="Рекорд: приседания, кг" value={80} />
        <StatCard label="Рекорд: становая, кг" value={105} />
      </Box>
      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>Недельный объём, кг</Typography>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={weeklyVolume}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="week" /><YAxis /><Tooltip /><Bar dataKey="volume" fill="#ef6c00" /></BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>Жим лёжа: рабочий вес, кг</Typography>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={benchProgress}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="date" /><YAxis domain={['dataMin - 5', 'dataMax + 5']} /><Tooltip /><Line dataKey="kg" stroke="#2e7d32" strokeWidth={2} /></LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </Box>
    </>
  );
}
