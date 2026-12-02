/**
 * 王丹 · 个人作品集数据配置
 * 个人信息来自简历；7 个作品分类的内容暂空，后续直接往 works 数组填入即可。
 */

const PORTFOLIO_DATA = {
  profile: {
    name: "王丹",
    nameEn: "Wang Dan",
    role: "创意策划 · AI视觉 · 跨媒介设计",
    tagline: "I THINK, THEN I BUILD",
    location: "广东深圳 · 南山区",
    coords: "22.5431°N 114.0579°E",
    email: "1978830382@qq.com",
    availability: "随时到岗 · 每周可实习5天 · 稳定3个月+",
    education: [
      {
        school: "深圳大学",
        degree: "硕士研究生（推免）· 设计（创意策划与设计管理）",
        period: "2026.09 — 至今",
        detail: "核心课程：设计产业调查、数字体验、人工智能设计、设计方法"
      },
      {
        school: "西北师范大学",
        degree: "本科 · 数字媒体艺术",
        period: "2022.09 — 2026.06",
        detail: "专业排名 1/35 · 英语六级 501 · 计算机二级 · 普通话一级乙等"
      }
    ],
    internship: [
      {
        company: "爱奇艺新奇互娱市场部",
        role: "AI 素材设计实习生",
        period: "2025.05 — 2025.08",
        highlights: [
          "参与游戏海外市场推广创意沟通与定调，结合玩家兴趣点与产品卖点推进营销素材上线。",
          "熟练运用即梦、可灵等 AI 工具及剪辑软件完成分镜构思、视觉生成与视频剪辑，累计产出 30+ 套线上投放视频及图文素材。"
        ]
      }
    ],
    projects: [
      {
        name: "联通沃派 & 紫竹药业“毓婷”品牌营销策划",
        role: "创意与视觉落地 · 第 17 届大广赛全国三等奖 / 学院奖全国优秀奖",
        desc: "针对年轻群体与女性受众梳理核心痛点，独立完成系列营销海报视觉落地与情感向品牌长文案。"
      },
      {
        name: "大学生创新创业训练计划（校级立项）",
        role: "界面与交互设计 · 第十届国创赛省级铜奖",
        desc: "参与 App 功能策划与 PRD 撰写，使用 Figma、Axure 完成核心模块低保真到高保真原型搭建。"
      }
    ],
    awards: [
      "本科生国家奖学金（2次）",
      "第 17 届全国大学生广告艺术大赛 全国三等奖 / 省一等奖",
      "2024 学院奖 全国优秀奖 · 甘肃省优秀毕业生",
      "第 13 届未来设计师 NCDA 省二等奖",
      "第十届中国国际大学生创新大赛 省铜奖"
    ],
    skills: [
      "Figma",
      "Axure",
      "Photoshop",
      "剪映",
      "即梦 / 可灵",
      "GPT / Gemini",
      "Excel / Office",
      "PRD & 活动策划",
      "游戏社区洞察 · ISTJ"
    ]
  },

  categories: [
    {
      id: "virtual-exhibition",
      index: "1",
      code: "01",
      page: "01",
      titleLine1: "虚拟展厅",
      titleLine2: "设计",
      title: "虚拟展厅",
      titleEn: "Virtual Exhibition",
      folderColor: "#759BB5",
      summary: "沉浸式数字空间、线上艺术馆与三维交互展陈设计。（作品内容待补充）",
      icon: "exhibition",
      works: [],
      placeholderSlots: 3
    },
    {
      id: "ui-design",
      index: "2",
      code: "02",
      page: "02",
      titleLine1: "UI界面",
      titleLine2: "设计",
      title: "UI界面",
      titleEn: "UI Design",
      folderColor: "#86A382",
      summary: "App 功能梳理、交互原型、界面视觉与设计系统。（作品内容待补充）",
      icon: "ui",
      works: [],
      placeholderSlots: 3
    },
    {
      id: "ip-character",
      index: "3",
      code: "03",
      page: "03",
      titleLine1: "IP",
      titleLine2: "设计",
      title: "IP",
      titleEn: "IP Character",
      folderColor: "#DFB857",
      summary: "原创角色设定、三视图规范、表情包与品牌周边延展。（作品内容待补充）",
      icon: "ip",
      works: [],
      placeholderSlots: 3
    },
    {
      id: "picture-book",
      index: "4",
      code: "04",
      page: "04",
      titleLine1: "绘本",
      titleLine2: "设计",
      title: "绘本",
      titleEn: "Picture Book",
      folderColor: "#C58D7E",
      summary: "视觉叙事绘本、分镜设计及 AIGC 风格化插画创作。（作品内容待补充）",
      icon: "aigc",
      works: [],
      placeholderSlots: 3
    },
    {
      id: "typography",
      index: "5",
      code: "05",
      page: "05",
      titleLine1: "字体",
      titleLine2: "设计",
      title: "字体",
      titleEn: "Typography",
      folderColor: "#8E8799",
      summary: "字形创意实验、品牌定制字与网格版式编排。（作品内容待补充）",
      icon: "type",
      works: [],
      placeholderSlots: 3
    },
    {
      id: "poster",
      index: "6",
      code: "06",
      page: "06",
      titleLine1: "海报",
      titleLine2: "设计",
      title: "海报",
      titleEn: "Poster Design",
      folderColor: "#C29B74",
      summary: "品牌营销海报、展览主视觉与平面图形创意实验。（作品内容待补充）",
      icon: "poster",
      works: [],
      placeholderSlots: 3
    },
    {
      id: "video",
      index: "7",
      code: "07",
      page: "07",
      titleLine1: "视频",
      titleLine2: "作品",
      title: "视频",
      titleEn: "Video & Motion",
      folderColor: "#7F8B96",
      summary: "AI 创意视频、活动预热片、动态图形与剪辑叙事。（作品内容待补充）",
      icon: "video",
      works: [],
      placeholderSlots: 3
    }
  ]
};
