// seed-games-badges.js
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

const Stage = sequelize.define('Stage', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  order_index: { type: DataTypes.INTEGER, allowNull: false, unique: true },
});

const MiniGame = sequelize.define('MiniGame', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  stage_id: { type: DataTypes.INTEGER, allowNull: false },
  config: { type: DataTypes.JSON, allowNull: false },
});

const Badge = sequelize.define('Badge', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false, unique: true },
  description: { type: DataTypes.TEXT, allowNull: false },
  icon: { type: DataTypes.STRING, allowNull: false },
  criteria: { type: DataTypes.JSON, allowNull: false },
});

const gameConfigs = [
  {
    order_index: 1,
    config: {
      questions: [
        { text: 'کدام یک پول است؟', options: ['اسکناس', 'کتاب', 'مداد', 'کیف'], correct: 0 },
        { text: 'ارزش سکه ۱۰۰۰ تومانی چیست؟', options: ['۱۰۰۰ تومان', '۱۰۰ تومان', '۱۰۰۰۰ تومان', '۱۰۰۰۰۰ تومان'], correct: 0 },
        { text: 'برای خرید یک نان ۲ هزار تومانی با پول ۵ هزار تومانی، چقدر برمی‌گردد؟', options: ['۱۰۰۰', '۲۰۰۰', '۳۰۰۰', '۴۰۰۰'], correct: 2 },
      ],
      timeLimit: 30,
    },
  },
  {
    order_index: 2,
    config: {
      questions: [
        { text: 'پس‌انداز یعنی چه؟', options: ['خرج کردن', 'کنار گذاشتن', 'هدیه دادن', 'دور انداختن'], correct: 1 },
        { text: 'اگر هر روز ۱۰۰۰ تومان پس‌انداز کنم، در ۱۰ روز چقدر دارم؟', options: ['۵۰۰۰', '۱۰۰۰۰', '۱۵۰۰۰', '۲۰۰۰۰'], correct: 1 },
        { text: 'کدام یک برای پس‌انداز بهتر است؟', options: ['قلک', 'کیسه', 'جعبه', 'همه'], correct: 3 },
      ],
      timeLimit: 30,
    },
  },
  {
    order_index: 3,
    config: {
      questions: [
        { text: 'بودجه‌بندی چیست؟', options: ['برنامه ریزی', 'بازی کردن', 'خرید کردن', 'فروش کردن'], correct: 0 },
        { text: 'با ۱۵ هزار تومان، کدام خرید ممکن است؟', options: ['کتاب ۱۰ هزار و مداد ۵ هزار', 'کیف ۲۰ هزار', 'عروسک ۱۸ هزار', 'هیچکدام'], correct: 0 },
        { text: 'برای خرید یک چیز ۱۲ هزار تومانی با پول ۲۰ هزار تومانی، چقدر می‌ماند؟', options: ['۶۰۰۰', '۷۰۰۰', '۸۰۰۰', '۹۰۰۰'], correct: 2 },
      ],
      timeLimit: 30,
    },
  },
  {
    order_index: 4,
    config: {
      questions: [
        { text: 'کدام یک نیاز است؟', options: ['عروسک', 'نان', 'بازی', 'لباس جدید'], correct: 1 },
        { text: 'کدام یک خواسته است؟', options: ['مسکن', 'خوراک', 'پوشاک', 'بازی ویدئویی'], correct: 3 },
        { text: 'تفاوت نیاز و خواسته چیست؟', options: ['نیاز ضروری است', 'خواسته ضروری است', 'هر دو یکسانند', 'تفاوتی ندارند'], correct: 0 },
      ],
      timeLimit: 30,
    },
  },
  {
    order_index: 5,
    config: {
      questions: [
        { text: 'کارآفرین کیست؟', options: ['کسی که کار می‌کند', 'کسی که خلاق است', 'کسی که پول دارد', 'همه موارد'], correct: 1 },
        { text: 'کودکان چگونه کارآفرین می‌شوند؟', options: ['با فروش نقاشی', 'با بازی کردن', 'با درس خواندن', 'با خوابیدن'], correct: 0 },
        { text: 'مهم‌ترین ویژگی کارآفرین چیست؟', options: ['خلاقیت', 'پول زیاد', 'محبوبیت', 'قدرت'], correct: 0 },
      ],
      timeLimit: 30,
    },
  },
];

const badgesData = [
  {
    name: 'کارشناس مالی',
    description: 'حداقل ۱۵۰ امتیاز و ۲ هفته فعالیت مداوم',
    icon: '💰',
    criteria: { minXP: 150, minWeeks: 2 },
  },
  {
    name: 'دانشمند مالی',
    description: 'حداقل ۳۲۰ امتیاز و میانگین نمره آزمون بالای ۸۰٪',
    icon: '🧪',
    criteria: { minXP: 320, avgQuizScore: 80 },
  },
  {
    name: 'سفیر مالی',
    description: '۵۰۰ امتیاز، تکمیل همه ماموریت‌ها و حضور در ۵ هفته',
    icon: '🌟',
    criteria: { minXP: 500, allMissions: true, allWeeks: true },
  },
];

async function seedGamesAndBadges() {
  try {
    await sequelize.authenticate();
    console.log('🔌 اتصال به دیتابیس برقرار شد.');

    const stages = await Stage.findAll({ order: [['order_index', 'ASC']] });
    
    // اضافه کردن مینی‌گیم‌ها
    await MiniGame.destroy({ where: {}, truncate: true, cascade: true });
    for (const stage of stages) {
      const config = gameConfigs.find(g => g.order_index === stage.order_index);
      if (config) {
        await MiniGame.create({
          stage_id: stage.id,
          config: config.config,
        });
        console.log(`✅ مینی‌گیم مرحله ${stage.order_index} اضافه شد.`);
      }
    }

    // اضافه کردن نشان‌ها
    await Badge.destroy({ where: {}, truncate: true, cascade: true });
    for (const badge of badgesData) {
      await Badge.create(badge);
      console.log(`✅ نشان "${badge.name}" اضافه شد.`);
    }

    console.log('🎉 همه چیز با موفقیت اضافه شد!');
    process.exit(0);
  } catch (error) {
    console.error('❌ خطا:', error.message);
    process.exit(1);
  }
}

seedGamesAndBadges();