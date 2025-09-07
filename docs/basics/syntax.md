# C++ 语法基础

C++ 是一种静态类型的编译型语言，具有丰富的语法特性。本章将介绍 C++ 的基本语法规则。

## 程序结构

### 基本程序框架

```cpp
#include <iostream>  // 预处理指令

using namespace std; // 命名空间声明 (可选)

int main() {         // 主函数
    cout << "Hello World!" << endl;
    return 0;        // 返回值
}
```

### 预处理指令

```cpp
#include <iostream>    // 包含标准库头文件
#include "myheader.h"  // 包含用户定义头文件
#define PI 3.14159     // 宏定义
#ifdef DEBUG           // 条件编译
    // 调试代码
#endif
```

## 注释

### 单行注释
```cpp
int x = 10;  // 这是单行注释
```

### 多行注释
```cpp
/*
 * 这是多行注释
 * 可以跨越多行
 */
int y = 20;
```

### 文档注释 (Doxygen 风格)
```cpp
/**
 * @brief 计算两个数的和
 * @param a 第一个数
 * @param b 第二个数
 * @return 两数之和
 */
int add(int a, int b) {
    return a + b;
}
```

## 标识符和关键字

### 标识符命名规则

```cpp
// 有效的标识符
int age;
int _count;
int student_name;
int MAX_SIZE;
int value2;

// 无效的标识符
// int 2value;    // 不能以数字开头
// int class;     // 不能使用关键字
// int my-var;    // 不能包含连字符
```

### C++ 关键字

```cpp
// 基本关键字
auto, bool, break, case, catch, char, class, const, continue,
default, delete, do, double, else, enum, explicit, extern,
false, float, for, friend, goto, if, inline, int, long,
mutable, namespace, new, operator, private, protected, public,
register, return, short, signed, sizeof, static, struct,
switch, template, this, throw, true, try, typedef, typename,
union, unsigned, virtual, void, volatile, while

// C++11 新增
alignas, alignof, char16_t, char32_t, constexpr, decltype,
noexcept, nullptr, static_assert, thread_local

// C++20 新增
concept, requires, co_await, co_return, co_yield
```

## 变量声明和初始化

### 基本声明
```cpp
int age;              // 声明但未初始化
int count = 0;        // 声明并初始化
int x, y, z;          // 同时声明多个变量
int a = 1, b = 2;     // 同时声明并初始化多个变量
```

### 现代 C++ 初始化方式

```cpp
// 直接初始化
int x(10);

// 列表初始化 (C++11)
int y{20};
int z = {30};

// auto 关键字 (C++11)
auto number = 42;        // 推导为 int
auto pi = 3.14159;       // 推导为 double
auto name = "Alice";     // 推导为 const char*

// 统一初始化
struct Point {
    int x, y;
};
Point p{10, 20};         // 结构体初始化
```

## 作用域和生命周期

### 全局作用域
```cpp
int global_var = 100;    // 全局变量

int main() {
    cout << global_var << endl;  // 可以访问全局变量
    return 0;
}
```

### 局部作用域
```cpp
int main() {
    int local_var = 50;  // 局部变量
    
    {
        int block_var = 25;  // 块作用域变量
        cout << local_var << endl;   // 可以访问外层变量
        cout << block_var << endl;   // 可以访问当前块变量
    }
    
    // cout << block_var << endl;  // 错误！block_var 已超出作用域
    
    return 0;
}
```

### 静态变量
```cpp
void counter() {
    static int count = 0;  // 静态局部变量
    count++;
    cout << "Count: " << count << endl;
}

int main() {
    counter();  // 输出: Count: 1
    counter();  // 输出: Count: 2
    counter();  // 输出: Count: 3
    return 0;
}
```

## 常量

### const 关键字
```cpp
const int MAX_SIZE = 100;        // 常量
const double PI = 3.14159;       // 常量

// 常量指针
const int* ptr1;                 // 指向常量的指针
int* const ptr2 = &variable;     // 常量指针
const int* const ptr3 = &variable; // 指向常量的常量指针
```

### constexpr 关键字 (C++11)
```cpp
constexpr int square(int x) {
    return x * x;
}

constexpr int size = 10;
constexpr int area = square(5);  // 编译时计算
```

## 运算符

### 算术运算符
```cpp
int a = 10, b = 3;

int sum = a + b;        // 加法: 13
int diff = a - b;       // 减法: 7
int product = a * b;    // 乘法: 30
int quotient = a / b;   // 除法: 3 (整数除法)
int remainder = a % b;  // 取模: 1

// 自增自减
int x = 5;
int y = ++x;  // 前缀自增: x=6, y=6
int z = x++;  // 后缀自增: x=7, z=6
```

### 比较运算符
```cpp
int a = 10, b = 20;

bool equal = (a == b);      // false
bool not_equal = (a != b);  // true
bool less = (a < b);        // true
bool greater = (a > b);     // false
bool less_eq = (a <= b);    // true
bool greater_eq = (a >= b); // false
```

### 逻辑运算符
```cpp
bool p = true, q = false;

bool and_result = p && q;   // 逻辑与: false
bool or_result = p || q;    // 逻辑或: true
bool not_result = !p;       // 逻辑非: false
```

### 位运算符
```cpp
int a = 12;  // 二进制: 1100
int b = 10;  // 二进制: 1010

int and_op = a & b;   // 按位与: 8 (1000)
int or_op = a | b;    // 按位或: 14 (1110)
int xor_op = a ^ b;   // 按位异或: 6 (0110)
int not_op = ~a;      // 按位取反
int left_shift = a << 2;  // 左移: 48 (110000)
int right_shift = a >> 2; // 右移: 3 (0011)
```

## 输入输出

### 基本输出
```cpp
#include <iostream>
using namespace std;

int main() {
    cout << "Hello World!" << endl;
    cout << "Number: " << 42 << endl;
    cout << "Pi: " << 3.14159 << endl;
    
    // 链式输出
    cout << "Name: " << "Alice" << ", Age: " << 25 << endl;
    
    return 0;
}
```

### 基本输入
```cpp
#include <iostream>
using namespace std;

int main() {
    int age;
    string name;
    
    cout << "Enter your name: ";
    cin >> name;
    
    cout << "Enter your age: ";
    cin >> age;
    
    cout << "Hello " << name << ", you are " << age << " years old." << endl;
    
    return 0;
}
```

### 格式化输出
```cpp
#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    double pi = 3.14159265359;
    
    cout << fixed << setprecision(2) << pi << endl;  // 3.14
    cout << scientific << pi << endl;                // 3.14e+00
    cout << setw(10) << "Hello" << endl;            // 右对齐，宽度10
    cout << left << setw(10) << "Hello" << endl;    // 左对齐，宽度10
    
    return 0;
}
```

## 类型转换

### 隐式转换
```cpp
int i = 42;
double d = i;        // int 自动转换为 double
char c = 65;         // int 转换为 char ('A')
```

### 显式转换 (C 风格)
```cpp
double d = 3.14;
int i = (int)d;      // 强制转换为 int
```

### C++ 风格转换
```cpp
double d = 3.14;

// 静态转换
int i = static_cast<int>(d);

// 常量转换
const int* cp = &i;
int* p = const_cast<int*>(cp);

// 动态转换 (用于多态)
// Base* bp = new Derived();
// Derived* dp = dynamic_cast<Derived*>(bp);

// 重新解释转换 (危险，谨慎使用)
// int* ip = reinterpret_cast<int*>(&d);
```

## 编程风格建议

### 命名约定
```cpp
// 变量和函数：小写字母，下划线分隔
int student_count;
void calculate_average();

// 常量：全大写，下划线分隔
const int MAX_BUFFER_SIZE = 1024;

// 类名：帕斯卡命名法
class StudentManager;

// 宏：全大写
#define DEBUG_MODE 1
```

### 代码格式
```cpp
// 良好的代码格式
if (condition) {
    // 代码块
    statement1;
    statement2;
} else {
    // 另一个代码块
    statement3;
}

// 函数定义
int calculate_sum(int a, int b) {
    return a + b;
}
```

## 练习题

1. **基础语法练习**：编写一个程序，声明不同类型的变量并输出它们的值。

2. **运算符练习**：编写一个程序，演示所有算术运算符的使用。

3. **输入输出练习**：编写一个程序，从用户输入两个数字，计算并输出它们的和、差、积、商。

```cpp
// 练习答案示例
#include <iostream>
using namespace std;

int main() {
    // 练习1: 变量声明
    int age = 25;
    double height = 175.5;
    char grade = 'A';
    bool is_student = true;
    
    cout << "Age: " << age << endl;
    cout << "Height: " << height << endl;
    cout << "Grade: " << grade << endl;
    cout << "Is student: " << is_student << endl;
    
    // 练习3: 计算器
    double num1, num2;
    cout << "Enter two numbers: ";
    cin >> num1 >> num2;
    
    cout << "Sum: " << num1 + num2 << endl;
    cout << "Difference: " << num1 - num2 << endl;
    cout << "Product: " << num1 * num2 << endl;
    cout << "Quotient: " << num1 / num2 << endl;
    
    return 0;
}
```

## 下一步

掌握了基本语法后，让我们学习 [C++ 数据类型](./data-types)。