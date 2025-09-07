# 模板与泛型编程

C++模板是一种强大的泛型编程工具，允许编写与类型无关的代码。

## 函数模板

### 基本函数模板
```cpp
#include <iostream>

// 简单的交换函数模板
template<typename T>
void swap(T& a, T& b) {
    T temp = a;
    a = b;
    b = temp;
}

// 使用示例
int main() {
    int x = 5, y = 10;
    std::cout << "Before swap: x=" << x << ", y=" << y << std::endl;
    swap(x, y);
    std::cout << "After swap: x=" << x << ", y=" << y << std::endl;
    
    double a = 3.14, b = 2.71;
    std::cout << "Before swap: a=" << a << ", b=" << b << std::endl;
    swap(a, b);
    std::cout << "After swap: a=" << a << ", b=" << b << std::endl;
    
    return 0;
}
```

### 多类型参数模板
```cpp
#include <iostream>

template<typename T, typename U>
auto add(T a, U b) -> decltype(a + b) {
    return a + b;
}

int main() {
    std::cout << add(5, 3.14) << std::endl;    // 8.14
    std::cout << add(2.5, 3) << std::endl;     // 5.5
    return 0;
}
```

### 模板特化
```cpp
#include <iostream>
#include <cstring>

// 通用模板
template<typename T>
T max(T a, T b) {
    return (a > b) ? a : b;
}

// 指针特化
template<typename T>
T* max(T* a, T* b) {
    return (*a > *b) ? a : b;
}

// 字符指针特化
template<>
const char* max(const char* a, const char* b) {
    return (std::strcmp(a, b) > 0) ? a : b;
}

int main() {
    std::cout << max(5, 10) << std::endl;              // 10
    std::cout << max(3.14, 2.71) << std::endl;         // 3.14
    
    int x = 5, y = 10;
    std::cout << *max(&x, &y) << std::endl;            // 10
    
    const char* s1 = "hello";
    const char* s2 = "world";
    std::cout << max(s1, s2) << std::endl;             // world
    
    return 0;
}
```

## 类模板

### 基本类模板
```cpp
#include <iostream>

template<typename T>
class Stack {
private:
    T* data;
    size_t capacity;
    size_t size;
    
public:
    Stack(size_t initialCapacity = 10) 
        : capacity(initialCapacity), size(0) {
        data = new T[capacity];
    }
    
    ~Stack() {
        delete[] data;
    }
    
    void push(const T& value) {
        if (size >= capacity) {
            capacity *= 2;
            T* newData = new T[capacity];
            for (size_t i = 0; i < size; ++i) {
                newData[i] = data[i];
            }
            delete[] data;
            data = newData;
        }
        data[size++] = value;
    }
    
    T pop() {
        if (size == 0) {
            throw std::out_of_range("Stack is empty");
        }
        return data[--size];
    }
    
    bool empty() const {
        return size == 0;
    }
    
    size_t getSize() const {
        return size;
    }
};

// 使用示例
int main() {
    Stack<int> intStack;
    intStack.push(1);
    intStack.push(2);
    intStack.push(3);
    
    while (!intStack.empty()) {
        std::cout << intStack.pop() << " ";
    }
    std::cout << std::endl;
    
    Stack<std::string> stringStack;
    stringStack.push("hello");
    stringStack.push("world");
    
    while (!stringStack.empty()) {
        std::cout << stringStack.pop() << " ";
    }
    std::cout << std::endl;
    
    return 0;
}
```

### 模板继承
```cpp
#include <iostream>

template<typename T>
class Container {
protected:
    T value;
    
public:
    Container(const T& val) : value(val) {}
    virtual ~Container() = default;
    
    virtual void display() const {
        std::cout << value << std::endl;
    }
};

template<typename T>
class NumberContainer : public Container<T> {
public:
    NumberContainer(const T& val) : Container<T>(val) {}
    
    void display() const override {
        std::cout << "Number: " << this->value << std::endl;
    }
    
    NumberContainer<T> operator+(const NumberContainer<T>& other) const {
        return NumberContainer<T>(this->value + other.value);
    }
};

int main() {
    NumberContainer<int> num1(5);
    NumberContainer<int> num2(10);
    NumberContainer<int> result = num1 + num2;
    
    num1.display();    // Number: 5
    num2.display();    // Number: 10
    result.display();  // Number: 15
    
    return 0;
}
```

## 可变参数模板

```cpp
#include <iostream>

// 基础情况
void print() {
    std::cout << std::endl;
}

// 递归情况
template<typename T, typename... Args>
void print(T first, Args... args) {
    std::cout << first << " ";
    print(args...);
}

// 使用折叠表达式 (C++17)
template<typename... Args>
void printFold(Args... args) {
    (std::cout << ... << args) << std::endl;
}

// 带分隔符的打印
template<typename... Args>
void printWithSeparator(Args... args) {
    ((std::cout << args << ", "), ...) << std::endl;
}

int main() {
    print(1, 2.5, "hello", 'a');          // 1 2.5 hello a 
    printFold(1, 2.5, "hello", 'a');      // 12.5helloa
    printWithSeparator(1, 2.5, "hello");  // 1, 2.5, hello,
    
    return 0;
}
```

## 模板元编程

### 编译时计算
```cpp
#include <iostream>

// 编译时阶乘计算
template<int N>
struct Factorial {
    static const int value = N * Factorial<N - 1>::value;
};

template<>
struct Factorial<0> {
    static const int value = 1;
};

// 编译时斐波那契数列
template<int N>
struct Fibonacci {
    static const int value = Fibonacci<N - 1>::value + Fibonacci<N - 2>::value;
};

template<>
struct Fibonacci<0> {
    static const int value = 0;
};

template<>
struct Fibonacci<1> {
    static const int value = 1;
};

int main() {
    std::cout << "Factorial of 5: " << Factorial<5>::value << std::endl;      // 120
    std::cout << "Fibonacci of 10: " << Fibonacci<10>::value << std::endl;     // 55
    
    // 编译时断言
    static_assert(Factorial<5>::value == 120, "Factorial error");
    static_assert(Fibonacci<10>::value == 55, "Fibonacci error");
    
    return 0;
}
```

### 类型特征
```cpp
#include <iostream>
#include <type_traits>

template<typename T>
void checkType() {
    if (std::is_integral<T>::value) {
        std::cout << "Integral type" << std::endl;
    } else if (std::is_floating_point<T>::value) {
        std::cout << "Floating point type" << std::endl;
    } else {
        std::cout << "Other type" << std::endl;
    }
}

// 自定义类型特征
template<typename T>
struct is_pointer {
    static const bool value = false;
};

template<typename T>
struct is_pointer<T*> {
    static const bool value = true;
};

int main() {
    checkType<int>();          // Integral type
    checkType<double>();       // Floating point type
    checkType<std::string>();  // Other type
    
    std::cout << "int is pointer: " << is_pointer<int>::value << std::endl;        // 0
    std::cout << "int* is pointer: " << is_pointer<int*>::value << std::endl;      // 1
    
    return 0;
}
```

## 概念和约束 (C++20)

```cpp
#include <iostream>
#include <concepts>

// 使用概念约束模板
template<typename T>
requires std::integral<T> || std::floating_point<T>
T square(T x) {
    return x * x;
}

// 简写语法
auto cube(std::integral auto x) {
    return x * x * x;
}

// 自定义概念
template<typename T>
concept Addable = requires(T a, T b) {
    { a + b } -> std::same_as<T>;
};

template<Addable T>
T add(T a, T b) {
    return a + b;
}

int main() {
    std::cout << square(5) << std::endl;      // 25
    std::cout << square(2.5) << std::endl;     // 6.25
    // std::cout << square("hello") << std::endl; // 编译错误
    
    std::cout << cube(3) << std::endl;        // 27
    // std::cout << cube(3.14) << std::endl;   // 编译错误
    
    std::cout << add(5, 10) << std::endl;     // 15
    std::cout << add(3.14, 2.71) << std::endl; // 5.85
    
    return 0;
}
```

## 模板最佳实践

### 1. 使用别名模板
```cpp
template<typename T>
using Vector = std::vector<T>;

template<typename Key, typename Value>
using Map = std::map<Key, Value>;

// 使用
Vector<int> numbers;
Map<std::string, int> wordCount;
```

### 2. 完美转发
```cpp
#include <utility>

template<typename T>
void process(T&& arg) {
    // 完美转发
    otherFunction(std::forward<T>(arg));
}
```

### 3. SFINAE (Substitution Failure Is Not An Error)
```cpp
#include <iostream>
#include <type_traits>

template<typename T, typename = std::enable_if_t<std::is_integral_v<T>>>
void processIntegral(T value) {
    std::cout << "Processing integral: " << value << std::endl;
}

template<typename T, typename = std::enable_if_t<std::is_floating_point_v<T>>>
void processFloating(T value) {
    std::cout << "Processing floating: " << value << std::endl;
}

int main() {
    processIntegral(5);        // OK
    processFloating(3.14);     // OK
    // processIntegral(3.14);  // 编译错误
    // processFloating(5);     // 编译错误
    
    return 0;
}
```

### 4. 可变参数模板技巧
```cpp
#include <iostream>

// 计算参数包大小
template<typename... Args>
constexpr size_t countArgs(Args... args) {
    return sizeof...(args);
}

// 构造对象并调用函数
template<typename T, typename... Args>
T* createAndProcess(Args&&... args) {
    T* obj = new T(std::forward<Args>(args)...);
    obj->process();
    return obj;
}

int main() {
    std::cout << countArgs(1, 2.5, "hello") << std::endl;  // 3
    return 0;
}
```

## 性能考虑

- 模板实例化会增加编译时间
- 代码膨胀问题（多个实例化版本）
- 内联优化通常有效
- 考虑使用显式实例化减少编译时间

模板是C++最强大的特性之一，合理使用可以写出高效、类型安全的通用代码。