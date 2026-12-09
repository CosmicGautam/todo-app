import {Routes, Route} from 'react-router-dom';
import Home from './Home';
import { AuthProvider } from './AuthContext';
import Register from './auth/Register';
import Login from './auth/Login';

export default function App(){
  return(
    <>
    <AuthProvider>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
      </Routes>
    </AuthProvider>
    </>
  )
}