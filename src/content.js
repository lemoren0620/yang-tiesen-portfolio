export const media = (file) => `${import.meta.env.BASE_URL}media/${file}`;

export const profile = {
  name: '杨铁森',
  email: '2038918196@qq.com',
  phone: '18520047680',
  city: '广州 / 深圳',
};

const heritageGallery = [
  ['overview', '粤小遗大海报 · 12 张系列海报版'],
  ['character-turnaround', '粤小遗 IP 形象三视图'],
  ['merchandise', '粤小遗 IP 周边设计'],
  ['01', '01 守护非遗文化的精灵'],
  ['02', '02 醒狮守护 · 岭南文化传承'],
  ['03', '03 岭南绣艺精灵'],
  ['04', '04 粤剧新声 · 童趣舞台'],
  ['05', '05 岭南文化庆典'],
  ['06', '06 粤小遗 · 非遗文化巡游'],
  ['07', '07 粤小遗手办广告设计'],
  ['08', '08 粤小遗文创周边展示'],
  ['09', '09 粤小遗春节文创精品'],
  ['10', '10 粤小遗传承之光'],
  ['unnumbered-1', '广彩瓷艺 · 补充海报（1）'],
  ['unnumbered-2', '木雕匠心 · 补充海报（2）'],
].map(([file, title]) => [`heritage-posters/${file}.png`, title, `heritage-posters/previews/${file}.webp`]);

const flatGallery = [
  '笑脸花核心主题',
  '密集花海构图',
  '彩虹梦境世界',
  '潮流卡通角色',
  '可爱×诡异反差',
  '重复图案设计（壁纸感）',
  '日式元素融合',
  '潮流艺术海报版式',
  '卡通怪物世界',
  '极简扁平构成',
].map((title, index) => {
  const number = String(index + 1).padStart(2, '0');
  return [`flat-posters/${number}.png`, `${number} ${title}`, `flat-posters/previews/${number}.webp`];
});

export const projects = [
  {
    id: 'lion',
    title: '陈家祠五彩独角狮',
    category: '文创 IP / 毕业设计',
    period: '2026.10 — 2026.11',
    role: '独立设计',
    cover: ['lion-main-posters-proposal-first.webp', '陈家祠文创设计提案展板，其后依次为海报设计、设计说明和文创产品展示'],
    description: '从陈家祠的建筑装饰、岭南色彩与传统纹样中提取视觉元素，设计五彩独角狮潮玩系列。独立完成从角色线稿到三视图、盲盒包装、周边物料和展示展板的设计。',
    deliverables: ['7 款盲盒（含隐藏款）', '10 张成品展板', '8 套分层 PSD'],
    gallery: [
      ['lion-posters/06-proposal.png', '陈家祠文创设计提案展板', 'lion-posters/previews/06-proposal.webp'],
      ['lion-posters/01-design.png', '设计说明', 'lion-posters/previews/01-design.webp'],
      ['lion-posters/02-products.png', '文创产品展示、功能交互展示', 'lion-posters/previews/02-products.webp'],
      ['lion-posters/03-packaging.png', '色彩规范、产品包装', 'lion-posters/previews/03-packaging.webp'],
      ['lion-posters/04-applications.png', '应用场景', 'lion-posters/previews/04-applications.webp'],
      ['lion-posters/05-poster-design.png', '海报设计', 'lion-posters/previews/05-poster-design.webp'],
    ],
  },
  {
    id: 'bread',
    title: '豪士透明工厂',
    category: 'AIGC 广告 / 大广赛',
    period: '2026.04 — 2026.06',
    role: '产品调研、分镜脚本 / 5 人团队',
    description: '以「食材特工」为创意，让拟人化的原料带观众走进透明工厂。我负责产品调研和 8 镜纯 AIGC 分镜脚本，团队共同交付广告成片、创意策划案、宣传海报及界面视觉。',
    deliverables: ['8 镜 AIGC 分镜脚本', '第 17 届全国大学生广告艺术大赛投稿'],
    videos: [{ file: 'bread-final.mp4', poster: 'bread-final-poster.webp', label: '豪士透明工厂 · 最终版', width: 1920, height: 1080 }],
    gallery: [
      ['bread-posters/01.png', '01 真材实料，看得见', 'bread-poster.webp'],
      ['bread-posters/02.png', '02 真材实料，做好面包', 'bread-posters/previews/02.webp'],
      ['bread-posters/03.png', '03 高蛋白质，高！高！高！', 'bread-posters/previews/03.webp'],
    ],
  },
  {
    id: 'heritage',
    title: '粤见非遗 · 粤小遗',
    category: '文创 IP / 系列海报',
    period: '2026.05 — 2026.06',
    role: '独立设计',
    coverPreviewCount: 6,
    description: '从醒狮、粤剧、广绣等 12 项岭南非遗元素中提炼角色特征，原创守护精灵「粤小遗」。完成角色设定、三视图与色彩系统，并用 AI 图像生成探索系列海报和广州塔珠江主视觉。',
    deliverables: ['12 项岭南非遗元素', '10 张编号海报', '2 张补充海报'],
    gallery: heritageGallery,
  },
  {
    id: 'render',
    title: '场景建模与渲染',
    category: '虚幻引擎场景搭建/渲染帧序列视频',
    period: '在校期间',
    role: '独立制作',
    description: '使用 Unreal Engine 制作雨中城市、加油站和古风庭院的三段场景渲染，展示不同环境中的灯光、材质和镜头调度。',
    deliverables: ['Unreal Engine 5', '1920 × 1080', '16:9'],
    videos: [
      { file: 'unreal/rain-city.mp4', poster: 'unreal/rain-city-poster.webp', label: '雨中城市', width: 1920, height: 1080 },
      { file: 'unreal/gas-station.mp4', poster: 'unreal/gas-station-poster.webp', label: '加油站', width: 1920, height: 1080 },
      { file: 'unreal/courtyard.mp4', poster: 'unreal/courtyard-poster.webp', label: '古风庭院', width: 1920, height: 1080 },
    ],
  },
  {
    id: 'deep-sea',
    title: '深海冷泉的生命秘境',
    category: 'AIGC 影像 / 科普短片',
    cover: ['deep-sea.webp', '第一集中两位角色站在全息地球两侧'],
    description: '第二十届广东省科普作品创作大赛素材中的第一集，借角色对话和潜入深海的镜头，介绍无阳光环境中的冷泉生物。详情收录第一集成片、封面和深海分镜。',
    deliverables: ['第一集成片', '科普封面', '分镜故事板'],
    videos: [{ file: 'deep-sea.mp4', label: '第一集成片' }],
    gallery: [
      ['deep-sea-poster.webp', '第一集封面：没有太阳，谁在喂养深海？'],
      ['deep-sea-board.webp', '深海裂隙与褐色贻贝分镜'],
    ],
  },
  {
    id: 'last-choice',
    title: 'Faith AI · 觉醒之后',
    category: 'AIGC 影像 / 公益短片',
    cover: ['last-choice.webp', '公益短片中的粤小正角色'],
    description: '以「粤小正」介入一场倒计时营救为主线，用竖屏科幻短片表现科技外衣下的精神控制。项目包含角色三视图、脚本和短片成片。',
    deliverables: ['60 秒竖屏成片', '粤小正 IP 三视图', '首尾帧分镜脚本'],
    videos: [{ file: 'last-choice.mp4', label: '公益短片成片' }],
    gallery: [['last-choice-design.webp', '粤小正 IP 形象三视图与多角度设定']],
  },
  {
    id: 'music-film',
    title: '正能量 AIGC 音乐短片',
    category: 'AIGC 影像 / 音乐短片',
    cover: ['music-film.webp', '音乐短片中暖光下的人物近景'],
    description: '以人物独处和校园空间为主要场景，通过暖色室内与冷色走廊的切换，配合音乐和字幕呈现情绪变化。',
    deliverables: ['音乐短片成片'],
    videos: [{ file: 'music-film.mp4', label: '音乐短片成片' }],
  },
  {
    id: 'flat',
    title: '扁平插画 · 笑脸花与图案',
    category: '视觉设计 / 系列插画',
    cover: ['flat-cover-complete.webp', '按 01 至 10 排列的十幅扁平插画海报', 'flat-cover-preview.webp'],
    description: '一组超扁平风格参考练习。以高饱和色块、笑脸花和卡通造型尝试密集构图、重复图案和海报排版。',
    deliverables: ['10 幅插画', '图像生成提示词'],
    gallery: flatGallery,
  },
];

export const interfaceProjects = [
  {
    id: 'pet-app',
    title: '宠物时光 App',
    category: '界面设计 / Adobe XD',
    cover: ['pet-app-cover-aligned.webp', '宠物时光的首页和日常记录页'],
    description: '围绕「记录爱宠每一刻」设计的移动界面原型。首页以宠物照片卡片组织内容，日常记录页用日历和卡片呈现养宠记录。',
    deliverables: ['Adobe XD 原型', '首页', '日常记录页'],
    gallery: [
      ['pet-app-home.webp', '首页：宠物内容浏览'],
      ['pet-app-journal.webp', '日常记录页：日历和记录卡片'],
    ],
  },
  {
    id: 'calm-app',
    title: '治愈 App',
    category: '界面设计 / Adobe XD',
    cover: ['calm-app-cover-aligned.webp', '治愈 App 的心情解压首页与心情记录页'],
    description: '围绕情绪记录与日常放松设计的移动界面原型，包含心情状态选择、心情日历、快速解压入口及治愈音乐界面。',
    deliverables: ['Adobe XD 原型', '心情解压页', '心情记录页'],
    gallery: [
      ['calm-app-home.webp', '心情解压页：状态、快捷入口与推荐内容'],
      ['calm-app-journal.webp', '心情记录页：情绪选项与心情日历'],
    ],
  },
];

export const c4dGroups = [
  {
    id: 'c4d-stills',
    title: '渲染图',
    projects: [
      {
        id: 'amusement',
        title: '游乐园渲染图',
        category: 'Cinema 4D / 场景建模',
        cover: ['c4d/amusement-front.jpg', '游乐园场景的正面渲染图'],
        description: '游乐园场景的多角度渲染。从正面、左右侧与顶部展示场景布局及三维结构。',
        deliverables: ['4 个视角'],
        gallery: [
          ['c4d/amusement-front.jpg', '正面渲染图'],
          ['c4d/amusement-left.jpg', '左侧渲染图'],
          ['c4d/amusement-right.jpg', '右侧渲染图'],
          ['c4d/amusement-top.jpg', '顶部渲染图'],
        ],
      },
      {
        id: 'workshop',
        title: '车间流水线渲染图',
        category: 'Cinema 4D / 场景建模',
        cover: ['c4d/workshop-front.jpg', '车间流水线的正面渲染图'],
        description: '车间流水线的多角度渲染。正面图展示整体结构，左斜、右斜和俯视图呈现设备之间的衔接。',
        deliverables: ['4 个视角'],
        gallery: [
          ['c4d/workshop-front.jpg', '正面渲染图'],
          ['c4d/workshop-left.jpg', '左斜渲染图'],
          ['c4d/workshop-right.jpg', '右斜渲染图'],
          ['c4d/workshop-top.jpg', '顶部渲染图'],
        ],
      },
    ],
  },
  {
    id: 'c4d-films',
    title: '渲染视频',
    projects: [
      {
        id: 'ice-cream',
        title: '巧克力雪糕 · 三维渲染',
        category: 'Cinema 4D / 产品动画',
        cover: ['c4d/ice-cream.webp', '淡紫背景中的巧克力雪糕三维渲染'],
        description: '用 Cinema 4D 表现巧克力脆皮和雪糕质感，通过脆皮散开的短动画展示产品结构。',
        deliverables: ['雪糕三维渲染短片'],
        videos: [{ file: 'c4d/ice-cream.mp4', label: '雪糕渲染视频' }],
      },
      {
        id: 'bakery',
        title: '烘焙屋流水线',
        category: 'Cinema 4D / 场景动画',
        cover: ['c4d/bakery.webp', '烘焙流水线动画中的俯视镜头'],
        description: '用 Cinema 4D 呈现烘焙工序，通过特写和俯视镜头串起流水线的连续动作。',
        deliverables: ['烘焙屋全镜头视频'],
        videos: [{ file: 'c4d/bakery.mp4', label: '烘培屋全镜头视频' }],
      },
      {
        id: 'douyin-assignment',
        title: '抖音一号大作业成品',
        category: 'Cinema 4D / 竖屏动效',
        cover: ['c4d/douyin-assignment.webp', '抖音一号大作业中的紫色火箭三维效果'],
        description: '以紫色火箭为主要三维元素的竖屏动效练习，呈现火箭动画与竖屏画面的组合效果。',
        deliverables: ['9:16 竖屏成片'],
        videos: [{ file: 'c4d/douyin-assignment.mp4', label: '抖音一号大作业成品' }],
      },
      {
        id: 'ball',
        title: '小球动画',
        category: 'Cinema 4D / 运动动画',
        cover: ['c4d/ball.webp', '铜色环形轨道与小球组成的三维场景'],
        description: '围绕环形轨道和滚动小球制作的运动练习，以方形镜头呈现金属材质、轨道和运动节奏。',
        deliverables: ['小球_1 动画视频'],
        videos: [{ file: 'c4d/ball.mp4', label: '小球_1' }],
      },
    ],
  },
];

export const experience = [
  ['2024.09 — 2027.06', '广州松田职业学院', '数字媒体技术 · 专科'],
  ['2025.12 — 2026.10', '实训室助理', '设备检查、维护与课前准备'],
  ['2025 — 2026 学年', '国家励志奖学金', '2026 年 11 月获评'],
];

export const stats = [
  ['07', '独角狮盲盒款式'],
  ['10', '毕业设计成品展板'],
  ['08', '豪士广告 AIGC 分镜'],
];

export const strengths = [
  {
    title: '视觉与文创 IP',
    description: '从文化调研、角色设定到包装和周边延展，建立统一的视觉表达。',
    tools: 'Photoshop / Illustrator',
  },
  {
    title: 'AIGC 影像制作',
    description: '将创意写成脚本与分镜，结合提示词设计、图生视频和剪辑完成影像。',
    tools: 'ChatGPT / Gemini / 豆包',
  },
  {
    title: '三维场景与渲染',
    description: '搭建场景，处理灯光与材质，并用镜头呈现空间的氛围与细节。',
    tools: 'Cinema 4D / Unreal Engine 5',
  },
  {
    title: '后期与设计交付',
    description: '剪辑影像、整理分层源文件并输出印刷规格的视觉物料。',
    tools: 'Premiere / After Effects',
  },
];
