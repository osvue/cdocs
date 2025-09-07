# CMake 集成开发

## Visual Studio 的 CMake 支持

### 启用 CMake 支持
1. 安装 "使用 C++ 的桌面开发" 工作负载
2. 确保包含 "C++ CMake 工具"
3. 可选安装 Ninja 生成器以获得更快构建速度

### 创建 CMake 项目
1. 文件 → 新建 → 从现有代码创建 CMake 项目
2. 选择包含 CMakeLists.txt 的目录
3. Visual Studio 会自动检测和配置

## CMake 基础配置

### 最小 CMake 配置
```cmake
cmake_minimum_required(VERSION 3.10)
project(MyApp LANGUAGES CXX)

# 设置 C++ 标准
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# 创建可执行文件
add_executable(MyApp main.cpp)
```

### 常用 CMake 命令
```cmake
# 添加包含目录
include_directories(${CMAKE_SOURCE_DIR}/include)

# 添加库目录
link_directories(${CMAKE_SOURCE_DIR}/lib)

# 链接库文件
target_link_libraries(MyApp PRIVATE mylib)

# 添加编译定义
target_compile_definitions(MyApp PRIVATE MY_DEFINITION=1)
```

## Visual Studio 特定配置

### CMakeSettings.json 配置
```json
{
  "configurations": [
    {
      "name": "x64-Debug",
      "generator": "Visual Studio 17 2022",
      "configurationType": "Debug",
      "buildRoot": "${workspaceRoot}/build/${name}",
      "installRoot": "${workspaceRoot}/install/${name}",
      "cmakeCommandArgs": "",
      "buildCommandArgs": "",
      "ctestCommandArgs": "",
      "inheritEnvironments": [ "msvc_x64_x64" ],
      "variables": [
        {
          "name": "CMAKE_TOOLCHAIN_FILE",
          "value": "C:/vcpkg/scripts/buildsystems/vcpkg.cmake"
        }
      ]
    }
  ]
}
```

### 多配置支持
```json
{
  "configurations": [
    {
      "name": "Windows-Debug",
      "generator": "Visual Studio 17 2022",
      "configurationType": "Debug",
      "buildRoot": "${workspaceRoot}/build/${name}",
      "inheritEnvironments": [ "msvc_x64_x64" ]
    },
    {
      "name": "Windows-Release", 
      "generator": "Visual Studio 17 2022",
      "configurationType": "Release",
      "buildRoot": "${workspaceRoot}/build/${name}",
      "inheritEnvironments": [ "msvc_x64_x64" ]
    },
    {
      "name": "Linux-Debug",
      "generator": "Ninja",
      "configurationType": "Debug",
      "buildRoot": "${workspaceRoot}/build/${name}",
      "inheritEnvironments": [ "linux_x64" ],
      "variables": [
        {
          "name": "CMAKE_TOOLCHAIN_FILE",
          "value": "C:/vcpkg/scripts/buildsystems/vcpkg.cmake"
        }
      ]
    }
  ]
}
```

## 项目结构组织

### 推荐项目结构
```
MyProject/
├── CMakeLists.txt          # 根 CMake 文件
├── src/
│   ├── CMakeLists.txt      # 源代码配置
│   ├── main.cpp
│   └── utils.cpp
├── include/
│   └── utils.h
├── tests/
│   ├── CMakeLists.txt      # 测试配置
│   └── test_utils.cpp
├── thirdparty/            # 第三方库
└── build/                 # 构建输出
```

### 多目录 CMake 配置

#### 根 CMakeLists.txt
```cmake
cmake_minimum_required(VERSION 3.10)
project(MyProject LANGUAGES CXX)

# 设置输出目录
set(CMAKE_ARCHIVE_OUTPUT_DIRECTORY ${CMAKE_BINARY_DIR}/lib)
set(CMAKE_LIBRARY_OUTPUT_DIRECTORY ${CMAKE_BINARY_DIR}/lib)
set(CMAKE_RUNTIME_OUTPUT_DIRECTORY ${CMAKE_BINARY_DIR}/bin)

# 添加子目录
add_subdirectory(src)
add_subdirectory(tests)
```

#### 源代码目录 CMakeLists.txt
```cmake
# 创建可执行文件
add_executable(MyApp main.cpp utils.cpp)

# 包含目录
target_include_directories(MyApp PRIVATE ${CMAKE_SOURCE_DIR}/include)

# 安装目标
install(TARGETS MyApp DESTINATION bin)
```

## 第三方库集成

### 使用 find_package
```cmake
# 查找 Boost
find_package(Boost 1.82.0 REQUIRED COMPONENTS filesystem system)

if(Boost_FOUND)
    target_include_directories(MyApp PRIVATE ${Boost_INCLUDE_DIRS})
    target_link_libraries(MyApp PRIVATE Boost::filesystem Boost::system)
endif()
```

### 使用 VCPKG 集成
```cmake
# 设置 VCPKG 工具链
if(DEFINED ENV{VCPKG_ROOT})
    set(CMAKE_TOOLCHAIN_FILE "$ENV{VCPKG_ROOT}/scripts/buildsystems/vcpkg.cmake")
endif()

# 查找包
find_package(fmt REQUIRED)
find_package(spdlog REQUIRED)

# 链接库
target_link_libraries(MyApp PRIVATE fmt::fmt spdlog::spdlog)
```

### 自定义库配置
```cmake
# 添加自定义库
add_library(mylib STATIC src/mylib.cpp)
target_include_directories(mylib PUBLIC include)

# 使用库
target_link_libraries(MyApp PRIVATE mylib)
```

## 跨平台配置

### 平台检测
```cmake
# 检测操作系统
if(WIN32)
    message(STATUS "Building for Windows")
    add_definitions(-DWIN32_LEAN_AND_MEAN)
elseif(UNIX)
    message(STATUS "Building for Unix/Linux")
    add_definitions(-D_POSIX_C_SOURCE=200809L)
endif()

# 检测编译器
if(MSVC)
    add_compile_options(/W4 /WX)
else()
    add_compile_options(-Wall -Wextra -Werror)
endif()
```

### Windows 特定配置
```cmake
if(MSVC)
    # 设置运行时库
    set(CMAKE_MSVC_RUNTIME_LIBRARY "MultiThreaded$<$<CONFIG:Debug>:Debug>")
    
    # 调试信息格式
    if(CMAKE_BUILD_TYPE STREQUAL "Debug")
        add_compile_options(/Zi /Od)
    else()
        add_compile_options(/O2)
    endif()
endif()
```

### Linux 特定配置
```cmake
if(UNIX AND NOT APPLE)
    # Linux 特定设置
    add_compile_options(-pthread)
    target_link_libraries(MyApp PRIVATE pthread dl)
endif()
```

## 调试和测试集成

### 调试配置
```cmake
# 调试信息
if(CMAKE_BUILD_TYPE STREQUAL "Debug")
    add_compile_definitions(DEBUG=1)
    add_compile_options(-g3 -O0)
endif()
```

### 单元测试集成
```cmake
# 启用测试
enable_testing()

# 添加测试
add_executable(test_utils tests/test_utils.cpp)
target_link_libraries(test_utils PRIVATE MyApp)

# 添加测试用例
add_test(NAME utils_test COMMAND test_utils)
```

## 高级特性

### 预编译头文件
```cmake
# 创建预编译头
target_precompile_headers(MyApp PRIVATE include/pch.h)
```

### 导出和导入目标
```cmake
# 导出目标
install(TARGETS MyApp EXPORT MyAppTargets
    ARCHIVE DESTINATION lib
    LIBRARY DESTINATION lib
    RUNTIME DESTINATION bin
)

# 生成配置文件
include(CMakePackageConfigHelpers)
write_basic_package_version_file(
    MyAppConfigVersion.cmake
    VERSION ${PROJECT_VERSION}
    COMPATIBILITY AnyNewerVersion
)

# 安装配置文件
install(EXPORT MyAppTargets
    FILE MyAppTargets.cmake
    DESTINATION lib/cmake/MyApp
)
```

### 自定义命令
```cmake
# 代码生成
add_custom_command(
    OUTPUT generated.cpp
    COMMAND generate_code --output generated.cpp
    DEPENDS template.txt
    COMMENT "Generating code"
)

# 自定义目标
add_custom_target(generate ALL DEPENDS generated.cpp)
```

## Visual Studio 集成特性

### 智能感知配置
```cmake
# 设置包含目录（用于智能感知）
target_include_directories(MyApp 
    PUBLIC 
        $<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}/include>
        $<INSTALL_INTERFACE:include>
    PRIVATE
        ${CMAKE_CURRENT_SOURCE_DIR}/src
)
```

### 调试器配置
```cmake
# 设置调试工作目录
set_target_properties(MyApp PROPERTIES
    VS_DEBUGGER_WORKING_DIRECTORY "${CMAKE_CURRENT_SOURCE_DIR}"
)

# 调试命令行参数
set_target_properties(MyApp PROPERTIES
    VS_DEBUGGER_COMMAND_ARGUMENTS "--input test.txt --verbose"
)
```

## 性能优化

### 并行编译
```cmake
# 启用并行编译
if(MSVC)
    add_compile_options(/MP)
endif()
```

### 链接时优化
```cmake
# LTO 配置
include(CheckIPOSupported)
check_ipo_supported(RESULT result OUTPUT output)
if(result)
    set(CMAKE_INTERPROCEDURAL_OPTIMIZATION TRUE)
endif()
```

### 单元编译
```cmake
# 启用单元编译（C++20）
if(CMAKE_CXX_COMPILER_ID MATCHES "MSVC")
    target_compile_options(MyApp PRIVATE /experimental:module)
endif()
```

## 常见问题解决

### 问题: CMake 无法找到编译器
**解决方案**: 
- 确保安装了正确的 Visual Studio 工作负载
- 检查 CMake 生成器设置
- 重启 Visual Studio

### 问题: 第三方库找不到
**解决方案**:
- 检查 VCPKG 配置是否正确
- 确认 find_package 参数正确
- 设置正确的 CMAKE_PREFIX_PATH

### 问题: 跨平台编译错误
**解决方案**:
- 使用平台检测宏
- 避免使用平台特定 API
- 使用条件编译处理差异

### 问题: 调试信息不完整
**解决方案**:
- 确保 Debug 配置正确
- 检查编译器调试选项
- 使用正确的符号生成设置

## 最佳实践

### 1. 使用现代 CMake
- 使用 target_* 命令而不是全局命令
- 使用生成器表达式处理条件配置
- 支持导出和导入目标

### 2. 统一配置管理
- 使用 CMakeSettings.json 管理配置
- 为不同平台创建预设配置
- 使用缓存变量保存用户设置

### 3. 依赖管理
- 使用 VCPKG 管理第三方依赖
- 为自定义库创建 Config.cmake 文件
- 支持 find_package 查找依赖

### 4. 文档和注释
- 为复杂的 CMake 逻辑添加注释
- 创建 README.cmake 说明构建系统
- 记录特殊的配置要求

### 5. 持续集成
- 创建 CI 配置验证跨平台构建
- 测试不同的编译器和平台
- 确保构建的可重复性

---

**提示**: Visual Studio 2022 提供了优秀的 CMake 集成支持，建议使用最新版本以获得最佳体验。