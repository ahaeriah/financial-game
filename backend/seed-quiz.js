// seed-quiz.js - اضافه کردن سوالات چهارگزینه‌ای برای هر مرحله
require('dotenv').config();
const { Sequelize, DataTypes } = require('sequelize');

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

// تعریف مدل‌ها (ساختار یکسان با server.js)
const Stage = sequelize.define('Stage', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  order_index: { type: DataTypes.INTEGER, allowNull: false, unique: true },
});

const Quiz = sequelize.define('Quiz', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  stage_id: { type: DataTypes.INTEGER, allowNull: false },
  question: { type: DataTypes.TEXT, allowNull: false },
  options: { type: DataTypes.JSON, allowNull: false },
  correct_answer: { type: DataTypes.INTEGER, allowNull: false },
  order_index: { type: DataTypes.INTEGER, allowNull: false },
});

const quizData = [
  // مرحله ۱: ارزش پول
  {
    order_index: 1,
    question: 'پول چیست؟',
    options: ['یک وسیله برای خرید', 'یک نوع خوراکی', 'یک بازی کامپیوتری', 'یک نوع گل'],
    correct_answer: 0
  },
  {
    order_index: 2,
    question: 'با پول چه کاری می‌توانیم انجام دهیم؟',
    options: ['فقط خوراکی بخریم', 'وسایل مورد نیاز خود را بخریم', 'فقط بازی کنیم', 'هیچ کاری'],
    correct_answer: 1
  },
  {
    order_index: 3,
    question: 'برای خرید یک خودکار ۵ هزار تومانی با پول ۱۰ هزار تومانی، چقدر پول برمی‌گردد؟',
    options: ['۲ هزار تومان', '۳ هزار تومان', '۵ هزار تومان', '۱۰ هزار تومان'],
    correct_answer: 2
  },

  // مرحله ۲: پس‌انداز کردن
  {
    order_index: 1,
    question: 'پس‌انداز یعنی چه؟',
    options: ['همه پول را خرج کردن', 'مقداری از پول را کنار گذاشتن', 'پول را به دیگران دادن', 'پول را دور انداختن'],
    correct_answer: 1
  },
  {
    order_index: 2,
    question: 'اگر هر هفته ۵ هزار تومان پس‌انداز کنم، بعد از ۴ هفته چقدر پول دارم؟',
    options: ['۱۰ هزار تومان', '۱۵ هزار تومان', '۲۰ هزار تومان', '۲۵ هزار تومان'],
    correct_answer: 2
  },
  {
    order_index: 3,
    question: 'برای خرید یک اسباب‌بازی ۳۰ هزار تومانی با پس‌انداز هفتگی ۱۰ هزار تومان، چند هفته باید صبر کنم؟',
    options: ['۱ هفته', '۲ هفته', '۳ هفته', '۴ هفته'],
    correct_answer: 2
  },

  // مرحله ۳: بودجه‌بندی
  {
    order_index: 1,
    question: 'بودجه‌بندی یعنی چه؟',
    options: ['برنامه‌ریزی برای خرج کردن پول', 'همه پول را یکجا خرج کردن', 'پول قرض گرفتن', 'پول را پنهان کردن'],
    correct_answer: 0
  },
  {
    order_index: 2,
    question: 'اگر ۲۰ هزار تومان داشته باشم و یک کتاب ۱۲ هزار تومانی و یک مداد ۳ هزار تومانی بخرم، چقدر پول برایم می‌ماند؟',
    options: ['۳ هزار تومان', '۵ هزار تومان', '۷ هزار تومان', '۱۰ هزار تومان'],
    correct_answer: 1
  },
  {
    order_index: 3,
    question: 'در بودجه‌بندی، اولویت با چیست؟',
    options: ['خرید تنقلات', 'خرید وسایل ضروری', 'خرید بازی', 'خرید لباس جدید'],
    correct_answer: 1
  },

  // مرحله ۴: تشخیص نیاز از خواسته
  {
    order_index: 1,
    question: 'نیاز چیست؟',
    options: ['چیزی که بدون آن نمی‌توانیم زندگی کنیم', 'چیزی که دوست داریم داشته باشیم', 'چیزی که گران است', 'چیزی که قشنگ است'],
    correct_answer: 0
  },
  {
    order_index: 2,
    question: 'کدام یک از موارد زیر "نیاز" محسوب می‌شود؟',
    options: ['عروسک جدید', 'تنقلات', 'نان', 'بازی ویدئویی'],
    correct_answer: 2
  },
  {
    order_index: 3,
    question: 'کدام یک از موارد زیر "خواسته" محسوب می‌شود؟',
    options: ['خوراک', 'پوشاک', 'عروسک جدید', 'کتاب درسی'],
    correct_answer: 2
  },

  // مرحله ۵: کارآفرینی کوچک
  {
    order_index: 1,
    question: 'کارآفرینی یعنی چه؟',
    options: ['درآمد کسب کردن از راه خلاقیت', 'فقط پول گرفتن از دیگران', 'بیکار بودن', 'فقط درس خواندن'],
    correct_answer: 0
  },
  {
    order_index: 2,
    question: 'کودکان چگونه می‌توانند کارآفرین باشند؟',
    options: ['با فروش نقاشی‌های خود', 'با تماشای تلویزیون', 'با بازی کردن', 'با خوابیدن'],
    correct_answer: 0
  },
  {
    order_index: 3,
    question: 'کارآفرینی به ما چه کمکی می‌کند؟',
    options: ['پول بیشتری به دست می‌آوریم', 'تنبل می‌شویم', 'بیکار می‌مانیم', 'هیچ کمکی نمی‌کند'],
    correct_answer: 0
  }
];

async function seedQuiz() {
  try {
    await sequelize.authenticate();
    console.log('🔌 اتصال به دیتابیس برقرار شد.');

    // گرفتن همه مراحل
    const stages = await Stage.findAll({ order: [['order_index', 'ASC']] });
    
    // حذف سوالات قبلی
    await Quiz.destroy({ where: {}, truncate: true, cascade: true });
    console.log('🧹 سوالات قبلی پاک شدند.');

    // اضافه کردن سوالات جدید
    let counter = 0;
    for (const stage of stages) {
      const stageQuestions = quizData.filter(q => q.order_index === stage.order_index);
      for (const q of stageQuestions) {
        await Quiz.create({
          stage_id: stage.id,
          question: q.question,
          options: q.options,
          correct_answer: q.correct_answer,
          order_index: q.order_index,
        });
        counter++;
        console.log(`✅ سوال ${counter} برای مرحله ${stage.order_index} اضافه شد.`);
      }
    }

    console.log(`🎉 ${counter} سوال با موفقیت به دیتابیس اضافه شدند!`);
    process.exit(0);
  } catch (error) {
    console.error('❌ خطا در سید کردن سوالات:', error.message);
    process.exit(1);
  }
}

seedQuiz();