import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Login = () => {
  const [currentState, setCurrentState] = useState('Login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  useEffect(()=>{
    if(token){
      navigate('/home');
    }
    else {
      navigate('/');
    }
  }, [token]);

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    setLoading(true); 

    try {
      if(currentState === 'Sign Up') {
        const response = await axios.post(import.meta.env.VITE_BACKEND_URL + '/user/register', {name, email, password});

        if(response.data.success) {
          localStorage.setItem('user', JSON.stringify(response.data.newUser));
          toast.success(response.data.message);
          localStorage.setItem('token', response.data.token);
          setLoading(false);
          setName('');
          setEmail('');
          setPassword('');
        }
        else {
          setName('');
          setEmail('');
          setPassword('');
          setLoading(false);
          toast.error(response.data.message);
        }

      }
      else {
        const response = await axios.post(import.meta.env.VITE_BACKEND_URL + '/user/login', {email, password});

        if(response.data.success) {
          localStorage.setItem('user', JSON.stringify(response.data.user));
          toast.success(response.data.message);
          localStorage.setItem('token', response.data.token);
          setLoading(false);
          setEmail('');
          setPassword('');
        }
        else {
          setEmail('');
          setPassword('');
          setLoading(false);
          toast.error(response.data.message);
        }
      }

    } catch (error) {
      toast.error(error.message);
      setLoading(false);
      setName('');
      setEmail('');
      setPassword('');
    }
  }

  return (
    <div className="h-screen w-full flex justify-center items-center text-[#f8f8f2]">
        <form onSubmit={onSubmitHandler} className='flex flex-col items-center gap-4 p-5 rounded-lg bg-[#343434] w-[30vw]'>
            <div className="inline-flex items-center gap-2 mb-2">
                <p className='text-4xl'>{currentState}</p>
                <hr className='border-none h-[2px] w-10 bg-gray-400' />
            </div>
            {
                currentState === 'Login' ? '' : 
                <input 
                    value={name}
                    onChange={(e)=>setName(e.target.value)}
                    className='w-full px-3 py-2 border-2 rounded-md border-zinc-600 outline-none focus:border-zinc-400' 
                    type="text" placeholder='Name' required 
                /> 
            }

            <input 
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                className='w-full px-3 py-2 border-2 rounded-md border-zinc-600 outline-none focus:border-zinc-400' 
                type="email" placeholder='Email' required 
            />

            <input 
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                className='w-full px-3 py-2 border-2 rounded-md border-zinc-600 outline-none focus:border-zinc-400' 
                type="password" placeholder='Password' required 
            />

            <div className="w-full text-sm -mt-[8px] text-center text-blue-500">
                {
                currentState === 'Login'
                ? <p onClick={()=>setCurrentState('Sign Up')} className='cursor-pointer'>Don’t have an account? Register here</p>
                : <p onClick={()=>setCurrentState('Login')} className='cursor-pointer'>Already have an account? Log in here.</p>
                }
            </div>
            <button 
                className={`${loading ? 'bg-blue-700' : 'bg-blue-600'} shadow-xl text-white rounded-md font-light px-8 py-2 mt-4`}
            >
                {loading
                ? (currentState === 'Sign Up' ? 'Signing up...' : 'Signing in...') 
                : (currentState === 'Sign Up' ? 'Sign up' : 'Sign in')
                }
            </button>
        </form>
    </div>
  )
}

export default Login