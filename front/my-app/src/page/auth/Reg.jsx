import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Reg() {
  const apiUrl = import.meta.env.VITE_API_URL;
  
  // สร้าง state สำหรับ input
  const [formData, setFormData] = useState({
    user: '',
    email: '',
    password: ''
  });
  console.log(formData)
  // ฟังก์ชันจัดการการเปลี่ยนแปลงของ input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ฟังก์ชันสมัครสมาชิก
  async function reg(e) {
    e.preventDefault(); // ป้องกัน reload หน้า

    try {
      let res = await fetch(`${apiUrl}/reg`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      let data = await res.json();
      console.log(data);

      if (res.ok) {
        alert("Registration successful!");
      } else {
        alert(`Error: ${data.message}`);
      }

    } catch (error) {
      console.log(error);
      alert("An error occurred. Please try again.");
    }
  }

  return (
    <div className='flex justify-center items-center w-full h-screen p-2'>
      <form 
        className='bg-white p-8 w-full lg:w-2/4 rounded-lg shadow-lg ' 
        onSubmit={reg} // เรียกใช้ฟังก์ชัน reg เมื่อกด submit
      >
        <h1 className='text-4xl text-center mb-4 font-bold'>Create account</h1>
        
        <input 
          type="text" 
          name="user" 
          value={formData.username} 
          onChange={handleChange} 
          className='border-2 p-4 w-full my-2 focus:border-black' 
          placeholder='Enter your username' 
          required 
        />
        
        <input 
          type="email" 
          name="email" 
          value={formData.email} 
          onChange={handleChange} 
          className='border-2 p-4 w-full my-2 focus:border-black' 
          placeholder='Enter your email' 
          required 
        />
        
        <input 
          type="text" 
          name="password" 
          value={formData.password} 
          onChange={handleChange} 
          className='border-2 p-4 w-full my-2' 
          placeholder='Enter your password' 
          required 
        />

        <p className='mt-2'>
          Do you have an account? Click <Link to="/login"><span className='border-b-2 border-gray-700'>Login.</span></Link>
        </p>
        
        <button 
          type="submit" 
          className='mt-4 bg-gray-900 text-white p-4 rounded-lg hover:bg-white border-2 hover:text-black transition-all'
        >
          Submit
        </button>
      </form>
    </div>
  );
}
