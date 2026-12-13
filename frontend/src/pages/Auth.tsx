import { Link } from 'react-router-dom';
import { Box, Button, Card, CardContent, TextField, Typography } from '@mui/material';

export default function Auth({ mode }: { mode: 'login' | 'register' }) {
  const isLogin = mode === 'login';
  return (
    <Box sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center', p: 2 }}>
      <Card sx={{ width: '100%', maxWidth: 400 }}>
        <CardContent sx={{ display: 'grid', gap: 2 }}>
          <Typography variant="h5" align="center">{isLogin ? 'Вход в FitAssist' : 'Регистрация'}</Typography>
          {!isLogin && <TextField label="Имя" />}
          <TextField label="Email" type="email" />
          <TextField label="Пароль" type="password" />
          <Button variant="contained" size="large" component={Link} to="/">{isLogin ? 'Войти' : 'Создать аккаунт'}</Button>
          <Button component={Link} to={isLogin ? '/register' : '/login'}>
            {isLogin ? 'Нет аккаунта? Зарегистрируйтесь' : 'Уже есть аккаунт? Войдите'}
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}
