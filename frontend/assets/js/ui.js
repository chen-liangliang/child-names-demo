/**
 * UI 交互模块
 * 左右分栏布局版本
 */
const UI = (function() {
  // DOM 元素缓存
  const elements = {
    // 状态容器
    emptyState: document.getElementById('empty-state'),
    progressState: document.getElementById('progress-state'),
    resultState: document.getElementById('result-state'),
    errorState: document.getElementById('error-state'),

    // 输入表单
    form: document.getElementById('newsletter-form'),
    themeInput: document.getElementById('theme'),
    titleInput: document.getElementById('title'),
    submitBtn: document.getElementById('submit-btn'),
    quickBtns: document.querySelectorAll('.quick-btn'),

    // 进度元素
    progressStatus: document.getElementById('progress-status'),
    progressRing: document.getElementById('progress-ring'),
    progressPercent: document.getElementById('progress-percent'),
    progressSteps: document.querySelectorAll('.progress-step'),

    // 结果元素
    resultTitle: document.getElementById('result-title'),
    resultImage: document.getElementById('result-image'),
    downloadBtn: document.getElementById('download-btn'),
    newTaskBtn: document.getElementById('new-task-btn'),
    vocabularyList: document.getElementById('vocabulary-list'),

    // 错误元素
    errorMessage: document.getElementById('error-message'),
    retryBtn: document.getElementById('retry-btn'),
    backBtn: document.getElementById('back-btn'),

    // 历史记录
    historyCard: document.getElementById('history-card'),
    historyList: document.getElementById('history-list'),
  };

  /**
   * 显示指定状态
   */
  function showState(stateName) {
    const states = ['empty', 'progress', 'result', 'error'];
    states.forEach(state => {
      const element = elements[`${state}State`];
      if (element) {
        element.style.display = state === stateName ? 'flex' : 'none';
      }
    });
  }

  /**
   * 显示空状态
   */
  function showEmpty() {
    showState('empty');
  }

  /**
   * 显示进度状态
   */
  function showProgress() {
    showState('progress');
  }

  /**
   * 显示结果状态
   */
  function showResult() {
    showState('result');
  }

  /**
   * 显示错误状态
   */
  function showError(message) {
    showState('error');
    if (elements.errorMessage) {
      elements.errorMessage.textContent = message || '生成失败，请重试';
    }
  }

  /**
   * 更新进度环
   */
  function updateProgress(progress, status) {
    const percentage = Math.min(Math.round(progress), 100);

    if (elements.progressPercent) {
      elements.progressPercent.textContent = `${percentage}%`;
    }

    if (elements.progressRing) {
      const circumference = 283;
      const offset = circumference - (percentage / 100) * circumference;
      elements.progressRing.style.strokeDashoffset = offset;
    }

    if (elements.progressStatus && status) {
      elements.progressStatus.textContent = status;
    }
  }

  /**
   * 更新进度步骤
   */
  function updateProgressStep(stepName) {
    elements.progressSteps.forEach(step => {
      const stepType = step.dataset.step;
      step.classList.remove('active', 'completed');

      if (stepType === stepName) {
        step.classList.add('active');
      } else if (
        (stepName === 'image' && stepType === 'prompt') ||
        (stepName === 'complete')
      ) {
        step.classList.add('completed');
      }
    });
  }

  /**
   * 显示生成结果
   */
  function showResultData(data) {
    if (elements.resultTitle) {
      elements.resultTitle.textContent = data.title || '识字小报';
    }

    if (elements.resultImage && data.imageUrl) {
      elements.resultImage.src = data.imageUrl;
    }

    // 显示词汇列表
    if (elements.vocabularyList && data.vocabulary && data.vocabulary.length > 0) {
      elements.vocabularyList.innerHTML = data.vocabulary.map(item => `
        <div class="vocabulary-item">
          <span class="vocabulary-pinyin">${item.pinyin || ''}</span>
          <span class="vocabulary-word">${item.word || ''}</span>
        </div>
      `).join('');
    } else if (elements.vocabularyList) {
      elements.vocabularyList.innerHTML = '<p style="color: var(--color-text-light);">暂无词汇数据</p>';
    }

    // 下载按钮
    if (elements.downloadBtn && data.imageUrl) {
      elements.downloadBtn.onclick = () => {
        const link = document.createElement('a');
        link.href = data.imageUrl;
        link.download = `识字小报-${data.theme || '未命名'}.png`;
        link.click();
      };
    }

    showResult();
  }

  /**
   * 获取表单数据
   */
  function getFormData() {
    return {
      theme: elements.themeInput?.value?.trim() || '',
      title: elements.titleInput?.value?.trim() || '',
    };
  }

  /**
   * 设置表单数据
   */
  function setFormData(theme, title) {
    if (elements.themeInput) {
      elements.themeInput.value = theme || '';
    }
    if (elements.titleInput) {
      elements.titleInput.value = title || '';
    }
  }

  /**
   * 重置表单
   */
  function resetForm() {
    if (elements.form) {
      elements.form.reset();
    }
  }

  /**
   * 设置提交按钮状态
   */
  function setSubmitButtonDisabled(disabled) {
    if (elements.submitBtn) {
      elements.submitBtn.disabled = disabled;
    }
  }

  /**
   * 保存历史记录到 localStorage
   */
  function saveHistoryToLocalStorage() {
    const historyItems = [];
    elements.historyList.querySelectorAll('.history-item').forEach(item => {
      const taskId = item.dataset.taskId;
      const task = getStoredTaskData(taskId);
      if (task) {
        historyItems.push(task);
      }
    });

    // 只保留最近 20 条
    const limitedHistory = historyItems.slice(0, 20);
    localStorage.setItem('literacyNewsletterHistory', JSON.stringify(limitedHistory));
  }

  /**
   * 获取存储的任务数据
   */
  function getStoredTaskData(taskId) {
    const history = JSON.parse(localStorage.getItem('literacyNewsletterHistory') || '[]');
    return history.find(t => t.id === taskId);
  }

  /**
   * 更新存储的任务数据
   */
  function updateStoredTaskData(task) {
    let history = JSON.parse(localStorage.getItem('literacyNewsletterHistory') || '[]');
    const existingIndex = history.findIndex(t => t.id === task.id);

    if (existingIndex >= 0) {
      history[existingIndex] = { ...history[existingIndex], ...task };
    } else {
      history.unshift(task);
    }

    // 只保留最近 20 条
    history = history.slice(0, 20);
    localStorage.setItem('literacyNewsletterHistory', JSON.stringify(history));
  }

  /**
   * 添加历史记录项
   */
  function addHistoryItem(task) {
    if (!elements.historyList) return;

    // 显示历史记录卡片
    if (elements.historyCard) {
      elements.historyCard.style.display = 'block';
    }

    // 保存到 localStorage
    updateStoredTaskData(task);

    // 检查是否已存在
    const existingItem = elements.historyList.querySelector(`[data-task-id="${task.id}"]`);
    if (existingItem) {
      existingItem.remove();
    }

    const item = document.createElement('div');
    item.className = 'history-item';
    item.dataset.taskId = task.id;
    item.innerHTML = `
      <div class="history-item-info">
        <div class="history-item-theme">${task.theme || '未命名'}</div>
        <div class="history-item-title">${task.title || ''}</div>
      </div>
      <div class="history-item-status ${task.status}"></div>
    `;

    // 点击历史记录项加载结果
    item.addEventListener('click', async () => {
      // 从 localStorage 获取完整数据
      const storedTask = getStoredTaskData(task.id);

      if (storedTask && storedTask.status === 'completed') {
        // 如果有完整数据，直接显示
        if (storedTask.imageUrl && storedTask.vocabulary) {
          showResultData(storedTask);
          return;
        }

        // 否则从服务器获取
        try {
          item.classList.add('loading');
          const fullTask = await API.getTaskStatus(task.id);
          if (fullTask.status === 'completed' && fullTask.imageUrl) {
            // 更新 localStorage
            updateStoredTaskData(fullTask);
            showResultData(fullTask);
          }
        } catch (error) {
          console.error('[History] Failed to load task:', error);
          showError('无法加载历史记录，请重试');
        } finally {
          item.classList.remove('loading');
        }
      }
    });

    elements.historyList.prepend(item);

    // 最多显示 10 条
    while (elements.historyList.children.length > 10) {
      elements.historyList.lastElementChild.remove();
    }
  }

  /**
   * 更新历史记录状态
   */
  function updateHistoryItemStatus(taskId, status) {
    if (!elements.historyList) return;

    const item = elements.historyList.querySelector(`[data-task-id="${taskId}"]`);
    if (item) {
      const statusDot = item.querySelector('.history-item-status');
      if (statusDot) {
        statusDot.className = `history-item-status ${status}`;
      }

      // 更新 localStorage 中的状态
      const storedTask = getStoredTaskData(taskId);
      if (storedTask) {
        updateStoredTaskData({ ...storedTask, status });
      }
    }
  }

  /**
   * 从 localStorage 加载历史记录
   */
  function loadHistoryFromLocalStorage() {
    const history = JSON.parse(localStorage.getItem('literacyNewsletterHistory') || '[]');
    if (history.length === 0) return;

    // 显示历史记录卡片
    if (elements.historyCard) {
      elements.historyCard.style.display = 'block';
    }

    // 清空现有列表
    elements.historyList.innerHTML = '';

    // 最多显示 10 条
    history.slice(0, 10).forEach(task => {
      const item = document.createElement('div');
      item.className = 'history-item';
      item.dataset.taskId = task.id;
      item.innerHTML = `
        <div class="history-item-info">
          <div class="history-item-theme">${task.theme || '未命名'}</div>
          <div class="history-item-title">${task.title || ''}</div>
        </div>
        <div class="history-item-status ${task.status}"></div>
      `;

      // 点击历史记录项加载结果
      item.addEventListener('click', async () => {
        if (task.status === 'completed') {
          // 如果有完整数据，直接显示
          if (task.imageUrl && task.vocabulary) {
            showResultData(task);
            return;
          }

          // 否则从服务器获取
          try {
            item.classList.add('loading');
            const fullTask = await API.getTaskStatus(task.id);
            if (fullTask.status === 'completed' && fullTask.imageUrl) {
              // 更新 localStorage
              updateStoredTaskData(fullTask);
              showResultData(fullTask);
            }
          } catch (error) {
            console.error('[History] Failed to load task:', error);
            showError('无法加载历史记录，请重试');
          } finally {
            item.classList.remove('loading');
          }
        }
      });

      elements.historyList.appendChild(item);
    });
  }

  /**
   * 更新历史记录的完整数据（任务完成时调用）
   */
  function updateHistoryItemData(task) {
    updateStoredTaskData(task);

    // 如果当前有历史记录，也更新 DOM 中的数据
    const item = elements.historyList.querySelector(`[data-task-id="${task.id}"]`);
    if (item) {
      item.dataset.taskData = JSON.stringify(task);
    }
  }

  /**
   * 绑定事件
   */
  function bindEvent(eventName, selector, handler) {
    if (typeof selector === 'string') {
      document.addEventListener(eventName, (e) => {
        const target = e.target.closest(selector);
        if (target) {
          handler(e, target);
        }
      });
    } else {
      selector.addEventListener(eventName, handler);
    }
  }

  // 添加 SVG 渐变定义
  function initSVG() {
    const svgNS = 'http://www.w3.org/2000/svg';
    const defs = document.createElementNS(svgNS, 'defs');
    defs.innerHTML = `
      <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#FF6B6B" />
        <stop offset="100%" style="stop-color:#F472B6" />
      </linearGradient>
    `;
    document.body.appendChild(defs);
  }

  // 初始化
  initSVG();

  // 公开 API
  return {
    elements,
    showState,
    showEmpty,
    showProgress,
    showResult,
    showError,
    updateProgress,
    updateProgressStep,
    showResultData,
    getFormData,
    setFormData,
    resetForm,
    setSubmitButtonDisabled,
    addHistoryItem,
    updateHistoryItemStatus,
    updateHistoryItemData,
    loadHistoryFromLocalStorage,
    bindEvent,
  };
})();
