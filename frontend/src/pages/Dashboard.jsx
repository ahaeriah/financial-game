import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function Dashboard() {
  const [user, setUser] = useState(null);
  const [stages, setStages] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchData = async () => {
      try {
        const userRes = await axios.get('http://localhost:3000/api/users/me', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUser(userRes.data);

        const stagesRes = await axios.get('http://localhost:3000/api/stages', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setStages(stagesRes.data);
      } catch (error) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (loading) {
    return <div style={{ textAlign: 'center', marginTop: '50px' }}>در حال بارگذاری...</div>;
  }

  return (
    <div style={{ direction: 'rtl', maxWidth: '900px', margin: '30px auto', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
        <h2>🎮 داشبورد کودک</h2>
        <button onClick={handleLogout} style={{ padding: '8px 16px', backgroundColor: '#f44336', color: 'white', border: 'none', borderRadius: '4px' }}>خروج</button>
      </div>
      
      <div style={{ marginTop: '20px', padding: '20px', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
        <h3>👤 اطلاعات کاربر</h3>
        <p><strong>نام:</strong> {user?.name}</p>
        <p><strong>ایمیل:</strong> {user?.email}</p>
        <p><strong>نقش:</strong> {user?.role === 'child' ? 'کودک' : user?.role}</p>
        <p><strong>وضعیت تأیید والدین:</strong> {user?.is_approved ? '✅ تأیید شده' : '⏳ در انتظار تأیید'}</p>
      </div>

      {/* بخش مراحل بازی */}
      <div style={{ marginTop: '30px' }}>
        <h3>🗺️ ماجراجویی ۵ مرحله‌ای</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '15px', marginTop: '15px' }}>
          {stages.map((stage) => (
            <div key={stage.id} style={{
              padding: '15px',
              borderRadius: '8px',
              backgroundColor: stage.unlocked ? '#e8f5e9' : '#eeeeee',
              border: `2px solid ${stage.unlocked ? (stage.passed ? '#4caf50' : '#ff9800') : '#ccc'}`,
              opacity: stage.unlocked ? 1 : 0.6,
              textAlign: 'center',
            }}>
              <div style={{ fontSize: '24px' }}>
                {stage.passed ? '✅' : (stage.unlocked ? '🔓' : '🔒')}
              </div>
              <h4 style={{ margin: '10px 0 5px' }}>{stage.title}</h4>
              <p style={{ fontSize: '12px', color: '#666' }}>{stage.description}</p>
              {stage.completed && (
                <p style={{ fontSize: '14px', fontWeight: 'bold', color: stage.passed ? 'green' : 'red' }}>
                  امتیاز: {stage.score} / {stage.passing_score}
                </p>
              )}
              {stage.unlocked && !stage.passed && (
                <Link to={`/stage/${stage.id}`}>
                  <button style={{ marginTop: '10px', padding: '8px 16px', backgroundColor: '#2196F3', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    شروع مرحله
                  </button>
                </Link>
              )}
              {stage.passed && (
                <p style={{ color: 'green', fontWeight: 'bold' }}>🎉 تکمیل شده!</p>
              )}
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#fff3e0', borderRadius: '8px' }}>
        <h3>
		<Link to="/badges" style={{ textDecoration: 'none', marginRight: '15px' }}>
		<button style={{ padding: '8px 16px', backgroundColor: '#ff9800', color: 'white', border: 'none', borderRadius: '4px' }}>
			🏆 نشان‌ها
		</button>
		</Link>
		</h3>
        <p>هنوز نشان‌ای کسب نشده است</p>
      </div>
    </div>
  );
}

export default Dashboard;