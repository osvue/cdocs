# C++ 开发常用工具

## 集成开发环境 (IDE)

### Visual Studio (Windows)
- **特点**: 微软官方IDE，功能强大，调试体验优秀
- **适用**: Windows平台开发，大型项目
- **插件**: C++工作负载，CMake支持，性能分析器

### Visual Studio Code (跨平台)
- **特点**: 轻量级，插件丰富，高度可定制
- **必要插件**:
  - C/C++ (Microsoft)
  - CMake Tools
  - Code Runner
  - Clangd (可选)
- **配置**: 需要配置 `c_cpp_properties.json`, `tasks.json`, `launch.json`

### CLion (跨平台)
- **特点**: JetBrains出品，智能代码辅助，CMake原生支持
- **优点**: 代码分析强大，重构工具完善
- **适用**: 跨平台项目，CMake项目

### Qt Creator (跨平台)
- **特点**: Qt官方IDE，GUI开发强大
- **适用**: Qt应用程序开发，嵌入式开发

## 编译器

### GCC (GNU Compiler Collection)
- **平台**: Linux, Windows (MinGW), macOS
- **特点**: 开源，标准兼容性好
- **常用命令**:
  ```bash
  g++ -std=c++17 -O2 -Wall -o program main.cpp
  g++ -g -o debug_program main.cpp  # 调试版本
  ```

### Clang/LLVM
- **特点**: 编译速度快，错误信息友好
- **常用命令**:
  ```bash
  clang++ -std=c++17 -stdlib=libc++ -o program main.cpp
  ```

### MSVC (Microsoft Visual C++)
- **平台**: Windows
- **特点**: Windows原生，与Visual Studio深度集成
- **编译命令**:
  ```bash
  cl /EHsc /std:c++17 /O2 main.cpp
  ```

## 构建系统

### CMake (推荐)
- **特点**: 跨平台，现代，功能强大
- **基本CMakeLists.txt**:
  ```cmake
  cmake_minimum_required(VERSION 3.10)
  project(MyProject)
  
  set(CMAKE_CXX_STANDARD 17)
  set(CMAKE_CXX_STANDARD_REQUIRED ON)
  
  add_executable(my_app main.cpp)
  ```

### Makefile
- **传统构建系统**:
  ```makefile
  CXX = g++
  CXXFLAGS = -std=c++17 -Wall -O2
  TARGET = my_app
  SOURCES = main.cpp
  
  $(TARGET): $(SOURCES)
  	$(CXX) $(CXXFLAGS) -o $@ $^
  
  clean:
  	rm -f $(TARGET)
  ```

### Bazel
- **特点**: Google开发，大型项目，分布式构建
- **适用**: 超大型项目，多语言项目

## 调试工具

### GDB (GNU Debugger)
- **常用命令**:
  ```bash
  gdb ./program
  break main      # 设置断点
  run             # 运行程序
  next            # 下一步
  print variable  # 打印变量
  backtrace       # 查看调用栈
  ```

### LLDB (LLVM Debugger)
- **现代替代GDB**:
  ```bash
  lldb ./program
  breakpoint set --name main
  run
  next
  ```

### Visual Studio Debugger
- **图形化调试**，断点、监视、调用栈可视化

### Valgrind (Linux)
- **内存检测工具**:
  ```bash
  valgrind --leak-check=full ./program
  valgrind --tool=memcheck ./program
  ```

## 静态分析工具

### Clang-Tidy
- **代码质量检查**:
  ```bash
  clang-tidy main.cpp -- -std=c++17
  clang-tidy main.cpp -checks=modernize-*
  ```

### Cppcheck
- **静态代码分析**:
  ```bash
  cppcheck --enable=all --std=c++17 main.cpp
  ```

### Include What You Use (IWYU)
- **头文件包含检查**:
  ```bash
  include-what-you-use main.cpp
  ```

## 性能分析工具

### perf (Linux)
- **系统性能分析**:
  ```bash
  perf record ./program
  perf report
  ```

### gprof
- **性能剖析**:
  ```bash
  g++ -pg -o program main.cpp
  ./program
  gprof program gmon.out
  ```

### Visual Studio Profiler
- **图形化性能分析**

## 包管理工具

### vcpkg (Microsoft)
- **C++库管理**:
  ```bash
  vcpkg install fmt boost
  ```

### Conan
- **跨平台包管理**:
  ```bash
  conan install . --build=missing
  ```

### Homebrew (macOS)
- **macOS包管理**:
  ```bash
  brew install boost cmake
  ```

### Apt/DNF (Linux)
- **Linux包管理**:
  ```bash
  sudo apt install libboost-all-dev cmake g++
  ```

## 文档生成工具

### Doxygen
- **代码文档生成**:
  ```bash
  doxygen Doxyfile
  ```

### Sphinx + Breathe
- **现代文档系统**，支持C++

### VitePress (当前使用)
- **Markdown文档**，快速美观

## 版本控制

### Git
- **基本命令**:
  ```bash
  git init
  git add .
  git commit -m "Initial commit"
  git push origin main
  ```

### GitHub/GitLab
- **代码托管平台**
- **CI/CD集成**

## 测试框架

### Google Test (gtest)
- **单元测试框架**:
  ```cpp
  #include <gtest/gtest.h>
  
  TEST(TestSuite, TestCase) {
    EXPECT_EQ(1, 1);
  }
  ```

### Catch2
- **现代测试框架**，Header-only

### Boost.Test
- **功能丰富的测试框架**

## 格式化工具

### Clang-Format
- **代码格式化**:
  ```bash
  clang-format -i main.cpp  # 原地格式化
  clang-format -style=Google main.cpp
  ```

### 配置示例 (.clang-format):
```
BasedOnStyle: Google
ColumnLimit: 100
IndentWidth: 2
```

## 其他实用工具

### cURL
- **HTTP请求测试**:
  ```bash
  curl http://api.example.com/data
  ```

### jq
- **JSON处理**:
  ```bash
  echo '{"name": "test"}' | jq '.name'
  ```

### tmux/screen
- **终端多路复用**

### SSH
- **远程开发访问**

## 开发环境配置建议

### Windows 开发环境
1. 安装 Visual Studio 或 VS Code
2. 安装 Windows Terminal
3. 安装 Git
4. 安装 vcpkg 或 MSYS2

### Linux 开发环境
1. 安装 GCC/Clang
2. 安装 GDB/LLDB
3. 安装 CMake
4. 安装必要的开发库

### macOS 开发环境
1. 安装 Xcode Command Line Tools
2. 安装 Homebrew
3. 通过 Homebrew 安装开发工具

## 推荐工具组合

### 初学者推荐
- **IDE**: Visual Studio Code
- **编译器**: GCC 或 Clang
- **构建系统**: CMake
- **调试器**: GDB/LLDB

### 专业开发推荐
- **IDE**: CLion 或 Visual Studio
- **编译器**: 根据平台选择
- **构建系统**: CMake
- **代码质量**: Clang-Tidy + Clang-Format

### 大型项目推荐
- **构建系统**: Bazel
- **包管理**: Conan
- **CI/CD**: GitHub Actions/GitLab CI

---

**提示**: 工具选择应根据项目需求、团队习惯和个人偏好来决定。保持工具链的一致性能提高开发效率。