require('dotenv').config();

module.exports = {
  // 服务配置
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT, 10) || 3000,
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:8080',

  // LLM API 配置
  llm: {
    apiKey: process.env.LLM_API_KEY,
    apiUrl: process.env.LLM_API_URL || 'https://api.openai.com/v1/chat/completions',
    model: process.env.LLM_MODEL || 'gpt-4',
  },

  // Nano Banana Pro API 配置
  nanoBanana: {
    apiKey: process.env.NANO_BANANA_API_KEY,
    createTaskUrl: 'https://api.kie.ai/api/v1/jobs/createTask',
    queryTaskUrl: 'https://api.kie.ai/api/v1/jobs/recordInfo',
  },

  // 轮询配置
  polling: {
    interval: parseInt(process.env.POLL_INTERVAL, 10) || 2000,
    maxAttempts: parseInt(process.env.POLL_MAX_ATTEMPTS, 10) || 60,
  },
};
