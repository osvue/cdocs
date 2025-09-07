# 智能指针

智能指针是 C++11 引入的重要特性，用于自动管理动态分配的内存，防止内存泄漏。

## unique_ptr

`unique_ptr` 独占所有权，不能复制，只能移动。

```cpp
#include <memory>
#include <iostream>

class MyClass {
public:
    MyClass() { std::cout << "MyClass constructed\n"; }
    ~MyClass() { std::cout << "MyClass destroyed\n"; }
    void doSomething() { std::cout << "Doing something\n"; }
};

int main() {
    // 创建 unique_ptr
    std::unique_ptr<MyClass> ptr1 = std::make_unique<MyClass>();
    ptr1->doSomething();
    
    // 移动所有权
    std::unique_ptr<MyClass> ptr2 = std::move(ptr1);
    
    if (!ptr1) {
        std::cout << "ptr1 is now empty\n";
    }
    
    return 0;
}
```

## shared_ptr

`shared_ptr` 使用引用计数，多个指针可以共享同一个对象。

```cpp
#include <memory>
#include <iostream>

class Resource {
public:
    Resource() { std::cout << "Resource acquired\n"; }
    ~Resource() { std::cout << "Resource destroyed\n"; }
};

int main() {
    // 创建 shared_ptr
    std::shared_ptr<Resource> ptr1 = std::make_shared<Resource>();
    
    {
        // 共享所有权
        std::shared_ptr<Resource> ptr2 = ptr1;
        std::cout << "Use count: " << ptr1.use_count() << std::endl; // 2
    }
    
    std::cout << "Use count: " << ptr1.use_count() << std::endl; // 1
    
    return 0;
}
```

## weak_ptr

`weak_ptr` 用于解决 shared_ptr 的循环引用问题。

```cpp
#include <memory>
#include <iostream>

class Node {
public:
    std::shared_ptr<Node> next;
    std::weak_ptr<Node> prev; // 使用 weak_ptr 避免循环引用
    
    ~Node() { std::cout << "Node destroyed\n"; }
};

int main() {
    auto node1 = std::make_shared<Node>();
    auto node2 = std::make_shared<Node>();
    
    node1->next = node2;
    node2->prev = node1; // 使用 weak_ptr
    
    return 0;
}
```

## 智能指针的最佳实践

### 使用 make_shared/make_unique
```cpp
// 好：异常安全，更高效
auto ptr = std::make_shared<MyClass>();

// 不好：可能内存泄漏
std::shared_ptr<MyClass> ptr(new MyClass());
```

### 正确处理数组
```cpp
// C++17 之前需要自定义删除器
std::unique_ptr<int[]> arr(new int[10]);

// C++17 及以后
auto arr = std::make_unique<int[]>(10);
```

### 避免循环引用
```cpp
class A {
    std::shared_ptr<B> b_ptr;
};

class B {
    std::weak_ptr<A> a_ptr; // 使用 weak_ptr 打破循环
};
```

## 自定义删除器

```cpp
#include <memory>
#include <iostream>

void customDeleter(int* ptr) {
    std::cout << "Custom delete called\n";
    delete ptr;
}

int main() {
    // 使用函数指针作为删除器
    std::unique_ptr<int, void(*)(int*)> ptr1(new int(42), customDeleter);
    
    // 使用 lambda 表达式
    auto deleter = [](int* ptr) {
        std::cout << "Lambda deleter called\n";
        delete ptr;
    };
    
    std::unique_ptr<int, decltype(deleter)> ptr2(new int(100), deleter);
    
    return 0;
}
```

## 智能指针与多态

```cpp
#include <memory>
#include <iostream>

class Base {
public:
    virtual void print() { std::cout << "Base\n"; }
    virtual ~Base() = default;
};

class Derived : public Base {
public:
    void print() override { std::cout << "Derived\n"; }
};

int main() {
    std::unique_ptr<Base> ptr = std::make_unique<Derived>();
    ptr->print(); // 输出: Derived
    
    return 0;
}
```

## 性能考虑

- `unique_ptr` 几乎没有开销，和裸指针相当
- `shared_ptr` 有引用计数的开销
- `make_shared` 比直接 new 更高效（单次内存分配）

## 常见错误

### 不要混用智能指针和裸指针
```cpp
// 错误：可能导致双重删除
MyClass* rawPtr = new MyClass();
std::shared_ptr<MyClass> ptr1(rawPtr);
std::shared_ptr<MyClass> ptr2(rawPtr); // 危险！
```

### 不要返回智能指针的裸指针
```cpp
// 错误：可能造成悬空指针
MyClass* getRawPtr() {
    auto ptr = std::make_shared<MyClass>();
    return ptr.get(); // 危险！
}
```

智能指针是现代 C++ 内存管理的核心工具，正确使用可以显著减少内存泄漏和悬空指针的问题。