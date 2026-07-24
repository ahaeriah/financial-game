import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function GamePage() {
  const { id } = useParams();
  const [game, setGame] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [gameOver, setGameOver] = useState(false);
  const [loading, setLoading] = useState(true);
  const timerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    axios.get(`http://localhost:3000/api/game/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => {
      setGame(res.data);
      setTimeLeft(res.data.config.timeLimit || 30);
      setLoading(false);
    })
    .catch(() => {
      navigate('/dashboard');
    });
  }, [id, navigate]);

  useEffect(() => {
    if (gameOver || !game) return;

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          setGameOver(true);
          submitScore();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [game, gameOver]);

  const submitScore = async () => {
    const token = localStorage.getItem('token');
    try {
      await axios.post('http://localhost:3000/api/game/submit', {
        stage_id: parseInt(id),
        score
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
    } catch (error) {
      console.error('خطا در ثبت امتیاز:', error);
    }
  };

  const handleAnswer = (selectedIndex) => {
    if (gameOver) return;
    const questions = game.config.questions;
    const current = questions[currentQuestion];
    if (selectedIndex === current.correct) {
      setScore(prev => prev + 1);
    }

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setGameOver(true);
      submitScore();
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', marginTop: '50px' }}>در حال بارگذاری...</div>;
  }

  if (gameOver) {
    return (
      <div style={{ direction: 'rtl', maxWidth: '600px', margin: '50px auto', padding: '20px', textAlign: 'center' }}>
        <h2>🎮 مینی‌گیم تمام شد!</h2>
        <div style={{ padding: '20px', backgroundColor: '#e3f2fd', borderRadius: '8px' }}>
          <p>امتیاز شما: <strong style={{ fontSize: '24px', color: '#2196F3' }}>{score}</strong></p>
          <p>از {game.config.questions.length} سوال</p>
          <p style={{ fontSize: '14px', color: '#666' }}>امتیاز شما به نمره نهایی اضافه شد.</p>
        </div>
        <Link to={`/stage/${id}`}>
          <button style={{ marginTop: '20px', padding: '12px 24px', backgroundColor: '#2196F3', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
            بازگشت به مرحله
          </button>
        </Link>
      </div>
    );
  }

  const questions = game.config.questions;
  const current = questions[currentQuestion];

  return (
    <div style={{ direction: 'rtl', maxWidth: '700px', margin: '30px auto', padding: '20px' }}>
      <Link to={`/stage/${id}`} style={{ textDecoration: 'none', color: '#2196F3' }}>← بازگشت به مرحله</Link>
      
      <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>🎮 مینی‌گیم</h2>
        <div style={{ fontSize: '18px' }}>
          ⏱️ {timeLeft} ثانیه
        </div>
      </div>

      <div style={{ marginBottom: '10px', backgroundColor: '#e0e0e0', height: '8px', borderRadius: '4px' }}>
        <div style={{ backgroundColor: timeLeft < 10 ? '#f44336' : '#4CAF50', height: '100%', width: `${(timeLeft / 30) * 100}%`, borderRadius: '4px', transition: 'width 0.5s' }}></div>
      </div>

      <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
        <p style={{ fontSize: '14px', color: '#666' }}>سوال {currentQuestion + 1} از {questions.length}</p>
        <h3 style={{ marginTop: '10px' }}>{current.text}</h3>
        <div style={{ marginTop: '20px' }}>
          {current.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(index)}
              style={{
                display: 'block',
                width: '100%',
                padding: '12px',
                marginBottom: '10px',
                backgroundColor: 'white',
                border: '2px solid #ddd',
                borderRadius: '5px',
                cursor: 'pointer',
                fontSize: '16px',
                textAlign: 'right',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#e3f2fd'}
              onMouseLeave={(e) => e.target.style.backgroundColor = 'white'}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default GamePage;