const express = require('express');
const router = express.Router();
const newsletterController = require('../controllers/newsletter.controller');

/**
 * @route   POST /api/newsletter/generate
 * @desc    创建识字小报生成任务
 * @access  Public
 */
router.post('/newsletter/generate', newsletterController.generateNewsletter);

/**
 * @route   GET /api/newsletter/status/:id
 * @desc    查询任务状态
 * @access  Public
 */
router.get('/newsletter/status/:id', newsletterController.getTaskStatus);

/**
 * @route   GET /api/newsletter/tasks
 * @desc    获取所有任务列表（调试用）
 * @access  Public
 */
router.get('/newsletter/tasks', newsletterController.getAllTasks);

module.exports = router;
