# C++ 开发学习指南

一个全面的 C++ 编程学习文档，使用 VitePress 构建。

## 📚 内容概览

### 🎯 基础教程
- **环境搭建** - 配置 C++ 开发环境
- **语法基础** - C++ 基本语法规则  
- **数据类型** - 内置数据类型详解
- **控制结构** - 条件语句和循环
- **函数** - 函数定义和使用
- **数组与指针** - 内存管理基础
- **面向对象** - 类、继承、多态、封装

### 🚀 进阶内容
- **模板编程** - 泛型编程基础
- **STL 容器** - 标准模板库详解
- **智能指针** - 现代内存管理
- **异常处理** - 错误处理机制
- **多线程** - 并发编程
- **现代 C++** - C++11/14/17/20 新特性

### 💻 实战项目
- **计算器程序** - 控制台计算器应用
- **学生管理系统** - 文件操作和数据管理
- **简单游戏引擎** - 2D 游戏框架
- **HTTP 服务器** - 网络编程实践

### 📖 参考资料
- **STL 参考** - 标准模板库完整参考
- **编码规范** - C++ 最佳实践和代码风格
- **API 文档** - 常用 API 参考
- **常用工具** - 开发工具推荐

## 🛠️ 本地运行

### 环境要求
- Node.js 16+ 
- npm 或 yarn

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run docs:dev
```

访问 http://localhost:5173 查看文档。

### 构建生产版本
```bash
npm run docs:build
```

### 预览生产版本
```bash
npm run docs:preview
```

## 📁 项目结构

```
cppBlog/
├── docs/                    # 文档源文件
│   ├── .vitepress/         # VitePress 配置
│   │   └── config.js       # 主配置文件
│   ├── basics/             # 基础教程
│   │   ├── index.md
│   │   ├── setup.md
│   │   ├── syntax.md
│   │   ├── data-types.md
│   │   └── control-flow.md
│   ├── advanced/           # 进阶内容
│   │   ├── index.md
│   │   └── templates.md
│   ├── projects/           # 实战项目
│   │   ├── index.md
│   │   └── calculator.md
│   ├── reference/          # 参考资料
│   │   ├── stl.md
│   │   └── coding-style.md
│   └── index.md           # 首页
├── package.json           # 项目配置
└── README.md             # 项目说明
```

## ✨ 特性

- 📱 **响应式设计** - 支持桌面和移动设备
- 🔍 **全文搜索** - 内置搜索功能
- 🌙 **深色模式** - 支持明暗主题切换
- 📝 **Markdown 增强** - 支持代码高亮、数学公式等
- 🚀 **快速加载** - 基于 Vite 的快速构建
- 📊 **自动导航** - 自动生成侧边栏和导航

## 🎨 自定义配置

### 修改主题色
编辑 `docs/.vitepress/config.js` 中的主题配置：

```js
themeConfig: {
  // 自定义配置
}
```

### 添加新页面
1. 在相应目录下创建 `.md` 文件
2. 更新 `config.js` 中的侧边栏配置
3. 重启开发服务器

### 自动生成侧边栏
本项目支持自动生成侧边栏，也可以手动配置以获得更精确的控制。

## 📚 学习路径

### 初学者路径
1. [环境搭建](docs/basics/setup.md)
2. [语法基础](docs/basics/syntax.md)  
3. [数据类型](docs/basics/data-types.md)
4. [控制结构](docs/basics/control-flow.md)
5. [函数](docs/basics/functions.md)

### 进阶路径
1. [面向对象编程](docs/basics/classes.md)
2. [模板编程](docs/advanced/templates.md)
3. [STL 标准库](docs/advanced/stl-containers.md)
4. [现代 C++ 特性](docs/advanced/cpp11.md)

### 实战路径
1. [计算器程序](docs/projects/calculator.md)
2. [学生管理系统](docs/projects/student-system.md)
3. [游戏引擎](docs/projects/game-engine.md)

## 🤝 贡献指南

欢迎贡献内容！请遵循以下步骤：

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/new-content`)
3. 提交更改 (`git commit -am 'Add new content'`)
4. 推送到分支 (`git push origin feature/new-content`)
5. 创建 Pull Request

### 内容贡献规范
- 使用清晰的标题和结构
- 提供完整的代码示例
- 添加适当的注释和说明
- 遵循现有的文档风格

## 📄 许可证

本项目基于 [MIT 许可证](LICENSE) 开源。

## 🙏 致谢

- [VitePress](https://vitepress.dev/) - 优秀的文档生成工具
- [Vue.js](https://vuejs.org/) - 渐进式 JavaScript 框架
- C++ 社区的所有贡献者

## 📞 联系方式

- 项目主页：https://github.com/your-username/cpp-guide
- 问题反馈：https://github.com/your-username/cpp-guide/issues
- 邮箱：your-email@example.com

---

**开始你的 C++ 学习之旅吧！** 🚀