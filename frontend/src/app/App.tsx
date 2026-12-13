import { Route, Routes } from 'react-router-dom';
import Layout from './Layout';
import Dashboard from '../pages/Dashboard';
import Workouts from '../pages/Workouts';
import WorkoutForm from '../pages/WorkoutForm';
import Progress from '../pages/Progress';
import Recommendations from '../pages/Recommendations';
import Profile from '../pages/Profile';
import Auth from '../pages/Auth';
import NotFound from '../pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Auth mode="login" />} />
      <Route path="/register" element={<Auth mode="register" />} />
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/workouts" element={<Workouts />} />
        <Route path="/workouts/new" element={<WorkoutForm />} />
        <Route path="/workouts/:id" element={<WorkoutForm />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/recommendations" element={<Recommendations />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
