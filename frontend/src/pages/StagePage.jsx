import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function StagePage() {
  const { id } = useParams();
  const [stage, setStage] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    axios.get(`http://localhost:3000/api/stages/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => {
      setStage(res.data);
      setLoading(false);
    })
    .catch(() => {
      navigate('/dashboard');
    });
  }, [id, navigate]);

  if (loading) {
    return <div style={{ textAlign: 'center', marginTop: '50px' }}>در حال بارگذاری...</div>;
  }

  if (!stage) {
    return <div style={{ textAlign: 'center', marginTop: '50px' }}>مرحله پیدا نشد</div>;
  }

  return (
    <div style={{ direction: 'rtl', maxWidth: '800px', margin: '30px auto', padding: '20px' }}>
      <Link to="/dashboard" style={{ textDecoration: 'none', color: '#2196F3' }}>← بازگشت به داشبورد</Link>
      
      <div style={{ marginTop: '20px', padding: '20px', backgroundColor: '#fff8e1', borderRadius: '8px', border: '1px solid #ffcc02' }}>
        <h2>📖 {stage.title}</h2>
        <p style={{ color: '#666' }}>{stage.description}</p>
        <hr />
        <h4>داستان:</h4>
        <p style={{ backgroundColor: 'white', padding: '15px', borderRadius: '5px', lineHeight: '2' }}>{stage.story_text}</p>
        
        <h4 style={{ marginTop: '20px' }}>📚 محتوای آموزشی:</h4>
        <p style={{ backgroundColor: 'white', padding: '15px', borderRadius: '5px', lineHeight: '2' }}>{stage.learning_content}</p>
      </div>

      <div style={{ marginTop: '20px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
        {/* در مرحله بعد، دکمه‌های آزمون و بازی را اینجا اضافه می‌کنیم */}
		<Link to={`/quiz/${stage.id}`}>
			<button style={{ padding: '12px 24px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
				🎯 شروع آزمون
			</button>
		</Link>
       <Link to={`/game/${stage.id}`}>
			<button style={{ padding: '12px 24px', backgroundColor: '#9c27b0', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
				🎮 مینی‌گیم
			</button>
		</Link>
      </div>
    </div>
  );
}

export default StagePage;