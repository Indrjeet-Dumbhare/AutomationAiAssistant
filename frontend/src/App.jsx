import { BrowserRouter, Routes, Route, Navigate, Router } from 'react-router-dom';
import Login from './pages/login.jsx';
import { useEffect } from 'react';
import { me } from '../features/auth.js';
import { useDispatch, useSelector } from 'react-redux';
import { setUserData } from './redux/userSlice.js';
import Home from './pages/Home.jsx';

function App() {
  const dispatch = useDispatch();
  useEffect(()=>{
    const fetch = async () => {
      try {
        const data = await me();
        console.log(data)
        dispatch(setUserData(data))
      } catch (error) {
          console.log(error)
      }
    }
    fetch();
  },[])

  const userData = useSelector(state => state.user.userData)
  console.log(userData)
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/login' element={userData?<Navigate to={'/'} replace/>:<Login />} />
        <Route path='/' element={userData?<Home />:<Navigate to={"/login"} replace/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;