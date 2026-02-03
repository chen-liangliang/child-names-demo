/**
 * API 通信模块
 */
const API = (function() {
  /**
   * 获取基础 URL
   */
  function getBaseUrl() {
    return API_CONFIG.baseUrl;
  }

  /**
   * 发送请求的通用方法
   */
  async function request(endpoint, options = {}) {
    const baseUrl = getBaseUrl();
    const url = `${baseUrl}/api${endpoint}`;

    console.log('[API Request]', url);

    try {
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || '请求失败');
      }

      return data.data;
    } catch (error) {
      console.error('[API Error]', error);
      throw error;
    }
  }

  /**
   * 创建识字小报生成任务
   */
  async function createNewsletter(theme, title) {
    // 从 localStorage 获取 API Key
    const apiKey = API_CONFIG.apiKey.get();

    const requestBody = { theme, title };

    // 如果有用户配置的 API Key，包含在请求中
    if (apiKey) {
      requestBody.apiKey = apiKey;
    }

    return request('/newsletter/generate', {
      method: 'POST',
      body: JSON.stringify(requestBody),
    });
  }

  /**
   * 查询任务状态
   */
  async function getTaskStatus(taskId) {
    return request(`/newsletter/status/${taskId}`);
  }

  /**
   * 获取所有任务列表
   */
  async function getAllTasks() {
    return request('/newsletter/tasks');
  }

  /**
   * 健康检查
   */
  async function healthCheck() {
    return request('/health');
  }

  // 公开 API
  return {
    createNewsletter,
    getTaskStatus,
    getAllTasks,
    healthCheck,
  };
})();
