import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function BadgesPage() {
  const [badges, setBadges] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    axios.get('http://localhost:3000/api/badges', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => {
      setBadges(res.data);
      setLoading(false);
    })
    .catch(() => {
      navigate('/dashboard');
    });
  }, [navigate]);

  if (loading) {
    return <div style={{ textAlign: 'center', marginTop: '50px' }}>در حال بارگذاری نشان‌ها...</div>;
  }

  return (
    <div style={{ direction: 'rtl', maxWidth: '800px', margin: '30px auto', padding: '20px' }}>
      <Link to="/dashboard" style={{ textDecoration: 'none', color: '#2196F3' }}>← بازگشت به داشبورد</Link>
      
      <h2 style={{ marginTop: '20px' }}>🏆 نشان‌های من</h2>
      <p style={{ color: '#666', marginBottom: '30px' }}>نشان‌هایی که در طول بازی کسب کرده‌اید.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
        {badges.map(badge => (
          <div key={badge.id} style={{
            padding: '20px',
            backgroundColor: badge.earned ? '#e8f5e9' : '#f5f5f5',
            borderRadius: '10px',
            textAlign: 'center',
            border: badge.earned ? '2px solid #4CAF50' : '2px solid #e0e0e0',
            opacity: badge.earned ? 1 : 0.6,
            transition: 'all 0.3s',
          }}>
            <div style={{ fontSize: '48px', marginBottom: '10px' }}>{badge.icon}</div>
            <h3 style={{ margin: '10px 0 5px' }}>{badge.name}</h3>
            <p style={{ fontSize: '12px', color: '#666' }}>{badge.description}</p>
            {badge.earned ? (
              <p style={{ color: '#4CAF50', fontWeight: 'bold', marginTop: '10px' }}>
                ✅ کسب شده در {new Date(badge.earned_at).toLocaleDateString('fa-IR')}
              </p>
            ) : (
              <p style={{ color: '#999', fontSize: '12px', marginTop: '10px' }}>
                🔒 هنوز کسب نشده
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default BadgesPage;