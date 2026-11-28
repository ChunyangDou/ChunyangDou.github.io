# 窦春阳 (Chunyang Dou) — 个人学术主页

纯静态中英双语学术主页，零依赖构建，开箱即可部署到 **GitHub Pages**。

## 目录结构

```text
homepage/
├── index.html                  # 主页内容（支持中/英文无缝切换）
├── styles.css                  # 学术排版样式（含深色/浅色主题与打印适配）
├── script.js                   # 中英双语翻译、主题切换、论文筛选
├── assets/
│   └── avatar-placeholder.svg  # 默认头像占位图
└── .nojekyll                   # 禁用 GitHub Pages 的 Jekyll 解析，直接发布静态文件
```

## 1. 替换个人头像（最简单方式）

将你的个人照片重命名为 `avatar.jpg`，直接放入 `assets/` 文件夹下（路径为 `assets/avatar.jpg`），刷新页面即可自动显示，**无需修改任何代码**。

> 如果照片是 PNG 格式，可转为 JPG，或在 `index.html` 中把 `assets/avatar.jpg` 改为 `assets/avatar.png`。

## 2. 部署到 GitHub Pages

1. 在 GitHub 上新建公开仓库，仓库名设为：`ChunyangDou.github.io`
2. 在本目录（`homepage/`）下运行以下命令推送代码：

```bash
git init
git add .
git commit -m "init academic homepage"
git branch -M main
git remote add origin https://github.com/ChunyangDou/ChunyangDou.github.io.git
git push -u origin main
```

3. 打开仓库的 **Settings → Pages**：
   - **Source** 选择 **Deploy from a branch**
   - **Branch** 选择 `main`，目录选择 `/ (root)`，点击 **Save**
4. 等待 1–2 分钟，访问 `https://chunyangdou.github.io` 即可看到你的个人学术主页。

## 3. 日后如何更新论文或会议

- 新增论文：在 `index.html` 的 `<!-- Published Group -->` 或 `<!-- Preprints Group -->` 中复制一段 `<li class="pub-item">...</li>` 修改即可。
- 新增会议：在对应区块复制一段 `<li class="timeline-item">...</li>`，并在 `script.js` 的 `zh` / `en` 中添加对应文案即可。
- 修改后执行 `git add . && git commit -m "update" && git push` 即可自动更新线上页面。
