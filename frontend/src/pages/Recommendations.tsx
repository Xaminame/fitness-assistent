import { Box, Button, Card, CardContent, Chip, TextField, Typography } from '@mui/material';
import PageHeader from '../shared/ui/PageHeader';
import { advices } from '../entities/mocks';

export default function Recommendations() {
  return (
    <>
      <PageHeader title="ИИ-рекомендации" />
      <Box sx={{ display: 'flex', gap: 1, mb: 3, flexDirection: { xs: 'column', sm: 'row' } }}>
        <TextField fullWidth label="Спросите ассистента" placeholder="Как улучшить результат в приседаниях?" />
        <Button variant="contained" sx={{ minWidth: 140 }}>Отправить</Button>
      </Box>
      <Box sx={{ display: 'grid', gap: 2 }}>
        {advices.map((a) => (
          <Card key={a.id}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Chip size="small" color="primary" label={a.type} />
                <Typography variant="body2" color="text.secondary">{a.date}</Typography>
              </Box>
              <Typography>{a.text}</Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </>
  );
}
