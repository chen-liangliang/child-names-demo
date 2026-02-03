# 儿童识字小报生成器

AI 驱动的儿童识字小报生成器，帮助 5-9 岁儿童学习识字。

## 功能特点

- 根据主题/场景自动生成 15-20 个相关词汇（含拼音）
- AI 绘制儿童识字小报图片
- 实时进度显示
- 支持图片下载
- 历史记录管理

## 技术栈

- **后端**: Node.js + Express
- **前端**: 原生 HTML/CSS/JavaScript
- **API**: OpenAI (LLM) + Nano Banana Pro (图片生成)

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

复制 `.env.example` 为 `.env` 并填入你的 API 密钥：

```bash
cp .env.example .env
```

编辑 `.env` 文件：

```env
# LLM API（词汇生成）
LLM_API_KEY=your_llm_api_key_here

# Nano Banana Pro API（图片生成）
NANO_BANANA_API_KEY=your_nano_banana_api_key_here
```

### 3. 启动服务

```bash
# 开发模式
npm run dev

# 生产模式
npm start
```

### 4. 访问应用

后端服务运行在 `http://localhost:3000`

在浏览器中打开 `frontend/index.html` 文件即可使用。

## 项目结构

```
├── backend/src/          # 后端源代码
│   ├── config/          # 配置管理
│   ├── controllers/     # 业务逻辑控制器
│   ├── services/        # 外部服务集成
│   ├── routes/          # API 路由
│   ├── middleware/      # 中间件
│   ├── app.js           # Express 应用
│   └── server.js        # 服务入口
│
├── frontend/            # 前端源代码
│   ├── index.html       # 主页面
│   └── assets/
│       ├── css/         # 样式文件
│       └── js/          # JavaScript 模块
│
├── ai-docs/             # AI 相关文档
│   ├── prompt.md        # 提示词模板
│   └── api-nano-bana-pro.md  # API 文档
│
├── .env.example         # 环境变量模板
├── package.json         # 依赖管理
└── README.md           # 项目说明
```

## API 端点

| 端点 | 方法 | 描述 |
|------|------|------|
| `/api/newsletter/generate` | POST | 创建生成任务 |
| `/api/newsletter/status/:id` | GET | 查询任务状态 |
| `/api/newsletter/tasks` | GET | 获取所有任务（调试） |
| `/api/health` | GET | 健康检查 |

## 使用示例

1. 打开 `frontend/index.html`
2. 输入主题（如：超市）和标题（如：走进超市）
3. 点击"开始生成"
4. 等待 AI 生成小报
5. 下载图片或开始新的生成

## 开发说明

### 添加新的词汇主题

编辑 `backend/src/services/llm.service.js` 中的 `getFallbackVocabulary` 方法。

### 自定义样式

修改 `frontend/assets/css/styles.css` 中的 CSS 变量。

### 调整轮询参数

在 `.env` 文件中修改 `POLL_INTERVAL` 和 `POLL_MAX_ATTEMPTS`。

## License

MIT
