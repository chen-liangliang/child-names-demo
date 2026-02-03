const axios = require('axios');
const fs = require('fs');
const path = require('path');
const config = require('../config');
const themeTemplates = require('../data/themeTemplates');

class LLMService {
  constructor() {
    this.apiKey = config.llm.apiKey;
    this.apiUrl = config.llm.apiUrl;
    this.model = config.llm.model;
  }

  /**
   * 根据主题生成词汇列表
   * @param {string} theme - 主题/场景
   * @param {string} title - 小报标题
   * @returns {Promise<object>} 包含词汇列表和完整提示词
   */
  async generateVocabulary(theme, title) {
    // 如果没有配置 LLM API Key，使用预设词汇模板
    if (!this.apiKey || this.apiKey === '' || this.apiKey.startsWith('your_')) {
      console.log('[LLM] No API key configured, using preset vocabulary template');
      return this.generateVocabularyQuick(theme, title);
    }

    try {
      console.log('[LLM] Generating vocabulary for theme:', theme);

      const systemPrompt = this.buildSystemPrompt();
      const userPrompt = this.buildUserPrompt(theme, title);

      const response = await axios.post(
        this.apiUrl,
        {
          model: this.model,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt },
          ],
          temperature: 0.7,
          max_tokens: 4000,
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json',
          },
        }
      );

      const content = response.data.choices[0].message.content;
      return this.parseResponse(content, theme, title);
    } catch (error) {
      console.error('[LLM] Generate vocabulary error:', error.response?.data || error.message);
      // API 调用失败时，回退到预设模板
      console.log('[LLM] Falling back to preset vocabulary template');
      return this.generateVocabularyQuick(theme, title);
    }
  }

  /**
   * 构建系统提示词
   */
  buildSystemPrompt() {
    const promptPath = path.join(__dirname, '../../../ai-docs/prompt.md');
    if (fs.existsSync(promptPath)) {
      return fs.readFileSync(promptPath, 'utf-8');
    }

    // 回退提示词
    return `You are an expert in creating children's literacy newsletter prompts.
Generate detailed prompts for AI image generation based on themes and titles provided.
Include 15-20 vocabulary words with pinyin for children aged 5-9.`;
  }

  /**
   * 构建用户提示词
   */
  buildUserPrompt(theme, title) {
    return `主题/场景：${theme}
标题：${title}

请根据以上信息，生成儿童识字小报的详细提示词，并包含该场景下 15-20 个适合 5-9 岁儿童认知的词汇（含拼音）。`;
  }

  /**
   * 解析 LLM 响应
   * @param {string} content - LLM 返回的内容
   * @param {string} theme - 原始主题
   * @param {string} title - 原始标题
   * @returns {object} 解析后的数据
   */
  parseResponse(content, theme, title) {
    // 提取词汇列表（从响应中解析拼音+中文的词汇）
    const vocabulary = this.extractVocabulary(content);

    // 构建完整的图片生成提示词
    const imagePrompt = this.buildImagePrompt(content, theme, title);

    return {
      theme,
      title,
      vocabulary,
      imagePrompt,
      rawResponse: content,
    };
  }

  /**
   * 从内容中提取词汇
   */
  extractVocabulary(content) {
    const vocabulary = [];

    // 匹配模式：拼音 中文 或 拼音 + 空格/换行 + 中文
    const patterns = [
      /([a-zA-Zāáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜ\s]+)\s+([^\x00-\x7F]{1,3})/g,
      /([^\x00-\x7F]{1,3})\s*[（(]\s*([a-zA-Zāáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜ]+)\s*[）)]/g,
    ];

    for (const pattern of patterns) {
      const matches = content.matchAll(pattern);
      for (const match of matches) {
        let pinyin, word;

        if (match[1] && /[a-zA-Zāáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜ]/.test(match[1])) {
          pinyin = match[1].trim();
          word = match[2];
        } else {
          word = match[1];
          pinyin = match[2];
        }

        if (word && pinyin && !vocabulary.some(v => v.word === word)) {
          vocabulary.push({ word, pinyin });
        }

        if (vocabulary.length >= 20) break;
      }
      if (vocabulary.length >= 20) break;
    }

    return vocabulary;
  }

  /**
   * 构建图片生成提示词（包含词汇拼音）
   */
  buildImagePrompt(content, theme, title) {
    // 如果 content 已经是完整的 markdown 提示词，直接使用
    if (content && (content.includes('请生成一张儿童识字小报') || content.includes('#'))) {
      // 提取纯文本部分作为图片提示词
      return content.replace(/```markdown/g, '').replace(/```/g, '').trim();
    }

    // 否则构建基础提示词（不包含具体词汇）
    return `请生成一张儿童识字小报《${theme}》，竖版 A4，学习小报版式，适合 5–9 岁孩子认字与看图识物。

顶部居中大标题：《${title}》
风格：十字小报/儿童学习报感，卡通手写体，彩色描边

画面中心是一幅卡通插画风的「${theme}」场景，整体气氛明亮、温暖、积极。
物体边界清晰，方便对应文字。

画风参数：儿童绘本风 + 识字小报风，高饱和、明快、温暖，8k resolution, high detail, vector illustration style.`;
  }

  /**
   * 快速生成词汇（使用预设模板，包含完整拼音提示词）
   */
  async generateVocabularyQuick(theme, title) {
    // 获取主题模板
    const template = themeTemplates.getTheme(theme);
    const vocabulary = template.vocabulary || [];

    // 构建包含词汇拼音的完整提示词
    const imagePrompt = this.buildDetailedPrompt(theme, title, vocabulary);

    console.log('[LLM] Using preset template with', vocabulary.length, 'vocabulary items');

    return {
      theme,
      title,
      vocabulary,
      imagePrompt,
      rawResponse: null,
    };
  }

  /**
   * 构建包含词汇拼音的详细提示词
   */
  buildDetailedPrompt(theme, title, vocabulary) {
    // 按类别分组词汇
    const vocabularyByCategory = {
      role: vocabulary.filter(v => v.category === 'role'),
      facility: vocabulary.filter(v => v.category === 'facility'),
      item: vocabulary.filter(v => v.category === 'item'),
      tool: vocabulary.filter(v => v.category === 'tool'),
      action: vocabulary.filter(v => v.category === 'action'),
      other: vocabulary.filter(v => !v.category || v.category === 'other'),
    };

    // 构建词汇列表文本
    let vocabularyText = '\n\n# 三、必画物体与识字清单\n\n**请务必在画面中清晰绘制以下物体，并为其添加拼音标签：**\n\n';

    // 角色类词汇
    if (vocabularyByCategory.role.length > 0) {
      vocabularyText += '**1. 核心角色：**\n';
      vocabularyText += vocabularyByCategory.role.map(v => `${v.pinyin} ${v.word}`).join(', ');
      vocabularyText += '\n\n';
    }

    // 设施类词汇
    if (vocabularyByCategory.facility.length > 0) {
      vocabularyText += '**2. 场景设施：**\n';
      vocabularyText += vocabularyByCategory.facility.map(v => `${v.pinyin} ${v.word}`).join(', ');
      vocabularyText += '\n\n';
    }

    // 物品类词汇
    if (vocabularyByCategory.item.length > 0) {
      vocabularyText += '**3. 常见物品：**\n';
      vocabularyText += vocabularyByCategory.item.map(v => `${v.pinyin} ${v.word}`).join(', ');
      vocabularyText += '\n\n';
    }

    // 工具类词汇
    if (vocabularyByCategory.tool.length > 0) {
      vocabularyText += '**4. 工具用品：**\n';
      vocabularyText += vocabularyByCategory.tool.map(v => `${v.pinyin} ${v.word}`).join(', ');
      vocabularyText += '\n\n';
    }

    // 动作类词汇
    if (vocabularyByCategory.action.length > 0) {
      vocabularyText += '**5. 相关动作：**\n';
      vocabularyText += vocabularyByCategory.action.map(v => `${v.pinyin} ${v.word}`).join(', ');
      vocabularyText += '\n\n';
    }

    // 其他词汇
    if (vocabularyByCategory.other.length > 0) {
      vocabularyText += '**6. 其他词汇：**\n';
      vocabularyText += vocabularyByCategory.other.map(v => `${v.pinyin} ${v.word}`).join(', ');
      vocabularyText += '\n\n';
    }

    // 拼音标注规则
    vocabularyText += `# 四、识字标注规则

对上述清单中的每个物体，必须添加中文识字标签：
* **格式**：两行制（第一行：拼音带声调，第二行：简体汉字）
* **示例**：
  第一行：shōu yín yuán
  第二行：收银员
* **样式**：彩色小贴纸风格，白底黑字，清晰可读，字号适中
* **排版**：标签靠近对应的物体，用引线连接，不遮挡主体
* **要求**：所有词汇都必须有对应的拼音标签标注`;

    // 完整提示词
    const fullPrompt = `请生成一张儿童识字小报《${theme}》，竖版 A4，学习小报版式，适合 5–9 岁孩子认字与看图识物。

# 一、小报标题区（顶部）

**顶部居中大标题**：《${title}》
* **风格**：十字小报/儿童学习报感
* **文本要求**：大字、醒目、卡通手写体、彩色描边
* **装饰**：周围添加与 ${theme} 相关的贴纸风装饰，颜色鲜艳

# 二、小报主体（中间主画面）

画面中心是一幅 **卡通插画风的「${theme}」场景**：
* **整体气氛**：明亮、温暖、积极
* **构图**：物体边界清晰，方便对应文字，不要过于拥挤

**场景分区与核心内容**
1.  **核心区域 A（主要对象）**：表现 ${theme} 的核心活动。
2.  **核心区域 B（配套设施）**：展示相关的工具或物品。
3.  **核心区域 C（环境背景）**：体现环境特征（如墙面、指示牌等）。

**主题人物**
* **角色**：1 位可爱卡通人物（职业/身份：与 ${theme} 匹配）。
* **动作**：正在进行与场景相关的自然互动。
${vocabularyText}

# 五、画风参数
* **风格**：儿童绘本风 + 识字小报风
* **色彩**：高饱和、明快、温暖 (High Saturation, Warm Tone)
* **质量**：8k resolution, high detail, vector illustration style, clean lines`;

    return fullPrompt;
  }
}

module.exports = new LLMService();
