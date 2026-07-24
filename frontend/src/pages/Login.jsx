import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:3000/api/auth/login', form);
      // ذخیره توکن در localStorage
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setMessage('✅ ورود موفق! در حال انتقال به داشبورد...');
      // بعد از ۱ ثانیه به داشبورد برو
      setTimeout(() => navigate('/dashboard'), 1000);
    } catch (error) {
      setMessage(error.response?.data?.error || 'خطا در ورود');
    }
  };

  return (
    <div style={{ direction: 'rtl', maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2>ورود به بازی سواد مالی</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>ایمیل:</label>
          <input type="email" name="email" value={form.email} onChange={handleChange} required style={{ width: '100%', padding: '8px', margin: '8px 0' }} />
        </div>
        <div>
          <label>رمز عبور:</label>
          <input type="password" name="password" value={form.password} onChange={handleChange} required style={{ width: '100%', padding: '8px', margin: '8px 0' }} />
        </div>
        <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#2196F3', color: 'white', border: 'none', borderRadius: '4px', marginTop: '10px' }}>ورود</button>
      </form>
      {message && <p style={{ marginTop: '15px', color: message.includes('موفق') ? 'green' : 'red' }}>{message}</p>}
      <p style={{ marginTop: '15px' }}>حساب ندارید؟ <Link to="/register">ثبت‌نام کنید</Link></p>
    </div>
  );
}

export default Login;