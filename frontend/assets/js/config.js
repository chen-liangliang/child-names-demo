/**
 * API 配置模块
 * 包含 API 密钥管理
 */
const API_CONFIG = {
  // 基础 URL - 固定使用本地后端
  get baseUrl() {
    return 'http://localhost:3000';
  },

  // 轮询配置
  polling: {
    interval: 2000,  // 2秒
    maxAttempts: 60, // 最多60次（2分钟）
  },

  /**
   * API 密钥管理
   */
  apiKey: {
    // 存储键名
    STORAGE_KEY: 'nano_banana_api_key',

    /**
     * 获取存储的 API Key
     */
    get() {
      return localStorage.getItem(this.STORAGE_KEY) || '';
    },

    /**
     * 保存 API Key
     */
    set(key) {
      if (key && key.trim()) {
        localStorage.setItem(this.STORAGE_KEY, key.trim());
        return true;
      }
      return false;
    },

    /**
     * 删除 API Key
     */
    remove() {
      localStorage.removeItem(this.STORAGE_KEY);
    },

    /**
     * 检查是否有 API Key
     */
    exists() {
      const key = this.get();
      return key && key.trim().length > 0;
    },

    /**
     * 验证 API Key 格式（基础验证）
     */
    isValid(key) {
      if (!key) return false;
      const trimmed = key.trim();
      // Nano Banana Pro 的 API Key 通常是十六进制字符串，长度一般在 30-50 字符
      return trimmed.length >= 20 && /^[a-zA-Z0-9_-]+$/.test(trimmed);
    },
  },
};

// 导出配置
if (typeof module !== 'undefined' && module.exports) {
  module.exports = API_CONFIG;
}
