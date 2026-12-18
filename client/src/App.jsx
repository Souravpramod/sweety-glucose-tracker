import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import Footer from './components/layout/Footer.jsx';
import Sidebar from './components/layout/Sidebar.jsx';
import Navbar from './components/Layout/Navbar.jsx';
import Dashboard from './pages/User/Dashboard.jsx';
import Readings from './pages/User/Readings.jsx';
import Reports from './pages/User/Reports.jsx';
import HomeRoute from './components/auth/HomeRoute.jsx';
import Signup from './pages/Signup.jsx';
import Login from './pages/Login.jsx';
import './styles/App.css';
import './styles/UserLayout.css'
import Statistics from './pages/User/Statistics.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import ProtectedRoute from './components/auth/ProtectedRoute.jsx';
import GuestRoute from './components/auth/GuestRoute.jsx';


function UserLayout(){
  return(
    <div className='user-layout'>
      <Navbar showLogout/>

      <div className='user-layout__body'>
        <Sidebar/>
        <main className='user-layout__main'>
          <Outlet />
        </main>
      </div>

    </div>
  )
}


function AuthLayout(){
  return(
    <div className="page-layout">
      <Navbar />

      <main className='page-layout__main'>
          <Outlet/>
      </main>
      <Footer />
    </div>
  )
}


function App() {
  return (
    <AuthProvider>
    <BrowserRouter>
      
      <Routes>
        <Route path="/" element={<HomeRoute />} />
        <Route element={<GuestRoute/>}>
        <Route element={<AuthLayout/>}>
          <Route path='/signup' element={<Signup/>}/>
          <Route path='/login' element={<Login/>}/>
          </Route>
          </Route>

          <Route element={<ProtectedRoute />}>
          <Route element={<UserLayout/>}>
          <Route path='/dashboard' element={<Dashboard/>}/>
          <Route path="/readings" element={<Readings />} />
          <Route path="/reports" element={<Reports />} />
          <Route path='/statistics' element={<Statistics />} />
          </Route>
          </Route>
        
      </Routes>
    </BrowserRouter>
    </AuthProvider>
  );
}

export default App;