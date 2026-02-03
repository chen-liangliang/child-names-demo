/**
 * 主应用逻辑
 */
(function() {
  // 当前任务状态
  let currentTaskId = null;
  let pollingTimer = null;
  let pollAttempts = 0;
  let lastTheme = '';
  let lastTitle = '';

  /**
   * 初始化应用
   */
  function init() {
    bindEvents();
    loadHistoryFromLocalStorage();
    loadApiKey();
    checkServerHealth();
  }

  /**
   * 加载保存的 API Key
   */
  function loadApiKey() {
    const apiKeyInput = document.getElementById('api-key-input');
    if (!apiKeyInput) return;

    const savedKey = API_CONFIG.apiKey.get();
    if (savedKey) {
      // 显示部分掩码的 key
      apiKeyInput.value = savedKey.substring(0, 8) + '...' + savedKey.substring(savedKey.length - 4);
      apiKeyInput.dataset.fullKey = savedKey;
      showApiKeyStatus('success', 'API Key 已配置');
    }
  }

  /**
   * 处理保存 API Key
   */
  function handleSaveApiKey() {
    const apiKeyInput = document.getElementById('api-key-input');
    if (!apiKeyInput) return;

    const key = apiKeyInput.value.trim();

    if (!key) {
      showApiKeyStatus('error', '请输入 API Key');
      return;
    }

    // 如果用户没有修改（显示的是掩码格式），则不重新保存
    if (key.includes('...')) {
      showApiKeyStatus('success', 'API Key 已配置');
      return;
    }

    // 验证 API Key 格式
    if (!API_CONFIG.apiKey.isValid(key)) {
      showApiKeyStatus('error', 'API Key 格式不正确');
      return;
    }

    // 保存 API Key
    if (API_CONFIG.apiKey.set(key)) {
      apiKeyInput.dataset.fullKey = key;
      // 更新显示为掩码格式
      apiKeyInput.value = key.substring(0, 8) + '...' + key.substring(key.length - 4);
      showApiKeyStatus('success', 'API Key 保存成功');
    } else {
      showApiKeyStatus('error', '保存失败');
    }
  }

  /**
   * 显示 API Key 状态提示
   */
  function showApiKeyStatus(type, message) {
    const statusEl = document.getElementById('api-key-status');
    if (!statusEl) return;

    statusEl.textContent = message;
    statusEl.className = `config-status show ${type}`;

    // 3秒后自动隐藏
    setTimeout(() => {
      statusEl.classList.remove('show');
    }, 3000);
  }

  /**
   * 绑定事件监听器
   */
  function bindEvents() {
    // 表单提交
    UI.bindEvent('submit', '#newsletter-form', handleFormSubmit);

    // 快速选择按钮
    UI.elements.quickBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const theme = btn.dataset.theme;
        const title = btn.dataset.title;
        UI.setFormData(theme, title);
      });
    });

    // 新建任务按钮
    UI.bindEvent('click', '#new-task-btn', handleNewTask);

    // 重试按钮
    UI.bindEvent('click', '#retry-btn', handleRetry);

    // 返回按钮
    UI.bindEvent('click', '#back-btn', handleBack);

    // 保存 API Key 按钮
    const saveApiKeyBtn = document.getElementById('save-api-key-btn');
    if (saveApiKeyBtn) {
      saveApiKeyBtn.addEventListener('click', handleSaveApiKey);
    }
  }

  /**
   * 处理表单提交
   */
  async function handleFormSubmit(e) {
    e.preventDefault();

    const { theme, title } = UI.getFormData();

    if (!theme || !title) {
      alert('请填写主题和标题');
      return;
    }

    // 保存表单数据用于重试
    lastTheme = theme;
    lastTitle = title;

    // 禁用提交按钮
    UI.setSubmitButtonDisabled(true);

    try {
      // 创建生成任务
      const result = await API.createNewsletter(theme, title);
      currentTaskId = result.taskId;

      // 添加到历史记录
      UI.addHistoryItem({
        id: currentTaskId,
        theme,
        title,
        status: 'generating',
      });

      // 切换到进度界面
      UI.showProgress();
      UI.updateProgress(10, '正在生成提示词...');
      UI.updateProgressStep('prompt');

      // 开始轮询
      startPolling();
    } catch (error) {
      UI.showError(error.message);
      UI.setSubmitButtonDisabled(false);
    }
  }

  /**
   * 开始轮询任务状态
   */
  function startPolling() {
    pollAttempts = 0;
    pollTaskStatus();
  }

  /**
   * 轮询任务状态
   */
  async function pollTaskStatus() {
    if (!currentTaskId) return;

    // 检查最大尝试次数
    if (pollAttempts >= API_CONFIG.polling.maxAttempts) {
      stopPolling();
      UI.showError('生成超时，请稍后重试');
      UI.setSubmitButtonDisabled(false);
      return;
    }

    pollAttempts++;

    try {
      const task = await API.getTaskStatus(currentTaskId);

      // 更新进度
      UI.updateProgress(task.progress, getProgressText(task.status));

      // 根据状态更新步骤
      if (task.status === 'generating_image' || task.progress > 30) {
        UI.updateProgressStep('image');
      }

      // 更新历史记录状态
      UI.updateHistoryItemStatus(currentTaskId, task.status);

      // 检查任务是否完成
      if (task.status === 'completed') {
        stopPolling();
        UI.updateProgressStep('complete');
        UI.updateProgress(100, '完成！');

        // 更新历史记录的完整数据
        UI.updateHistoryItemData(task);

        UI.showResultData(task);
        UI.setSubmitButtonDisabled(false);
        return;
      }

      // 检查任务是否失败
      if (task.status === 'failed') {
        stopPolling();
        UI.showError(task.error || '生成失败，请重试');
        UI.setSubmitButtonDisabled(false);
        return;
      }

      // 继续轮询
      pollingTimer = setTimeout(pollTaskStatus, API_CONFIG.polling.interval);
    } catch (error) {
      console.error('[Polling Error]', error);
      // 网络错误时继续尝试
      pollingTimer = setTimeout(pollTaskStatus, API_CONFIG.polling.interval);
    }
  }

  /**
   * 停止轮询
   */
  function stopPolling() {
    if (pollingTimer) {
      clearTimeout(pollingTimer);
      pollingTimer = null;
    }
  }

  /**
   * 获取进度文本
   */
  function getProgressText(status) {
    const statusTextMap = {
      initializing: '准备中...',
      generating_prompt: '正在生成提示词...',
      generating_image: '正在绘制图片...',
      processing: '正在处理...',
      completed: '完成！',
      failed: '失败',
    };
    return statusTextMap[status] || '处理中...';
  }

  /**
   * 处理新建任务
   */
  function handleNewTask() {
    UI.showEmpty();
    UI.resetForm();
    UI.updateProgress(0);
    currentTaskId = null;
  }

  /**
   * 处理重试
   */
  function handleRetry() {
    if (lastTheme && lastTitle) {
      UI.setFormData(lastTheme, lastTitle);
    }
    UI.showEmpty();
    UI.updateProgress(0);
    currentTaskId = null;
  }

  /**
   * 处理返回
   */
  function handleBack() {
    UI.showEmpty();
    UI.updateProgress(0);
    currentTaskId = null;
  }

  /**
   * 检查服务器健康状态
   */
  async function checkServerHealth() {
    try {
      await API.healthCheck();
      console.log('[App] Server is healthy');
    } catch (error) {
      console.warn('[App] Server health check failed:', error.message);
      // 显示服务器连接提示
      const warning = document.createElement('div');
      warning.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 12px 20px;
        background: #FFE66D;
        color: #2C3E50;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        font-size: 14px;
        z-index: 1000;
      `;
      warning.textContent = '无法连接到服务器，请确保后端已启动';
      document.body.appendChild(warning);

      setTimeout(() => {
        warning.remove();
      }, 5000);
    }
  }

  /**
   * 从 localStorage 加载历史记录
   */
  function loadHistoryFromLocalStorage() {
    UI.loadHistoryFromLocalStorage();
  }

  // 页面加载完成后初始化
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // 页面卸载时清理
  window.addEventListener('beforeunload', () => {
    stopPolling();
  });
})();
