import React from 'react'
import { useState } from 'react'

const Login = ({handleLogin}) => {

  console.log(handleLogin);
const[email,setEmail]=useState("");
const[password,setPassword]=useState("");

    const submitHandler=(e)=>{
        e.preventDefault()
        console.log("email is",email)
        console.log("password is",password)
        handleLogin(email,password)
        setEmail("")
        setPassword("")

    }

  return (
<>
<div className='flex  h-screen w-screen items-center justify-center'>
    <div className=' border-2 border-emerald-600  p-20'>
    <form 
    onSubmit={submitHandler}
    className='flex flex-col items-center justify-center'>
         <input
         value={email}
         onChange={(e)=>
         {
            
            setEmail(e.target.value)
         }
         }
         
         className='border-2 required: border-emerald-600 rounded-full  px-3 py-3 text-grey placeholder:text-grey-400 outline-0' type="text"  placeholder='Enter your Email' />
         <input 
         value={password}
          onChange={(e)=>{
            setPassword(e.target.value);

         }}
         
         className='border-2 required: border-emerald-600 rounded-full px-3 py-3 mt-3 text-grey placeholder:text-grey-400  outline-0' type="password"   placeholder='Enter your Password'/>
         <button className='bg-emerald-600 mt-5 rounded-full px-20 py-3 '>Log in</button>
    </form>
</div>
</div>

</>
  )
}

export default Login
