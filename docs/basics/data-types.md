# 数据类型

C++ 提供了丰富的数据类型来满足不同的编程需求。理解数据类型是掌握 C++ 的基础。

## 基本数据类型

### 整数类型

```cpp
#include <iostream>
#include <climits>  // 包含整数限制常量
using namespace std;

int main() {
    // 基本整数类型
    short s = 32767;
    int i = 2147483647;
    long l = 2147483647L;
    long long ll = 9223372036854775807LL;
    
    // 无符号整数类型
    unsigned short us = 65535;
    unsigned int ui = 4294967295U;
    unsigned long ul = 4294967295UL;
    unsigned long long ull = 18446744073709551615ULL;
    
    // 输出类型大小
    cout << "short: " << sizeof(short) << " bytes" << endl;
    cout << "int: " << sizeof(int) << " bytes" << endl;
    cout << "long: " << sizeof(long) << " bytes" << endl;
    cout << "long long: " << sizeof(long long) << " bytes" << endl;
    
    // 输出取值范围
    cout << "int range: " << INT_MIN << " to " << INT_MAX << endl;
    cout << "unsigned int max: " << UINT_MAX << endl;
    
    return 0;
}
```

### 浮点类型

```cpp
#include <iostream>
#include <cfloat>   // 包含浮点限制常量
#include <iomanip>
using namespace std;

int main() {
    float f = 3.14159f;          // 单精度浮点数
    double d = 3.141592653589793; // 双精度浮点数
    long double ld = 3.141592653589793238L; // 扩展精度浮点数
    
    cout << fixed << setprecision(15);
    cout << "float: " << f << endl;
    cout << "double: " << d << endl;
    cout << "long double: " << ld << endl;
    
    // 输出类型大小和精度
    cout << "\nSizes:" << endl;
    cout << "float: " << sizeof(float) << " bytes" << endl;
    cout << "double: " << sizeof(double) << " bytes" << endl;
    cout << "long double: " << sizeof(long double) << " bytes" << endl;
    
    cout << "\nPrecision:" << endl;
    cout << "float digits: " << FLT_DIG << endl;
    cout << "double digits: " << DBL_DIG << endl;
    cout << "long double digits: " << LDBL_DIG << endl;
    
    return 0;
}
```

### 字符类型

```cpp
#include <iostream>
using namespace std;

int main() {
    char c = 'A';                    // 基本字符类型
    signed char sc = -128;           // 有符号字符
    unsigned char uc = 255;          // 无符号字符
    
    // C++11 新增字符类型
    char16_t c16 = u'中';            // UTF-16 字符
    char32_t c32 = U'🚀';           // UTF-32 字符
    wchar_t wc = L'W';              // 宽字符
    
    cout << "char: " << c << " (ASCII: " << (int)c << ")" << endl;
    cout << "signed char: " << (int)sc << endl;
    cout << "unsigned char: " << (int)uc << endl;
    cout << "wchar_t: " << wc << endl;
    
    // 字符大小
    cout << "\nSizes:" << endl;
    cout << "char: " << sizeof(char) << " byte" << endl;
    cout << "char16_t: " << sizeof(char16_t) << " bytes" << endl;
    cout << "char32_t: " << sizeof(char32_t) << " bytes" << endl;
    cout << "wchar_t: " << sizeof(wchar_t) << " bytes" << endl;
    
    return 0;
}
```

### 布尔类型

```cpp
#include <iostream>
using namespace std;

int main() {
    bool flag1 = true;
    bool flag2 = false;
    bool flag3 = 1;      // 非零值转换为 true
    bool flag4 = 0;      // 零值转换为 false
    
    cout << "flag1: " << flag1 << endl;           // 输出 1
    cout << "flag2: " << flag2 << endl;           // 输出 0
    cout << "flag3: " << flag3 << endl;           // 输出 1
    cout << "flag4: " << flag4 << endl;           // 输出 0
    
    // 使用 boolalpha 输出 true/false
    cout << boolalpha;
    cout << "flag1: " << flag1 << endl;           // 输出 true
    cout << "flag2: " << flag2 << endl;           // 输出 false
    
    cout << "bool size: " << sizeof(bool) << " byte" << endl;
    
    return 0;
}
```

## 复合数据类型

### 数组

```cpp
#include <iostream>
using namespace std;

int main() {
    // 一维数组
    int numbers[5] = {1, 2, 3, 4, 5};
    int scores[] = {85, 92, 78, 96, 88};  // 自动推导大小
    
    // 二维数组
    int matrix[3][4] = {
        {1, 2, 3, 4},
        {5, 6, 7, 8},
        {9, 10, 11, 12}
    };
    
    // 字符数组
    char name[] = "Alice";
    char greeting[20] = "Hello World";
    
    // 输出数组元素
    cout << "Numbers: ";
    for (int i = 0; i < 5; i++) {
        cout << numbers[i] << " ";
    }
    cout << endl;
    
    // 使用范围 for 循环 (C++11)
    cout << "Scores: ";
    for (const auto& score : scores) {
        cout << score << " ";
    }
    cout << endl;
    
    // 输出二维数组
    cout << "Matrix:" << endl;
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 4; j++) {
            cout << matrix[i][j] << " ";
        }
        cout << endl;
    }
    
    cout << "Name: " << name << endl;
    cout << "Greeting: " << greeting << endl;
    
    return 0;
}
```

### 指针

```cpp
#include <iostream>
using namespace std;

int main() {
    int value = 42;
    int* ptr = &value;        // 指向 int 的指针
    int** ptr_to_ptr = &ptr;  // 指向指针的指针
    
    cout << "Value: " << value << endl;
    cout << "Address of value: " << &value << endl;
    cout << "Pointer value: " << ptr << endl;
    cout << "Dereferenced pointer: " << *ptr << endl;
    cout << "Address of pointer: " << &ptr << endl;
    cout << "Pointer to pointer: " << ptr_to_ptr << endl;
    cout << "Double dereferenced: " << **ptr_to_ptr << endl;
    
    // 空指针
    int* null_ptr = nullptr;  // C++11 推荐方式
    int* old_null = NULL;     // 传统方式
    
    if (null_ptr == nullptr) {
        cout << "null_ptr is null" << endl;
    }
    
    // 指针算术
    int arr[] = {10, 20, 30, 40, 50};
    int* arr_ptr = arr;
    
    cout << "Array elements using pointer arithmetic:" << endl;
    for (int i = 0; i < 5; i++) {
        cout << "arr[" << i << "] = " << *(arr_ptr + i) << endl;
    }
    
    return 0;
}
```

### 引用

```cpp
#include <iostream>
using namespace std;

int main() {
    int original = 100;
    int& ref = original;      // 引用必须在声明时初始化
    
    cout << "Original: " << original << endl;
    cout << "Reference: " << ref << endl;
    cout << "Address of original: " << &original << endl;
    cout << "Address of reference: " << &ref << endl;
    
    // 修改引用会影响原变量
    ref = 200;
    cout << "After modifying reference:" << endl;
    cout << "Original: " << original << endl;
    cout << "Reference: " << ref << endl;
    
    // 引用作为函数参数
    auto swap_values = [](int& a, int& b) {
        int temp = a;
        a = b;
        b = temp;
    };
    
    int x = 10, y = 20;
    cout << "Before swap: x=" << x << ", y=" << y << endl;
    swap_values(x, y);
    cout << "After swap: x=" << x << ", y=" << y << endl;
    
    return 0;
}
```

## 用户定义类型

### 结构体

```cpp
#include <iostream>
#include <string>
using namespace std;

// 简单结构体
struct Point {
    int x;
    int y;
};

// 带构造函数的结构体
struct Student {
    string name;
    int age;
    double gpa;
    
    // 构造函数
    Student(const string& n, int a, double g) 
        : name(n), age(a), gpa(g) {}
    
    // 成员函数
    void display() const {
        cout << "Name: " << name << ", Age: " << age << ", GPA: " << gpa << endl;
    }
};

int main() {
    // 创建和使用结构体
    Point p1 = {10, 20};
    Point p2{30, 40};  // C++11 列表初始化
    
    cout << "Point 1: (" << p1.x << ", " << p1.y << ")" << endl;
    cout << "Point 2: (" << p2.x << ", " << p2.y << ")" << endl;
    
    // 使用带构造函数的结构体
    Student s1("Alice", 20, 3.8);
    Student s2{"Bob", 21, 3.6};
    
    s1.display();
    s2.display();
    
    return 0;
}
```

### 枚举

```cpp
#include <iostream>
using namespace std;

// 传统枚举
enum Color {
    RED,
    GREEN,
    BLUE
};

// 强类型枚举 (C++11)
enum class Status {
    PENDING,
    APPROVED,
    REJECTED
};

// 指定底层类型的枚举
enum class Priority : char {
    LOW = 'L',
    MEDIUM = 'M',
    HIGH = 'H'
};

int main() {
    // 传统枚举使用
    Color favorite_color = RED;
    cout << "Favorite color: " << favorite_color << endl;  // 输出 0
    
    // 强类型枚举使用
    Status order_status = Status::PENDING;
    
    if (order_status == Status::PENDING) {
        cout << "Order is pending" << endl;
    }
    
    // 指定类型的枚举
    Priority task_priority = Priority::HIGH;
    cout << "Task priority: " << static_cast<char>(task_priority) << endl;  // 输出 H
    
    // 枚举大小
    cout << "Color enum size: " << sizeof(Color) << " bytes" << endl;
    cout << "Status enum size: " << sizeof(Status) << " bytes" << endl;
    cout << "Priority enum size: " << sizeof(Priority) << " bytes" << endl;
    
    return 0;
}
```

### 联合体

```cpp
#include <iostream>
using namespace std;

// 传统联合体
union Data {
    int i;
    float f;
    char c[4];
};

// 带标签的联合体 (推荐方式)
struct TaggedUnion {
    enum Type { INT, FLOAT, STRING } type;
    
    union {
        int int_val;
        float float_val;
        char string_val[20];
    };
    
    TaggedUnion(int val) : type(INT), int_val(val) {}
    TaggedUnion(float val) : type(FLOAT), float_val(val) {}
    TaggedUnion(const char* val) : type(STRING) {
        strncpy(string_val, val, 19);
        string_val[19] = '\0';
    }
    
    void print() const {
        switch (type) {
            case INT:
                cout << "Integer: " << int_val << endl;
                break;
            case FLOAT:
                cout << "Float: " << float_val << endl;
                break;
            case STRING:
                cout << "String: " << string_val << endl;
                break;
        }
    }
};

int main() {
    // 传统联合体使用
    Data data;
    data.i = 42;
    cout << "As integer: " << data.i << endl;
    
    data.f = 3.14f;
    cout << "As float: " << data.f << endl;
    
    // 带标签的联合体使用
    TaggedUnion tu1(100);
    TaggedUnion tu2(3.14f);
    TaggedUnion tu3("Hello");
    
    tu1.print();
    tu2.print();
    tu3.print();
    
    cout << "Union size: " << sizeof(Data) << " bytes" << endl;
    
    return 0;
}
```

## 类型别名

### typedef

```cpp
#include <iostream>
#include <vector>
using namespace std;

// 基本类型别名
typedef unsigned long ulong;
typedef int* IntPtr;

// 复杂类型别名
typedef vector<int> IntVector;
typedef int (*FuncPtr)(int, int);

int add(int a, int b) {
    return a + b;
}

int main() {
    ulong big_number = 1234567890UL;
    IntPtr ptr = new int(42);
    IntVector numbers = {1, 2, 3, 4, 5};
    FuncPtr func = add;
    
    cout << "Big number: " << big_number << endl;
    cout << "Pointer value: " << *ptr << endl;
    cout << "Vector size: " << numbers.size() << endl;
    cout << "Function result: " << func(10, 20) << endl;
    
    delete ptr;
    return 0;
}
```

### using 声明 (C++11)

```cpp
#include <iostream>
#include <vector>
#include <map>
using namespace std;

// 类型别名
using ULong = unsigned long;
using IntPtr = int*;
using IntVector = vector<int>;
using StringIntMap = map<string, int>;

// 模板别名
template<typename T>
using Vec = vector<T>;

template<typename K, typename V>
using Map = map<K, V>;

int main() {
    ULong number = 9876543210UL;
    IntVector vec = {1, 2, 3, 4, 5};
    StringIntMap ages = {{"Alice", 25}, {"Bob", 30}};
    
    // 使用模板别名
    Vec<double> prices = {19.99, 29.99, 39.99};
    Map<string, double> products = {{"Book", 19.99}, {"Pen", 2.99}};
    
    cout << "Number: " << number << endl;
    cout << "Vector size: " << vec.size() << endl;
    cout << "Alice's age: " << ages["Alice"] << endl;
    cout << "First price: " << prices[0] << endl;
    cout << "Book price: " << products["Book"] << endl;
    
    return 0;
}
```

## auto 关键字 (C++11)

```cpp
#include <iostream>
#include <vector>
#include <map>
#include <string>
using namespace std;

int main() {
    // 基本类型推导
    auto i = 42;           // int
    auto d = 3.14;         // double
    auto c = 'A';          // char
    auto s = "Hello";      // const char*
    auto str = string("World"); // string
    
    // 复杂类型推导
    vector<int> vec = {1, 2, 3, 4, 5};
    auto it = vec.begin(); // vector<int>::iterator
    
    map<string, int> ages = {{"Alice", 25}, {"Bob", 30}};
    auto pair = ages.find("Alice"); // map<string, int>::iterator
    
    // 函数返回类型推导
    auto lambda = [](int x, int y) { return x + y; };
    auto result = lambda(10, 20);
    
    // 范围 for 循环中的 auto
    cout << "Vector elements: ";
    for (const auto& element : vec) {
        cout << element << " ";
    }
    cout << endl;
    
    cout << "Map contents:" << endl;
    for (const auto& [name, age] : ages) {  // C++17 结构化绑定
        cout << name << ": " << age << endl;
    }
    
    return 0;
}
```

## 类型转换详解

### 隐式转换

```cpp
#include <iostream>
using namespace std;

int main() {
    // 数值类型转换
    int i = 42;
    double d = i;        // int -> double (安全)
    float f = d;         // double -> float (可能丢失精度)
    
    char c = 65;         // int -> char
    int ascii = c;       // char -> int
    
    // 布尔转换
    bool b1 = 42;        // 非零 -> true
    bool b2 = 0;         // 零 -> false
    int from_bool = b1;  // true -> 1, false -> 0
    
    cout << "i: " << i << ", d: " << d << ", f: " << f << endl;
    cout << "c: " << c << " (ASCII: " << ascii << ")" << endl;
    cout << "b1: " << b1 << ", b2: " << b2 << ", from_bool: " << from_bool << endl;
    
    return 0;
}
```

### 显式转换

```cpp
#include <iostream>
using namespace std;

class Base {
public:
    virtual ~Base() = default;
    virtual void show() { cout << "Base" << endl; }
};

class Derived : public Base {
public:
    void show() override { cout << "Derived" << endl; }
    void derived_method() { cout << "Derived method" << endl; }
};

int main() {
    double d = 3.14159;
    
    // static_cast: 编译时类型转换
    int i = static_cast<int>(d);
    cout << "static_cast: " << i << endl;
    
    // const_cast: 移除 const 属性
    const int ci = 100;
    int* pi = const_cast<int*>(&ci);
    cout << "const_cast: " << *pi << endl;
    
    // dynamic_cast: 运行时类型检查
    Base* base_ptr = new Derived();
    Derived* derived_ptr = dynamic_cast<Derived*>(base_ptr);
    if (derived_ptr) {
        derived_ptr->derived_method();
    }
    
    // reinterpret_cast: 重新解释内存
    int value = 0x41424344;
    char* char_ptr = reinterpret_cast<char*>(&value);
    cout << "reinterpret_cast: ";
    for (int j = 0; j < 4; j++) {
        cout << char_ptr[j];
    }
    cout << endl;
    
    delete base_ptr;
    return 0;
}
```

## 练习题

1. **类型大小练习**：编写程序输出所有基本数据类型的大小。

2. **指针练习**：创建一个整数数组，使用指针遍历并输出所有元素。

3. **结构体练习**：定义一个表示矩形的结构体，包含长度和宽度，并编写计算面积的函数。

```cpp
// 练习答案示例
#include <iostream>
using namespace std;

// 练习3: 矩形结构体
struct Rectangle {
    double length;
    double width;
    
    Rectangle(double l, double w) : length(l), width(w) {}
    
    double area() const {
        return length * width;
    }
    
    double perimeter() const {
        return 2 * (length + width);
    }
};

int main() {
    // 练习1: 输出类型大小
    cout << "=== Data Type Sizes ===" << endl;
    cout << "char: " << sizeof(char) << " byte(s)" << endl;
    cout << "short: " << sizeof(short) << " byte(s)" << endl;
    cout << "int: " << sizeof(int) << " byte(s)" << endl;
    cout << "long: " << sizeof(long) << " byte(s)" << endl;
    cout << "long long: " << sizeof(long long) << " byte(s)" << endl;
    cout << "float: " << sizeof(float) << " byte(s)" << endl;
    cout << "double: " << sizeof(double) << " byte(s)" << endl;
    cout << "bool: " << sizeof(bool) << " byte(s)" << endl;
    
    // 练习2: 指针遍历数组
    cout << "\n=== Pointer Array Traversal ===" << endl;
    int numbers[] = {10, 20, 30, 40, 50};
    int* ptr = numbers;
    int size = sizeof(numbers) / sizeof(numbers[0]);
    
    for (int i = 0; i < size; i++) {
        cout << "numbers[" << i << "] = " << *(ptr + i) << endl;
    }
    
    // 练习3: 矩形结构体
    cout << "\n=== Rectangle Example ===" << endl;
    Rectangle rect(5.0, 3.0);
    cout << "Rectangle: " << rect.length << " x " << rect.width << endl;
    cout << "Area: " << rect.area() << endl;
    cout << "Perimeter: " << rect.perimeter() << endl;
    
    return 0;
}
```

## 下一步

掌握了数据类型后，让我们学习 [控制结构](./control-flow)，了解如何控制程序的执行流程。