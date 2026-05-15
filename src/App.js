import { BrowserRouter, Route, Routes } from 'react-router-dom';
import LoginForm from './pages/LoginForm';
import Home from './pages/Home';
import UserDetail from './pages/UserDetail';
import ProtectedRoute from './components/ProtectedRoute'; // Added this!
import './App.css';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginForm />} />
        
        {/* We "wrap" the Home and Detail pages inside the ProtectedRoute */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/user/:id" element={<UserDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;