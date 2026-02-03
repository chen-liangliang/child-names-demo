const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const newsletterRoutes = require('./routes/newsletter.routes');
const errorMiddleware = require('./middleware/error.middleware');
const config = require('./config');

const app = express();

// 安全中间件
app.use(helmet());

// CORS 配置 - 允许所有来源（包括 file:// 协议）
app.use(cors({
  origin: '*',  // 允许所有来源，包括 file:// 协议
  credentials: true,
}));

// 日志
if (config.nodeEnv === 'development') {
  app.use(morgan('dev'));
}

// JSON 解析
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// 路由
app.use('/api', newsletterRoutes);

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 错误处理
app.use(errorMiddleware);

module.exports = app;
