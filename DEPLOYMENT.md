# Vercel 部署指南

## 部署方式

### 方式一：使用 Vercel CLI（推荐）

1. **安装 Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **一键部署**
   ```bash
   npm run deploy:vercel
   ```

3. **或分步部署**
   ```bash
   # 构建项目
   npm run docs:build
   
   # 部署到 Vercel
   vercel --prod
   ```

### 方式二：直接上传

1. **构建项目**
   ```bash
   npm run docs:build
   ```

2. **访问 [vercel.com](https://vercel.com)**
   - 注册/登录账号
   - 点击 "New Project"
   - 选择 "Import" → "Drag and Drop"
   - 拖拽 `docs/.vitepress/dist` 文件夹上传

### 方式三：Git 集成

1. **推送到 GitHub/GitLab**
2. **在 Vercel 中连接你的 Git 仓库**
3. **自动部署** - 每次 push 自动更新

## 部署配置

- **项目根目录**: `./`
- **构建输出目录**: `docs/.vitepress/dist`
- **构建命令**: `npm run docs:build`
- **环境变量**: 无需特殊配置

## 访问地址

部署成功后，你会获得：
- 自动生成的地址：`https://your-project-name.vercel.app`
- 可绑定自定义域名

## 常见问题

### Q: 部署失败怎么办？
A: 检查构建是否成功：
```bash
npm run docs:build
```

### Q: 如何更新内容？
A: 重新运行部署命令即可更新

### Q: 如何绑定自定义域名？
A: 在 Vercel 项目设置中添加域名

## 环境要求

- Node.js 16+ 
- npm 或 yarn
- Vercel CLI（可选）

## 技术支持

- [Vercel 文档](https://vercel.com/docs)
- [VitePress 文档](https://vitepress.dev/)