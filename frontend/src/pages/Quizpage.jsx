import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function QuizPage() {
  const { id } = useParams();
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    axios.get(`http://localhost:3000/api/quiz/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => {
      setQuestions(res.data);
      setLoading(false);
    })
    .catch(() => {
      navigate('/dashboard');
    });
  }, [id, navigate]);

  const handleAnswerSelect = (questionId, selectedIndex) => {
    setAnswers({ ...answers, [questionId]: selectedIndex });
  };

  const handleSubmit = async () => {
    const token = localStorage.getItem('token');
    const answersArray = Object.keys(answers).map(quiz_id => ({
      quiz_id: parseInt(quiz_id),
      selected_answer: answers[quiz_id]
    }));

    try {
      const res = await axios.post('http://localhost:3000/api/quiz/submit', {
        stage_id: parseInt(id),
        answers: answersArray
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setResult(res.data);
      setSubmitted(true);
    } catch (error) {
      alert('خطا در ثبت پاسخ‌ها: ' + error.response?.data?.error);
    }
  };

  const isAllAnswered = questions.length > 0 && Object.keys(answers).length === questions.length;

  if (loading) {
    return <div style={{ textAlign: 'center', marginTop: '50px' }}>در حال بارگذاری سوالات...</div>;
  }

  if (submitted && result) {
    return (
      <div style={{ direction: 'rtl', maxWidth: '600px', margin: '50px auto', padding: '20px', textAlign: 'center' }}>
        <h2>📊 نتیجه آزمون</h2>
        <div style={{ padding: '20px', backgroundColor: result.passed ? '#e8f5e9' : '#ffebee', borderRadius: '8px' }}>
          <h3 style={{ color: result.passed ? 'green' : 'red' }}>
            {result.passed ? '🎉 قبول شدی!' : '😞 امتیاز کافی نیست'}
          </h3>
          <p>امتیاز شما: <strong>{result.totalScore}</strong> از ۱۰۰</p>
          <p>تعداد پاسخ‌های درست: {result.totalCorrect} از {result.totalQuestions}</p>
          <p>{result.message}</p>
        </div>
        <Link to="/dashboard">
          <button style={{ marginTop: '20px', padding: '12px 24px', backgroundColor: '#2196F3', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
            بازگشت به داشبورد
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div style={{ direction: 'rtl', maxWidth: '700px', margin: '30px auto', padding: '20px' }}>
      <Link to={`/stage/${id}`} style={{ textDecoration: 'none', color: '#2196F3' }}>← بازگشت به مرحله</Link>
      
      <h2 style={{ marginTop: '20px' }}>📝 آزمون مرحله</h2>
      <p style={{ color: '#666' }}>به هر سوال پاسخ دهید. حداقل نمره قبولی: ۸۰ از ۱۰۰</p>

      {questions.map((q, index) => (
        <div key={q.id} style={{ marginBottom: '25px', padding: '15px', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
          <h4>سوال {index + 1}: {q.question}</h4>
          <div style={{ marginTop: '10px' }}>
            {q.options.map((option, optIndex) => (
              <label key={optIndex} style={{ display: 'block', marginBottom: '8px', padding: '8px', backgroundColor: answers[q.id] === optIndex ? '#bbdefb' : 'white', borderRadius: '4px', cursor: 'pointer' }}>
                <input
                  type="radio"
                  name={`question_${q.id}`}
                  value={optIndex}
                  checked={answers[q.id] === optIndex}
                  onChange={() => handleAnswerSelect(q.id, optIndex)}
                  style={{ marginLeft: '10px' }}
                />
                {option}
              </label>
            ))}
          </div>
        </div>
      ))}

      <button
        onClick={handleSubmit}
        disabled={!isAllAnswered}
        style={{
          width: '100%',
          padding: '14px',
          backgroundColor: isAllAnswered ? '#4CAF50' : '#ccc',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          fontSize: '16px',
          cursor: isAllAnswered ? 'pointer' : 'not-allowed'
        }}
      >
        {isAllAnswered ? '📤 ارسال پاسخ‌ها' : `پاسخ ${Object.keys(answers).length} از ${questions.length} سوال داده شده`}
      </button>
    </div>
  );
}

export default QuizPage;