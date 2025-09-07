# 环境搭建

在开始学习 C++ 之前，我们需要搭建一个合适的开发环境。

## 编译器选择

### Windows 平台

#### 1. Visual Studio Community (推荐)
```bash
# 下载地址
https://visualstudio.microsoft.com/zh-hans/vs/community/
```

**优点：**
- 完整的 IDE 环境
- 优秀的调试器
- IntelliSense 代码提示
- 免费使用

#### 2. MinGW-w64
```bash
# 通过 MSYS2 安装
pacman -S mingw-w64-x86_64-gcc
```

#### 3. Clang/LLVM
```bash
# 下载预编译版本
https://releases.llvm.org/download.html
```

### Linux 平台

#### Ubuntu/Debian
```bash
# 安装 GCC
sudo apt update
sudo apt install build-essential

# 安装 Clang (可选)
sudo apt install clang

# 验证安装
gcc --version
g++ --version
```

#### CentOS/RHEL
```bash
# 安装开发工具
sudo yum groupinstall "Development Tools"

# 或者使用 dnf (较新版本)
sudo dnf groupinstall "Development Tools"
```

### macOS 平台

#### Xcode Command Line Tools
```bash
# 安装命令行工具
xcode-select --install

# 验证安装
clang++ --version
```

#### Homebrew 安装 GCC
```bash
# 安装 Homebrew (如果没有)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# 安装 GCC
brew install gcc
```

## 代码编辑器推荐

### 1. Visual Studio Code (强烈推荐)
```json
// 推荐插件
{
  "recommendations": [
    "ms-vscode.cpptools",
    "ms-vscode.cmake-tools",
    "twxs.cmake",
    "ms-vscode.cpptools-extension-pack"
  ]
}
```

**配置示例 (settings.json)：**
```json
{
  "C_Cpp.default.cppStandard": "c++17",
  "C_Cpp.default.compilerPath": "/usr/bin/g++",
  "code-runner.executorMap": {
    "cpp": "cd $dir && g++ -std=c++17 -Wall -Wextra $fileName -o $fileNameWithoutExt && ./$fileNameWithoutExt"
  }
}
```

### 2. CLion
- JetBrains 出品的专业 C++ IDE
- 强大的代码分析和重构功能
- 内置 CMake 支持

### 3. Qt Creator
- 跨平台 IDE
- 特别适合 Qt 开发
- 免费开源

## 第一个程序

让我们编写第一个 C++ 程序来验证环境配置：

```cpp
// hello.cpp
#include <iostream>

int main() {
    std::cout << "Hello, C++ World!" << std::endl;
    return 0;
}
```

### 编译和运行

#### 使用 GCC/Clang
```bash
# 编译
g++ -o hello hello.cpp

# 运行 (Linux/macOS)
./hello

# 运行 (Windows)
hello.exe
```

#### 使用现代 C++ 标准
```bash
# C++11
g++ -std=c++11 -o hello hello.cpp

# C++14
g++ -std=c++14 -o hello hello.cpp

# C++17
g++ -std=c++17 -o hello hello.cpp

# C++20
g++ -std=c++20 -o hello hello.cpp
```

## 构建工具

### CMake (推荐)

创建 `CMakeLists.txt`：
```cmake
cmake_minimum_required(VERSION 3.10)
project(HelloWorld)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

add_executable(hello hello.cpp)
```

构建项目：
```bash
mkdir build
cd build
cmake ..
make  # Linux/macOS
# 或者
cmake --build .  # 跨平台
```

### Make

创建 `Makefile`：
```makefile
CXX = g++
CXXFLAGS = -std=c++17 -Wall -Wextra -O2
TARGET = hello
SOURCES = hello.cpp

$(TARGET): $(SOURCES)
	$(CXX) $(CXXFLAGS) -o $(TARGET) $(SOURCES)

clean:
	rm -f $(TARGET)

.PHONY: clean
```

## 调试工具

### GDB (GNU Debugger)
```bash
# 编译时添加调试信息
g++ -g -o hello hello.cpp

# 启动调试
gdb ./hello

# GDB 常用命令
(gdb) break main     # 设置断点
(gdb) run           # 运行程序
(gdb) step          # 单步执行
(gdb) print var     # 打印变量值
(gdb) continue      # 继续执行
(gdb) quit          # 退出调试器
```

### LLDB (LLVM Debugger)
```bash
# 启动调试
lldb ./hello

# LLDB 常用命令
(lldb) breakpoint set --name main
(lldb) run
(lldb) step
(lldb) print var
(lldb) continue
(lldb) quit
```

## 包管理器

### Conan
```bash
# 安装 Conan
pip install conan

# 创建 conanfile.txt
[requires]
fmt/8.1.1
spdlog/1.10.0

[generators]
cmake
```

### vcpkg (Windows 推荐)
```bash
# 克隆 vcpkg
git clone https://github.com/Microsoft/vcpkg.git
cd vcpkg

# 构建 vcpkg
.\bootstrap-vcpkg.bat  # Windows
./bootstrap-vcpkg.sh   # Linux/macOS

# 安装包
.\vcpkg install fmt spdlog
```

## 验证环境

创建一个稍微复杂的测试程序：

```cpp
// test_environment.cpp
#include <iostream>
#include <vector>
#include <algorithm>
#include <string>

int main() {
    // 测试基本功能
    std::cout << "C++ Environment Test" << std::endl;
    
    // 测试 STL
    std::vector<int> numbers = {3, 1, 4, 1, 5, 9, 2, 6};
    std::sort(numbers.begin(), numbers.end());
    
    std::cout << "Sorted numbers: ";
    for (const auto& num : numbers) {
        std::cout << num << " ";
    }
    std::cout << std::endl;
    
    // 测试 C++11 特性
    auto lambda = [](int x) { return x * x; };
    std::cout << "Lambda result: " << lambda(5) << std::endl;
    
    // 测试字符串
    std::string message = "Environment setup successful!";
    std::cout << message << std::endl;
    
    return 0;
}
```

如果这个程序能够正常编译和运行，说明你的 C++ 开发环境已经配置成功！

## 下一步

环境搭建完成后，让我们开始学习 [C++ 语法基础](./syntax)。