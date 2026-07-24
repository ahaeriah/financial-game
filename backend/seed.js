// seed.js - پر کردن دیتابیس با ۵ مرحله اولیه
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

// تعریف مدل Stage (همان ساختار داخل server.js)
const Stage = sequelize.define('Stage', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  story_text: { type: DataTypes.TEXT, allowNull: false },
  learning_content: { type: DataTypes.TEXT, allowNull: false },
  order_index: { type: DataTypes.INTEGER, allowNull: false, unique: true },
  xp_reward: { type: DataTypes.INTEGER, defaultValue: 100 },
  passing_score: { type: DataTypes.INTEGER, defaultValue: 80 },
});

const stagesData = [
  {
    order_index: 1,
    title: 'مرحله اول: ارزش پول',
    description: 'با مفهوم پول و ارزش آن آشنا می‌شویم.',
    story_text: 'سلام! من سارا هستم. امروز مادرم ۱۰ هزار تومان به من داد تا برای خودم خوراکی بخرم. اما من نمی‌دانم با این پول چه چیزی بخرم! تو می‌توانی به من کمک کنی؟',
    learning_content: 'پول وسیله‌ای است که با آن می‌توانیم چیزهای مورد نیاز خود را بخریم. هر چیز قیمت مخصوص به خود را دارد. ما باید یاد بگیریم که پول خود را برای چیزهای مفید خرج کنیم.'
  },
  {
    order_index: 2,
    title: 'مرحله دوم: پس‌انداز کردن',
    description: 'یاد می‌گیریم چگونه پول خود را پس‌انداز کنیم.',
    story_text: 'من یک عروسک قشنگ در ویترین مغازه دیدم که ۵۰ هزار تومان قیمت دارد. من هر هفته ۱۰ هزار تومان پول توجیبی می‌گیرم. چند هفته باید صبر کنم تا بتوانم عروسک را بخرم؟',
    learning_content: 'پس‌انداز یعنی مقداری از پول خود را هر بار کنار بگذاریم تا بتوانیم بعداً یک چیز بزرگتر یا مهم‌تر بخریم. برای پس‌انداز کردن باید حوصله داشته باشیم.'
  },
  {
    order_index: 3,
    title: 'مرحله سوم: بودجه‌بندی',
    description: 'یاد می‌گیریم برای مخارج خود برنامه ریزی کنیم.',
    story_text: 'من ۲۰ هزار تومان پول دارم و می‌خواهم هم یک بستنی بخرم (۵ هزار تومان) و هم یک دفتر نقاشی (۱۰ هزار تومان). آیا پول من کافی است؟ بعد از خرید چقدر پول برایم می‌ماند؟',
    learning_content: 'بودجه‌بندی یعنی قبل از خرید، برنامه ریزی کنیم که پول خود را چطور خرج کنیم. اول باید چیزهای ضروری را بنویسیم، بعد ببینیم چقدر پول برای تفریح داریم.'
  },
  {
    order_index: 4,
    title: 'مرحله چهارم: تشخیص نیاز از خواسته',
    description: 'یاد می‌گیریم بین نیازهای واقعی و خواسته‌هایمان تفاوت قائل شویم.',
    story_text: 'من یک کیف مدرسه دارم که هنوز سالم است، ولی یک کیف جدید و طرح‌دار در فروشگاه دیدم. از طرفی، خودکارم جوهرش تمام شده و به یک خودکار جدید نیاز دارم. کدام را باید بخرم؟',
    learning_content: 'نیازها چیزهایی هستند که بدون آنها نمی‌توانیم زندگی کنیم، مثل خوراک، پوشاک و لوازم مدرسه. خواسته‌ها چیزهایی هستند که دوست داریم داشته باشیم ولی ضروری نیستند.'
  },
  {
    order_index: 5,
    title: 'مرحله پنجم: کارآفرینی کوچک',
    description: 'با مفهوم کسب درآمد از راه خلاقیت آشنا می‌شویم.',
    story_text: 'من می‌خواهم برای خرید یک تبلت، پول جمع کنم. می‌توانم در خانه به مادرم کمک کنم و برای هر کار، مقداری پول بگیرم. همچنین می‌توانم نقاشی‌هایم را بفروشم. به نظر تو کدام راه بهتر است؟',
    learning_content: 'کارآفرینی یعنی با استفاده از استعداد و خلاقیت خود، کاری انجام دهیم و از آن درآمد کسب کنیم. حتی بچه‌ها هم می‌توانند کارآفرین باشند!'
  }
];

async function seed() {
  try {
    await sequelize.authenticate();
    console.log('🔌 اتصال به دیتابیس برقرار شد.');

    // حذف مراحل قبلی (تا دوباره تکرار نشوند)
    await Stage.destroy({ where: {}, truncate: true, cascade: true });
    console.log('🧹 مراحل قبلی پاک شدند.');

    // درج مراحل جدید
    for (const stage of stagesData) {
      await Stage.create(stage);
      console.log(`✅ مرحله "${stage.title}" با موفقیت اضافه شد.`);
    }

    console.log('🎉 همه ۵ مرحله با موفقیت به دیتابیس اضافه شدند!');
    process.exit(0);
  } catch (error) {
    console.error('❌ خطا در سید کردن:', error.message);
    process.exit(1);
  }
}

seed();