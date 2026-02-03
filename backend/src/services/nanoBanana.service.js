const axios = require('axios');
const config = require('../config');

class NanoBananaService {
  constructor() {
    this.defaultApiKey = config.nanoBanana.apiKey;
    this.createTaskUrl = config.nanoBanana.createTaskUrl;
    this.queryTaskUrl = config.nanoBanana.queryTaskUrl;
  }

  /**
   * 获取 API Key（优先使用用户提供的）
   */
  getApiKey(userApiKey) {
    return userApiKey || this.defaultApiKey;
  }

  /**
   * 创建图片生成任务
   * @param {string} prompt - 提示词
   * @param {object} options - 可选参数
   * @param {string} userApiKey - 用户提供的 API Key
   * @returns {Promise<string>} taskId
   */
  async createTask(prompt, options = {}, userApiKey = null) {
    try {
      const apiKey = this.getApiKey(userApiKey);

      if (!apiKey) {
        throw new Error('API Key is required. Please configure your Nano Banana Pro API Key.');
      }

      const requestData = {
        model: 'nano-banana-pro',
        input: {
          prompt,
          image_input: options.image_input || [],
          aspect_ratio: options.aspect_ratio || '3:4',
          resolution: options.resolution || '2K',
          output_format: options.output_format || 'png',
        },
      };

      console.log('[NanoBanana] Creating task with prompt length:', prompt.length);

      const response = await axios.post(this.createTaskUrl, requestData, {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.data.code !== 200) {
        throw new Error(`NanoBanana API error: ${response.data.msg}`);
      }

      const taskId = response.data.data.taskId;
      console.log('[NanoBanana] Task created:', taskId);
      return taskId;
    } catch (error) {
      console.error('[NanoBanana] Create task error:', error.response?.data || error.message);
      throw new Error(`Failed to create image generation task: ${error.message}`);
    }
  }

  /**
   * 查询任务状态
   * @param {string} taskId - 任务ID
   * @param {string} userApiKey - 用户提供的 API Key
   * @returns {Promise<object>} 任务状态信息
   */
  async getTaskStatus(taskId, userApiKey = null) {
    try {
      const apiKey = this.getApiKey(userApiKey);

      if (!apiKey) {
        throw new Error('API Key is required to query task status.');
      }

      const response = await axios.get(`${this.queryTaskUrl}?taskId=${taskId}`, {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
        },
      });

      if (response.data.code !== 200) {
        throw new Error(`NanoBanana API error: ${response.data.msg}`);
      }

      return response.data.data;
    } catch (error) {
      console.error('[NanoBanana] Get task status error:', error.response?.data || error.message);
      throw new Error(`Failed to get task status: ${error.message}`);
    }
  }

  /**
   * 轮询任务直到完成
   * @param {string} taskId - 任务ID
   * @param {function} onProgress - 进度回调
   * @param {string} userApiKey - 用户提供的 API Key
   * @returns {Promise<object>} 任务结果
   */
  async pollTask(taskId, onProgress, userApiKey = null) {
    const maxAttempts = config.polling.maxAttempts;
    const interval = config.polling.interval;
    let attempts = 0;

    while (attempts < maxAttempts) {
      attempts++;

      try {
        const taskData = await this.getTaskStatus(taskId, userApiKey);

        // 通知进度
        if (onProgress) {
          onProgress({
            attempts,
            maxAttempts,
            state: taskData.state,
            progress: Math.min((attempts / 20) * 100, 95),
          });
        }

        if (taskData.state === 'success') {
          console.log('[NanoBanana] Task completed successfully');

          // 解析结果
          const resultJson = JSON.parse(taskData.resultJson);
          return {
            state: 'success',
            urls: resultJson.resultUrls || [],
            costTime: taskData.costTime,
            completeTime: taskData.completeTime,
          };
        }

        if (taskData.state === 'fail') {
          throw new Error(`Task failed: ${taskData.failMsg || 'Unknown error'}`);
        }

        // 等待后继续轮询
        await this.sleep(interval);
      } catch (error) {
        if (attempts >= maxAttempts) {
          throw error;
        }
        await this.sleep(interval);
      }
    }

    throw new Error('Task timeout: maximum polling attempts reached');
  }

  /**
   * 生成完整流程：创建任务并轮询结果
   * @param {string} prompt - 提示词
   * @param {object} options - 可选参数
   * @param {function} onProgress - 进度回调
   * @param {string} userApiKey - 用户提供的 API Key
   * @returns {Promise<object>} 生成结果
   */
  async generate(prompt, options = {}, onProgress, userApiKey = null) {
    const taskId = await this.createTask(prompt, options, userApiKey);
    return await this.pollTask(taskId, onProgress, userApiKey);
  }

  /**
   * 延迟工具
   * @param {number} ms - 毫秒
   */
  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

module.exports = new NanoBananaService();
