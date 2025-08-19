import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Login({setUser}) {
  const apiUrl = import.meta.env.VITE_API_URL;
  const navigate = useNavigate(); // 🔹 ใช้สำหรับเปลี่ยนหน้า
  const [formData, setFormData] = useState({
      user: '',
      email: '',
      password: ''
    }); 

    const handleChange = (e) => {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }; 
    
    async function login(e) {
      e.preventDefault(); 
  
      try {
        let res = await fetch(`${apiUrl}login`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        });
        
        let data = await res.json();
  
        setUser(data.data)
  
        if (res.ok) {
          alert("Welcome"+data.data.user);
          localStorage.setItem("token",data.token)
          navigate('/user/dashboard');
        } else {
          alert(`Error: `);
        }
  
      } catch (error) {
        console.log(error);
        alert("An error occurred. Please try again.");
      }
    }

  return (
    <div className='flex justify-center items-center w-full h-screen  p-2'>
      <form className='bg-white p-8 w-full  lg:w-2/4 rounded-lg shadow-blue-800'    onSubmit={login}  action="">
          <h1 className='text-4xl text-center mb-4 font-bold'>Signup</h1>
          <input type="text" name='email'onChange={handleChange} className='border-2 p-4 w-full my-2 focus:border-black' placeholder='Enter your email'/>
          <input type="text"name="password" onChange={handleChange} className='border-2 p-4 w-full my-2' placeholder='Enter your password'/>
            <p className='mt-2'>your don't have a account click <Link to="/register"><span className='border-b-2 border-gray-700'>Register.</span></Link> </p>
         <button className='mt-4 bg-gray-900 text-white p-4 rounded-lg hover:bg-white border-2 hover:text-black transition-all' type='submit'>submit</button>
      </form>

    </div>
  )
}
