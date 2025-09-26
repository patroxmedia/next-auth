'use client'
import axios from 'axios'
import Link from 'next/link'
import { useRouter } from 'next/router'
import React, { useEffect, useState } from 'react'


export default function VerifyEmailPage() {
  const [token,setToken] = useState("")
  const [verified, setverified] = useState(false)
  const [error, setError] = useState(false)

  // const router = useRouter()

  const VerifyUserEmail= async()=>{
    try {

      await axios.post("/api/users/verifyemail",
        {token})
      setverified(true)
     setError(false)

    } catch (error:any) {

      setError(true)
      console.log(error.response.data);
      
    }
  }
  
useEffect(()=>
{
  setError(false)
  const urlToken=window.location.search.split("=")[1]
  setToken(urlToken || "")

  // const{query}=router;
  // const urlTokenTwo = query.token

}
,[])

useEffect(()=>{
   setError(false)
  if(token.length > 0 ){
    VerifyUserEmail()
  }

},[token]

)
  return (
 
 
    <div className='flex flex-col  item-centre justify-center min-h-screen py-2'>
      
      <h1 className='text-4xl'>Verify Email</h1>
      <h2 className='p-2 bg-amber-400 text-black'>
        {token ? `${token}`: "no token"}
      </h2>
      { verified && (
        <div>
          <h2>Verified</h2>
          <Link href="/login">Login</Link>
        </div>
      )}

      {error && (
        <div>
          <h2>Error</h2>
        
        </div>
      )}

      </div>
  )
}