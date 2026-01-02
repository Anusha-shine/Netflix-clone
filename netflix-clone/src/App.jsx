import React,{useEffect,useState} from 'react'
import Home from './pages/Home/Home'
import {Routes,Route,useNavigate} from 'react-router-dom'
import Login from './pages/Login/Login'
import Player from './pages/Player/Player'
import netflix_spinner from './assets/netflix_spinner.gif'
import {onAuthStateChanged} from 'firebase/auth'
import {auth} from './firebase'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import MyList from './pages/MyList/MyList';

function App(){

  const navigate = useNavigate();
  const [loading,setLoading] = useState(true);

  useEffect(()=>{
    const unsubscribe = onAuthStateChanged(auth, async (user) =>{
      if(user){
        console.log("Logged In");
        if (window.location.pathname === '/login'){
          navigate('/',{replace:true});
        }
      }else{
        console.log("Logged Out");
        navigate('/login',{replace:true});
      }
      setLoading(false);
    });
    return ()=> unsubscribe();   
  },[navigate]);

  if (loading) {
    return (
      <div className="login-spinner">
        <img src={netflix_spinner} alt="Loading..." style={{width: '60px'}}/>
      </div>
    );
  }
  return(
    <>
    <ToastContainer theme='dark'/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/player/:id' element={<Player/>}/>
      <Route path='/my-list' element={<MyList/>}/>
    </Routes>   
    </>
  )
}

export default App;
