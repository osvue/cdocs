# 异常处理

异常处理是 C++ 中处理运行时错误的重要机制，提供了一种结构化的错误处理方式。

## 基本异常处理

### throw 抛出异常
```cpp
#include <iostream>
#include <stdexcept>

double divide(double a, double b) {
    if (b == 0) {
        throw std::runtime_error("Division by zero");
    }
    return a / b;
}
```

### try-catch 捕获异常
```cpp
int main() {
    try {
        double result = divide(10, 0);
        std::cout << "Result: " << result << std::endl;
    } catch (const std::exception& e) {
        std::cerr << "Error: " << e.what() << std::endl;
    }
    
    return 0;
}
```

## 标准异常类

C++ 标准库提供了一系列异常类：

```cpp
#include <iostream>
#include <stdexcept>
#include <string>

void testExceptions() {
    try {
        // 逻辑错误
        throw std::logic_error("Logic error occurred");
        
    } catch (const std::logic_error& e) {
        std::cerr << "Logic error: " << e.what() << std::endl;
    }
    
    try {
        // 运行时错误
        throw std::runtime_error("Runtime error occurred");
        
    } catch (const std::runtime_error& e) {
        std::cerr << "Runtime error: " << e.what() << std::endl;
    }
}
```

## 自定义异常类

```cpp
#include <iostream>
#include <exception>
#include <string>

class MyException : public std::exception {
private:
    std::string message;
    
public:
    MyException(const std::string& msg) : message(msg) {}
    
    const char* what() const noexcept override {
        return message.c_str();
    }
};

void riskyFunction() {
    throw MyException("Something went wrong!");
}

int main() {
    try {
        riskyFunction();
    } catch (const MyException& e) {
        std::cerr << "Custom exception: " << e.what() << std::endl;
    }
    
    return 0;
}
```

## 多个 catch 块

```cpp
#include <iostream>
#include <stdexcept>

void processInput(int value) {
    if (value < 0) {
        throw std::out_of_range("Value cannot be negative");
    }
    if (value > 100) {
        throw std::overflow_error("Value too large");
    }
}

int main() {
    try {
        processInput(-5);
    } catch (const std::out_of_range& e) {
        std::cerr << "Out of range: " << e.what() << std::endl;
    } catch (const std::overflow_error& e) {
        std::cerr << "Overflow: " << e.what() << std::endl;
    } catch (const std::exception& e) {
        std::cerr << "General exception: " << e.what() << std::endl;
    }
    
    return 0;
}
```

## 异常规范 (C++11)

### noexcept 说明符
```cpp
// 保证不会抛出异常
void safeFunction() noexcept {
    // 不会抛出异常的操作
}

// 条件性 noexcept
template<typename T>
void swap(T& a, T& b) noexcept(noexcept(a.swap(b))) {
    a.swap(b);
}
```

## 资源管理与异常

### RAII 模式
```cpp
#include <iostream>
#include <memory>

class FileHandler {
private:
    FILE* file;
    
public:
    FileHandler(const char* filename) : file(fopen(filename, "r")) {
        if (!file) {
            throw std::runtime_error("Failed to open file");
        }
    }
    
    ~FileHandler() {
        if (file) {
            fclose(file);
        }
    }
    
    // 禁用拷贝
    FileHandler(const FileHandler&) = delete;
    FileHandler& operator=(const FileHandler&) = delete;
    
    void read() {
        // 读取文件操作
        throw std::runtime_error("Read error"); // 模拟错误
    }
};

int main() {
    try {
        FileHandler handler("test.txt");
        handler.read(); // 即使这里抛出异常，文件也会被正确关闭
    } catch (const std::exception& e) {
        std::cerr << "Exception: " << e.what() << std::endl;
    }
    
    return 0;
}
```

## 异常安全保证

### 基本保证
操作失败时，所有对象都处于有效状态。

### 强保证
操作要么完全成功，要么完全失败（事务性）。

### 无抛出保证
操作保证不会抛出异常。

```cpp
#include <vector>
#include <iostream>

class StrongGuaranteeExample {
private:
    std::vector<int> data;
    
public:
    // 强保证：要么全部插入成功，要么保持原状
    void addValues(const std::vector<int>& newValues) {
        std::vector<int> temp = data; // 先复制
        temp.insert(temp.end(), newValues.begin(), newValues.end());
        data = std::move(temp); // 原子性替换
    }
};
```

## 异常与构造函数

```cpp
#include <iostream>
#include <memory>

class Resource {
private:
    std::unique_ptr<int[]> data;
    
public:
    Resource(size_t size) {
        data = std::make_unique<int[]>(size);
        if (size > 1000) {
            throw std::bad_alloc(); // 构造函数中抛出异常
        }
    }
    
    // 如果构造函数抛出异常，析构函数不会被调用
    ~Resource() {
        std::cout << "Resource destroyed" << std::endl;
    }
};

int main() {
    try {
        Resource res(2000); // 会抛出异常
    } catch (const std::exception& e) {
        std::cerr << "Construction failed: " << e.what() << std::endl;
    }
    
    return 0;
}
```

## 最佳实践

### 1. 按引用捕获异常
```cpp
try {
    // ...
} catch (const std::exception& e) { // 按 const 引用捕获
    // 处理异常
}
```

### 2. 避免异常屏蔽
```cpp
try {
    // ...
} catch (...) {
    // 不要在这里忽略异常
    throw; // 重新抛出
}
```

### 3. 使用智能指针管理资源
```cpp
void processFile() {
    auto file = std::make_unique<FileHandler>("data.txt");
    // 即使抛出异常，文件也会被正确关闭
}
```

### 4. 避免在析构函数中抛出异常
```cpp
class SafeDestructor {
public:
    ~SafeDestructor() noexcept {
        try {
            // 清理操作
        } catch (...) {
            // 记录日志，但不要抛出
        }
    }
};
```

## 异常性能考虑

- 正常路径（无异常）几乎没有开销
- 抛出异常时开销较大（栈展开）
- 对于性能关键代码，考虑错误码替代方案

异常处理是现代 C++ 中重要的错误处理机制，正确使用可以提高代码的健壮性和可维护性。