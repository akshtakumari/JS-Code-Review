import React, { useState, useEffect } from 'react'
import axios from 'axios';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';

const Account = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [updateLoading, setUpdateLoading] = useState(false);
  const [logoutLoading, setLogoutLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const user = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  useEffect(()=>{
    if(user) {
      setName(name ? name : user.name);
      setEmail(email ? email : user.email);
    }
  }, [user]);

  useEffect(()=>{
    if(!token){
      navigate('/');
    }
  }, [token]);

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    setUpdateLoading(true);

    try {
      const confirmUpdate = window.confirm("Are you sure you want to update your profile?");
      if(!confirmUpdate) {
        setUpdateLoading(false);
        return;
      }

      const response = await axios.post(import.meta.env.VITE_BACKEND_URL + '/user/update', {name, email, password}, {headers: {token}});

      if(response.data.success) {
        localStorage.setItem('user', JSON.stringify(response.data.user));
        localStorage.setItem('token', response.data.token);
        toast.success("Account updated successfully");
        setUpdateLoading(false);
        setPassword('');
      }
      else {
        setUpdateLoading(false);
        toast.error(response.data.message);
        setPassword('');
      }

    } catch (error) {
      toast.error(error.message);
      setUpdateLoading(false);
      setPassword('');
    }
  }

  const logoutHandle = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if(!confirmLogout) {
      return;
    }

    setLogoutLoading(true);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setLogoutLoading(false);
    navigate('/');
    toast.success("Logged out successfully");
  }

  const deleteHandle = async (event) => {
    event.preventDefault();
    setDeleteLoading(true); 

    try {
      const confirmDelete = window.confirm("Are you sure you want to delete your profile?");
      if(!confirmDelete) {
        setDeleteLoading(false);
        return;
      }

      const response = await axios.post(import.meta.env.VITE_BACKEND_URL + '/user/delete', {}, {headers: {token}});

      if(response.data.success) {
        navigate('/login');
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        setDeleteLoading(false);
        toast.success("Account deleted successfully");
      }
      else {
        setDeleteLoading(false);
        toast.error(response.data.message);
      }

    } catch (error) {
      toast.error(error.message);
      setDeleteLoading(false);
    }
  }

  return (
    <div className="h-screen w-full flex justify-center items-center text-[#f8f8f2]">
      <form onSubmit={onSubmitHandler} className='flex flex-col items-center gap-4 p-5 rounded-lg bg-[#343434] w-[30vw]'>
        <div className="flex items-start gap-32">
          <div className="inline-flex items-center gap-2 mb-2">
            <p className='prata-regular text-4xl'>Account</p>
            <hr className='border-none h-[2px] w-10 bg-gray-400'/>
          </div>
          <Link to='/home' className='text-3xl cursor-pointer text-zinc-400'><i className="ri-arrow-right-long-line"></i></Link>
        </div>
        <input 
          value={name}
          onChange={(e)=>setName(e.target.value)}
          className='w-full px-3 py-2 border-2 rounded-md border-zinc-600 outline-none focus:border-zinc-400' 
          type="text" placeholder='Name' required 
        /> 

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

        <div className="w-full flex justify-between text-sm -mt-[8px]">
        </div>
        <button 
          className={`${updateLoading ? 'bg-blue-700' : 'bg-blue-600'} cursor-pointer text-white font-light px-8 py-2 mt-2 w-full rounded-md`}
        >
          {updateLoading ? 'Updating...' : 'Update account'}
        </button>
        <button onClick={logoutHandle}
          className={`${deleteLoading ? 'bg-red-600' : 'bg-red-500'} cursor-pointer text-white font-light px-8 py-2 mt-2 w-full rounded-md`}
        >
          {logoutLoading ?  'Logging out...' : 'Logout'}
        </button>
        <button onClick={deleteHandle}
          className={`${deleteLoading ? 'bg-red-800' : 'bg-red-700'} cursor-pointer text-white font-light px-8 py-2 mt-2 w-full rounded-md`}
        >
          {deleteLoading ?  'Deleting...' : 'Delete account'}
        </button>
      </form>
    </div>
  )
}

export default Account