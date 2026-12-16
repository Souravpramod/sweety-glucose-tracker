import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import Navbar from './components/Layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import Home from './pages/Home.jsx';
import Signup from './pages/Signup.jsx';
import Login from './pages/Login.jsx';
import './styles/App.css';


function AccountLayout(){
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
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route element={<AccountLayout/>}>
          <Route path='/signup' element={<Signup/>}/>
          <Route path='/login' element={<Login/>}/>

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;