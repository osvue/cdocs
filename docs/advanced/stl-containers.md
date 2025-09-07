# STL 容器

STL（Standard Template Library）是 C++ 标准库的核心部分，提供了丰富的容器类。

## 序列式容器

### vector
```cpp
#include <vector>
#include <iostream>

int main() {
    std::vector<int> numbers = {1, 2, 3, 4, 5};
    
    // 添加元素
    numbers.push_back(6);
    
    // 遍历
    for (int num : numbers) {
        std::cout << num << " ";
    }
    // 输出: 1 2 3 4 5 6
    
    return 0;
}
```

### list
```cpp
#include <list>
#include <iostream>

int main() {
    std::list<int> numbers = {1, 2, 3, 4, 5};
    
    // 在头部插入
    numbers.push_front(0);
    
    // 遍历
    for (int num : numbers) {
        std::cout << num << " ";
    }
    // 输出: 0 1 2 3 4 5
    
    return 0;
}
```

### deque
```cpp
#include <deque>
#include <iostream>

int main() {
    std::deque<int> numbers = {2, 3, 4};
    
    // 双端操作
    numbers.push_front(1);
    numbers.push_back(5);
    
    for (int num : numbers) {
        std::cout << num << " ";
    }
    // 输出: 1 2 3 4 5
    
    return 0;
}
```

## 关联式容器

### map
```cpp
#include <map>
#include <string>
#include <iostream>

int main() {
    std::map<std::string, int> ages;
    
    ages["Alice"] = 25;
    ages["Bob"] = 30;
    ages["Charlie"] = 35;
    
    for (const auto& pair : ages) {
        std::cout << pair.first << ": " << pair.second << std::endl;
    }
    
    return 0;
}
```

### set
```cpp
#include <set>
#include <iostream>

int main() {
    std::set<int> numbers = {3, 1, 4, 1, 5, 9, 2, 6};
    
    // 自动排序和去重
    for (int num : numbers) {
        std::cout << num << " ";
    }
    // 输出: 1 2 3 4 5 6 9
    
    return 0;
}
```

## 无序容器（C++11）

### unordered_map
```cpp
#include <unordered_map>
#include <string>
#include <iostream>

int main() {
    std::unordered_map<std::string, int> word_count;
    
    word_count["hello"] = 1;
    word_count["world"] = 2;
    word_count["hello"]++; // 现在 hello 出现 2 次
    
    for (const auto& pair : word_count) {
        std::cout << pair.first << ": " << pair.second << std::endl;
    }
    
    return 0;
}
```

## 容器适配器

### stack
```cpp
#include <stack>
#include <iostream>

int main() {
    std::stack<int> s;
    
    s.push(1);
    s.push(2);
    s.push(3);
    
    while (!s.empty()) {
        std::cout << s.top() << " ";
        s.pop();
    }
    // 输出: 3 2 1
    
    return 0;
}
```

### queue
```cpp
#include <queue>
#include <iostream>

int main() {
    std::queue<int> q;
    
    q.push(1);
    q.push(2);
    q.push(3);
    
    while (!q.empty()) {
        std::cout << q.front() << " ";
        q.pop();
    }
    // 输出: 1 2 3
    
    return 0;
}
```

## 选择容器的指南

1. **需要随机访问**：vector
2. **频繁在头部插入删除**：deque
3. **需要快速查找**：unordered_map/set（哈希）或 map/set（有序）
4. **需要保持元素有序**：map/set
5. **需要去重**：set/unordered_set
6. **LIFO 行为**：stack
7. **FIFO 行为**：queue

## 性能比较

| 容器 | 插入 | 删除 | 查找 | 内存 |
|------|------|------|------|------|
| vector | O(1) 尾部 | O(1) 尾部 | O(1) | 连续 |
| list | O(1) | O(1) | O(n) | 分散 |
| map | O(log n) | O(log n) | O(log n) | 分散 |
| unordered_map | O(1) | O(1) | O(1) | 分散 |