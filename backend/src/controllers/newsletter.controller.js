const llmService = require('../services/llm.service');
const nanoBananaService = require('../services/nanoBanana.service');

// 存储任务状态（生产环境应使用 Redis 或数据库）
const taskStore = new Map();

/**
 * 创建识字小报生成任务
 */
async function generateNewsletter(req, res, next) {
  try {
    const { theme, title, apiKey } = req.body;

    // 验证输入
    if (!theme || !title) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: theme and title are required',
      });
    }

    if (theme.length > 50 || title.length > 50) {
      return res.status(400).json({
        success: false,
        error: 'Theme and title must be 50 characters or less',
      });
    }

    // 生成任务ID
    const taskId = `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // 初始化任务状态
    taskStore.set(taskId, {
      id: taskId,
      theme,
      title,
      status: 'initializing',
      progress: 0,
      createdAt: new Date().toISOString(),
    });

    // 返回任务ID，异步处理任务
    res.json({
      success: true,
      data: {
        taskId,
        message: 'Task created successfully',
      },
    });

    // 异步执行任务，传递用户提供的 API Key
    processTask(taskId, theme, title, apiKey).catch(error => {
      console.error(`[Task ${taskId}] Error:`, error);
      taskStore.set(taskId, {
        ...taskStore.get(taskId),
        status: 'failed',
        error: error.message,
      });
    });
  } catch (error) {
    next(error);
  }
}

/**
 * 异步处理任务
 */
async function processTask(taskId, theme, title, userApiKey = null) {
  try {
    // 阶段1：生成词汇和提示词
    taskStore.set(taskId, {
      ...taskStore.get(taskId),
      status: 'generating_prompt',
      progress: 10,
    });

    const llmResult = await llmService.generateVocabulary(theme, title);

    taskStore.set(taskId, {
      ...taskStore.get(taskId),
      status: 'generating_image',
      progress: 30,
      vocabulary: llmResult.vocabulary,
    });

    // 阶段2：生成图片（使用用户提供的 API Key 或默认配置）
    const imageResult = await nanoBananaService.generate(
      llmResult.imagePrompt,
      {
        aspect_ratio: '3:4', // A4 比例
        resolution: '2K',
      },
      (progress) => {
        // 更新进度
        taskStore.set(taskId, {
          ...taskStore.get(taskId),
          progress: 30 + (progress.progress * 0.6),
        });
      },
      userApiKey // 传递用户提供的 API Key
    );

    // 任务完成
    taskStore.set(taskId, {
      ...taskStore.get(taskId),
      status: 'completed',
      progress: 100,
      imageUrl: imageResult.urls[0],
      vocabulary: llmResult.vocabulary,
      completedAt: new Date().toISOString(),
    });

    console.log(`[Task ${taskId}] Completed successfully`);
  } catch (error) {
    throw error;
  }
}

/**
 * 查询任务状态
 */
async function getTaskStatus(req, res, next) {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        error: 'Task ID is required',
      });
    }

    const task = taskStore.get(id);

    if (!task) {
      return res.status(404).json({
        success: false,
        error: 'Task not found',
      });
    }

    // 返回任务状态（不包含原始响应等大字段）
    const response = {
      success: true,
      data: {
        id: task.id,
        theme: task.theme,
        title: task.title,
        status: task.status,
        progress: Math.round(task.progress),
        createdAt: task.createdAt,
      },
    };

    // 完成时返回额外数据
    if (task.status === 'completed') {
      response.data.imageUrl = task.imageUrl;
      response.data.vocabulary = task.vocabulary;
      response.data.completedAt = task.completedAt;
    }

    // 失败时返回错误信息
    if (task.status === 'failed') {
      response.data.error = task.error;
    }

    res.json(response);
  } catch (error) {
    next(error);
  }
}

/**
 * 获取所有任务列表（调试用）
 */
async function getAllTasks(req, res, next) {
  try {
    const tasks = Array.from(taskStore.values()).map(task => ({
      id: task.id,
      theme: task.theme,
      title: task.title,
      status: task.status,
      progress: task.progress,
      createdAt: task.createdAt,
    }));

    res.json({
      success: true,
      data: { tasks },
    });
  } catch (error) {
    next(error);
  }
}

/**
 * 删除过期任务
 */
function cleanupOldTasks() {
  const now = Date.now();
  const maxAge = 24 * 60 * 60 * 1000; // 24小时

  for (const [id, task] of taskStore.entries()) {
    const taskTime = new Date(task.createdAt).getTime();
    if (now - taskTime > maxAge) {
      taskStore.delete(id);
    }
  }
}

// 每小时清理一次过期任务
setInterval(cleanupOldTasks, 60 * 60 * 1000);

module.exports = {
  generateNewsletter,
  getTaskStatus,
  getAllTasks,
};
