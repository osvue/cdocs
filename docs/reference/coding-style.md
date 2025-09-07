# C++ 编码规范

良好的编码规范能提高代码的可读性、可维护性和团队协作效率。本文档基于 Google C++ Style Guide 和现代 C++ 最佳实践。

## 命名约定

### 文件命名

```cpp
// 头文件使用 .h 或 .hpp 扩展名
my_class.h
string_util.hpp

// 源文件使用 .cpp 或 .cc 扩展名
my_class.cpp
string_util.cc

// 模板实现文件使用 .tpp 或 .inl
my_template.tpp
inline_functions.inl
```

### 类型命名

```cpp
// 类名使用 PascalCase (每个单词首字母大写)
class StudentManager {
public:
    // 嵌套类型也使用 PascalCase
    enum class Status {
        ACTIVE,
        INACTIVE,
        PENDING
    };
    
    using StudentId = int;
    using StudentList = std::vector<Student>;
};

// 结构体命名同类
struct Point3D {
    double x, y, z;
};

// 模板参数使用 PascalCase
template<typename ElementType, size_t MaxSize>
class FixedArray {
    // ...
};

// 类型别名使用 PascalCase
using StringMap = std::unordered_map<std::string, std::string>;
using ProcessCallback = std::function<void(int)>;
```

### 变量命名

```cpp
class MyClass {
private:
    // 成员变量使用下划线后缀
    int member_variable_;
    std::string name_;
    
    // 静态成员变量使用 s_ 前缀
    static int s_instance_count_;
    
public:
    void SomeFunction() {
        // 局部变量使用 snake_case
        int local_variable = 42;
        std::string user_name = "Alice";
        
        // 临时变量可以使用简短名称
        for (int i = 0; i < 10; ++i) {
            // ...
        }
        
        // 迭代器使用有意义的名称
        for (auto it = container.begin(); it != container.end(); ++it) {
            // 或者使用范围 for 循环
        }
        
        for (const auto& student : students) {
            // ...
        }
    }
};

// 全局变量使用 g_ 前缀 (尽量避免)
int g_global_counter = 0;

// 常量使用 k 前缀 + PascalCase
const int kMaxBufferSize = 1024;
const std::string kDefaultName = "Unknown";

// 或者使用全大写 + 下划线 (传统风格)
const int MAX_RETRY_COUNT = 3;
```

### 函数命名

```cpp
class Calculator {
public:
    // 公共方法使用 PascalCase
    double CalculateArea(double radius);
    void SetValue(int value);
    int GetValue() const;
    
    // 布尔函数使用 Is/Has/Can 前缀
    bool IsValid() const;
    bool HasData() const;
    bool CanProcess() const;
    
private:
    // 私有方法可以使用 snake_case
    void initialize_internal_state();
    bool validate_input(int input);
};

// 自由函数使用 snake_case 或 PascalCase
void ProcessData(const std::vector<int>& data);
std::string format_string(const std::string& format, ...);

// 模板函数
template<typename T>
void SwapValues(T& a, T& b) {
    std::swap(a, b);
}
```

### 宏命名

```cpp
// 宏使用全大写 + 下划线
#define MAX_PATH_LENGTH 260
#define DECLARE_GETTER_SETTER(type, name) \
    type Get##name() const { return name##_; } \
    void Set##name(const type& value) { name##_ = value; }

// 包含保护宏
#ifndef PROJECT_INCLUDE_MYHEADER_H_
#define PROJECT_INCLUDE_MYHEADER_H_
// ...
#endif  // PROJECT_INCLUDE_MYHEADER_H_

// 或者使用 #pragma once (推荐)
#pragma once
```

## 格式化规范

### 缩进和空格

```cpp
// 使用 2 或 4 个空格缩进，不使用 Tab
class MyClass {
public:  // 访问修饰符不缩进或缩进 1 个空格
    MyClass();
    ~MyClass();
    
    void DoSomething() {
        if (condition) {
            // 代码块缩进
            ProcessData();
        }
    }
    
private:
    int value_;
};

// 函数参数对齐
void LongFunctionName(int first_parameter,
                      int second_parameter,
                      const std::string& third_parameter);

// 或者每个参数一行
void AnotherLongFunction(
    int first_parameter,
    int second_parameter,
    const std::string& third_parameter);
```

### 大括号风格

```cpp
// 推荐：大括号不换行 (K&R 风格)
class MyClass {
public:
    void Function() {
        if (condition) {
            DoSomething();
        } else {
            DoSomethingElse();
        }
        
        for (int i = 0; i < count; ++i) {
            Process(i);
        }
    }
};

// 可选：大括号换行 (Allman 风格)
class MyClass
{
public:
    void Function()
    {
        if (condition)
        {
            DoSomething();
        }
        else
        {
            DoSomethingElse();
        }
    }
};

// 单行语句可以省略大括号，但不推荐
if (simple_condition)
    DoSimpleThing();

// 推荐始终使用大括号
if (simple_condition) {
    DoSimpleThing();
}
```

### 行长度和换行

```cpp
// 行长度限制在 80-120 字符
// 长表达式换行
if (very_long_condition_that_exceeds_line_limit &&
    another_condition &&
    third_condition) {
    DoSomething();
}

// 函数调用换行
SomeFunctionWithManyParameters(
    first_parameter,
    second_parameter,
    third_parameter);

// 初始化列表换行
MyClass::MyClass(int param1, const std::string& param2)
    : member1_(param1),
      member2_(param2),
      member3_(CalculateValue()) {
    // 构造函数体
}

// 长字符串换行
const std::string kLongMessage = 
    "This is a very long message that needs to be "
    "split across multiple lines for better readability.";
```

## 注释规范

### 文件头注释

```cpp
/**
 * @file student_manager.h
 * @brief 学生管理系统核心类定义
 * @author Your Name
 * @date 2024-01-15
 * @version 1.0
 * 
 * 详细描述文件的功能和用途
 */

#pragma once

#include <vector>
#include <string>
```

### 类注释

```cpp
/**
 * @brief 学生信息管理类
 * 
 * 提供学生信息的增删改查功能，支持按多种条件搜索学生。
 * 所有学生数据存储在内存中，支持导入导出到文件。
 * 
 * @example
 * ```cpp
 * StudentManager manager;
 * manager.AddStudent("Alice", 20, "Computer Science");
 * auto student = manager.FindStudentByName("Alice");
 * ```
 */
class StudentManager {
public:
    /**
     * @brief 构造函数
     * @param initial_capacity 初始容量，默认为 100
     */
    explicit StudentManager(size_t initial_capacity = 100);
    
    /**
     * @brief 添加学生
     * @param name 学生姓名，不能为空
     * @param age 学生年龄，必须在 [16, 100] 范围内
     * @param major 专业名称
     * @return 成功返回学生ID，失败返回 -1
     * @throws std::invalid_argument 当参数无效时抛出
     */
    int AddStudent(const std::string& name, int age, const std::string& major);
    
private:
    std::vector<Student> students_;  ///< 学生列表
    size_t next_id_;                 ///< 下一个可用ID
};
```

### 函数注释

```cpp
/**
 * @brief 计算两点之间的距离
 * 
 * 使用欧几里得距离公式计算二维平面上两点之间的直线距离。
 * 
 * @param p1 第一个点
 * @param p2 第二个点
 * @return 两点之间的距离
 * 
 * @note 返回值总是非负数
 * @warning 当坐标值过大时可能发生溢出
 * 
 * @see Point, CalculateManhattanDistance
 */
double CalculateDistance(const Point& p1, const Point& p2) {
    double dx = p1.x - p2.x;
    double dy = p1.y - p2.y;
    return std::sqrt(dx * dx + dy * dy);
}
```

### 行内注释

```cpp
void ProcessData() {
    // TODO: 优化算法性能
    // FIXME: 修复边界条件处理
    // NOTE: 这里使用了特殊的算法
    
    int count = GetDataCount();  // 获取数据总数
    
    // 复杂逻辑需要详细解释
    // 这里实现了快速排序算法的分区操作
    // 选择最后一个元素作为基准值
    int pivot = data[count - 1];
    
    for (int i = 0; i < count; ++i) {
        // 处理每个元素...
    }
}
```

## 现代 C++ 最佳实践

### 使用现代 C++ 特性

```cpp
// 使用 auto 进行类型推导
auto students = GetAllStudents();  // 而不是 std::vector<Student> students = ...

// 使用范围 for 循环
for (const auto& student : students) {
    ProcessStudent(student);
}

// 使用 nullptr 而不是 NULL
Student* FindStudent(int id) {
    // ...
    return nullptr;  // 而不是 return NULL;
}

// 使用 override 和 final
class DerivedClass : public BaseClass {
public:
    void VirtualFunction() override;  // 明确标记重写
    void AnotherFunction() final;     // 禁止进一步重写
};

// 使用 constexpr
constexpr int CalculateFactorial(int n) {
    return (n <= 1) ? 1 : n * CalculateFactorial(n - 1);
}

// 使用 noexcept
void NoThrowFunction() noexcept {
    // 保证不抛出异常的函数
}
```

### 智能指针使用

```cpp
#include <memory>

class ResourceManager {
public:
    // 使用 unique_ptr 管理独占资源
    std::unique_ptr<Resource> CreateResource() {
        return std::make_unique<Resource>();
    }
    
    // 使用 shared_ptr 管理共享资源
    std::shared_ptr<SharedResource> GetSharedResource() {
        if (!shared_resource_) {
            shared_resource_ = std::make_shared<SharedResource>();
        }
        return shared_resource_;
    }
    
private:
    std::shared_ptr<SharedResource> shared_resource_;
};

// 避免使用裸指针进行内存管理
// 错误示例：
// Resource* resource = new Resource();  // 容易忘记 delete
// 正确示例：
auto resource = std::make_unique<Resource>();  // 自动管理内存
```

### 移动语义

```cpp
class MyClass {
public:
    // 移动构造函数
    MyClass(MyClass&& other) noexcept
        : data_(std::move(other.data_)),
          size_(other.size_) {
        other.size_ = 0;
    }
    
    // 移动赋值运算符
    MyClass& operator=(MyClass&& other) noexcept {
        if (this != &other) {
            data_ = std::move(other.data_);
            size_ = other.size_;
            other.size_ = 0;
        }
        return *this;
    }
    
    // 使用移动语义优化函数参数
    void SetData(std::vector<int> data) {  // 按值传递，支持移动
        data_ = std::move(data);
    }
    
private:
    std::vector<int> data_;
    size_t size_;
};
```

## 错误处理

### 异常使用规范

```cpp
// 自定义异常类
class StudentNotFoundException : public std::runtime_error {
public:
    explicit StudentNotFoundException(int student_id)
        : std::runtime_error("Student not found: " + std::to_string(student_id)),
          student_id_(student_id) {}
    
    int GetStudentId() const noexcept { return student_id_; }
    
private:
    int student_id_;
};

// 异常安全的函数
class StudentManager {
public:
    void AddStudent(const Student& student) {
        // 强异常安全保证：要么成功，要么保持原状
        auto new_students = students_;  // 拷贝当前状态
        new_students.push_back(student);  // 可能抛出异常
        
        // 只有在成功时才更新状态
        students_ = std::move(new_students);
    }
    
    Student& GetStudent(int id) {
        auto it = std::find_if(students_.begin(), students_.end(),
                              [id](const Student& s) { return s.GetId() == id; });
        
        if (it == students_.end()) {
            throw StudentNotFoundException(id);
        }
        
        return *it;
    }
};
```

### 错误码 vs 异常

```cpp
// 使用 std::optional 处理可能失败的操作 (C++17)
std::optional<Student> FindStudent(int id) noexcept {
    auto it = std::find_if(students_.begin(), students_.end(),
                          [id](const Student& s) { return s.GetId() == id; });
    
    if (it != students_.end()) {
        return *it;
    }
    
    return std::nullopt;  // 表示未找到
}

// 使用方式
if (auto student = manager.FindStudent(123)) {
    ProcessStudent(*student);
} else {
    HandleStudentNotFound();
}

// 使用 std::expected (C++23) 或自定义 Result 类型
template<typename T, typename E>
class Result {
    // 实现类似 Rust 的 Result 类型
};
```

## 性能优化指南

### 避免不必要的拷贝

```cpp
// 传递大对象时使用 const 引用
void ProcessLargeObject(const LargeObject& obj);  // 好
void ProcessLargeObject(LargeObject obj);         // 避免，会拷贝

// 返回大对象时利用 RVO/NRVO
LargeObject CreateLargeObject() {
    LargeObject obj;
    // 初始化 obj
    return obj;  // 编译器会优化掉拷贝
}

// 使用 emplace 而不是 push_back
std::vector<Student> students;
students.emplace_back("Alice", 20, "CS");  // 就地构造
// 而不是：
// students.push_back(Student("Alice", 20, "CS"));  // 构造 + 移动
```

### 内存管理优化

```cpp
class OptimizedContainer {
public:
    // 预留容量避免频繁重新分配
    void AddManyItems(const std::vector<Item>& items) {
        container_.reserve(container_.size() + items.size());
        
        for (const auto& item : items) {
            container_.push_back(item);
        }
    }
    
    // 使用对象池避免频繁分配
    Item* GetItem() {
        if (pool_.empty()) {
            return new Item();
        }
        
        Item* item = pool_.back();
        pool_.pop_back();
        return item;
    }
    
    void ReturnItem(Item* item) {
        item->Reset();
        pool_.push_back(item);
    }
    
private:
    std::vector<Item> container_;
    std::vector<Item*> pool_;
};
```

## 代码组织

### 头文件组织

```cpp
// my_class.h
#pragma once

// 1. 系统头文件
#include <vector>
#include <string>
#include <memory>

// 2. 第三方库头文件
#include <boost/algorithm/string.hpp>

// 3. 项目内部头文件
#include "base_class.h"
#include "utility.h"

// 4. 前向声明
class AnotherClass;
struct SomeStruct;

// 5. 类定义
class MyClass {
    // ...
};

// 6. 内联函数实现 (简单的)
inline int MyClass::GetSimpleValue() const {
    return simple_value_;
}
```

### 源文件组织

```cpp
// my_class.cpp

// 1. 对应头文件
#include "my_class.h"

// 2. 系统头文件
#include <algorithm>
#include <iostream>

// 3. 第三方库头文件
#include <gtest/gtest.h>

// 4. 项目内部头文件
#include "helper.h"

// 5. 匿名命名空间 (内部链接)
namespace {
    const int kInternalConstant = 42;
    
    void InternalHelperFunction() {
        // ...
    }
}

// 6. 类成员函数实现
MyClass::MyClass() {
    // ...
}

void MyClass::PublicMethod() {
    // ...
}
```

遵循这些编码规范能让你的 C++ 代码更加专业、可读和可维护！