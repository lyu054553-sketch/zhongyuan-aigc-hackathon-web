/* ==========================================================================
   中源 AIGC 黑客松 · 活动介绍交互与动效脚本
   ========================================================================== */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. 8 部全端兼容（H.264）学生 AIGC 真实作品
     ------------------------------------------------------------------------ */
  const STUDENT_WORKS = [
  {
    "id": "2B_01",
    "group": "2B 小队",
    "category": "culture",
    "categoryLabel": "文化与历史",
    "title": "云间寻璞 · 第 1 集",
    "duration": "00:27",
    "aspect": "横屏 1280×720",
    "video": "assets/videos/2B_01.mp4",
    "remoteVideo": "https://demo.orionsheep.com/aigc/2B/01.mp4",
    "poster": "assets/posters/2B_01.jpg",
    "liveUrl": "https://demo1.orionsheep.com/w/2B/",
    "desc": "文物藏品收集叙事解谜游戏：寻访、修复、记录古物，完成藏品数字化档案。",
    "tags": [
      "AIGC 叙事短片",
      "文物修复解谜",
      "传统文化"
    ]
  },
  {
    "id": "2B_02",
    "group": "2B 小队",
    "category": "culture",
    "categoryLabel": "文化与历史",
    "title": "云间寻璞 · 第 2 集",
    "duration": "00:10",
    "aspect": "横屏 1280×720",
    "video": "assets/videos/2B_02.mp4",
    "remoteVideo": "https://demo.orionsheep.com/aigc/2B/02.mp4",
    "poster": "assets/posters/2B_02.jpg",
    "liveUrl": "https://demo1.orionsheep.com/w/2B/",
    "desc": "文物藏品收集叙事解谜游戏：寻访、修复、记录古物，完成藏品数字化档案。",
    "tags": [
      "AIGC 叙事短片",
      "文物修复解谜",
      "传统文化"
    ]
  },
  {
    "id": "10A_01",
    "group": "10A 小队",
    "category": "tech",
    "categoryLabel": "科技与科普",
    "title": "星落拾贰",
    "duration": "00:35",
    "aspect": "横屏 1280×720",
    "video": "assets/videos/10A_01.mp4",
    "remoteVideo": "https://demo.orionsheep.com/aigc/10A/01.mp4",
    "poster": "assets/posters/10A_01.jpg",
    "liveUrl": "https://demo1.orionsheep.com/w/10A/",
    "desc": "单页交互式星空科普作品：代码实时生成动态星空粒子背景，基于 AI 智能生成 × 视觉美学普及十二星座知识。",
    "tags": [
      "星座科普",
      "角色设计",
      "星空粒子"
    ]
  },
  {
    "id": "1A_01",
    "group": "1A 小队",
    "category": "game",
    "categoryLabel": "游戏与交互",
    "title": "Apex Squad 共创空间",
    "duration": "00:15",
    "aspect": "横屏 1280×720",
    "video": "assets/videos/1A_01.mp4",
    "remoteVideo": "https://demo.orionsheep.com/aigc/1A/01.mp4",
    "poster": "assets/posters/1A_01.jpg",
    "liveUrl": "https://demo1.orionsheep.com/w/1A/",
    "desc": "Apex Squad 团队共创空间：成员个人主页与多款小游戏的合集站点。",
    "tags": [
      "团队共创",
      "网页小游戏",
      "数字空间"
    ]
  },
  {
    "id": "1B_01",
    "group": "1B 小队",
    "category": "culture",
    "categoryLabel": "文化与历史",
    "title": "铭记历史",
    "duration": "00:15",
    "aspect": "横屏 1254×720",
    "video": "assets/videos/1B_01.mp4",
    "remoteVideo": "https://demo.orionsheep.com/aigc/1B/01.mp4",
    "poster": "assets/posters/1B_01.jpg",
    "liveUrl": "https://demo1.orionsheep.com/w/1B/",
    "desc": "纯静态历史叙事网站，以\"时间胶片\"形式穿越 1765–1991：两次工业革命与两次世界大战的脉络。",
    "tags": [
      "历史影像",
      "时间胶片",
      "人文叙事"
    ]
  },
  {
    "id": "1C_01",
    "group": "1C 小队",
    "category": "game",
    "categoryLabel": "游戏与交互",
    "title": "Bug制作",
    "duration": "00:20",
    "aspect": "横屏 1280×720",
    "video": "assets/videos/1C_01.mp4",
    "remoteVideo": "https://demo.orionsheep.com/aigc/1C/01.mp4",
    "poster": "assets/posters/1C_01.jpg",
    "liveUrl": "https://demo1.orionsheep.com/w/1C/",
    "desc": "奶龙主题互动娱乐网站：视频展示、表情画廊、趣味知识、迷你游戏与 AI 推理游戏。",
    "tags": [
      "互动娱乐",
      "表情画廊",
      "AI 推理"
    ]
  },
  {
    "id": "4A_01",
    "group": "4A 小队",
    "category": "culture",
    "categoryLabel": "文化与历史",
    "title": "四时俗韵 · 第 1 集",
    "duration": "00:10",
    "aspect": "竖屏 720×1280",
    "video": "assets/videos/4A_01.mp4",
    "remoteVideo": "https://demo.orionsheep.com/aigc/4A/01.mp4",
    "poster": "assets/posters/4A_01.jpg",
    "liveUrl": "https://demo1.orionsheep.com/w/4A/",
    "desc": "二十四节气诗词音乐交互平台：将节气文化、古典诗词与国风音乐相结合，通过数字化交互设计，让传统时序文化更生动、更年轻化。",
    "tags": [
      "二十四节气",
      "水墨美学",
      "国风诗词"
    ]
  },
  {
    "id": "4A_02",
    "group": "4A 小队",
    "category": "culture",
    "categoryLabel": "文化与历史",
    "title": "四时俗韵 · 第 2 集",
    "duration": "00:10",
    "aspect": "竖屏 720×1280",
    "video": "assets/videos/4A_02.mp4",
    "remoteVideo": "https://demo.orionsheep.com/aigc/4A/02.mp4",
    "poster": "assets/posters/4A_02.jpg",
    "liveUrl": "https://demo1.orionsheep.com/w/4A/",
    "desc": "二十四节气诗词音乐交互平台：将节气文化、古典诗词与国风音乐相结合，通过数字化交互设计，让传统时序文化更生动、更年轻化。",
    "tags": [
      "二十四节气",
      "水墨美学",
      "国风诗词"
    ]
  },
  {
    "id": "4A_03",
    "group": "4A 小队",
    "category": "culture",
    "categoryLabel": "文化与历史",
    "title": "四时俗韵 · 第 3 集",
    "duration": "00:10",
    "aspect": "竖屏 720×1280",
    "video": "assets/videos/4A_03.mp4",
    "remoteVideo": "https://demo.orionsheep.com/aigc/4A/03.mp4",
    "poster": "assets/posters/4A_03.jpg",
    "liveUrl": "https://demo1.orionsheep.com/w/4A/",
    "desc": "二十四节气诗词音乐交互平台：将节气文化、古典诗词与国风音乐相结合，通过数字化交互设计，让传统时序文化更生动、更年轻化。",
    "tags": [
      "二十四节气",
      "水墨美学",
      "国风诗词"
    ]
  },
  {
    "id": "4A_04",
    "group": "4A 小队",
    "category": "culture",
    "categoryLabel": "文化与历史",
    "title": "四时俗韵 · 第 4 集",
    "duration": "00:10",
    "aspect": "竖屏 720×1280",
    "video": "assets/videos/4A_04.mp4",
    "remoteVideo": "https://demo.orionsheep.com/aigc/4A/04.mp4",
    "poster": "assets/posters/4A_04.jpg",
    "liveUrl": "https://demo1.orionsheep.com/w/4A/",
    "desc": "二十四节气诗词音乐交互平台：将节气文化、古典诗词与国风音乐相结合，通过数字化交互设计，让传统时序文化更生动、更年轻化。",
    "tags": [
      "二十四节气",
      "水墨美学",
      "国风诗词"
    ]
  },
  {
    "id": "4A_05",
    "group": "4A 小队",
    "category": "culture",
    "categoryLabel": "文化与历史",
    "title": "四时俗韵 · 第 5 集",
    "duration": "00:10",
    "aspect": "竖屏 720×1280",
    "video": "assets/videos/4A_05.mp4",
    "remoteVideo": "https://demo.orionsheep.com/aigc/4A/05.mp4",
    "poster": "assets/posters/4A_05.jpg",
    "liveUrl": "https://demo1.orionsheep.com/w/4A/",
    "desc": "二十四节气诗词音乐交互平台：将节气文化、古典诗词与国风音乐相结合，通过数字化交互设计，让传统时序文化更生动、更年轻化。",
    "tags": [
      "二十四节气",
      "水墨美学",
      "国风诗词"
    ]
  },
  {
    "id": "4A_06",
    "group": "4A 小队",
    "category": "culture",
    "categoryLabel": "文化与历史",
    "title": "四时俗韵 · 第 6 集",
    "duration": "00:40",
    "aspect": "竖屏 720×1280",
    "video": "assets/videos/4A_06.mp4",
    "remoteVideo": "https://demo.orionsheep.com/aigc/4A/06.mp4",
    "poster": "assets/posters/4A_06.jpg",
    "liveUrl": "https://demo1.orionsheep.com/w/4A/",
    "desc": "二十四节气诗词音乐交互平台：将节气文化、古典诗词与国风音乐相结合，通过数字化交互设计，让传统时序文化更生动、更年轻化。",
    "tags": [
      "二十四节气",
      "水墨美学",
      "国风诗词"
    ]
  },
  {
    "id": "4A_07",
    "group": "4A 小队",
    "category": "culture",
    "categoryLabel": "文化与历史",
    "title": "四时俗韵 · 第 7 集",
    "duration": "00:10",
    "aspect": "竖屏 720×1280",
    "video": "assets/videos/4A_07.mp4",
    "remoteVideo": "https://demo.orionsheep.com/aigc/4A/07.mp4",
    "poster": "assets/posters/4A_07.jpg",
    "liveUrl": "https://demo1.orionsheep.com/w/4A/",
    "desc": "二十四节气诗词音乐交互平台：将节气文化、古典诗词与国风音乐相结合，通过数字化交互设计，让传统时序文化更生动、更年轻化。",
    "tags": [
      "二十四节气",
      "水墨美学",
      "国风诗词"
    ]
  },
  {
    "id": "4B_01",
    "group": "4B 小队",
    "category": "game",
    "categoryLabel": "游戏与交互",
    "title": "嘉毫电竟",
    "duration": "00:15",
    "aspect": "横屏 1280×720",
    "video": "assets/videos/4B_01.mp4",
    "remoteVideo": "https://demo.orionsheep.com/aigc/4B/01.mp4",
    "poster": "assets/posters/4B_01.jpg",
    "liveUrl": "https://demo1.orionsheep.com/w/4B/",
    "desc": "Three.js 战术射击小游戏，含身份/成就系统与 Web Audio 合成音乐。",
    "tags": [
      "Three.js 3D",
      "战术射击",
      "合成音效"
    ]
  },
  {
    "id": "4C_01",
    "group": "4C 小队",
    "category": "game",
    "categoryLabel": "游戏与交互",
    "title": "铁轨跑酷",
    "duration": "01:00",
    "aspect": "横屏 1280×720",
    "video": "assets/videos/4C_01.mp4",
    "remoteVideo": "https://demo.orionsheep.com/aigc/4C/city.mp4",
    "poster": "assets/posters/4C_01.jpg",
    "liveUrl": "https://demo1.orionsheep.com/w/4C/",
    "desc": "拾取金币、躲避障碍物、甩开保安的追逐。方向键切换轨道，空格暂停游戏。",
    "tags": [
      "跑酷游戏",
      "关卡设计",
      "动作预告"
    ]
  },
  {
    "id": "5C_01",
    "group": "5C 小队",
    "category": "ai",
    "categoryLabel": "AI 与生活",
    "title": "知习空间",
    "duration": "00:15",
    "aspect": "横屏 1280×720",
    "video": "assets/videos/5C_01.mp4",
    "remoteVideo": "https://demo.orionsheep.com/aigc/5C/01.mp4",
    "poster": "assets/posters/5C_01.jpg",
    "liveUrl": "https://demo1.orionsheep.com/w/5C/",
    "desc": "小金 AI 超级助手：专为繁忙学习者打造的\"零摩擦\"本地知识归纳引擎，解决文献碎片化、归纳耗时与数据隐私痛点。",
    "tags": [
      "知识归纳",
      "学习助手",
      "效率工具"
    ]
  },
  {
    "id": "6A_01",
    "group": "6A 小队",
    "category": "tech",
    "categoryLabel": "科技与科普",
    "title": "无人机研究平台",
    "duration": "00:10",
    "aspect": "竖屏 720×1280",
    "video": "assets/videos/6A_01.mp4",
    "remoteVideo": "https://demo.orionsheep.com/aigc/6A/01.mp4",
    "poster": "assets/posters/6A_01.jpg",
    "liveUrl": "https://demo1.orionsheep.com/w/6A/",
    "desc": "基于 Web 的 FPV 穿越机竞速模拟器：真实物理引擎（推力、重力、阻力、角动量）+ 3D 开放世界。",
    "tags": [
      "3D 结构拆解",
      "FPV 物理模拟",
      "硬核科技"
    ]
  },
  {
    "id": "6B_01",
    "group": "6B 小队",
    "category": "drama",
    "categoryLabel": "社会与悬疑",
    "title": "隙间水滴",
    "duration": "00:20",
    "aspect": "横屏 1280×720",
    "video": "assets/videos/6B_01.mp4",
    "remoteVideo": "https://demo.orionsheep.com/aigc/6B/01.mp4",
    "poster": "assets/posters/6B_01.jpg",
    "liveUrl": "https://demo1.orionsheep.com/w/6B/",
    "desc": "含有视觉冲击 · 家庭教育与校园霸凌议题",
    "tags": [
      "校园议题",
      "家庭教育",
      "视觉表达"
    ]
  },
  {
    "id": "6C_01",
    "group": "6C 小队",
    "category": "game",
    "categoryLabel": "游戏与交互",
    "title": "戏云（Ploud）",
    "duration": "00:30",
    "aspect": "横屏 1280×720",
    "video": "assets/videos/6C_01.mp4",
    "remoteVideo": "https://demo.orionsheep.com/aigc/6C/01.mp4",
    "poster": "assets/posters/6C_01.jpg",
    "liveUrl": "https://demo1.orionsheep.com/w/6C/",
    "desc": "游戏聚合站，提供如云端游戏般轻松的体验，含注册登录系统。",
    "tags": [
      "游戏聚合站",
      "云端体验",
      "全栈开发"
    ]
  },
  {
    "id": "6D_01",
    "group": "6D 小队",
    "category": "ai",
    "categoryLabel": "AI 与生活",
    "title": "六向星光ai智能体",
    "duration": "00:29",
    "aspect": "横屏 1280×720",
    "video": "assets/videos/6D_01.mp4",
    "remoteVideo": "https://demo.orionsheep.com/aigc/6D/01.mp4",
    "poster": "assets/posters/6D_01.jpg",
    "liveUrl": "https://demo1.orionsheep.com/w/6D/",
    "desc": "面向学生的智能学习助手：AI 对话、错题管理、智能出题、学习游戏四位一体。",
    "tags": [
      "学习智能体",
      "错题管理",
      "AI 出题"
    ]
  },
  {
    "id": "7A_01",
    "group": "7A 小队",
    "category": "ai",
    "categoryLabel": "AI 与生活",
    "title": "个性化AI系统网页",
    "duration": "01:58",
    "aspect": "横屏 1280×556",
    "video": "assets/videos/7A_01.mp4",
    "remoteVideo": "https://demo.orionsheep.com/aigc/7A/01.mp4",
    "poster": "assets/posters/7A_01.jpg",
    "liveUrl": "https://demo1.orionsheep.com/w/7A/",
    "desc": "零门槛、一键生成专属私人 AI 助手的网页系统：针对市面 AI 工具同质化的痛点，支持用户自定义身份与需求，快速生成贴合个性化场景的 AI。",
    "tags": [
      "个性定制 AI",
      "零门槛生成",
      "网页工具"
    ]
  },
  {
    "id": "7B_01",
    "group": "7B 小队",
    "category": "ai",
    "categoryLabel": "AI 与生活",
    "title": "喜乐补给站",
    "duration": "01:13",
    "aspect": "横屏 1280×720",
    "video": "assets/videos/7B_01.mp4",
    "remoteVideo": "https://demo.orionsheep.com/aigc/7B/01.mp4",
    "poster": "assets/posters/7B_01.jpg",
    "liveUrl": "https://demo1.orionsheep.com/w/7B/",
    "desc": "赛博娱乐单页应用：快乐随时补给，烦恼一键清零，含游戏站子页面。",
    "tags": [
      "赛博娱乐",
      "创意单页",
      "趣味补给"
    ]
  },
  {
    "id": "7C_01",
    "group": "7C 小队",
    "category": "drama",
    "categoryLabel": "社会与悬疑",
    "title": "恐怖漫画",
    "duration": "01:13",
    "aspect": "横屏 1280×720",
    "video": "assets/videos/7C_01.mp4",
    "remoteVideo": "https://demo.orionsheep.com/aigc/7C/01.mp4",
    "poster": "assets/posters/7C_01.jpg",
    "liveUrl": "https://demo1.orionsheep.com/w/7C/",
    "desc": "《老楼拖尸》：八十年代破败老楼，三楼 302 藏尸凶案悬而未破。穷小伙贪低价租下四楼，每到十点整，夜半哭嚎与拖拽声准时从三楼响起……",
    "tags": [
      "悬疑漫画",
      "故事叙事",
      "气氛营造"
    ]
  },
  {
    "id": "8A_01",
    "group": "8A 小队",
    "category": "game",
    "categoryLabel": "游戏与交互",
    "title": "光蚀",
    "duration": "00:15",
    "aspect": "横屏 1280×720",
    "video": "assets/videos/8A_01.mp4",
    "remoteVideo": "https://demo.orionsheep.com/aigc/8A/01.mp4",
    "poster": "assets/posters/8A_01.jpg",
    "liveUrl": "https://demo1.orionsheep.com/w/8A/",
    "desc": "俯视角生存解谜：探索黑暗、寻找信标与镜子，规划光路、推动镜子调整反射角度，光束射开门锁，管理能量避开影蛰，抵达出口。",
    "tags": [
      "像素美学",
      "光学解谜",
      "世界观开场"
    ]
  },
  {
    "id": "8B_01",
    "group": "8B 小队",
    "category": "ai",
    "categoryLabel": "AI 与生活",
    "title": "匿名情绪治愈树洞",
    "duration": "00:20",
    "aspect": "横屏 1280×720",
    "video": "assets/videos/8B_01.mp4",
    "remoteVideo": "https://demo.orionsheep.com/aigc/8B/demo.mp4",
    "poster": "assets/posters/8B_01.jpg",
    "liveUrl": "https://demo1.orionsheep.com/w/8B/",
    "desc": "一个温暖安全的匿名倾诉空间：自由表达疲惫、焦虑、迷茫等情绪，AI 会安静倾听并给予温柔共情，让每一种情绪都被允许、被接纳。",
    "tags": [
      "治愈短片",
      "人文关怀",
      "情绪树洞"
    ]
  },
  {
    "id": "8C_01",
    "group": "8C 小队",
    "category": "game",
    "categoryLabel": "游戏与交互",
    "title": "像素星途",
    "duration": "00:10",
    "aspect": "横屏 1280×720",
    "video": "assets/videos/8C_01.mp4",
    "remoteVideo": "https://demo.orionsheep.com/aigc/8C/01.mp4",
    "poster": "assets/posters/8C_01.jpg",
    "liveUrl": "https://demo1.orionsheep.com/w/8C/",
    "desc": "复古像素冒险：漫游者星拾穿行点阵旷野，收集散落星屑，在漫长旅途中邂逅无数温柔故事。",
    "tags": [
      "动态运镜",
      "游戏预告片",
      "互动冒险"
    ]
  },
  {
    "id": "9B_01",
    "group": "9B 小队",
    "category": "game",
    "categoryLabel": "游戏与交互",
    "title": "总裁先玩",
    "duration": "00:45",
    "aspect": "横屏 1112×836",
    "video": "assets/videos/9B_01.mp4",
    "remoteVideo": "https://demo.orionsheep.com/aigc/9B/01.mp4",
    "poster": "assets/posters/9B_01.jpg",
    "liveUrl": "https://demo1.orionsheep.com/w/9B/",
    "desc": "千禧古早复古风格游戏机优选平台，中老年健脑益智，\"总裁同款\"营销风。",
    "tags": [
      "千禧复古",
      "益智游戏机",
      "趣味创意"
    ]
  }
];

  // 单文件直发模式自动切换公网视频地址；服务器部署版走本地视频
  const USE_REMOTE_VIDEO = Boolean(window.__USE_REMOTE_VIDEO__);
  const getVideoSrc = (work) => (USE_REMOTE_VIDEO ? work.remoteVideo : work.video);

  /* ------------------------------------------------------------------------
     2. 导航抽屉与当前阅读区块高亮
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const open = mobileDrawer.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
      mobileDrawer.setAttribute("aria-hidden", String(!open));
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        mobileDrawer.setAttribute("aria-hidden", "true");
      });
    });
  }

  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = "#" + entry.target.id;
            navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === id));
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     3. Hero 氛围星尘粒子画布
     ------------------------------------------------------------------------ */
  const heroCanvas = document.getElementById("heroParticles");
  if (heroCanvas && !prefersReducedMotion) {
    const ctx = heroCanvas.getContext("2d");
    let width = 0;
    let height = 0;
    let rafId = null;
    let visible = true;

    const resize = () => {
      const rect = heroCanvas.parentElement.getBoundingClientRect();
      width = heroCanvas.width = rect.width;
      height = heroCanvas.height = rect.height;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles = Array.from({ length: 42 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.5,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -Math.random() * 0.28 - 0.08,
      alpha: Math.random() * 0.45 + 0.15
    }));

    const draw = () => {
      if (!visible) return;
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(110, 224, 122, ${p.alpha})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(draw);
    };
    rafId = requestAnimationFrame(draw);

    if ("IntersectionObserver" in window) {
      const heroObs = new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
        if (visible && !rafId) {
          rafId = requestAnimationFrame(draw);
        } else if (!visible && rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      });
      heroObs.observe(heroCanvas.parentElement);
    }
  }

  /* ------------------------------------------------------------------------
     4. Hero 开场放映视频控制
     ------------------------------------------------------------------------ */
  const heroReel = document.getElementById("heroReel");
  const heroMuteBtn = document.getElementById("heroMuteBtn");
  const heroPauseBtn = document.getElementById("heroPauseBtn");

  if (heroReel && heroMuteBtn && heroPauseBtn) {
    heroMuteBtn.addEventListener("click", () => {
      heroReel.muted = !heroReel.muted;
      heroMuteBtn.innerHTML = heroReel.muted
        ? '<i class="ph ph-speaker-slash" style="font-size: 18px;"></i>'
        : '<i class="ph ph-speaker-high" style="font-size: 18px;"></i>';
    });

    heroPauseBtn.addEventListener("click", () => {
      if (heroReel.paused) {
        heroReel.play().catch(() => {});
        heroPauseBtn.innerHTML = '<i class="ph ph-pause" style="font-size: 18px;"></i>';
      } else {
        heroReel.pause();
        heroPauseBtn.innerHTML = '<i class="ph ph-play" style="font-size: 18px;"></i>';
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. 中源 2026 数据滚屏计数动画
     ------------------------------------------------------------------------ */
  const metricEls = document.querySelectorAll(".metric-value[data-count]");
  if ("IntersectionObserver" in window && metricEls.length && !prefersReducedMotion) {
    const countObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.dataset.count);
          const suffix = el.dataset.suffix || "";
          const duration = 950;
          const start = performance.now();

          const tick = (now) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            const val = Math.round(target * eased);
            el.textContent = (val >= 1000 ? val.toLocaleString("en-US") : String(val)) + suffix;
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          obs.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );
    metricEls.forEach((el) => countObs.observe(el));
  }

  /* ------------------------------------------------------------------------
     6. 孩子们的 AIGC 作品影院
     ------------------------------------------------------------------------ */
  const videoGrid = document.getElementById("videoGrid");
  const mainVideo = document.getElementById("mainCinemaVideo");
  const ambientBg = document.getElementById("cinemaAmbientBg");
  const playOverlay = document.getElementById("cinemaPlayOverlay");
  const overlayLabel = document.getElementById("cinemaOverlayLabel");
  const infoGroup = document.getElementById("infoGroup");
  const infoDuration = document.getElementById("infoDuration");
  const infoTitle = document.getElementById("infoTitle");
  const infoDesc = document.getElementById("infoDesc");
  const infoTags = document.getElementById("infoTags");
  const infoLiveLink = document.getElementById("infoLiveLink");
  const filterBtns = document.querySelectorAll("#videoFilters .filter-pill");

  let activeIndex = 0;

  const getPosterSrc = (work) => {
    if (window.__INLINE_POSTERS__ && window.__INLINE_POSTERS__[work.id]) {
      return window.__INLINE_POSTERS__[work.id];
    }
    return work.poster;
  };

  const renderVideoCards = () => {
    if (!videoGrid) return;
    videoGrid.innerHTML = STUDENT_WORKS.map(
      (work, idx) => `
      <article class="video-card ${idx === activeIndex ? "active" : ""}" data-index="${idx}" data-category="${work.category}" tabindex="0" role="button" aria-label="播放学生作品：${work.title}">
        <div class="video-thumb-wrap">
          <img class="video-thumb-img" src="${getPosterSrc(work)}" alt="${work.title} 视频画面预览" loading="lazy">
        </div>
        <div class="video-card-body">
          <div class="video-card-row">
            <h4 class="video-card-title">${work.title}</h4>
            <span class="video-card-play-icon" aria-hidden="true">
              <i class="ph-fill ph-play" style="font-size: 13px; margin-left: 1px;"></i>
            </span>
          </div>
          <div class="video-card-meta">
            <span>${work.group} · ${work.categoryLabel}</span>
            <span class="${idx === activeIndex ? "now-playing-badge" : ""}">${idx === activeIndex ? "当前银幕" : work.duration}</span>
          </div>
        </div>
      </article>
    `
    ).join("");

    videoGrid.querySelectorAll(".video-card").forEach((card) => {
      const idx = Number(card.dataset.index);
      const activate = () => selectWork(idx, true);

      card.addEventListener("click", activate);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate();
        }
      });

      if (!prefersReducedMotion) {
        card.addEventListener("pointermove", (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          card.style.setProperty("--mx", `${x}px`);
          card.style.setProperty("--my", `${y}px`);
          const rx = ((y / rect.height) - 0.5) * -5;
          const ry = ((x / rect.width) - 0.5) * 5;
          card.style.transform = `perspective(720px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
        });

        card.addEventListener("pointerleave", () => {
          card.style.transform = "";
        });
      }
    });
  };

  const selectWork = (idx, autoPlay = false) => {
    activeIndex = (idx + STUDENT_WORKS.length) % STUDENT_WORKS.length;
    const work = STUDENT_WORKS[activeIndex];
    const posterSrc = getPosterSrc(work);

    if (mainVideo) {
      mainVideo.pause();
      mainVideo.poster = posterSrc;
      mainVideo.src = getVideoSrc(work);
      mainVideo.load();
    }
    if (ambientBg) {
      ambientBg.style.backgroundImage = `url('${posterSrc}')`;
    }
    if (overlayLabel) {
      overlayLabel.textContent = `点击播放《${work.title}》`;
    }

    if (infoGroup) infoGroup.textContent = `${work.group} · ${work.categoryLabel}`;
    if (infoDuration) infoDuration.textContent = `${work.duration} · ${work.aspect}`;
    if (infoTitle) infoTitle.textContent = work.title;
    if (infoDesc) infoDesc.textContent = work.desc;
    if (infoTags) {
      infoTags.innerHTML = work.tags.map((t) => `<span class="tag-chip">${t}</span>`).join("");
    }
    if (infoLiveLink) infoLiveLink.href = work.liveUrl;

    videoGrid?.querySelectorAll(".video-card").forEach((card) => {
      const cIdx = Number(card.dataset.index);
      const isCurrent = cIdx === activeIndex;
      card.classList.toggle("active", isCurrent);
      const badge = card.querySelector(".video-card-meta span:last-child");
      if (badge) {
        badge.className = isCurrent ? "now-playing-badge" : "";
        badge.textContent = isCurrent ? "当前银幕" : STUDENT_WORKS[cIdx].duration;
      }
    });

    if (autoPlay && mainVideo) {
      playOverlay?.classList.add("hidden");
      if (heroReel && !heroReel.paused) heroReel.pause();
      mainVideo.play().catch(() => {
        playOverlay?.classList.remove("hidden");
      });
    } else {
      playOverlay?.classList.remove("hidden");
    }
  };

  if (playOverlay && mainVideo) {
    const startMainVideo = () => {
      playOverlay.classList.add("hidden");
      if (heroReel && !heroReel.paused) heroReel.pause();
      mainVideo.play().catch(() => {});
    };
    playOverlay.addEventListener("click", startMainVideo);
    playOverlay.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        startMainVideo();
      }
    });
    mainVideo.addEventListener("play", () => playOverlay.classList.add("hidden"));
    mainVideo.addEventListener("ended", () => playOverlay.classList.remove("hidden"));
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      videoGrid?.querySelectorAll(".video-card").forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  renderVideoCards();
  if (USE_REMOTE_VIDEO) selectWork(0, false);

  // 全屏剧场 Lightbox
  const lightbox = document.getElementById("videoLightbox");
  const lightboxVideo = document.getElementById("lightboxVideo");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const lightboxLink = document.getElementById("lightboxLink");
  const openLightboxBtn = document.getElementById("openLightboxBtn");
  const lbCloseBtn = document.getElementById("lbCloseBtn");
  const lbPrevBtn = document.getElementById("lbPrevBtn");
  const lbNextBtn = document.getElementById("lbNextBtn");

  const syncLightbox = () => {
    const work = STUDENT_WORKS[activeIndex];
    if (!lightboxVideo) return;
    lightboxTitle.textContent = `《${work.title}》 · ${work.group}（${work.categoryLabel}）`;
    lightboxDesc.textContent = work.desc;
    lightboxLink.href = work.liveUrl;
    lightboxVideo.poster = getPosterSrc(work);
    lightboxVideo.src = getVideoSrc(work);
    lightboxVideo.play().catch(() => {});
  };

  const openLightbox = () => {
    if (!lightbox) return;
    mainVideo?.pause();
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    syncLightbox();
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightboxVideo?.pause();
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  openLightboxBtn?.addEventListener("click", openLightbox);
  lbCloseBtn?.addEventListener("click", closeLightbox);
  lbPrevBtn?.addEventListener("click", () => {
    selectWork(activeIndex - 1, false);
    syncLightbox();
  });
  lbNextBtn?.addEventListener("click", () => {
    selectWork(activeIndex + 1, false);
    syncLightbox();
  });

  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox?.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") {
      selectWork(activeIndex - 1, false);
      syncLightbox();
    }
    if (e.key === "ArrowRight") {
      selectWork(activeIndex + 1, false);
      syncLightbox();
    }
  });

  /* ------------------------------------------------------------------------
     7. 双赛道切换 + 创意五步旅程
     ------------------------------------------------------------------------ */
  const getImgAsset = (key, fallbackPath) => {
    if (window.__INLINE_IMAGES__ && window.__INLINE_IMAGES__[key]) {
      return window.__INLINE_IMAGES__[key];
    }
    return fallbackPath;
  };

  const TRACK_DATA = {
    aigc: {
      imgKey: "track-aigc",
      img: "assets/images/track-aigc.jpg",
      alt: "AIGC 影像导演赛道视觉",
      title: "Track A · 把脑海里的故事拍成电影",
      desc: "从第一张视觉设定图到完整短片，每一步都由孩子主导创意方向与镜头选择。"
    },
    vibe: {
      imgKey: "track-vibe",
      img: "assets/images/track-vibe.jpg",
      alt: "Vibe Coding 创意造物赛道视觉",
      title: "Track B · 用自然语言做出能玩的作品",
      desc: "不需要提前精通编程，用对话指挥 AI 共创出科普互动页、像素游戏或专属智能助手。"
    }
  };

  const trackBtns = document.querySelectorAll(".track-btn");
  const trackImg = document.getElementById("trackVisualImg");
  const trackTitle = document.getElementById("trackVisualTitle");
  const trackDesc = document.getElementById("trackVisualDesc");

  trackBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.track;
      const data = TRACK_DATA[key];
      if (!data) return;

      trackBtns.forEach((b) => {
        const isMe = b === btn;
        b.classList.toggle("active", isMe);
        b.setAttribute("aria-selected", String(isMe));
      });

      if (trackImg) {
        trackImg.style.opacity = "0.25";
        setTimeout(() => {
          trackImg.src = getImgAsset(data.imgKey, data.img);
          trackImg.alt = data.alt;
          trackImg.style.opacity = "1";
        }, 160);
      }
      if (trackTitle) trackTitle.textContent = data.title;
      if (trackDesc) trackDesc.textContent = data.desc;
    });
  });

  const PIPELINE_STEPS = [
    {
      title: "01 灵感立意：先想清楚要讲一个什么故事",
      desc: "告别漫无目的地让 AI 乱生成。小伙伴们一起头脑风暴，定下最打动自己的主题、主角形象和故事核心，真正把创作主动权握在手里。",
      out: "专属故事设定卡：明确主角、世界观与小队创意分工"
    },
    {
      title: "02 视觉定妆：找到属于这部片子的独特画风",
      desc: "学会用精准描述控制角色外观、光影与色彩氛围，在反复比对中培养审美眼光，挑出最贴合剧情的关键画面。",
      out: "风格统一的主角定妆照与核心场景概念图"
    },
    {
      title: "03 分镜叙事：把散落的画面串成动人剧情",
      desc: "按照电影起承转合排列镜头顺序，设计角色的动作、旁白与情绪转折，让故事在动起来之前就已经足够精彩。",
      out: "像专业剧组一样的 6 至 10 格分镜故事板"
    },
    {
      title: "04 导演运镜：用推拉摇移给画面注入生命力",
      desc: "为静态画面赋予特写、全景与动态运镜，亲身体验不同镜头语言如何放大悬念、温暖或震撼的情绪张力。",
      out: "充满电影质感的一组动态 AI 镜头片段"
    },
    {
      title: "05 成片首映：配乐剪辑，走上舞台迎接掌声",
      desc: "为短片配上恰到好处的音乐、音效与字幕，在伙伴互看中打磨节奏，最终把作品送上电影节大银幕与全场分享。",
      out: "一部可以永久收藏、分享给家人朋友的原创 AI 短片"
    }
  ];

  const pipeNodes = document.querySelectorAll("#pipelineSteps .step-node");
  const pipeFill = document.getElementById("pipelineFill");
  const pipeTitle = document.getElementById("pipeDetailTitle");
  const pipeDesc = document.getElementById("pipeDetailDesc");
  const pipeOut = document.getElementById("pipeDetailOut");

  pipeNodes.forEach((node) => {
    node.addEventListener("click", () => {
      const idx = Number(node.dataset.step);
      const data = PIPELINE_STEPS[idx];
      if (!data) return;

      pipeNodes.forEach((n) => n.classList.toggle("active", n === node));
      if (pipeFill) pipeFill.style.width = `${(idx + 1) * 20}%`;
      if (pipeTitle) pipeTitle.textContent = data.title;
      if (pipeDesc) pipeDesc.textContent = data.desc;
      if (pipeOut) pipeOut.textContent = data.out;
    });
  });

  /* ------------------------------------------------------------------------
     8. 两种活动形态切换（去 SOP 化，突出每日乐趣与高光）
     ------------------------------------------------------------------------ */
  const FORMAT_PLANS = {
    fiveDay: {
      note: "适合寒暑假研学营与夏冬令营，体验完整个人创作 + 企业参访 + 团队黑客松",
      fourCol: false,
      items: [
        { time: "DAY 1", name: "点亮第一个作品", points: ["零门槛开启 AI 创作之旅", "亲手做出第一个可互动网页", "晚间初体验 AI 视觉与分镜"] },
        { time: "DAY 2", name: "我的数字名片", points: ["打造酷炫个人主题主页", "探索 AI 镜头与短片语言", "做出自己的首支影像片段"] },
        { time: "DAY 3", name: "科技参访与组队", points: ["走进科技企业或创新场馆", "跨龄跨才华自由组队定题", "锁定最让团队兴奋的核心创意"] },
        { time: "DAY 4", name: "黑客松共创日", points: ["小队分工拍片与开发应用", "一线导师全程巡场激发灵感", "晚间大屏路演秀出团队成果"] },
        { time: "DAY 5", name: "首映礼与颁奖", points: ["电影节式红毯首映展播", "六大维度荣誉揭晓与加冕", "线上作品展厅永久留念"] }
      ]
    },
    weekend: {
      note: "适合校园科技节、社团活动或周末两天主题工作坊，高密度点燃创作热情",
      fourCol: true,
      items: [
        { time: "PART 01", name: "破冰与灵感热身", points: ["快速组队并确立创意主题", "上手 AI 生图与故事分镜", "先拿到第一个看得见的灵感雏形"] },
        { time: "PART 02", name: "导演与造物共创", points: ["同步推进 AI 短片与互动网页", "导师陪跑解决审美与实现难题", "让每个成员都发挥所长"] },
        { time: "PART 03", name: "打磨与试映排练", points: ["剪辑配乐与交互细节升级", "团队共同打磨 3 分钟路演故事", "把作品正式提交至线上展厅"] },
        { time: "PART 04", name: "路演首映与颁奖", points: ["大银幕轮番放映全部作品", "现场观众互动投票与点赞", "多元奖项揭晓定格高光瞬间"] }
      ]
    }
  };

  const scheduleGrid = document.getElementById("scheduleGrid");
  const scheduleNote = document.getElementById("scheduleNote");
  const segBtns = document.querySelectorAll(".seg-btn");

  const renderFormats = (planKey) => {
    const plan = FORMAT_PLANS[planKey];
    if (!plan || !scheduleGrid) return;

    scheduleGrid.style.gridTemplateColumns = "";
    scheduleGrid.classList.toggle("four-col", plan.fourCol);
    if (scheduleNote) scheduleNote.textContent = plan.note;

    scheduleGrid.innerHTML = plan.items
      .map(
        (item) => `
      <article class="sched-card">
        <div>
          <div class="sched-time">${item.time}</div>
          <h3 class="sched-name">${item.name}</h3>
        </div>
        <ul class="sched-points">
          ${item.points.map((pt) => `<li>${pt}</li>`).join("")}
        </ul>
      </article>
    `
      )
      .join("");
  };

  segBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.plan;
      segBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderFormats(key);
    });
  });
  renderFormats("fiveDay");

  /* ------------------------------------------------------------------------
     9. 电影节颁奖大屏互动模拟器 + 礼花粒子动效
     ------------------------------------------------------------------------ */
  const AWARDS = [
    {
      en: "GRAND AWARD",
      zh: "小小大导演奖",
      desc: "最高荣誉，在全场灯光与欢呼中逐组揭晓，致敬完整驾驭故事与 AI 镜头语言的创作团队。",
      quota: "荣誉席位按参营规模定制",
      short: "最高荣誉 · 压轴揭晓"
    },
    {
      en: "BEST NARRATIVE",
      zh: "叙事结构奖",
      desc: "故事起承转合完整、节奏紧凑，能让现场观众在两分钟内迅速进入少年构建的世界。",
      quota: "表彰最动人的好故事",
      short: "故事完整 · 节奏精彩"
    },
    {
      en: "BEST TOOLCRAFT",
      zh: "创意工具奖",
      desc: "善于组合运用生图、视频、音乐与代码工具，用巧思把天马行空的想法稳稳落地。",
      quota: "表彰最巧思的技术组合",
      short: "巧思组合 · 落地惊艳"
    },
    {
      en: "BEST VISUAL STYLE",
      zh: "视觉美学奖",
      desc: "角色形象统一、色彩与构图极具风格辨识度，每一帧都像精心打磨的电影海报。",
      quota: "表彰最亮眼的审美表达",
      short: "风格鲜明 · 画面惊艳"
    },
    {
      en: "BEST EMOTIONAL IMPACT",
      zh: "情感共鸣奖",
      desc: "表达真诚质朴，紧扣文化传承、同龄人情绪或社会观察，放映结束仍让人久久回味。",
      quota: "表彰最戳心的真挚表达",
      short: "真挚表达 · 触动人心"
    },
    {
      en: "JURY SPECIAL CHOICE",
      zh: "评委特别推荐奖",
      desc: "拥有出人意料的创意切口与敢于尝试的探索勇气，评委团一致希望把这份光芒推给更多人。",
      quota: "表彰最惊喜的探索勇气",
      short: "独特视角 · 惊喜之作"
    }
  ];

  const SCENE_NOTES = {
    ceremony: {
      bgKey: "cinema-stage",
      bg: "assets/images/cinema-stage.jpg",
      desc: "专属电影节展映系统支持全场高清大屏播映与沉浸式揭奖仪式，给孩子难忘的舞台记忆。"
    },
    showcase: {
      bgKey: "awards-stage",
      bg: "assets/images/awards-stage.jpg",
      desc: "每部作品拥有专属电影海报与主创字幕表，家长与同学扫码即可随时回看完整短片与互动网页。"
    },
    premiere: {
      bgKey: "hero-whale",
      bg: "assets/images/hero-whale.jpg",
      desc: "全场熄灯、倒计时亮起、定制开场影片响起，像真正国际电影节一样拉开孩子们的首映序幕。"
    }
  };

  const awardsGrid = document.getElementById("awardsGrid");
  const ceremonyStage = document.getElementById("ceremonyStage");
  const ceremonyBg = document.getElementById("ceremonyBg");
  const stageAwardEn = document.getElementById("stageAwardEn");
  const stageAwardZh = document.getElementById("stageAwardZh");
  const stageAwardDesc = document.getElementById("stageAwardDesc");
  const stageAwardQuota = document.getElementById("stageAwardQuota");
  const stageRouteDesc = document.getElementById("stageRouteDesc");
  const revealNextBtn = document.getElementById("revealNextBtn");
  const confettiCanvas = document.getElementById("confettiCanvas");

  let activeAwardIdx = 0;

  const burstConfetti = () => {
    if (!confettiCanvas || prefersReducedMotion) return;
    const ctx = confettiCanvas.getContext("2d");
    const rect = confettiCanvas.parentElement.getBoundingClientRect();
    confettiCanvas.width = rect.width;
    confettiCanvas.height = rect.height;

    const pieces = Array.from({ length: 48 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 5.2 + 2.2;
      return {
        x: rect.width * 0.5,
        y: rect.height * 0.45,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.2,
        size: Math.random() * 4 + 2.5,
        life: 1,
        color: Math.random() > 0.3 ? "#6EE07A" : "#EEF3EC"
      };
    });

    const step = () => {
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      let alive = false;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.14;
        p.life -= 0.022;
        if (p.life > 0) {
          alive = true;
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.fillStyle = p.color;
          ctx.fillRect(p.x, p.y, p.size, p.size * 0.6);
        }
      }
      ctx.globalAlpha = 1;
      if (alive) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const selectAward = (idx, withEffect = true) => {
    activeAwardIdx = (idx + AWARDS.length) % AWARDS.length;
    const aw = AWARDS[activeAwardIdx];

    if (stageAwardEn) stageAwardEn.textContent = aw.en;
    if (stageAwardZh) {
      stageAwardZh.style.opacity = "0";
      stageAwardZh.style.transform = "translateY(10px)";
      setTimeout(() => {
        stageAwardZh.textContent = aw.zh;
        stageAwardZh.style.opacity = "1";
        stageAwardZh.style.transform = "translateY(0)";
      }, 120);
    }
    if (stageAwardDesc) stageAwardDesc.textContent = aw.desc;
    if (stageAwardQuota) stageAwardQuota.textContent = aw.quota;

    awardsGrid?.querySelectorAll(".award-card-btn").forEach((btn, i) => {
      btn.classList.toggle("active", i === activeAwardIdx);
    });

    if (withEffect) {
      ceremonyStage?.classList.add("revealing");
      burstConfetti();
      setTimeout(() => ceremonyStage?.classList.remove("revealing"), 650);
    }
  };

  if (awardsGrid) {
    awardsGrid.innerHTML = AWARDS.map(
      (aw, i) => `
      <button class="award-card-btn ${i === 0 ? "active" : ""}" data-award="${i}" type="button">
        <strong>${aw.zh}</strong>
        <span>${aw.short}</span>
      </button>
    `
    ).join("");

    awardsGrid.querySelectorAll(".award-card-btn").forEach((btn) => {
      btn.addEventListener("click", () => selectAward(Number(btn.dataset.award), true));
    });
  }

  revealNextBtn?.addEventListener("click", () => selectAward(activeAwardIdx + 1, true));

  document.querySelectorAll(".route-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      const scene = pill.dataset.scene;
      const conf = SCENE_NOTES[scene];
      if (!conf) return;
      document.querySelectorAll(".route-pill").forEach((p) => p.classList.toggle("active", p === pill));
      if (ceremonyBg) ceremonyBg.style.backgroundImage = `url('${getImgAsset(conf.bgKey, conf.bg)}')`;
      if (stageRouteDesc) stageRouteDesc.textContent = conf.desc;
    });
  });

  /* ------------------------------------------------------------------------
     10. 一键复制合作咨询模板
     ------------------------------------------------------------------------ */
  const copyBriefBtn = document.getElementById("copyBriefBtn");
  const copyToast = document.getElementById("copyToast");

  const INQUIRY_TEMPLATE = `你好，我想了解中源 AIGC 黑客松活动合作：
1. 学校 / 营地 / 机构名称：
2. 预计参与学段与人数：
3. 倾向形式（五天深度共创营 / 周末两天挑战赛）：
4. 预计举办时间与城市：`;

  copyBriefBtn?.addEventListener("click", async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(INQUIRY_TEMPLATE);
      } else {
        const ta = document.createElement("textarea");
        ta.value = INQUIRY_TEMPLATE;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      copyToast?.classList.add("show");
      setTimeout(() => copyToast?.classList.remove("show"), 3200);
    } catch {
      if (copyToast) {
        copyToast.textContent = "请直接扫码发送学段、人数与期望时间即可";
        copyToast.classList.add("show");
      }
    }
  });

  /* ------------------------------------------------------------------------
     11. GSAP 进场与滚动动效
     ------------------------------------------------------------------------ */
  const initMotion = () => {
    if (prefersReducedMotion || typeof window.gsap === "undefined") return;
    const { gsap, ScrollTrigger } = window;
    if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

    gsap.from(".hero-enter", {
      y: 26,
      opacity: 0,
      duration: 0.85,
      stagger: 0.1,
      ease: "power3.out",
      clearProps: "transform,opacity"
    });

    if (ScrollTrigger) {
      document.querySelectorAll(".reveal-up").forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.72,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true
          }
        });
      });
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMotion);
  } else {
    initMotion();
  }
})();
