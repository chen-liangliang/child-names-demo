/**
 * 错误处理中间件
 */
const errorMiddleware = (err, req, res, next) => {
  console.error('[Error]', err);

  // 默认错误
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';

  // API 错误处理
  if (err.response) {
    statusCode = err.response.status || 500;
    message = err.response.data?.msg || err.response.data?.message || message;
  }

  // 验证错误
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = err.message;
  }

  res.status(statusCode).json({
    success: false,
    error: message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

module.exports = errorMiddleware;
