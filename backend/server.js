// ============================================================
// server.js - نسخه نهایی با تمام قابلیت‌ها
// ============================================================
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Sequelize, DataTypes } = require('sequelize');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json());

// ---------- اتصال به دیتابیس ----------
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'postgres',
    logging: false,
  }
);

(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ اتصال به دیتابیس PostgreSQL با موفقیت برقرار شد!');
  } catch (error) {
    console.error('❌ خطا در اتصال به دیتابیس:', error.message);
  }
})();

// ============================================================
// مدل‌ها (Tables)
// ============================================================

// ---------- مدل User ----------
const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  password_hash: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.ENUM('child', 'parent', 'teacher', 'admin'),
    defaultValue: 'child',
  },
  avatar: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  parent_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  is_approved: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
}, {
  timestamps: true,
});

// ---------- مدل Stage ----------
const Stage = sequelize.define('Stage', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
  },
  story_text: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  learning_content: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  order_index: {
    type: DataTypes.INTEGER,
    allowNull: false,
    unique: true,
  },
  xp_reward: {
    type: DataTypes.INTEGER,
    defaultValue: 100,
  },
  passing_score: {
    type: DataTypes.INTEGER,
    defaultValue: 80,
  },
}, { timestamps: true });

// ---------- مدل Progress ----------
const Progress = sequelize.define('Progress', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  stage_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  quiz_score: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  game_score: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  total_score: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  passed: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  submitted_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
}, { timestamps: true });

// ---------- مدل Quiz ----------
const Quiz = sequelize.define('Quiz', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  stage_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  question: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  options: {
    type: DataTypes.JSON,
    allowNull: false,
  },
  correct_answer: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  order_index: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
}, { timestamps: true });

// ---------- مدل QuizSubmission ----------
const QuizSubmission = sequelize.define('QuizSubmission', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  stage_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  quiz_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  selected_answer: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  is_correct: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
}, { timestamps: true });

// ---------- مدل MiniGame ----------
const MiniGame = sequelize.define('MiniGame', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  stage_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  config: {
    type: DataTypes.JSON,
    allowNull: false,
  },
  score_formula: {
    type: DataTypes.STRING,
    defaultValue: 'correct_count * 10',
  },
}, { timestamps: true });

// ---------- مدل Badge ----------
const Badge = sequelize.define('Badge', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  icon: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  criteria: {
    type: DataTypes.JSON,
    allowNull: false,
  },
}, { timestamps: true });

// ---------- مدل UserBadge ----------
const UserBadge = sequelize.define('UserBadge', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  badge_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  earned_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
}, { timestamps: true });

// ============================================================
// همگام‌سازی دیتابیس (ساخت جداول)
// ============================================================
(async () => {
  try {
    await sequelize.sync({ alter: true });
    console.log('✅ جداول دیتابیس با موفقیت ساخته/بروزرسانی شدند.');
  } catch (error) {
    console.error('❌ خطا در همگام‌سازی دیتابیس:', error.message);
  }
})();

// ============================================================
// توابع کمکی
// ============================================================
const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};

const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

const authMiddleware = async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ error: 'توکن ارائه نشده است' });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'توکن نامعتبر است' });
  }
};

// ============================================================
// مسیرهای API
// ============================================================

// ---------- احراز هویت ----------
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, role = 'child' } = req.body;
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: 'این ایمیل قبلاً ثبت شده است' });
    }
    const hashed = await hashPassword(password);
    const newUser = await User.create({
      name,
      email,
      password_hash: hashed,
      role,
    });
    const token = generateToken(newUser);
    res.status(201).json({
      message: '✅ ثبت‌نام با موفقیت انجام شد',
      token,
      user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role }
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ error: 'ایمیل یا رمز عبور اشتباه است' });
    }
    const isValid = await bcrypt.compare(password, user.password_hash);
    if (!isValid) {
      return res.status(401).json({ error: 'ایمیل یا رمز عبور اشتباه است' });
    }
    const token = generateToken(user);
    res.json({
      message: '✅ ورود موفق',
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/api/users/me', authMiddleware, async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ['password_hash'] }
    });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/users/count', async (req, res) => {
  try {
    const count = await User.count();
    res.json({ count, message: `تعداد کاربران: ${count}` });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ---------- مراحل ----------
app.get('/api/stages', authMiddleware, async (req, res) => {
  try {
    const stages = await Stage.findAll({ order: [['order_index', 'ASC']] });
    const progresses = await Progress.findAll({ where: { user_id: req.user.id } });

    const stagesWithStatus = stages.map(stage => {
      const progress = progresses.find(p => p.stage_id === stage.id);
      let unlocked = false;
      if (stage.order_index === 1) {
        unlocked = true;
      } else {
        const prevStage = stages.find(s => s.order_index === stage.order_index - 1);
        if (prevStage) {
          const prevProgress = progresses.find(p => p.stage_id === prevStage.id);
          if (prevProgress && prevProgress.passed) {
            unlocked = true;
          }
        }
      }
      return {
        ...stage.toJSON(),
        completed: !!progress,
        passed: progress?.passed || false,
        score: progress?.total_score || 0,
        unlocked: unlocked,
      };
    });

    res.json(stagesWithStatus);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/stages/:id', authMiddleware, async (req, res) => {
  try {
    const stage = await Stage.findByPk(req.params.id);
    if (!stage) {
      return res.status(404).json({ error: 'مرحله پیدا نشد' });
    }
    res.json(stage);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ---------- آزمون ----------
app.get('/api/quiz/:stageId', authMiddleware, async (req, res) => {
  try {
    const questions = await Quiz.findAll({
      where: { stage_id: req.params.stageId },
      order: [['order_index', 'ASC']],
      attributes: { exclude: ['correct_answer'] }
    });
    res.json(questions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/quiz/submit', authMiddleware, async (req, res) => {
  try {
    const { stage_id, answers } = req.body;
    const userId = req.user.id;

    let totalCorrect = 0;
    const totalQuestions = answers.length;

    for (const ans of answers) {
      const quiz = await Quiz.findByPk(ans.quiz_id);
      if (!quiz) continue;
      const isCorrect = quiz.correct_answer === ans.selected_answer;
      if (isCorrect) totalCorrect++;
      await QuizSubmission.create({
        user_id: userId,
        stage_id: stage_id,
        quiz_id: ans.quiz_id,
        selected_answer: ans.selected_answer,
        is_correct: isCorrect,
      });
    }

    const scorePerQuestion = 100 / totalQuestions;
    const quizScore = Math.round(totalCorrect * scorePerQuestion);

    // پیدا کردن یا ایجاد رکورد Progress
    let progress = await Progress.findOne({
      where: { user_id: userId, stage_id: stage_id }
    });

    if (!progress) {
      progress = await Progress.create({
        user_id: userId,
        stage_id: stage_id,
        quiz_score: quizScore,
        game_score: 0,
        total_score: quizScore,
        passed: false,
      });
    } else {
      // فقط امتیاز آزمون را به‌روز می‌کنیم
      progress.quiz_score = quizScore;
      // مجموع را محاسبه می‌کنیم
      progress.total_score = progress.quiz_score + progress.game_score;
      // شرط قبولی را بررسی می‌کنیم
      progress.passed = (progress.quiz_score > 0 && progress.game_score > 0 && progress.total_score >= 80);
      await progress.save();
    }

    res.json({
      quizScore,
      gameScore: progress.game_score,
      totalScore: progress.total_score,
      passed: progress.passed,
      totalCorrect,
      totalQuestions,
      message: progress.passed ? '✅ قبول شدی! مرحله بعد باز شد.' : '❌ امتیاز کافی نیست، مینی‌گیم را هم انجام بده یا دوباره تلاش کن.',
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ---------- مینی‌گیم ----------
app.get('/api/game/:stageId', authMiddleware, async (req, res) => {
  try {
    const game = await MiniGame.findOne({
      where: { stage_id: req.params.stageId }
    });
    if (!game) {
      return res.status(404).json({ error: 'مینی‌گیم برای این مرحله یافت نشد' });
    }
    res.json(game);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/game/submit', authMiddleware, async (req, res) => {
  try {
    const { stage_id, score } = req.body;
    const userId = req.user.id;

    // امتیاز مینی‌گیم: حداکثر ۳۰ امتیاز (هر پاسخ درست ۱۰ امتیاز)
    const gameScore = Math.min(score * 10, 30);

    let progress = await Progress.findOne({
      where: { user_id: userId, stage_id: stage_id }
    });

    if (!progress) {
      // اگر هنوز آزمون انجام نشده، فقط game_score را ثبت می‌کنیم
      progress = await Progress.create({
        user_id: userId,
        stage_id: stage_id,
        quiz_score: 0,
        game_score: gameScore,
        total_score: gameScore,
        passed: false,
      });
    } else {
      progress.game_score = gameScore;
      progress.total_score = progress.quiz_score + progress.game_score;
      progress.passed = progress.total_score >= 80;
      await progress.save();
    }

    res.json({
      message: 'امتیاز مینی‌گیم ثبت شد!',
      gameScore,
      totalScore: progress.total_score,
      passed: progress.passed,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ---------- نشان‌ها ----------
app.get('/api/badges', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const allBadges = await Badge.findAll();
    const userBadges = await UserBadge.findAll({
      where: { user_id: userId }
    });

    const badgesWithStatus = allBadges.map(badge => ({
      ...badge.toJSON(),
      earned: userBadges.some(ub => ub.badge_id === badge.id),
      earned_at: userBadges.find(ub => ub.badge_id === badge.id)?.earned_at || null,
    }));

    res.json(badgesWithStatus);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/badges/check', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const progresses = await Progress.findAll({ where: { user_id: userId } });
    const totalXP = progresses.reduce((sum, p) => sum + p.total_score, 0);
    const passedStages = progresses.filter(p => p.passed).length;
    const avgScore = progresses.length > 0
      ? progresses.reduce((sum, p) => sum + p.total_score, 0) / progresses.length
      : 0;

    const allBadges = await Badge.findAll();
    const earnedBadges = await UserBadge.findAll({ where: { user_id: userId } });
    const earnedBadgeIds = earnedBadges.map(ub => ub.badge_id);

    const newlyEarned = [];

    for (const badge of allBadges) {
      if (earnedBadgeIds.includes(badge.id)) continue;
      let earned = false;
      const criteria = badge.criteria;

      if (badge.name === 'کارشناس مالی') {
        if (totalXP >= criteria.minXP) {
          earned = true;
        }
      } else if (badge.name === 'دانشمند مالی') {
        if (totalXP >= criteria.minXP && avgScore >= criteria.avgQuizScore) {
          earned = true;
        }
      } else if (badge.name === 'سفیر مالی') {
        if (totalXP >= criteria.minXP && passedStages === 5) {
          earned = true;
        }
      }

      if (earned) {
        await UserBadge.create({
          user_id: userId,
          badge_id: badge.id,
        });
        newlyEarned.push(badge);
      }
    }

    res.json({
      message: newlyEarned.length > 0 ? '🎉 نشان جدید کسب کردید!' : 'نشان جدیدی برای اعطا وجود ندارد',
      newlyEarned,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ---------- مسیر اصلی ----------
app.get('/', (req, res) => {
  res.json({ message: '🚀 بک‌اند بازی سواد مالی با موفقیت اجرا شد!' });
});

// ============================================================
// راه‌اندازی سرور
// ============================================================
const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ سرور روی پورت ${PORT} در حال اجراست`);
  console.log(`👈 برای تست به آدرس http://localhost:${PORT} بروید`);
});