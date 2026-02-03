/**
 * 预设主题模板
 * 包含完整的主题、标题建议和词汇（含拼音）
 */
module.exports = {
  // 超市场景
  '超市': {
    titles: ['走进超市', '快乐购物', '超市探险', '小小购物员'],
    vocabulary: [
      { word: '收银员', pinyin: 'shōu yín yuán', category: 'role' },
      { word: '货架', pinyin: 'huò jià', category: 'facility' },
      { word: '苹果', pinyin: 'píng guǒ', category: 'item' },
      { word: '牛奶', pinyin: 'niú nǎi', category: 'item' },
      { word: '面包', pinyin: 'miàn bāo', category: 'item' },
      { word: '推车', pinyin: 'tuī chē', category: 'tool' },
      { word: '入口', pinyin: 'rù kǒu', category: 'facility' },
      { word: '出口', pinyin: 'chū kǒu', category: 'facility' },
      { word: '价格', pinyin: 'jià gé', category: 'other' },
      { word: '购物', pinyin: 'gòu wù', category: 'action' },
      { word: '蔬菜', pinyin: 'shū cài', category: 'item' },
      { word: '水果', pinyin: 'shuǐ guǒ', category: 'item' },
      { word: '收银台', pinyin: 'shōu yín tái', category: 'facility' },
    ],
  },

  // 医院场景
  '医院': {
    titles: ['快乐医院', '医生阿姨', '看病不怕', '勇敢小患者'],
    vocabulary: [
      { word: '医生', pinyin: 'yī shēng', category: 'role' },
      { word: '护士', pinyin: 'hù shi', category: 'role' },
      { word: '听诊器', pinyin: 'tīng zhěn qì', category: 'tool' },
      { word: '药', pinyin: 'yào', category: 'item' },
      { word: '病床', pinyin: 'bìng chuáng', category: 'facility' },
      { word: '挂号', pinyin: 'guà hào', category: 'action' },
      { word: '体温计', pinyin: 'tǐ wēn jì', category: 'tool' },
      { word: '打针', pinyin: 'dǎ zhēn', category: 'action' },
      { word: '检查', pinyin: 'jiǎn chá', category: 'action' },
      { word: '康复', pinyin: 'kāng fù', category: 'other' },
      { word: '白大褂', pinyin: 'bái dà guà', category: 'clothing' },
      { word: '口罩', pinyin: 'kǒu zhào', category: 'item' },
    ],
  },

  // 公园场景
  '公园': {
    titles: ['美丽的公园', '公园游玩', '快乐时光', '户外活动'],
    vocabulary: [
      { word: '树木', pinyin: 'shù mù', category: 'nature' },
      { word: '草地', pinyin: 'cǎo dì', category: 'nature' },
      { word: '滑梯', pinyin: 'huá tī', category: 'facility' },
      { word: '秋千', pinyin: 'qiū qiān', category: 'facility' },
      { word: '花朵', pinyin: 'huā duǒ', category: 'nature' },
      { word: '小路', pinyin: 'xiǎo lù', category: 'facility' },
      { word: '长椅', pinyin: 'cháng yǐ', category: 'facility' },
      { word: '喷泉', pinyin: 'pēn quán', category: 'facility' },
      { word: '玩耍', pinyin: 'wán shuǎ', category: 'action' },
      { word: '阳光', pinyin: 'yáng guāng', category: 'nature' },
      { word: '蝴蝶', pinyin: 'hú dié', category: 'animal' },
      { word: '小鸟', pinyin: 'xiǎo niǎo', category: 'animal' },
    ],
  },

  // 学校场景
  '学校': {
    titles: ['我的学校', '快乐上学', '认真学习', '校园生活'],
    vocabulary: [
      { word: '老师', pinyin: 'lǎo shī', category: 'role' },
      { word: '学生', pinyin: 'xué shēng', category: 'role' },
      { word: '黑板', pinyin: 'hēi bǎn', category: 'facility' },
      { word: '课桌', pinyin: 'kè zhuō', category: 'facility' },
      { word: '书本', pinyin: 'shū běn', category: 'item' },
      { word: '铅笔', pinyin: 'qiān bǐ', category: 'tool' },
      { word: '教室', pinyin: 'jiào shì', category: 'facility' },
      { word: '操场', pinyin: 'cāo chǎng', category: 'facility' },
      { word: '学习', pinyin: 'xué xí', category: 'action' },
      { word: '知识', pinyin: 'zhī shi', category: 'other' },
      { word: '书包', pinyin: 'shū bāo', category: 'item' },
      { word: '黑板擦', pinyin: 'hēi bǎn cā', category: 'tool' },
    ],
  },

  // 图书馆场景
  '图书馆': {
    titles: ['图书馆里', '安静阅读', '书的海洋', '我爱读书'],
    vocabulary: [
      { word: '图书', pinyin: 'tú shū', category: 'item' },
      { word: '书架', pinyin: 'shū jià', category: 'facility' },
      { word: '阅读', pinyin: 'yuè dú', category: 'action' },
      { word: '安静', pinyin: 'ān jìng', category: 'other' },
      { word: '故事', pinyin: 'gù shi', category: 'other' },
      { word: '书桌', pinyin: 'shū zhuō', category: 'facility' },
      { word: '借书', pinyin: 'jiè shū', category: 'action' },
      { word: '知识', pinyin: 'zhī shi', category: 'other' },
      { word: '书签', pinyin: 'shū qiān', category: 'item' },
      { word: '图书馆', pinyin: 'tú shū guǎn', category: 'facility' },
    ],
  },

  // 动物园场景
  '动物园': {
    titles: ['动物朋友', '动物园游记', '可爱动物', '动物世界'],
    vocabulary: [
      { word: '熊猫', pinyin: 'xióng māo', category: 'animal' },
      { word: '老虎', pinyin: 'lǎo hǔ', category: 'animal' },
      { word: '狮子', pinyin: 'shī zi', category: 'animal' },
      { word: '大象', pinyin: 'dà xiàng', category: 'animal' },
      { word: '猴子', pinyin: 'hóu zi', category: 'animal' },
      { word: '长颈鹿', pinyin: 'cháng jǐng lù', category: 'animal' },
      { word: '笼子', pinyin: 'lóng zi', category: 'facility' },
      { word: '观看', pinyin: 'guān kàn', category: 'action' },
      { word: '动物', pinyin: 'dòng wù', category: 'other' },
      { word: '斑马', pinyin: 'bān mǎ', category: 'animal' },
      { word: '孔雀', pinyin: 'kǒng què', category: 'animal' },
    ],
  },

  // 水果店场景
  '水果店': {
    titles: ['水果王国', '香甜水果', '水果店里', '好吃的水果'],
    vocabulary: [
      { word: '苹果', pinyin: 'píng guǒ', category: 'fruit' },
      { word: '香蕉', pinyin: 'xiāng jiāo', category: 'fruit' },
      { word: '橙子', pinyin: 'chéng zi', category: 'fruit' },
      { word: '葡萄', pinyin: 'pú tao', category: 'fruit' },
      { word: '西瓜', pinyin: 'xī guā', category: 'fruit' },
      { word: '草莓', pinyin: 'cǎo méi', category: 'fruit' },
      { word: '水果', pinyin: 'shuǐ guǒ', category: 'other' },
      { word: '新鲜', pinyin: 'xīn xiān', category: 'other' },
      { word: '美味', pinyin: 'měi wèi', category: 'other' },
      { word: '梨子', pinyin: 'lí zi', category: 'fruit' },
      { word: '桃子', pinyin: 'táo zi', category: 'fruit' },
    ],
  },

  // 交通工具场景
  '交通工具': {
    titles: ['交通工具', '车来车往', '安全出行', '认识汽车'],
    vocabulary: [
      { word: '汽车', pinyin: 'qì chē', category: 'vehicle' },
      { word: '公交车', pinyin: 'gōng jiāo chē', category: 'vehicle' },
      { word: '出租车', pinyin: 'chū zū chē', category: 'vehicle' },
      { word: '自行车', pinyin: 'zì xíng chē', category: 'vehicle' },
      { word: '红绿灯', pinyin: 'hóng lǜ dēng', category: 'facility' },
      { word: '斑马线', pinyin: 'bān mǎ xiàn', category: 'facility' },
      { word: '马路', pinyin: 'mǎ lù', category: 'facility' },
      { word: '安全', pinyin: 'ān quán', category: 'other' },
      { word: '驾驶', pinyin: 'jià shǐ', category: 'action' },
      { word: '乘客', pinyin: 'chéng kè', category: 'role' },
    ],
  },

  // 家里场景
  '家里': {
    titles: ['我的家', '温馨家庭', '我爱我家', '快乐家庭'],
    vocabulary: [
      { word: '爸爸', pinyin: 'bà ba', category: 'family' },
      { word: '妈妈', pinyin: 'mā ma', category: 'family' },
      { word: '沙发', pinyin: 'shā fā', category: 'furniture' },
      { word: '电视', pinyin: 'diàn shì', category: 'appliance' },
      { word: '桌子', pinyin: 'zhuō zi', category: 'furniture' },
      { word: '椅子', pinyin: 'yǐ zi', category: 'furniture' },
      { word: '床', pinyin: 'chuáng', category: 'furniture' },
      { word: '窗户', pinyin: 'chuāng hu', category: 'facility' },
      { word: '家门', pinyin: 'jiā mén', category: 'facility' },
      { word: '温暖', pinyin: 'wēn nuǎn', category: 'other' },
    ],
  },

  // 餐厅场景
  '餐厅': {
    titles: ['美味餐厅', '快乐用餐', '吃饭时间', '美食天地'],
    vocabulary: [
      { word: '服务员', pinyin: 'fú wù yuán', category: 'role' },
      { word: '厨师', pinyin: 'chú shī', category: 'role' },
      { word: '菜单', pinyin: 'cài dān', category: 'item' },
      { word: '筷子', pinyin: 'kuài zi', category: 'tool' },
      { word: '勺子', pinyin: 'sháo zi', category: 'tool' },
      { word: '盘子', pinyin: 'pán zi', category: 'item' },
      { word: '杯子', pinyin: 'bēi zi', category: 'item' },
      { word: '桌子', pinyin: 'zhuō zi', category: 'furniture' },
      { word: '吃饭', pinyin: 'chī fàn', category: 'action' },
      { word: '美味', pinyin: 'měi wèi', category: 'other' },
    ],
  },

  // 洋快餐场景
  '快餐店': {
    titles: ['汉堡薯条', '快餐店里', '美味快餐', '快乐用餐'],
    vocabulary: [
      { word: '汉堡', pinyin: 'hàn bǎo', category: 'food' },
      { word: '薯条', pinyin: 'shǔ tiáo', category: 'food' },
      { word: '可乐', pinyin: 'kě lè', category: 'drink' },
      { word: '冰淇淋', pinyin: 'bīng qī lín', category: 'food' },
      { word: '炸鸡', pinyin: 'zhá jī', category: 'food' },
      { word: '服务员', pinyin: 'fú wù yuán', category: 'role' },
      { word: '点餐', pinyin: 'diǎn cān', category: 'action' },
      { word: '用餐', pinyin: 'yòng cān', category: 'action' },
    ],
  },

  // 玩具店场景
  '玩具店': {
    titles: ['玩具乐园', '玩具店里', '好玩玩具', '快乐玩具'],
    vocabulary: [
      { word: '积木', pinyin: 'jī mù', category: 'toy' },
      { word: '娃娃', pinyin: 'wá wa', category: 'toy' },
      { word: '汽车', pinyin: 'qì chē', category: 'toy' },
      { word: '球', pinyin: 'qiú', category: 'toy' },
      { word: '机器人', pinyin: 'jī qì rén', category: 'toy' },
      { word: '玩具', pinyin: 'wán jù', category: 'other' },
      { word: '货架', pinyin: 'huò jià', category: 'facility' },
      { word: '购买', pinyin: 'gòu mǎi', category: 'action' },
    ],
  },

  // 警察局场景
  '警察局': {
    titles: ['警察叔叔', '安全卫士', '警察局里', '勇敢警察'],
    vocabulary: [
      { word: '警察', pinyin: 'jǐng chá', category: 'role' },
      { word: '警车', pinyin: 'jǐng chē', category: 'vehicle' },
      { word: '警徽', pinyin: 'jǐng huī', category: 'item' },
      { word: '对讲机', pinyin: 'duì jiǎng jī', category: 'tool' },
      { word: '安全', pinyin: 'ān quán', category: 'other' },
      { word: '帮助', pinyin: 'bāng zhù', category: 'action' },
      { word: '指挥', pinyin: 'zhǐ huī', category: 'action' },
    ],
  },

  // 消防局场景
  '消防局': {
    titles: ['消防英雄', '勇敢消防员', '消防安全', '消防车里'],
    vocabulary: [
      { word: '消防员', pinyin: 'xiāo fáng yuán', category: 'role' },
      { word: '消防车', pinyin: 'xiāo fáng chē', category: 'vehicle' },
      { word: '灭火器', pinyin: 'miè huǒ qì', category: 'tool' },
      { word: '水枪', pinyin: 'shuǐ qiāng', category: 'tool' },
      { word: '安全', pinyin: 'ān quán', category: 'other' },
      { word: '勇敢', pinyin: 'yǒng gǎn', category: 'other' },
      { word: '救援', pinyin: 'jiù yuán', category: 'action' },
    ],
  },

  // 邮局场景
  '邮局': {
    titles: ['小小邮递员', '邮局里', '寄信啦', '邮票信封'],
    vocabulary: [
      { word: '邮递员', pinyin: 'yóu dì yuán', category: 'role' },
      { word: '信封', pinyin: 'xìn fēng', category: 'item' },
      { word: '邮票', pinyin: 'yóu piào', category: 'item' },
      { word: '信箱', pinyin: 'xìn xiāng', category: 'facility' },
      { word: '邮寄', pinyin: 'yóu jì', category: 'action' },
      { word: '快递', pinyin: 'kuài dì', category: 'item' },
    ],
  },

  // 花店场景
  '花店': {
    titles: ['美丽花店', '鲜花盛开', '花朵芬芳', '花店里'],
    vocabulary: [
      { word: '玫瑰', pinyin: 'méi guī', category: 'flower' },
      { word: '百合', pinyin: 'bǎi hé', category: 'flower' },
      { word: '向日葵', pinyin: 'xiàng rì kuí', category: 'flower' },
      { word: '郁金香', pinyin: 'yù jīn xiāng', category: 'flower' },
      { word: '康乃馨', pinyin: 'kāng nǎi xīn', category: 'flower' },
      { word: '花朵', pinyin: 'huā duǒ', category: 'other' },
      { word: '花瓶', pinyin: 'huā píng', category: 'item' },
      { word: '美丽', pinyin: 'měi lì', category: 'other' },
    ],
  },

  // 面包店场景
  '面包店': {
    titles: ['香甜面包', '面包店里', '美味蛋糕', '烘焙时间'],
    vocabulary: [
      { word: '面包', pinyin: 'miàn bāo', category: 'food' },
      { word: '蛋糕', pinyin: 'dàn gāo', category: 'food' },
      { word: '饼干', pinyin: 'bǐng gān', category: 'food' },
      { word: '甜甜圈', pinyin: 'tián tián quān', category: 'food' },
      { word: '面包师', pinyin: 'miàn bāo shī', category: 'role' },
      { word: '烤箱', pinyin: 'kǎo xiāng', category: 'tool' },
      { word: '香甜', pinyin: 'xiāng tián', category: 'other' },
      { word: '美味', pinyin: 'měi wèi', category: 'other' },
    ],
  },

  // 冰淇淋店场景
  '冰淇淋店': {
    titles: ['冰淇淋', '凉爽夏天', '美味冰淇淋', '冰淇淋店里'],
    vocabulary: [
      { word: '冰淇淋', pinyin: 'bīng qī lín', category: 'food' },
      { word: '香草', pinyin: 'xiāng cǎo', category: 'flavor' },
      { word: '巧克力', pinyin: 'qiǎo kè lì', category: 'flavor' },
      { word: '草莓', pinyin: 'cǎo méi', category: 'flavor' },
      { word: '凉爽', pinyin: 'liáng shuǎng', category: 'other' },
      { word: '夏天', pinyin: 'xià tiān', category: 'season' },
      { word: '美味', pinyin: 'měi wèi', category: 'other' },
    ],
  },

  // 服装店场景
  '服装店': {
    titles: ['漂亮衣服', '服装店里', '试穿衣服', '时尚搭配'],
    vocabulary: [
      { word: '衣服', pinyin: 'yī fu', category: 'clothing' },
      { word: '裤子', pinyin: 'kù zi', category: 'clothing' },
      { word: '裙子', pinyin: 'qún zi', category: 'clothing' },
      { word: '鞋子', pinyin: 'xié zi', category: 'clothing' },
      { word: '帽子', pinyin: 'mào zi', category: 'clothing' },
      { word: '试穿', pinyin: 'shì chuān', category: 'action' },
      { word: '漂亮', pinyin: 'piào liang', category: 'other' },
      { word: '时尚', pinyin: 'shí shàng', category: 'other' },
    ],
  },

  // 书店场景
  '书店': {
    titles: ['书店里', '我爱读书', '书的海洋', '知识宝库'],
    vocabulary: [
      { word: '书本', pinyin: 'shū běn', category: 'item' },
      { word: '故事书', pinyin: 'gù shi shū', category: 'item' },
      { word: '绘本', pinyin: 'huì běn', category: 'item' },
      { word: '书架', pinyin: 'shū jià', category: 'facility' },
      { word: '阅读', pinyin: 'yuè dú', category: 'action' },
      { word: '知识', pinyin: 'zhī shi', category: 'other' },
      { word: '学习', pinyin: 'xué xí', category: 'action' },
    ],
  },

  // 药店场景
  '药店': {
    titles: ['小药店', '健康第一', '药品分类', '药师阿姨'],
    vocabulary: [
      { word: '药师', pinyin: 'yào shī', category: 'role' },
      { word: '药片', pinyin: 'yào piàn', category: 'item' },
      { word: '药水', pinyin: 'yào shuǐ', category: 'item' },
      { word: '体温计', pinyin: 'tǐ wēn jì', category: 'tool' },
      { word: '健康', pinyin: 'jiàn kāng', category: 'other' },
      { word: '治疗', pinyin: 'zhì liáo', category: 'action' },
    ],
  },

  // 银行场景
  '银行': {
    titles: ['小小银行', '存钱罐', '银行里面', '金钱管理'],
    vocabulary: [
      { word: '银行', pinyin: 'yín háng', category: 'facility' },
      { word: '钱', pinyin: 'qián', category: 'item' },
      { word: '存钱', pinyin: 'cún qián', category: 'action' },
      { word: '取款', pinyin: 'qǔ kuǎn', category: 'action' },
      { word: '柜员', pinyin: 'guì yuán', category: 'role' },
      { word: '卡片', pinyin: 'kǎ piàn', category: 'item' },
    ],
  },

  // 理发店场景
  '理发店': {
    titles: ['理发店里', '漂亮发型', '理发师叔叔', '剪头发啦'],
    vocabulary: [
      { word: '理发师', pinyin: 'lǐ fà shī', category: 'role' },
      { word: '剪刀', pinyin: 'jiǎn dāo', category: 'tool' },
      { word: '梳子', pinyin: 'shū zi', category: 'tool' },
      { word: '头发', pinyin: 'tóu fa', category: 'body' },
      { word: '发型', pinyin: 'fà xíng', category: 'other' },
      { word: '漂亮', pinyin: 'piào liang', category: 'other' },
    ],
  },

  // 宠物店场景
  '宠物店': {
    titles: ['可爱宠物', '宠物店里', '小猫小狗', '动物朋友'],
    vocabulary: [
      { word: '小狗', pinyin: 'xiǎo gǒu', category: 'animal' },
      { word: '小猫', pinyin: 'xiǎo māo', category: 'animal' },
      { word: '兔子', pinyin: 'tù zi', category: 'animal' },
      { word: '仓鼠', pinyin: 'cāng shǔ', category: 'animal' },
      { word: '鱼缸', pinyin: 'yú gāng', category: 'item' },
      { word: '宠物', pinyin: 'chǒng wù', category: 'other' },
      { word: '可爱', pinyin: 'kě ài', category: 'other' },
    ],
  },

  // 农场场景
  '农场': {
    titles: ['快乐农场', '农场动物', '丰收季节', '农场生活'],
    vocabulary: [
      { word: '奶牛', pinyin: 'nǎi niú', category: 'animal' },
      { word: '小鸡', pinyin: 'xiǎo jī', category: 'animal' },
      { word: '小猪', pinyin: 'xiǎo zhū', category: 'animal' },
      { word: '农民', pinyin: 'nóng mín', category: 'role' },
      { word: '拖拉机', pinyin: 'tuō lā jī', category: 'vehicle' },
      { word: '庄稼', pinyin: 'zhuāng jia', category: 'plant' },
      { word: '丰收', pinyin: 'fēng shōu', category: 'action' },
    ],
  },

  // 海洋场景
  '海洋': {
    titles: ['海洋世界', '海底探险', '海洋生物', '蓝色海洋'],
    vocabulary: [
      { word: '小鱼', pinyin: 'xiǎo yú', category: 'animal' },
      { word: '海龟', pinyin: 'hǎi guī', category: 'animal' },
      { word: '海星', pinyin: 'hǎi xīng', category: 'animal' },
      { word: '螃蟹', pinyin: 'páng xiè', category: 'animal' },
      { word: '贝壳', pinyin: 'bèi ké', category: 'item' },
      { word: '水草', pinyin: 'shuǐ cǎo', category: 'plant' },
      { word: '蓝色', pinyin: 'lán sè', category: 'color' },
    ],
  },

  // 森林场景
  '森林': {
    titles: ['森林探险', '森林里', '大树小草', '自然世界'],
    vocabulary: [
      { word: '大树', pinyin: 'dà shù', category: 'plant' },
      { word: '小草', pinyin: 'xiǎo cǎo', category: 'plant' },
      { word: '蘑菇', pinyin: 'mó gu', category: 'plant' },
      { word: '松鼠', pinyin: 'sōng shǔ', category: 'animal' },
      { word: '兔子', pinyin: 'tù zi', category: 'animal' },
      { word: '小鸟', pinyin: 'xiǎo niǎo', category: 'animal' },
      { word: '自然', pinyin: 'zì rán', category: 'other' },
    ],
  },

  // 沙滩场景
  '沙滩': {
    titles: ['沙滩玩耍', '海边度假', '阳光沙滩', '快乐夏天'],
    vocabulary: [
      { word: '沙滩', pinyin: 'shā tān', category: 'nature' },
      { word: '海浪', pinyin: 'hǎi làng', category: 'nature' },
      { word: '太阳', pinyin: 'tài yáng', category: 'nature' },
      { word: '贝壳', pinyin: 'bèi ké', category: 'item' },
      { word: '螃蟹', pinyin: 'páng xiè', category: 'animal' },
      { word: '游泳', pinyin: 'yóu yǒng', category: 'action' },
      { word: '玩沙', pinyin: 'wán shā', category: 'action' },
    ],
  },

  // 飞机场场景
  '飞机场': {
    titles: ['飞机场里', '大飞机', '起飞啦', '航空旅行'],
    vocabulary: [
      { word: '飞机', pinyin: 'fēi jī', category: 'vehicle' },
      { word: '飞行员', pinyin: 'fēi xíng yuán', category: 'role' },
      { word: '机场', pinyin: 'jī chǎng', category: 'facility' },
      { word: '起飞', pinyin: 'qǐ fēi', category: 'action' },
      { word: '降落', pinyin: 'jiàng luò', category: 'action' },
      { word: '天空', pinyin: 'tiān kōng', category: 'nature' },
      { word: '云朵', pinyin: 'yún duǒ', category: 'nature' },
    ],
  },

  // 火车站场景
  '火车站': {
    titles: ['火车站', '小火车', '出发啦', '铁路旅行'],
    vocabulary: [
      { word: '火车', pinyin: 'huǒ chē', category: 'vehicle' },
      { word: '车站', pinyin: 'chē zhàn', category: 'facility' },
      { word: '铁轨', pinyin: 'tiě guǐ', category: 'facility' },
      { word: '乘客', pinyin: 'chéng kè', category: 'role' },
      { word: '站台', pinyin: 'zhàn tái', category: 'facility' },
      { word: '旅行', pinyin: 'lǚ xíng', category: 'action' },
    ],
  },

  // 游乐场景
  '游乐场': {
    titles: ['快乐游乐场', '游乐设施', '好玩游乐场', '开心玩耍'],
    vocabulary: [
      { word: '滑梯', pinyin: 'huá tī', category: 'facility' },
      { word: '秋千', pinyin: 'qiū qiān', category: 'facility' },
      { word: '跷跷板', pinyin: 'qiāo qiāo bǎn', category: 'facility' },
      { word: '旋转木马', pinyin: 'xuán zhuǎn mù mǎ', category: 'facility' },
      { word: '摩天轮', pinyin: 'mó tiān lún', category: 'facility' },
      { word: '玩耍', pinyin: 'wán shuǎ', category: 'action' },
      { word: '开心', pinyin: 'kāi xīn', category: 'emotion' },
    ],
  },

  // 生日场景
  '生日': {
    titles: ['快乐生日', '生日派对', '生日快乐', '庆祝生日'],
    vocabulary: [
      { word: '生日', pinyin: 'shēng rì', category: 'event' },
      { word: '蛋糕', pinyin: 'dàn gāo', category: 'food' },
      { word: '蜡烛', pinyin: 'là zhú', category: 'item' },
      { word: '礼物', pinyin: 'lǐ wù', category: 'item' },
      { word: '气球', pinyin: 'qì qiú', category: 'decoration' },
      { word: '庆祝', pinyin: 'qìng zhù', category: 'action' },
      { word: '快乐', pinyin: 'kuài lè', category: 'emotion' },
      { word: '愿望', pinyin: 'yuàn wàng', category: 'other' },
    ],
  },

  // 通用词汇（当主题不匹配时使用）
  'default': {
    titles: ['识字小报', '快乐学习', '知识天地', '趣味学习'],
    vocabulary: [
      { word: '学习', pinyin: 'xué xí', category: 'action' },
      { word: '知识', pinyin: 'zhī shi', category: 'other' },
      { word: '快乐', pinyin: 'kuài lè', category: 'emotion' },
      { word: '成长', pinyin: 'chéng zhǎng', category: 'action' },
      { word: '探索', pinyin: 'tàn suǒ', category: 'action' },
      { word: '发现', pinyin: 'fā xiàn', category: 'action' },
    ],
  },
};

// 获取所有主题列表
module.exports.getAllThemes = function() {
  return Object.keys(module.exports).filter(key => key !== 'getAllThemes' && key !== 'getTheme');
};

// 获取指定主题（不存在则返回默认）
module.exports.getTheme = function(themeName) {
  return module.exports[themeName] || module.exports['default'];
};
