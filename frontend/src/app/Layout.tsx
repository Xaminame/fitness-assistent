import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
  AppBar, Box, Drawer, IconButton, List, ListItemButton, ListItemIcon, ListItemText, Toolbar, Typography,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import DashboardIcon from '@mui/icons-material/Dashboard';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import ShowChartIcon from '@mui/icons-material/ShowChart';
import PsychologyIcon from '@mui/icons-material/Psychology';
import PersonIcon from '@mui/icons-material/Person';

const W = 220;
const items = [
  { to: '/', label: 'Главная', icon: <DashboardIcon /> },
  { to: '/workouts', label: 'Тренировки', icon: <FitnessCenterIcon /> },
  { to: '/progress', label: 'Прогресс', icon: <ShowChartIcon /> },
  { to: '/recommendations', label: 'ИИ-советы', icon: <PsychologyIcon /> },
  { to: '/profile', label: 'Профиль', icon: <PersonIcon /> },
];

function Menu({ onClick }: { onClick?: () => void }) {
  return (
    <List>
      {items.map((i) => (
        <ListItemButton
          key={i.to}
          component={NavLink}
          to={i.to}
          end={i.to === '/'}
          onClick={onClick}
          sx={{ '&.active': { bgcolor: 'action.selected', color: 'primary.main' } }}
        >
          <ListItemIcon sx={{ color: 'inherit' }}>{i.icon}</ListItemIcon>
          <ListItemText primary={i.label} />
        </ListItemButton>
      ))}
    </List>
  );
}

export default function Layout() {
  const [open, setOpen] = useState(false);
  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar position="fixed" sx={{ zIndex: (t) => t.zIndex.drawer + 1 }}>
        <Toolbar>
          <IconButton color="inherit" edge="start" onClick={() => setOpen(true)} sx={{ mr: 1, display: { md: 'none' } }}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6">TrainMate</Typography>
        </Toolbar>
      </AppBar>
      <Drawer open={open} onClose={() => setOpen(false)} sx={{ display: { xs: 'block', md: 'none' } }}>
        <Toolbar />
        <Box sx={{ width: W }}><Menu onClick={() => setOpen(false)} /></Box>
      </Drawer>
      <Drawer
        variant="permanent"
        sx={{ display: { xs: 'none', md: 'block' }, width: W, flexShrink: 0, '& .MuiDrawer-paper': { width: W } }}
      >
        <Toolbar />
        <Menu />
      </Drawer>
      <Box component="main" sx={{ flex: 1, minWidth: 0, p: { xs: 2, md: 3 } }}>
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
}
