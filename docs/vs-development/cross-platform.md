# 跨平台开发

## 跨平台开发策略

### 1. 代码可移植性
- 使用标准 C++ 特性
- 避免平台特定 API
- 使用条件编译处理差异

### 2. 构建系统统一
- 使用 CMake 管理项目
- 支持多种编译器和平台
- 统一的配置管理

### 3. 测试验证
- 跨平台测试套件
- 持续集成验证
- 自动化部署测试

## 平台差异处理

### 操作系统检测宏
```cpp
// 平台检测
#if defined(_WIN32) || defined(_WIN64)
    #define PLATFORM_WINDOWS 1
#elif defined(__linux__)
    #define PLATFORM_LINUX 1
#elif defined(__APPLE__)
    #define PLATFORM_MACOS 1
#else
    #define PLATFORM_UNKNOWN 1
#endif
```

### 编译器检测宏
```cpp
// 编译器检测
#if defined(_MSC_VER)
    #define COMPILER_MSVC 1
#elif defined(__GNUC__)
    #define COMPILER_GCC 1
#elif defined(__clang__)
    #define COMPILER_CLANG 1
#endif
```

## 文件系统处理

### 路径处理
```cpp
#include <filesystem>
namespace fs = std::filesystem;

// 跨平台路径构造
fs::path getConfigPath() {
    #if PLATFORM_WINDOWS
        return fs::path(std::getenv("APPDATA")) / "MyApp" / "config.ini";
    #elif PLATFORM_LINUX
        return fs::path(std::getenv("HOME")) / ".config" / "MyApp" / "config.ini";
    #else
        #error "Unsupported platform"
    #endif
}
```

### 路径分隔符
```cpp
// 使用标准库处理路径
fs::path filePath = "folder" / "file.txt";  // 自动使用正确的分隔符
```

## 平台特定代码组织

### 接口隔离模式
```cpp
// platform_interface.h
class PlatformInterface {
public:
    virtual ~PlatformInterface() = default;
    virtual std::string getHomeDirectory() = 0;
    virtual bool createDirectory(const std::string& path) = 0;
};

// 工厂函数
std::unique_ptr<PlatformInterface> createPlatformInterface();
```

### 平台实现
```cpp
// windows_platform.cpp
class WindowsPlatform : public PlatformInterface {
public:
    std::string getHomeDirectory() override {
        return std::getenv("USERPROFILE");
    }
    
    bool createDirectory(const std::string& path) override {
        return CreateDirectoryA(path.c_str(), nullptr);
    }
};

// linux_platform.cpp  
class LinuxPlatform : public PlatformInterface {
public:
    std::string getHomeDirectory() override {
        return std::getenv("HOME");
    }
    
    bool createDirectory(const std::string& path) override {
        return mkdir(path.c_str(), 0755) == 0;
    }
};
```

## Visual Studio 跨平台配置

### CMakeSettings.json 配置
```json
{
  "configurations": [
    {
      "name": "Windows-Debug",
      "generator": "Visual Studio 17 2022",
      "configurationType": "Debug",
      "inheritEnvironments": [ "msvc_x64_x64" ]
    },
    {
      "name": "Linux-Debug",
      "generator": "Ninja", 
      "configurationType": "Debug",
      "inheritEnvironments": [ "linux_x64" ]
    }
  ]
}
```

### WSL 集成开发

#### 启用 WSL 支持
1. 安装 WSL2 和 Linux 发行版
2. 在 Visual Studio 中安装 "Linux 开发" 工作负载
3. 配置远程连接

#### WSL 项目配置
```json
{
  "name": "WSL-Ubuntu-Debug",
  "generator": "Ninja",
  "configurationType": "Debug",
  "buildRoot": "${workspaceRoot}/build/${name}",
  "installRoot": "${workspaceRoot}/install/${name}",
  "cmakeExecutable": "/usr/bin/cmake",
  "inheritEnvironments": [ "linux_x64" ],
  "wslPath": "/mnt/c/path/to/project"
}
```

## 跨平台库使用

### 标准库优先
```cpp
// 使用标准库而不是平台特定 API
#include <thread>
#include <chrono>
#include <filesystem>

void crossPlatformSleep(int milliseconds) {
    std::this_thread::sleep_for(std::chrono::milliseconds(milliseconds));
}
```

### 第三方跨平台库
```cpp
// Boost 库示例
#include <boost/filesystem.hpp>
#include <boost/thread.hpp>

// Qt 框架示例
#include <QApplication>
#include <QDir>
```

## 条件编译最佳实践

### 平台特定头文件
```cpp
// platform_headers.h
#ifdef PLATFORM_WINDOWS
    #include <windows.h>
    #include <shlobj.h>
#elif PLATFORM_LINUX
    #include <unistd.h>
    #include <sys/stat.h>
#endif
```

### 功能特性检测
```cpp
// 使用功能检测而不是平台检测
#ifdef __has_include
    #if __has_include(<filesystem>)
        #include <filesystem>
        #define HAS_FILESYSTEM 1
    #endif
#endif
```

## 构建系统配置

### CMake 跨平台配置
```cmake
# 平台检测
if(WIN32)
    message(STATUS "Building for Windows")
    add_definitions(-DWIN32_LEAN_AND_MEAN)
elseif(UNIX)
    message(STATUS "Building for Unix/Linux")
    add_definitions(-D_POSIX_C_SOURCE=200809L)
endif()

# 编译器特定设置
if(MSVC)
    add_compile_options(/W4)
else()
    add_compile_options(-Wall -Wextra)
endif()
```

### 平台特定源文件
```cmake
# 根据平台添加不同的源文件
if(WIN32)
    target_sources(MyApp PRIVATE src/windows_platform.cpp)
elseif(UNIX)
    target_sources(MyApp PRIVATE src/linux_platform.cpp)
endif()
```

## 调试跨平台代码

### 调试配置
```json
// launch.vs.json
{
  "version": "0.2.1",
  "configurations": [
    {
      "type": "cppvsdbg",
      "name": "Windows Debug",
      "request": "launch",
      "program": "${workspaceRoot}/build/Windows-Debug/MyApp.exe"
    },
    {
      "type": "cppdbg",
      "name": "Linux Debug",
      "request": "launch",
      "program": "${workspaceRoot}/build/Linux-Debug/MyApp",
      "environment": [{"name": "PATH", "value": "/usr/bin:${env:PATH}"}]
    }
  ]
}
```

### 远程调试
```cpp
// 使用条件编译进行调试输出
#ifdef DEBUG
    #ifdef PLATFORM_WINDOWS
        OutputDebugStringA("Debug message\n");
    #else
        std::cout << "Debug message" << std::endl;
    #endif
#endif
```

## 测试策略

### 跨平台单元测试
```cpp
// 使用 Google Test 进行跨平台测试
#include <gtest/gtest.h>

TEST(CrossPlatformTest, FileOperations) {
    auto path = getConfigPath();
    EXPECT_TRUE(fs::exists(path.parent_path()));
}
```

### 持续集成配置
```yaml
# GitHub Actions 示例
name: Cross Platform Build
on: [push, pull_request]
jobs:
  build:
    strategy:
      matrix:
        os: [windows-latest, ubuntu-latest]
    runs-on: ${{ matrix.os }}
    steps:
      - uses: actions/checkout@v2
      - name: Configure CMake
        run: cmake -B build
      - name: Build
        run: cmake --build build
```

## 部署和分发

### Windows 部署
```cmake
# Windows 安装配置
if(WIN32)
    install(TARGETS MyApp DESTINATION bin)
    install(FILES ${CMAKE_BINARY_DIR}/MyApp.pdb DESTINATION bin OPTIONAL)
endif()
```

### Linux 部署
```cmake
# Linux 安装配置
if(UNIX)
    install(TARGETS MyApp DESTINATION bin)
    install(FILES MyApp.desktop DESTINATION share/applications)
endif()
```

## 常见问题解决

### 问题: 字符编码不一致
**解决方案**: 统一使用 UTF-8 编码
```cpp
// 设置编译器使用 UTF-8
#ifdef _MSC_VER
    #pragma execution_character_set("utf-8")
#endif
```

### 问题: 路径分隔符问题
**解决方案**: 使用 std::filesystem
```cpp
// 避免硬编码路径分隔符
fs::path configPath = fs::path("config") / "app.ini";
```

### 问题: 库依赖不一致
**解决方案**: 使用包管理器
```cmake
# 使用 VCPKG 管理依赖
find_package(Boost REQUIRED)
target_link_libraries(MyApp PRIVATE Boost::boost)
```

## 最佳实践

### 1. 设计原则
- 优先使用标准库和跨平台库
- 将平台特定代码隔离到单独模块
- 使用接口抽象平台差异

### 2. 开发流程
- 在多个平台上进行开发和测试
- 使用持续集成验证跨平台兼容性
- 定期检查和更新依赖库

### 3. 代码组织
- 使用条件编译处理平台差异
- 创建平台特定的实现文件
- 保持接口的平台无关性

### 4. 测试策略
- 为每个平台编写特定测试
- 使用自动化测试验证功能
- 测试不同编译器和版本的兼容性

---

**提示**: 跨平台开发需要在设计阶段就考虑平台差异，而不是在开发完成后再进行移植。