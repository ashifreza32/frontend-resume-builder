import { Routes, Route } from 'react-router-dom';
import { useEffect, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import Home from './pages/Home';
import Layout from './pages/Layout';
import Dashboard from './pages/Dashboard';
import ResumeBuilder from './pages/ResumeBuilder';
import Preview from './pages/Preview';
import api from './configs/api';
import { login, setLoading } from './app/features/authSlice';
import { Toaster } from 'react-hot-toast'

const App = () => {
  const dispatch = useDispatch();

  const getUserData = useCallback(async () => {
    const token = localStorage.getItem('token');
    


    if (!token) {
      dispatch(setLoading(false));
      return;
    }

    try {
      const { data } = await api.get('/api/users/data', {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (data.user) {
        dispatch(login({ token, user: data.user }));
      }
    } catch (error) {
      console.error('Failed to fetch user data:', error);
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch]);

  useEffect(() => {
    getUserData();
  }, [getUserData]);

  return (
    <>
      <Toaster />
      <Routes>
        <Route path='/' element={<Home />} />

        <Route path='app' element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path='builder/:resumeId' element={<ResumeBuilder />} />
        </Route>

        <Route path='view/:resumeId' element={<Preview />} />
      </Routes>
    </>
  );
};

export default App;
