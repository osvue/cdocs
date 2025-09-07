# C++ API 文档参考

## 标准库头文件

### 常用头文件

#### 输入输出
```cpp
#include <iostream>    // 标准输入输出流
#include <fstream>     // 文件流操作
#include <sstream>     // 字符串流操作
#include <iomanip>     // 输入输出格式化
```

#### 容器类
```cpp
#include <vector>      // 动态数组
#include <list>        // 双向链表
#include <deque>       // 双端队列
#include <array>       // 固定大小数组
#include <forward_list> // 单向链表
#include <set>         // 集合
#include <map>         // 映射
#include <unordered_set> // 无序集合
#include <unordered_map> // 无序映射
#include <stack>       // 栈
#include <queue>       // 队列
```

#### 算法与工具
```cpp
#include <algorithm>   // 算法函数
#include <functional>  // 函数对象
#include <utility>     // 工具函数
#include <tuple>       // 元组
#include <optional>    // 可选值 (C++17)
#include <variant>     // 变体类型 (C++17)
#include <any>         // 任意类型 (C++17)
```

#### 字符串处理
```cpp
#include <string>      // 字符串类
#include <string_view> // 字符串视图 (C++17)
#include <regex>       // 正则表达式
#include <charconv>    // 字符转换 (C++17)
```

#### 多线程
```cpp
#include <thread>      // 线程类
#include <mutex>       // 互斥锁
#include <atomic>      // 原子操作
#include <future>      // 异步操作
#include <condition_variable> // 条件变量
```

#### 其他工具
```cpp
#include <chrono>      // 时间库
#include <filesystem>  // 文件系统 (C++17)
#include <memory>      // 智能指针
#include <random>      // 随机数
#include <numeric>     // 数值算法
#include <ratio>       // 比例类型
#include <type_traits> // 类型特性
```

## 常用函数参考

### 输入输出函数

```cpp
// 控制台输出
std::cout << "Hello World" << std::endl;
std::cerr << "Error message" << std::endl;

// 格式化输出
std::cout << std::setw(10) << std::setfill('*') << 123 << std::endl;

// 文件操作
std::ifstream input("file.txt");
std::ofstream output("file.txt");
```

### 容器操作

#### vector 常用操作
```cpp
std::vector<int> vec = {1, 2, 3};
vec.push_back(4);          // 添加元素
vec.pop_back();            // 删除末尾元素
vec.size();                // 获取大小
vec.empty();               // 判断是否为空
vec.clear();               // 清空容器
```

#### map 常用操作
```cpp
std::map<std::string, int> map;
map["key"] = 123;          // 插入或修改
map.insert({"key", 123});  // 插入元素
map.find("key");           // 查找元素
map.erase("key");          // 删除元素
```

### 算法函数

```cpp
#include <algorithm>
#include <vector>

std::vector<int> numbers = {3, 1, 4, 1, 5, 9};

// 排序
std::sort(numbers.begin(), numbers.end());

// 查找
auto it = std::find(numbers.begin(), numbers.end(), 4);

// 遍历处理
std::for_each(numbers.begin(), numbers.end(), [](int n) {
    std::cout << n << " ";
});

// 数值计算
int sum = std::accumulate(numbers.begin(), numbers.end(), 0);
```

## 智能指针 API

### unique_ptr
```cpp
std::unique_ptr<int> ptr = std::make_unique<int>(42);
*ptr = 100;  // 解引用
```

### shared_ptr
```cpp
std::shared_ptr<int> ptr1 = std::make_shared<int>(42);
std::shared_ptr<int> ptr2 = ptr1;  // 共享所有权
```

### weak_ptr
```cpp
std::weak_ptr<int> weak = ptr1;
if (auto shared = weak.lock()) {
    // 使用共享指针
}
```

## 多线程 API

### 线程创建
```cpp
std::thread t([](){
    std::cout << "Running in thread" << std::endl;
});
t.join();
```

### 互斥锁
```cpp
std::mutex mtx;
std::lock_guard<std::mutex> lock(mtx);
// 临界区代码
```

### 异步操作
```cpp
auto future = std::async(std::launch::async, [](){
    return 42;
});
int result = future.get();
```

## 文件系统 API (C++17)

```cpp
#include <filesystem>
namespace fs = std::filesystem;

fs::path p = "file.txt";
if (fs::exists(p)) {
    std::cout << "文件大小: " << fs::file_size(p) << std::endl;
    fs::remove(p);  // 删除文件
}

// 遍历目录
for (const auto& entry : fs::directory_iterator(".")) {
    std::cout << entry.path() << std::endl;
}
```

## 时间库 API

```cpp
#include <chrono>
using namespace std::chrono;

auto start = steady_clock::now();
// 执行代码
auto end = steady_clock::now();
auto duration = duration_cast<milliseconds>(end - start);

std::cout << "耗时: " << duration.count() << "ms" << std::endl;
```

## 正则表达式 API

```cpp
#include <regex>

std::regex pattern(R"(\d{3}-\d{2}-\d{4})");  // 社会安全号码模式
std::string text = "我的号码是 123-45-6789";

if (std::regex_search(text, pattern)) {
    std::cout << "找到匹配" << std::endl;
}

// 替换所有匹配
std::string result = std::regex_replace(text, pattern, "XXX-XX-XXXX");
```

## 类型特性 API

```cpp
#include <type_traits>

static_assert(std::is_integral_v<int>);      // 检查是否为整数类型
static_assert(std::is_same_v<int, int>);      // 检查类型是否相同
static_assert(std::is_convertible_v<int, double>); // 检查类型转换

// 编译时类型信息
std::cout << typeid(int).name() << std::endl;
```

## 实用工具函数

### swap
```cpp
int a = 1, b = 2;
std::swap(a, b);  // a=2, b=1
```

### move
```cpp
std::vector<int> v1 = {1, 2, 3};
std::vector<int> v2 = std::move(v1);  // v1 现在为空
```

### forward
```cpp
template<typename T>
void wrapper(T&& arg) {
    process(std::forward<T>(arg));  // 完美转发
}
```

---

**注意**: 此文档仅包含常用API的简要参考，详细用法请查阅官方C++文档或相关参考资料。