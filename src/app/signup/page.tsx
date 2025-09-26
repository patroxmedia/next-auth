'use client';
import React, { useEffect, useState } from 'react'

import axios from 'axios'
import toast, { Toaster } from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import Link from "next/link";

export default function SignupPage() {
const router=useRouter()

const [user, setUser]=useState({

  email:"",
  password:"",
  username:""

})

const [buttonDisabled, setButtonDisabled]=useState(false)

const[loading,setLoading]=useState(false)

const onSignup= async()=>{
  try {
    setLoading(true)
    const response= await axios.post("/api/users/signup",user)
    console.log("Signup success ",response.data);
    router.push('/login')

  } catch (error:any) {
    console.log("signup failed");
    toast.error(error.message)
    
  }
}

useEffect(()=>{
  if(user.email.length > 0 && user.password.length > 0 && user.username.length > 0)
    {
    setButtonDisabled(false)
    }
    
      else {
        setButtonDisabled(true)
      
  }
  
},[user])

  return (
    <div className='flex flex-col justify-center min-h-screen py-2 max-w-sm mx-auto'>
      <h1>{loading ? "Processing" : "Signup"}</h1>
      <hr />

      <label htmlFor="username" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Username</label>
      <input className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" 
       type="text" 
       id="username" 
       value={user.username}
       onChange={(e)=>setUser({...user,username:e.target.value})}
       placeholder='username'
       />

        <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white mt-2.5">Email</label>
      <input className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" 
       type="text" 
       id="email" 
       value={user.email}
       onChange={(e)=> setUser({...user,email:e.target.value})}
       placeholder='email'
       />


        <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white mt-2.5">Password</label>
      <input className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 " 
       type="password" 
       id="password" 
       value={user.password}
       onChange={(e)=>setUser({...user,password:e.target.value})}
       placeholder='password'
       />

         <button 
         onClick={onSignup}
         className='text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 mt-5'
         
         >
          {buttonDisabled  ? "No Signup" : "Signup"}
          </button>

          <Link href="/login" className='text-center mt-5'>Visit Login Page</Link>

    </div>
    
  )
}

