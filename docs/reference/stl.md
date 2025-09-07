# STL 标准模板库参考

STL (Standard Template Library) 是 C++ 标准库的核心部分，提供了丰富的容器、算法和迭代器。

## 容器 (Containers)

### 序列容器

#### vector
动态数组，支持随机访问。

```cpp
#include <vector>
#include <iostream>
using namespace std;

int main() {
    vector<int> vec = {1, 2, 3, 4, 5};
    
    // 基本操作
    vec.push_back(6);           // 添加元素
    vec.pop_back();             // 删除最后一个元素
    vec.insert(vec.begin(), 0); // 在开头插入
    vec.erase(vec.begin());     // 删除第一个元素
    
    // 访问元素
    cout << "First: " << vec.front() << endl;
    cout << "Last: " << vec.back() << endl;
    cout << "At index 2: " << vec.at(2) << endl;
    
    // 容量信息
    cout << "Size: " << vec.size() << endl;
    cout << "Capacity: " << vec.capacity() << endl;
    cout << "Empty: " << vec.empty() << endl;
    
    return 0;
}
```

**常用方法：**
- `push_back()` - 在末尾添加元素
- `pop_back()` - 删除末尾元素
- `insert()` - 在指定位置插入元素
- `erase()` - 删除指定位置的元素
- `clear()` - 清空所有元素
- `resize()` - 改变大小
- `reserve()` - 预留容量

#### deque
双端队列，支持两端快速插入和删除。

```cpp
#include <deque>
#include <iostream>
using namespace std;

int main() {
    deque<int> dq = {3, 4, 5};
    
    // 双端操作
    dq.push_front(2);    // 前端添加
    dq.push_back(6);     // 后端添加
    dq.pop_front();      // 前端删除
    dq.pop_back();       // 后端删除
    
    // 随机访问
    cout << "Element at index 1: " << dq[1] << endl;
    
    return 0;
}
```

#### list
双向链表，支持快速插入和删除。

```cpp
#include <list>
#include <iostream>
using namespace std;

int main() {
    list<int> lst = {1, 3, 5, 7};
    
    // 插入操作
    auto it = lst.begin();
    advance(it, 2);
    lst.insert(it, 4);   // 在第3个位置插入4
    
    // 排序和去重
    lst.sort();          // 排序
    lst.unique();        // 去除相邻重复元素
    
    // 遍历
    for (const auto& val : lst) {
        cout << val << " ";
    }
    cout << endl;
    
    return 0;
}
```

### 关联容器

#### set
有序集合，元素唯一。

```cpp
#include <set>
#include <iostream>
using namespace std;

int main() {
    set<int> s = {3, 1, 4, 1, 5, 9, 2, 6};
    
    // 插入和删除
    s.insert(7);
    s.erase(1);
    
    // 查找
    auto it = s.find(4);
    if (it != s.end()) {
        cout << "Found: " << *it << endl;
    }
    
    // 范围查询
    auto lower = s.lower_bound(3);
    auto upper = s.upper_bound(6);
    
    cout << "Elements in range [3, 6]: ";
    for (auto i = lower; i != upper; ++i) {
        cout << *i << " ";
    }
    cout << endl;
    
    return 0;
}
```

#### map
键值对映射，键唯一且有序。

```cpp
#include <map>
#include <iostream>
#include <string>
using namespace std;

int main() {
    map<string, int> ages = {
        {"Alice", 25},
        {"Bob", 30},
        {"Charlie", 35}
    };
    
    // 插入和访问
    ages["David"] = 28;
    ages.insert({"Eve", 32});
    
    cout << "Alice's age: " << ages["Alice"] << endl;
    
    // 安全访问
    auto it = ages.find("Frank");
    if (it != ages.end()) {
        cout << "Frank's age: " << it->second << endl;
    } else {
        cout << "Frank not found" << endl;
    }
    
    // 遍历
    for (const auto& [name, age] : ages) {
        cout << name << ": " << age << endl;
    }
    
    return 0;
}
```

### 无序容器 (C++11)

#### unordered_set
基于哈希表的集合。

```cpp
#include <unordered_set>
#include <iostream>
using namespace std;

int main() {
    unordered_set<int> us = {1, 2, 3, 4, 5};
    
    // 快速查找 O(1) 平均时间复杂度
    if (us.count(3)) {
        cout << "3 is in the set" << endl;
    }
    
    // 哈希信息
    cout << "Bucket count: " << us.bucket_count() << endl;
    cout << "Load factor: " << us.load_factor() << endl;
    
    return 0;
}
```

#### unordered_map
基于哈希表的映射。

```cpp
#include <unordered_map>
#include <iostream>
#include <string>
using namespace std;

int main() {
    unordered_map<string, int> word_count;
    
    // 统计单词频率
    vector<string> words = {"apple", "banana", "apple", "cherry", "banana", "apple"};
    
    for (const auto& word : words) {
        word_count[word]++;
    }
    
    for (const auto& [word, count] : word_count) {
        cout << word << ": " << count << endl;
    }
    
    return 0;
}
```

## 算法 (Algorithms)

### 排序算法

```cpp
#include <algorithm>
#include <vector>
#include <iostream>
using namespace std;

int main() {
    vector<int> vec = {3, 1, 4, 1, 5, 9, 2, 6};
    
    // 排序
    sort(vec.begin(), vec.end());
    
    // 自定义比较函数
    sort(vec.begin(), vec.end(), greater<int>());  // 降序
    
    // 部分排序
    vector<int> vec2 = {3, 1, 4, 1, 5, 9, 2, 6};
    partial_sort(vec2.begin(), vec2.begin() + 3, vec2.end());
    
    // 稳定排序
    stable_sort(vec.begin(), vec.end());
    
    return 0;
}
```

### 查找算法

```cpp
#include <algorithm>
#include <vector>
#include <iostream>
using namespace std;

int main() {
    vector<int> vec = {1, 2, 3, 4, 5, 6, 7, 8, 9};
    
    // 线性查找
    auto it = find(vec.begin(), vec.end(), 5);
    if (it != vec.end()) {
        cout << "Found 5 at position: " << distance(vec.begin(), it) << endl;
    }
    
    // 二分查找 (需要有序)
    bool found = binary_search(vec.begin(), vec.end(), 5);
    cout << "Binary search result: " << found << endl;
    
    // 查找范围
    auto lower = lower_bound(vec.begin(), vec.end(), 5);
    auto upper = upper_bound(vec.begin(), vec.end(), 5);
    
    // 条件查找
    auto it2 = find_if(vec.begin(), vec.end(), [](int x) { return x > 5; });
    if (it2 != vec.end()) {
        cout << "First element > 5: " << *it2 << endl;
    }
    
    return 0;
}
```

### 修改算法

```cpp
#include <algorithm>
#include <vector>
#include <iostream>
using namespace std;

int main() {
    vector<int> vec = {1, 2, 3, 4, 5};
    vector<int> result(5);
    
    // 复制
    copy(vec.begin(), vec.end(), result.begin());
    
    // 变换
    transform(vec.begin(), vec.end(), result.begin(), [](int x) { return x * 2; });
    
    // 填充
    fill(result.begin(), result.end(), 0);
    
    // 生成
    generate(result.begin(), result.end(), []() { 
        static int i = 0; 
        return ++i; 
    });
    
    // 替换
    replace(result.begin(), result.end(), 3, 99);
    
    // 删除
    auto new_end = remove(result.begin(), result.end(), 99);
    result.erase(new_end, result.end());
    
    return 0;
}
```

### 数值算法

```cpp
#include <numeric>
#include <vector>
#include <iostream>
using namespace std;

int main() {
    vector<int> vec = {1, 2, 3, 4, 5};
    
    // 累加
    int sum = accumulate(vec.begin(), vec.end(), 0);
    cout << "Sum: " << sum << endl;
    
    // 内积
    vector<int> vec2 = {2, 3, 4, 5, 6};
    int dot_product = inner_product(vec.begin(), vec.end(), vec2.begin(), 0);
    cout << "Dot product: " << dot_product << endl;
    
    // 部分和
    vector<int> partial_sums(5);
    partial_sum(vec.begin(), vec.end(), partial_sums.begin());
    
    // 相邻差
    vector<int> differences(4);
    adjacent_difference(vec.begin(), vec.end(), differences.begin());
    
    return 0;
}
```

## 迭代器 (Iterators)

### 迭代器类型

```cpp
#include <vector>
#include <list>
#include <iostream>
#include <iterator>
using namespace std;

int main() {
    vector<int> vec = {1, 2, 3, 4, 5};
    list<int> lst = {1, 2, 3, 4, 5};
    
    // 随机访问迭代器 (vector)
    auto vec_it = vec.begin();
    vec_it += 2;  // 可以跳跃
    cout << "Vector element at +2: " << *vec_it << endl;
    
    // 双向迭代器 (list)
    auto lst_it = lst.begin();
    advance(lst_it, 2);  // 只能逐步移动
    cout << "List element at +2: " << *lst_it << endl;
    
    // 反向迭代器
    for (auto rit = vec.rbegin(); rit != vec.rend(); ++rit) {
        cout << *rit << " ";
    }
    cout << endl;
    
    return 0;
}
```

### 迭代器适配器

```cpp
#include <vector>
#include <iostream>
#include <iterator>
using namespace std;

int main() {
    vector<int> vec = {1, 2, 3, 4, 5};
    
    // 插入迭代器
    vector<int> result;
    copy(vec.begin(), vec.end(), back_inserter(result));
    
    // 流迭代器
    cout << "Vector contents: ";
    copy(vec.begin(), vec.end(), ostream_iterator<int>(cout, " "));
    cout << endl;
    
    return 0;
}
```

## 函数对象 (Function Objects)

### 预定义函数对象

```cpp
#include <functional>
#include <algorithm>
#include <vector>
#include <iostream>
using namespace std;

int main() {
    vector<int> vec = {1, 2, 3, 4, 5};
    
    // 算术函数对象
    transform(vec.begin(), vec.end(), vec.begin(), 
              bind(multiplies<int>(), placeholders::_1, 2));
    
    // 比较函数对象
    sort(vec.begin(), vec.end(), greater<int>());
    
    // 逻辑函数对象
    vector<bool> flags = {true, false, true, false};
    bool all_true = all_of(flags.begin(), flags.end(), logical_not<bool>());
    
    return 0;
}
```

### 自定义函数对象

```cpp
#include <algorithm>
#include <vector>
#include <iostream>
using namespace std;

// 函数对象类
class Multiply {
private:
    int factor;
public:
    Multiply(int f) : factor(f) {}
    int operator()(int x) const {
        return x * factor;
    }
};

int main() {
    vector<int> vec = {1, 2, 3, 4, 5};
    
    // 使用函数对象
    transform(vec.begin(), vec.end(), vec.begin(), Multiply(3));
    
    // 使用 lambda 表达式
    transform(vec.begin(), vec.end(), vec.begin(), 
              [](int x) { return x + 10; });
    
    return 0;
}
```

## 实用工具

### pair 和 tuple

```cpp
#include <utility>
#include <tuple>
#include <iostream>
using namespace std;

int main() {
    // pair
    pair<int, string> p1(42, "answer");
    auto p2 = make_pair(3.14, "pi");
    
    cout << "p1: " << p1.first << ", " << p1.second << endl;
    
    // tuple (C++11)
    tuple<int, double, string> t1(1, 2.5, "hello");
    auto t2 = make_tuple(2, 3.14, "world");
    
    cout << "t1: " << get<0>(t1) << ", " << get<1>(t1) << ", " << get<2>(t1) << endl;
    
    // 结构化绑定 (C++17)
    auto [x, y, z] = t1;
    cout << "Structured binding: " << x << ", " << y << ", " << z << endl;
    
    return 0;
}
```

### 智能指针

```cpp
#include <memory>
#include <iostream>
using namespace std;

class Resource {
public:
    Resource(int id) : id_(id) {
        cout << "Resource " << id_ << " created" << endl;
    }
    
    ~Resource() {
        cout << "Resource " << id_ << " destroyed" << endl;
    }
    
    void use() {
        cout << "Using resource " << id_ << endl;
    }
    
private:
    int id_;
};

int main() {
    // unique_ptr
    auto ptr1 = make_unique<Resource>(1);
    ptr1->use();
    
    // shared_ptr
    auto ptr2 = make_shared<Resource>(2);
    auto ptr3 = ptr2;  // 共享所有权
    
    cout << "Reference count: " << ptr2.use_count() << endl;
    
    // weak_ptr
    weak_ptr<Resource> weak_ptr = ptr2;
    if (auto locked = weak_ptr.lock()) {
        locked->use();
    }
    
    return 0;
}
```

## 性能提示

### 容器选择指南

| 操作 | vector | deque | list | set | map | unordered_set | unordered_map |
|------|--------|-------|------|-----|-----|---------------|---------------|
| 随机访问 | O(1) | O(1) | O(n) | O(log n) | O(log n) | - | - |
| 插入/删除(末尾) | O(1) | O(1) | O(1) | O(log n) | O(log n) | O(1) | O(1) |
| 插入/删除(中间) | O(n) | O(n) | O(1) | O(log n) | O(log n) | O(1) | O(1) |
| 查找 | O(n) | O(n) | O(n) | O(log n) | O(log n) | O(1) | O(1) |

### 最佳实践

1. **预留容量**：使用 `reserve()` 避免频繁重新分配
2. **就地构造**：使用 `emplace_back()` 而不是 `push_back()`
3. **移动语义**：利用 `std::move` 避免不必要的拷贝
4. **算法优先**：使用 STL 算法而不是手写循环
5. **迭代器失效**：注意容器修改后迭代器的有效性

这个 STL 参考涵盖了最常用的容器、算法和工具，是 C++ 编程的重要参考资料！