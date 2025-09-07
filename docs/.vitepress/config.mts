import { defineConfig } from 'vitepress'

/**
 * VitePress 配置文件 - C++ 学习文档站点
 * 此文件定义了整个文档站点的结构、导航、主题和构建配置
 * 文件位置: docs/.vitepress/config.mts
 */

export default defineConfig({
  // ==================== 站点基本信息配置 ====================
  /** 站点标题 - 显示在浏览器标签页和搜索引擎结果中 */
  title: 'C++ 开发学习指南',
  /** 站点描述 - 用于搜索引擎优化和社交媒体分享 */
  description: '全面的 C++ 编程学习文档',
  
  /** 部署基础路径 - GitHub Pages 仓库名称 */
  base: process.env.NODE_ENV === 'production' ? '/cdocs/' : '/',
  /** 站点语言 - 影响日期格式、搜索功能等国际化设置 */
  lang: 'zh-CN',
  
  // ==================== 头部元数据配置 ====================
  /** 
   * Head 配置 - 添加到 HTML <head> 中的额外标签
   * 用于设置图标、SEO、社交媒体分享等元数据
   */
  head: [
    // 网站图标 - 需要创建 docs/public/favicon.ico 文件
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    // 主题颜色 - 用于移动浏览器主题色设置
    ['meta', { name: 'theme-color', content: '#3c8772' }],
    // Open Graph 协议 - 用于社交媒体分享优化
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:locale', content: 'zh-CN' }],
    ['meta', { property: 'og:title', content: 'C++ 开发学习指南' }],
    ['meta', { property: 'og:site_name', content: 'C++ 学习指南' }],
    // 分享图片 - 需要创建 docs/public/og-image.png 文件
    ['meta', { property: 'og:image', content: '/og-image.png' }],
    ['meta', { property: 'og:url', content: 'https://cpp-guide.example.com/' }],
  ],
  
  // ==================== 主题配置 ====================
  /** 主题配置 - 控制站点的外观和用户体验 */
  themeConfig: {
    /** 网站标题 - 显示在导航栏左侧 */
    siteTitle: 'C++ 学习指南',
    /** 网站 Logo - 需要创建 docs/public/logo.svg 文件 */
    logo: '/logo.svg',
    
    // ==================== 导航栏配置 ====================
    /** 
     * 导航菜单 - 顶部水平导航栏
     * 每个项目对应一个目录或具体页面
     */
    nav: [
      // 首页 - 对应 docs/index.md 文件
      { text: '首页', link: '/' },
      // 基础教程部分 - 对应 docs/basics/ 目录
      { text: '基础教程', link: '/basics/', activeMatch: '/basics/' },
      // 进阶内容部分 - 对应 docs/advanced/ 目录
      { text: '进阶内容', link: '/advanced/', activeMatch: '/advanced/' },
      // 实战项目部分 - 对应 docs/projects/ 目录
      { text: '实战项目', link: '/projects/', activeMatch: '/projects/' },
      // 参考资料下拉菜单 - 对应 docs/reference/ 目录下的多个文件
      { 
        text: '参考资料', 
        items: [
          { text: 'STL 参考', link: '/reference/stl' },        // docs/reference/stl.md
          { text: 'API 文档', link: '/reference/api' },        // docs/reference/api.md
          { text: '编码规范', link: '/reference/coding-style' }, // docs/reference/coding-style.md
          { text: '常用工具', link: '/reference/tools' }        // docs/reference/tools.md
        ]
      },
      // VS开发教程 - 对应 docs/vs-development/ 目录
      { text: 'VS开发教程', link: '/vs-development/', activeMatch: '/vs-development/' },
      // 更多资源下拉菜单 - 对应根目录下的独立文件
      {
        text: '更多资源',
        items: [
          { text: '学习路线图', link: '/roadmap' },      // docs/roadmap.md
          { text: '常见问题', link: '/faq' },            // docs/faq.md
          { text: '贡献指南', link: '/contributing' }    // docs/contributing.md
        ]
      }
    ],

    // ==================== 侧边栏配置 ====================
    /** 
     * 手动配置的侧边栏 - 为不同路径提供精确的导航结构
     * 每个路径对应一个目录，包含多个分组和页面链接
     */
    sidebar: {
      // ========== 基础教程侧边栏 (docs/basics/ 目录) ==========
      '/basics/': [
        {
          text: 'C++ 基础',          // 分组标题
          collapsed: false,          // 初始是否折叠 (false=展开)
          items: [
            { text: '概述', link: '/basics/' },                   // docs/basics/index.md
            { text: '环境搭建', link: '/basics/setup' },         // docs/basics/setup.md
            { text: '语法基础', link: '/basics/syntax' },         // docs/basics/syntax.md
            { text: '数据类型', link: '/basics/data-types' },     // docs/basics/data-types.md
            { text: '控制结构', link: '/basics/control-flow' },   // docs/basics/control-flow.md
            { text: '函数', link: '/basics/functions' },          // docs/basics/functions.md (需要创建)
            { text: '数组与指针', link: '/basics/arrays-pointers' } // docs/basics/arrays-pointers.md (需要创建)
          ]
        },
        {
          text: '面向对象',
          collapsed: false,
          items: [
            { text: '类与对象', link: '/basics/classes' },        // docs/basics/classes.md (需要创建)
            { text: '继承', link: '/basics/inheritance' },         // docs/basics/inheritance.md (需要创建)
            { text: '多态', link: '/basics/polymorphism' },        // docs/basics/polymorphism.md (需要创建)
            { text: '封装', link: '/basics/encapsulation' }        // docs/basics/encapsulation.md (需要创建)
          ]
        }
      ],

      // ========== 进阶内容侧边栏 (docs/advanced/ 目录) ==========
      '/advanced/': [
        {
          text: '高级特性',
          collapsed: false,
          items: [
            { text: '概述', link: '/advanced/' },                 // docs/advanced/index.md
            { text: '模板编程', link: '/advanced/templates' },    // docs/advanced/templates.md
            { text: 'STL 容器', link: '/advanced/stl-containers' }, // docs/advanced/stl-containers.md
            { text: '智能指针', link: '/advanced/smart-pointers' }, // docs/advanced/smart-pointers.md
            { text: '异常处理', link: '/advanced/exceptions' },    // docs/advanced/exceptions.md
            { text: '多线程', link: '/advanced/multithreading' }   // docs/advanced/multithreading.md
          ]
        },
        {
          text: '现代 C++',
          collapsed: false,
          items: [
            { text: 'C++11 新特性', link: '/advanced/cpp11' },    // docs/advanced/cpp11.md (需要创建)
            { text: 'C++14 新特性', link: '/advanced/cpp14' },    // docs/advanced/cpp14.md (需要创建)
            { text: 'C++17 新特性', link: '/advanced/cpp17' },    // docs/advanced/cpp17.md (需要创建)
            { text: 'C++20 新特性', link: '/advanced/cpp20' }     // docs/advanced/cpp20.md (需要创建)
          ]
        }
      ],

      // ========== 实战项目侧边栏 (docs/projects/ 目录) ==========
      '/projects/': [
        {
          text: '实战项目',
          collapsed: false,
          items: [
            { text: '项目概述', link: '/projects/' },              // docs/projects/index.md
            { text: '计算器程序', link: '/projects/calculator' },  // docs/projects/calculator.md
            { text: '学生管理系统', link: '/projects/student-system' }, // docs/projects/student-system.md (需要创建)
            { text: '游戏开发', link: '/projects/game-development' }, // docs/projects/game-development.md
            { text: '网络编程', link: '/projects/network-programming' }, // docs/projects/network-programming.md
            { text: '数据库应用', link: '/projects/database-app' } // docs/projects/database-app.md
          ]
        }
      ],

      // ========== 参考资料侧边栏 (docs/reference/ 目录) ==========
      '/reference/': [
        {
          text: '参考资料',
          collapsed: false,
          items: [
            { text: 'STL 参考', link: '/reference/stl' },         // docs/reference/stl.md
            { text: 'API 文档', link: '/reference/api' },          // docs/reference/api.md (需要创建)
            { text: '编码规范', link: '/reference/coding-style' }, // docs/reference/coding-style.md
            { text: '常用工具', link: '/reference/tools' }         // docs/reference/tools.md (需要创建)
          ]
        }
      ],

      // ========== VS开发教程侧边栏 (docs/vs-development/ 目录) ==========
      '/vs-development/': [
        {
          text: 'Visual Studio C++ 开发',
          collapsed: false,
          items: [
            { text: '概述', link: '/vs-development/' },                 // docs/vs-development/index.md
            { text: '项目配置', link: '/vs-development/project-config' }, // docs/vs-development/project-config.md
            { text: '第三方库集成', link: '/vs-development/external-libs' }, // docs/vs-development/external-libs.md
            { text: '第三方库导入（VS 项目）', link: '/vs-development/library-import' }, // docs/vs-development/library-import.md
            { text: 'CMake 集成', link: '/vs-development/cmake-integration' }, // docs/vs-development/cmake-integration.md
            { text: '跨平台开发', link: '/vs-development/cross-platform' }, // docs/vs-development/cross-platform.md
            { text: '调试技巧', link: '/vs-development/debugging' },     // docs/vs-development/debugging.md
            { text: '性能优化', link: '/vs-development/performance' }    // docs/vs-development/performance.md
          ]
        }
      ]
    },

    // ==================== 社交链接配置 ====================
    /** 社交链接 - 显示在导航栏右侧的图标链接 */
    socialLinks: [
      { icon: 'github', link: 'https://github.com/your-username/cpp-guide' },
      { icon: 'twitter', link: 'https://twitter.com/your-handle' }
    ],

    // ==================== 页脚配置 ====================
    /** 页脚信息 - 显示在每页底部 */
    footer: {
      message: '基于 <a href="https://opensource.org/licenses/MIT">MIT 许可</a> 发布',
      copyright: 'Copyright © 2024 C++ 学习指南'
    },

    // ==================== 搜索功能配置 ====================
    /** 搜索配置 - 启用本地搜索功能 */
    search: {
      provider: 'local',  // 使用本地搜索索引
      options: {
        locales: {
          zh: {
            translations: {
              button: {
                buttonText: '搜索文档',
                buttonAriaLabel: '搜索文档'
              },
              modal: {
                noResultsText: '无法找到相关结果',
                resetButtonTitle: '清除查询条件',
                footer: {
                  selectText: '选择',
                  navigateText: '切换'
                }
              }
            }
          }
        }
      }
    },

    // ==================== 编辑链接配置 ====================
    /** 
     * 编辑链接 - 在每页底部显示"编辑此页"链接
     * 需要将 GitHub 仓库地址替换为实际地址
     */
    editLink: {
      pattern: 'https://github.com/your-username/cpp-guide/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页'
    },

    // ==================== 最后更新时间配置 ====================
    /** 最后更新时间 - 显示基于 Git 提交时间的页面最后更新时间 */
    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'short',   // 日期格式: 2024/1/1
        timeStyle: 'medium'   // 时间格式: 下午3:30:45
      }
    },

    // ==================== 文档页脚导航配置 ====================
    /** 文档页脚导航 - 显示"上一页"和"下一页"链接 */
    docFooter: {
      prev: '上一页',
      next: '下一页'
    },

    // ==================== 大纲配置 ====================
    /** 
     * 右侧大纲配置 - 控制页面右侧的目录导航
     * level: [2, 3] 表示显示 h2 和 h3 标题
     */
    outline: {
      level: [2, 3],
      label: '页面导航'
    },

    // ==================== 辅助功能配置 ====================
    /** 返回顶部按钮标签 */
    returnToTopLabel: '回到顶部',
    /** 侧边栏菜单标签 - 用于移动端菜单按钮 */
    sidebarMenuLabel: '菜单',
    /** 深色模式切换相关标签 */
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式'
  },

  // ==================== Markdown 处理配置 ====================
  /** Markdown 解析和渲染配置 */
  markdown: {
    /** 是否显示代码行号 */
    lineNumbers: true,
    /** 代码高亮主题 */
    theme: {
      light: 'github-light',  // 浅色模式代码主题
      dark: 'github-dark'     // 深色模式代码主题
    },
    /** Markdown 插件配置函数 */
    config: (md) => {
      // 可以在这里添加自定义 markdown-it 插件
      // 例如: md.use(require('markdown-it-emoji'))
    }
  },

  // ==================== Vite 构建配置 ====================
  /** Vite 构建工具配置 - 传递给底层 Vite 的配置 */
  vite: {
    /** 全局变量定义 */
    define: {
      __VUE_OPTIONS_API__: false  // 禁用 Vue 2 兼容性 API
    },
    /** 开发服务器配置 */
    server: {
      host: true,  // 允许外部访问
      /** 文件系统访问权限 */
      fs: {
        allow: ['..']  // 允许访问父目录
      }
    },
    /** 生产构建配置 */
    build: {
      minify: 'esbuild',          // 使用 esbuild 进行压缩（默认，避免额外依赖）
      chunkSizeWarningLimit: 1000 // 块大小警告限制 (KB)
    }
  },

  // ==================== 站点地图配置 ====================
  /** 站点地图配置 - 用于生成 sitemap.xml */
  sitemap: {
    hostname: 'https://cpp-guide.example.com'  // 需要替换为实际域名
  }
})

// ==================== 其他可用配置选项 ====================
/**
 * 以下是一些未在此配置中使用但可用的重要配置选项:
 * 
 * 1. ignoreDeadLinks: boolean - 是否忽略死链接
 * 2. cleanUrls: boolean - 是否使用简洁URL (去除.html扩展名)
 * 3. rewrites: object - URL重写规则
 * 4. appearance: boolean - 是否显示主题切换按钮
 * 5. outDir: string - 输出目录路径
 * 6. cacheDir: string - 缓存目录路径
 * 7. srcDir: string - 源文件目录路径
 * 8. srcExclude: string[] - 排除的源文件模式
 * 9. mpa: boolean - 是否启用多页面应用模式
 * 10. transformHead: function - 转换HTML头部的函数
 * 11. transformHtml: function - 转换HTML内容的函数
 * 12. transformPageData: function - 转换页面数据的函数
 */

// ==================== 文件结构说明 ====================
/**
 * 推荐的文档目录结构:
 * 
 * docs/
 * ├── .vitepress/
 * │   └── config.mts          (此配置文件)
 * ├── basics/                 (基础教程)
 * │   ├── index.md           (概述页)
 * │   ├── setup.md           (环境搭建)
 * │   ├── syntax.md          (语法基础)
 * │   ├── data-types.md      (数据类型)
 * │   ├── control-flow.md    (控制结构)
 * │   ├── functions.md       (函数)
 * │   ├── arrays-pointers.md (数组与指针)
 * │   ├── classes.md         (类与对象)
 * │   ├── inheritance.md     (继承)
 * │   ├── polymorphism.md    (多态)
 * │   └── encapsulation.md   (封装)
 * ├── advanced/              (进阶内容)
 * │   ├── index.md           (概述页)
 * │   ├── templates.md       (模板编程)
 * │   ├── stl-containers.md  (STL容器)
 * │   ├── smart-pointers.md  (智能指针)
 * │   ├── exceptions.md      (异常处理)
 * │   ├── multithreading.md  (多线程)
 * │   ├── cpp11.md           (C++11新特性)
 * │   ├── cpp14.md           (C++14新特性)
 * │   ├── cpp17.md           (C++17新特性)
 * │   └── cpp20.md           (C++20新特性)
 * ├── projects/              (实战项目)
 * │   ├── index.md           (概述页)
 * │   ├── calculator.md      (计算器程序)
 * │   ├── student-system.md  (学生管理系统)
 * │   ├── game-development.md (游戏开发)
 * │   ├── network-programming.md (网络编程)
 * │   └── database-app.md   (数据库应用)
 * ├── reference/            (参考资料)
 * │   ├── stl.md            (STL参考)
 * │   ├── api.md            (API文档)
 * │   ├── coding-style.md   (编码规范)
 * │   └── tools.md         (常用工具)
 * ├── public/              (静态资源)
 * │   ├── favicon.ico      (网站图标)
 * │   ├── logo.svg         (网站Logo)
 * │   └── og-image.png     (分享图片)
 * ├── index.md             (首页)
 * ├── roadmap.md           (学习路线图)
 * ├── faq.md               (常见问题)
 * └── contributing.md      (贡献指南)
 */
