import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import Navbar from './assets/components/Navbar';
import Home from './assets/pages/Home';
import Footer from'./assets/components/Footer';
import Register from './assets/pages/Register'
import Login from './assets/pages/Login';
import Cart from './assets/pages/Cart';
import Pizza from './assets/pages/Pizza';
import { Navigate, Route, Routes } from 'react-router-dom';
import Profile from './assets/components/Profile';
import NotFound from './assets/components/NotFound';
import PizzaProvider from './assets/context/PizzaContext'
import {UserContext} from './assets/context/UserContext';
import { useContext } from 'react';

function App() {
  
  const {token} = useContext(UserContext);

  return (
    <>
      <PizzaProvider>
        <Navbar/>
        <Routes>
          <Route
          path='/'
          element={<Home />}
          />  
          <Route
          path='/register'
          element={token ?<Navigate to = '/'/> : <Register /> }
          />  
          <Route
          path='/login'
          element={token ?<Navigate to = '/'/> : <Login />}
          />  
          <Route
          path='/cart'
          element={<Cart />}
          />  
          <Route
          path='/pizza/:id'
          element={<Pizza />}
          />  
          <Route
          path='/profile'
          element={token ? <Profile /> :<Navigate to = '/login'/>}
          />  
          <Route
          path='/404'
          element={<NotFound />}
          />  
        </Routes>
        <Footer derechos="© 2021 - Pizzería Mamma Mia! - Todos los derechos reservados" />
      </PizzaProvider>
    </>
  );
};

export default App;
