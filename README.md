# 中源 AIGC 黑客松官网

面向学校、营地与青少年共创者的 **中源 AIGC 黑客松** 活动介绍与学生作品展映官网。采用原生 HTML5 + CSS3 + JavaScript 与本地化 GSAP 动效构建，零外部 CDN 依赖，支持 Nginx 容器一键部署与单文件打包直发。

## 目录结构

```text
.
├── index.html                # 官网主页面
├── styles.css                # 深墨绿品牌视觉与响应式样式
├── app.js                    # 作品影院、赛道/营期切换、颁奖模拟与动效逻辑
├── Dockerfile                # Nginx 静态容器镜像配置（暴露 80 端口）
├── nginx.conf                # Gzip、视频 Range 拖动与静态缓存配置
├── scripts/
│   └── build-standalone.py   # 一键重新生成单文件直发版 HTML
└── assets/
    ├── images/               # 品牌 Logo、二维码与场景背景图（9 张）
    ├── posters/              # 27 部学生作品封面帧（27 张）
    ├── videos/               # 开场影片 + 27 部 H.264 学生 AIGC 短片（28 段）
    ├── vendor/               # 本地化 GSAP / ScrollTrigger 与 Phosphor 图标字体
    └── works_meta.json       # 27 部作品元数据清单
```

## 本地预览

在项目根目录启动任意静态 HTTP 服务即可预览（推荐 Python 内置服务）：

```bash
python3 -m http.server 8766
```

随后浏览器访问 `http://localhost:8766/`。

## 后续修改与打包单文件版

1. 直接编辑 `index.html`、`styles.css`、`app.js` 或替换 `assets/` 中的图片与视频。
2. 修改完成后，如需生成可单文件发送给合作方的独立 HTML，执行：

```bash
python3 scripts/build-standalone.py
```

默认输出为根目录下的 `中源AIGC黑客松介绍_单文件直发版.html`（该产物已在 `.gitignore` 中忽略，不会污染 Git 提交历史）。

## 容器部署（Nginx）

直接通过项目根目录的 `Dockerfile` 构建并运行（监听端口 `80`）：

```bash
docker build -t zhongyuan-aigc-hackathon-web .
docker run -d -p 8080:80 zhongyuan-aigc-hackathon-web
```

在云托管平台（如 PaaS / 容器服务）中关联本仓库并选择 Dockerfile 构建、暴露端口 `80` 即可上线。
