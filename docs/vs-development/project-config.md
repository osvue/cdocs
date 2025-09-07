# Visual Studio 项目配置

## 项目类型选择

### 控制台应用程序
适用于命令行工具和基础学习。

### 动态链接库 (DLL)
创建可被其他程序调用的库文件。

### 静态库 (LIB)
创建被链接到可执行文件中的库。

### Windows 桌面应用程序
带有图形界面的 Windows 应用程序。

## 项目属性配置

### 常规配置

#### 目标平台版本
```xml
<!-- 推荐使用最新 Windows SDK -->
<WindowsTargetPlatformVersion>10.0</WindowsTargetPlatformVersion>
<PlatformToolset>v143</PlatformToolset>
```

#### 输出目录配置
```xml
<OutDir>$(SolutionDir)bin\$(Platform)\$(Configuration)\</OutDir>
<IntDir>$(SolutionDir)obj\$(Platform)\$(Configuration)\</IntDir>
```

### C/C++ 配置

#### 常规设置
```xml
<!-- 启用最新语言标准 -->
<LanguageStandard>stdcpplatest</LanguageStandard>
<!-- 或者指定具体标准 -->
<LanguageStandard>stdcpp17</LanguageStandard>
```

#### 优化设置
```xml
<!-- 调试模式 -->
<Optimization>Disabled</Optimization>
<BasicRuntimeChecks>EnableFastChecks</BasicRuntimeChecks>

<!-- 发布模式 -->
<Optimization>MaxSpeed</Optimization>
<InlineFunctionExpansion>AnySuitable</InlineFunctionExpansion>
<IntrinsicFunctions>true</IntrinsicFunctions>
```

#### 预处理器定义
```xml
<PreprocessorDefinitions>
  WIN32;_DEBUG;_CONSOLE;%(PreprocessorDefinitions)
</PreprocessorDefinitions>
```

#### 包含目录
```xml
<AdditionalIncludeDirectories>
  $(SolutionDir)include;
  $(SolutionDir)thirdparty\include;
  %(AdditionalIncludeDirectories)
</AdditionalIncludeDirectories>
```

### 链接器配置

#### 常规设置
```xml
<!-- 输出文件 -->
<OutputFile>$(OutDir)$(TargetName)$(TargetExt)</OutputFile>

<!-- 附加库目录 -->
<AdditionalLibraryDirectories>
  $(SolutionDir)lib\$(Platform)\$(Configuration);
  %(AdditionalLibraryDirectories)
</AdditionalLibraryDirectories>
```

#### 输入设置
```xml
<!-- 附加依赖项 -->
<AdditionalDependencies>
  kernel32.lib;user32.lib;%(AdditionalDependencies)
</AdditionalDependencies>
```

#### 调试设置
```xml
<!-- 生成调试信息 -->
<GenerateDebugInformation>true</GenerateDebugInformation>
```

## 多配置管理

### 平台配置
- **Win32**: 32位应用程序
- **x64**: 64位应用程序（推荐）
- **ARM64**: ARM架构应用程序

### 解决方案配置
- **Debug**: 调试版本，包含调试信息
- **Release**: 发布版本，进行优化
- **Profile**: 性能分析版本

## 属性表管理

### 创建属性表
1. 视图 → 其他窗口 → 属性管理器
2. 右键项目 → 添加新项目属性表
3. 保存为 `.props` 文件

### 常用属性表

#### 基础配置属性表
```xml
<?xml version="1.0" encoding="utf-8"?>
<Project ToolsVersion="4.0" xmlns="http://schemas.microsoft.com/developer/msbuild/2003">
  <ImportGroup Label="PropertySheets" />
  <PropertyGroup Label="UserMacros" />
  <PropertyGroup>
    <CharacterSet>Unicode</CharacterSet>
  </PropertyGroup>
  <ItemDefinitionGroup>
    <ClCompile>
      <WarningLevel>Level4</WarningLevel>
      <TreatWarningAsError>true</TreatWarningAsError>
    </ClCompile>
  </ItemDefinitionGroup>
</Project>
```

#### 第三方库属性表
```xml
<ItemDefinitionGroup>
  <ClCompile>
    <AdditionalIncludeDirectories>
      $(SolutionDir)thirdparty\include;
      %(AdditionalIncludeDirectories)
    </AdditionalIncludeDirectories>
  </ClCompile>
  <Link>
    <AdditionalLibraryDirectories>
      $(SolutionDir)thirdparty\lib\$(Platform)\$(Configuration);
      %(AdditionalLibraryDirectories)
    </AdditionalLibraryDirectories>
  </Link>
</ItemDefinitionGroup>
```

## 预编译头文件

### 创建预编译头
```cpp
// pch.h
#pragma once

// 常用标准库头文件
#include <iostream>
#include <vector>
#include <string>
#include <memory>
#include <algorithm>
```

### 配置预编译头
```xml
<PrecompiledHeader>Use</PrecompiledHeader>
<PrecompiledHeaderFile>pch.h</PrecompiledHeaderFile>
```

## 代码分析配置

### 启用代码分析
```xml
<EnablePREfast>true</EnablePREfast>
<CodeAnalysisRuleSet>NativeRecommendedRules.ruleset</CodeAnalysisRuleSet>
```

### 自定义规则集
```xml
<CodeAnalysisRuleSet>$(SolutionDir)codeanalysis.ruleset</CodeAnalysisRuleSet>
```

## 自定义生成步骤

### 预生成事件
```xml
<PreBuildEvent>
  <Command>echo 开始编译...</Command>
</PreBuildEvent>
```

### 后生成事件
```xml
<PostBuildEvent>
  <Command>
    xcopy "$(TargetPath)" "$(SolutionDir)dist\" /Y
  </Command>
</PostBuildEvent>
```

## 多项目解决方案

### 项目依赖关系
```xml
<ProjectReference Include="..\CoreLibrary\CoreLibrary.vcxproj">
  <Project>{GUID}</Project>
</ProjectReference>
```

### 输出目录统一
```xml
<!-- 在 Directory.Build.props 中统一配置 -->
<PropertyGroup>
  <BaseOutputPath>$(SolutionDir)bin\</BaseOutputPath>
  <BaseIntermediateOutputPath>$(SolutionDir)obj\</BaseIntermediateOutputPath>
</PropertyGroup>
```

## 环境变量配置

### 用户宏定义
```xml
<PropertyGroup Label="UserMacros">
  <ThirdPartyDir>$(SolutionDir)thirdparty</ThirdPartyDir>
  <BuildTimestamp>$([System.DateTime]::Now.ToString(yyyyMMdd_HHmmss))</BuildTimestamp>
</PropertyGroup>
```

### 使用环境变量
```xml
<AdditionalIncludeDirectories>
  $(INCLUDE);  <!-- 系统包含目录 -->
  $(ThirdPartyDir)\include;
  %(AdditionalIncludeDirectories)
</AdditionalIncludeDirectories>
```

## 调试配置

### 调试命令参数
```xml
<LocalDebuggerCommandArguments>--input test.txt --verbose</LocalDebuggerCommandArguments>
```

### 工作目录
```xml
<LocalDebuggerWorkingDirectory>$(ProjectDir)</LocalDebuggerWorkingDirectory>
```

### 环境变量
```xml
<LocalDebuggerEnvironment>PATH=$(ExecutablePath);%PATH%</LocalDebuggerEnvironment>
```

## 最佳实践

### 1. 使用属性表
- 创建通用的配置属性表
- 在团队项目中共享配置

### 2. 统一输出目录
- 使用统一的 bin 和 obj 目录
- 便于清理和部署

### 3. 版本控制配置
- 将 `.props` 文件加入版本控制
- 排除用户特定配置

### 4. 多平台支持
- 为不同平台创建特定配置
- 使用条件编译处理平台差异

## 常见问题解决

### 问题: LNK1104 无法打开文件
**解决方案**: 检查库文件路径和文件名是否正确。

### 问题: C1083 无法打开包含文件
**解决方案**: 检查包含目录配置和文件是否存在。

### 问题: 运行时库不匹配
**解决方案**: 确保所有项目使用相同的运行时库配置。

---

**提示**: 定期使用属性管理器来维护项目配置，避免直接修改项目文件。

## Visual Studio/MSBuild 预定义宏与用法（新手必读）

这些“占位符/宏”本质是 MSBuild 的属性（Property），写法为 $(PropertyName)。VS 会根据“配置（Debug/Release）”“平台（Win32/x64/ARM64）”等上下文自动赋值。你可以在属性页输入框、.vcxproj、.props、Directory.Build.props 中直接使用。

- 如何查看可用宏与当前值
  - 在任意属性页输入框（如 C/C++ → 附加包含目录）右侧下拉 → “宏…(Macros…)”
  - 多数目录类宏末尾自带反斜杠(\)：如 $(SolutionDir)、$(ProjectDir)、$(OutDir)、$(IntDir)

一、最常用路径/目标宏
- $(SolutionDir)        解决方案目录（带 \）
- $(SolutionName)       解决方案名称（不含扩展名）
- $(ProjectDir)         项目目录（带 \）
- $(ProjectName)        项目名称（不含扩展名）
- $(ProjectPath)        项目文件完整路径（.vcxproj）
- $(Configuration)      配置名（Debug/Release/…）
- $(Platform)           平台名（Win32/x64/ARM64）
- $(ConfigurationType)  输出类型（Application/StaticLibrary/DynamicLibrary）
- $(OutDir)             目标输出目录（常设为 $(SolutionDir)bin\$(Platform)\$(Configuration)\）
- $(IntDir)             中间文件目录（常设为 $(SolutionDir)obj\$(Platform)\$(Configuration)\）
- $(TargetName)         目标名（不含扩展名）
- $(TargetExt)          目标扩展名（.exe/.dll/.lib）
- $(TargetDir)          目标目录（带 \）
- $(TargetPath)         目标完整路径（= $(TargetDir)$(TargetName)$(TargetExt)）
- $(MSBuildProjectDirectory) 项目文件所在目录（与 $(ProjectDir) 类似）
- $(ExecutablePath)     可执行搜索路径（编译/链接阶段）

二、工具链/语言相关属性
- $(PlatformToolset)              工具集版本（如 v143）
- $(WindowsTargetPlatformVersion) Windows SDK 版本（如 10.0）
- $(CharacterSet)                 字符集（Unicode/MultiByte）
- $(LanguageStandard)             语言标准（stdcpp17/stdcpplatest）
- $(UseOfMfc)                     是否使用 MFC（Dynamic/Static/false）
- $(UseOfAtl)                     是否使用 ATL（true/false）

三、环境变量与用户自定义宏
- 环境变量可直接作为属性使用（如 $(USERNAME)、$(INCLUDE)）
- 定义用户宏（属性表或项目中）：
  ```xml
  <PropertyGroup Label="UserMacros">
    <ThirdPartyDir>$(SolutionDir)thirdparty</ThirdPartyDir>
    <BuildTimestamp>$([System.DateTime]::Now.ToString(yyyyMMdd_HHmmss))</BuildTimestamp>
  </PropertyGroup>
  ```
  使用：
  ```xml
  <AdditionalIncludeDirectories>$(ThirdPartyDir)\include;%(AdditionalIncludeDirectories)</AdditionalIncludeDirectories>
  ```

四、在不同位置如何使用这些宏
1) 属性页（新手推荐）
- C/C++ → 附加包含目录：
  - $(SolutionDir)include; $(SolutionDir)thirdparty\include
- 链接器 → 附加库目录：
  - $(SolutionDir)thirdparty\lib\$(Platform)\$(Configuration)

2) 属性表（.props，便于团队复用）
```xml
<ItemDefinitionGroup>
  <ClCompile>
    <AdditionalIncludeDirectories>$(SolutionDir)include;$(SolutionDir)thirdparty\include;%(AdditionalIncludeDirectories)</AdditionalIncludeDirectories>
  </ClCompile>
  <Link>
    <AdditionalLibraryDirectories>$(SolutionDir)thirdparty\lib\$(Platform)\$(Configuration);%(AdditionalLibraryDirectories)</AdditionalLibraryDirectories>
  </Link>
</ItemDefinitionGroup>
```

3) 解决方案统一：Directory.Build.props
```xml
<Project>
  <PropertyGroup>
    <BaseOutputPath>$(SolutionDir)bin\</BaseOutputPath>
    <BaseIntermediateOutputPath>$(SolutionDir)obj\</BaseIntermediateOutputPath>
    <OutDir>$(SolutionDir)bin\$(Platform)\$(Configuration)\</OutDir>
    <IntDir>$(SolutionDir)obj\$(Platform)\$(Configuration)\</IntDir>
  </PropertyGroup>
</Project>
```

五、条件表达式（Condition）用法
- 语法：Condition=" '$(Property)' == 'Value' "（注意引号与空格）
- 示例：
```xml
<ItemDefinitionGroup Condition="'$(Configuration)'=='Debug'">
  <ClCompile>
    <PreprocessorDefinitions>DEBUG;%(PreprocessorDefinitions)</PreprocessorDefinitions>
    <Optimization>Disabled</Optimization>
  </ClCompile>
</ItemDefinitionGroup>

<ItemDefinitionGroup Condition="'$(Platform)'=='x64'">
  <Link>
    <AdditionalLibraryDirectories>$(SolutionDir)lib\x64\$(Configuration);%(AdditionalLibraryDirectories)</AdditionalLibraryDirectories>
  </Link>
</ItemDefinitionGroup>

<ItemDefinitionGroup Condition="'$(Configuration)'=='Release' and '$(Platform)'=='x64'">
  <ClCompile>
    <IntrinsicFunctions>true</IntrinsicFunctions>
    <InlineFunctionExpansion>AnySuitable</InlineFunctionExpansion>
  </ClCompile>
</ItemDefinitionGroup>
```

六、典型场景
1) 统一输出目录
```xml
<OutDir>$(SolutionDir)bin\$(Platform)\$(Configuration)\</OutDir>
<IntDir>$(SolutionDir)obj\$(Platform)\$(Configuration)\</IntDir>
```

2) 复制生成物到分发目录（后生成事件）
```xml
<PostBuildEvent>
  <Command>
    xcopy "$(TargetPath)" "$(SolutionDir)dist\$(Platform)\$(Configuration)\" /Y /I
  </Command>
</PostBuildEvent>
```

3) 调试启动配置使用 $(TargetPath)
```xml
<PropertyGroup>
  <LocalDebuggerCommand>$(TargetPath)</LocalDebuggerCommand>
  <LocalDebuggerWorkingDirectory>$(TargetDir)</LocalDebuggerWorkingDirectory>
  <LocalDebuggerCommandArguments>--log "$(TargetDir)app.log"</LocalDebuggerCommandArguments>
</PropertyGroup>
```

4) 区分不同平台的包含/库目录
```xml
<ItemDefinitionGroup Condition="'$(Platform)'=='Win32'">
  <ClCompile>
    <AdditionalIncludeDirectories>$(SolutionDir)thirdparty\include\win32;%(AdditionalIncludeDirectories)</AdditionalIncludeDirectories>
  </ClCompile>
</ItemDefinitionGroup>
<ItemDefinitionGroup Condition="'$(Platform)'=='x64'">
  <ClCompile>
    <AdditionalIncludeDirectories>$(SolutionDir)thirdparty\include\x64;%(AdditionalIncludeDirectories)</AdditionalIncludeDirectories>
  </ClCompile>
</ItemDefinitionGroup>
```

七、易踩的坑与技巧
- 目录宏多带尾部 \，拼接路径时避免重复或缺失分隔符
- %(...) 是“项元数据”拼接同类条目，和 $(...)（属性）不同；常见于 AdditionalIncludeDirectories/AdditionalDependencies 末尾
- 属性覆盖有顺序：后导入/后定义覆盖先前值；Directory.Build.props 会自动参与合并
- 避免硬编码绝对路径；优先用 $(SolutionDir)/$(ProjectDir) 或自定义 $(ThirdPartyDir)
- 不确定时，先在属性页输入并打开“宏…”查看实时值逐步验证