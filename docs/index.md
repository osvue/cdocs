---
layout: home

hero:
  name: "C++ 开发学习指南"
  text: "从零开始掌握现代 C++ 编程"
  tagline: 系统性学习 C++ 编程语言，从基础语法到高级特性
  image:
    src: /logo.svg
    alt: C++ Logo
  actions:
    - theme: brand
      text: 开始学习
      link: /basics/
    - theme: alt
      text: 查看项目
      link: /projects/

features:
  - icon: 🚀
    title: 从基础到进阶
    details: 循序渐进的学习路径，涵盖 C++ 的所有核心概念和现代特性
  - icon: 💡
    title: 实战导向
    details: 通过实际项目和代码示例，深入理解 C++ 编程的精髓
  - icon: 📚
    title: 全面覆盖
    details: 包含 C++11/14/17/20 新特性，STL，设计模式等内容
  - icon: 🛠️
    title: 工具链完整
    details: 涵盖开发环境搭建、调试技巧、性能优化等实用技能
  - icon: 🎯
    title: 最佳实践
    details: 学习业界认可的编码规范和最佳实践
  - icon: 🔧
    title: 现代 C++
    details: 重点关注现代 C++ 的特性和惯用法
---

## 快速开始

### 🎯 学习路径

1. **基础阶段** - 掌握 C++ 语法基础
   - [环境搭建](/basics/setup)
   - [语法基础](/basics/syntax)
   - [数据类型](/basics/data-types)

2. **进阶阶段** - 深入理解核心概念
   - [面向对象编程](/basics/classes)
   - [模板编程](/advanced/templates)
   - [STL 标准库](/advanced/stl-containers)

3. **实战阶段** - 通过项目巩固知识
   - [计算器程序](/projects/calculator)
   - [学生管理系统](/projects/student-system)
   - [游戏引擎](/projects/game-engine)

### 📖 推荐阅读顺序

对于初学者，建议按以下顺序学习：

```mermaid
graph TD
    A[环境搭建] --> B[语法基础]
    B --> C[数据类型]
    C --> D[控制结构]
    D --> E[函数]
    E --> F[数组与指针]
    F --> G[类与对象]
    G --> H[继承与多态]
    H --> I[模板编程]
    I --> J[STL 容器]
    J --> K[实战项目]
```

### 💻 代码示例

这里是一个简单的 C++ Hello World 程序：

```cpp
#include <iostream>
#include <string>

int main() {
    std::string message = "Hello, C++ World!";
    std::cout << message << std::endl;
    return 0;
}
```

### 🤝 贡献指南

欢迎为本文档贡献内容！如果你发现错误或想要添加新内容，请：

1. Fork 本仓库
2. 创建你的特性分支
3. 提交你的更改
4. 发起 Pull Request

---

**开始你的 C++ 学习之旅吧！** 👨‍💻