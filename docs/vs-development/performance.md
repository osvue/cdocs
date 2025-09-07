# Visual Studio 性能优化

## 编译器优化

### 优化级别配置
```xml
<!-- Release 配置优化设置 -->
<PropertyGroup Condition="'$(Configuration)'=='Release'">
  <!-- 最大速度优化 -->
  <Optimization>MaxSpeed</Optimization>
  <!-- 启用内联函数展开 -->
  <InlineFunctionExpansion>AnySuitable</InlineFunctionExpansion>
  <!-- 启用内置函数 -->
  <IntrinsicFunctions>true</IntrinsicFunctions>
  <!-- 省略帧指针 -->
  <OmitFramePointers>true</OmitFramePointers>
  <!-- 启用纤程安全优化 -->
  <EnableFiberSafeOptimizations>true</EnableFiberSafeOptimizations>
</PropertyGroup>
```

### 链接时代码生成 (LTCG)
```xml
<!-- 启用全程序优化 -->
<PropertyGroup>
  <WholeProgramOptimization>true</WholeProgramOptimization>
</PropertyGroup>

<ItemDefinitionGroup>
  <Link>
    <!-- 链接时代码生成 -->
    <LinkTimeCodeGeneration>UseLinkTimeCodeGeneration</LinkTimeCodeGeneration>
  </Link>
</ItemDefinitionGroup>
```

### 配置文件引导优化 (PGO)
```xml
<!-- 第一步：生成配置文件 -->
<PropertyGroup Condition="'$(Configuration)'=='PGInstrument'">
  <WholeProgramOptimization>PGInstrument</WholeProgramOptimization>
</PropertyGroup>

<!-- 第二步：使用配置文件优化 -->
<PropertyGroup Condition="'$(Configuration)'=='PGOptimize'">
  <WholeProgramOptimization>PGOptimize</WholeProgramOptimization>
</PropertyGroup>
```

## 代码级优化

### 内联函数优化
```cpp
// 强制内联
__forceinline int fastAdd(int a, int b) {
    return a + b;
}

// 禁止内联（用于调试）
__declspec(noinline) void debugFunction() {
    // 调试代码
}

// 编译器提示内联
inline int suggestInline(int x) {
    return x * x;
}
```

### 循环优化
```cpp
// 循环展开
void optimizedLoop(std::vector<int>& data) {
    size_t size = data.size();
    size_t i = 0;
    
    // 4路展开
    for (; i + 4 <= size; i += 4) {
        data[i] *= 2;
        data[i + 1] *= 2;
        data[i + 2] *= 2;
        data[i + 3] *= 2;
    }
    
    // 处理剩余元素
    for (; i < size; ++i) {
        data[i] *= 2;
    }
}
```

### 分支预测优化
```cpp
// 使用 likely/unlikely 提示（C++20）
#if __cplusplus >= 202002L
    #define LIKELY [[likely]]
    #define UNLIKELY [[unlikely]]
#else
    #define LIKELY
    #define UNLIKELY
#endif

int processValue(int value) {
    if (value > 0) LIKELY {
        return value * 2;
    } else UNLIKELY {
        return handleError(value);
    }
}
```

### 内存访问优化
```cpp
// 缓存友好的数据结构
struct CacheFriendly {
    // 将经常一起访问的数据放在一起
    int frequently_used_a;
    int frequently_used_b;
    
    // 不常用的数据放在后面
    std::string rarely_used_string;
};

// 内存对齐优化
alignas(64) struct AlignedStruct {
    int data[16];  // 对齐到缓存行边界
};
```

## 性能分析工具

### Visual Studio 诊断工具
```cpp
#include <chrono>

void performanceTest() {
    auto start = std::chrono::high_resolution_clock::now();
    
    // 被测试的代码
    std::vector<int> data(1000000);
    std::iota(data.begin(), data.end(), 1);
    std::sort(data.begin(), data.end());
    
    auto end = std::chrono::high_resolution_clock::now();
    auto duration = std::chrono::duration_cast<std::chrono::microseconds>(end - start);
    
    // 在诊断工具中查看 CPU 使用率和内存分配
}
```

### CPU 使用率分析器
1. 调试 → 性能分析器
2. 选择 "CPU 使用率"
3. 启动分析会话
4. 查看热点函数和调用树

### 内存使用情况分析器
```cpp
class MemoryIntensiveClass {
private:
    std::vector<std::unique_ptr<LargeObject>> objects_;
    
public:
    void allocateObjects(size_t count) {
        // 在内存分析器中监控此函数的内存分配
        objects_.reserve(count);
        for (size_t i = 0; i < count; ++i) {
            objects_.push_back(std::make_unique<LargeObject>());
        }
    }
};
```

## 多线程性能优化

### 并行算法
```cpp
#include <execution>
#include <algorithm>

void parallelProcessing(std::vector<int>& data) {
    // 使用并行执行策略
    std::sort(std::execution::par_unseq, data.begin(), data.end());
    
    // 并行变换
    std::transform(std::execution::par, 
                   data.begin(), data.end(), data.begin(),
                   [](int x) { return x * x; });
}
```

### 线程池优化
```cpp
#include <thread>
#include <queue>
#include <mutex>
#include <condition_variable>

class ThreadPool {
private:
    std::vector<std::thread> workers_;
    std::queue<std::function<void()>> tasks_;
    std::mutex queue_mutex_;
    std::condition_variable condition_;
    bool stop_;
    
public:
    ThreadPool(size_t threads = std::thread::hardware_concurrency()) 
        : stop_(false) {
        for (size_t i = 0; i < threads; ++i) {
            workers_.emplace_back([this] {
                while (true) {
                    std::function<void()> task;
                    {
                        std::unique_lock<std::mutex> lock(queue_mutex_);
                        condition_.wait(lock, [this] { return stop_ || !tasks_.empty(); });
                        
                        if (stop_ && tasks_.empty()) return;
                        
                        task = std::move(tasks_.front());
                        tasks_.pop();
                    }
                    task();
                }
            });
        }
    }
    
    template<class F>
    void enqueue(F&& f) {
        {
            std::unique_lock<std::mutex> lock(queue_mutex_);
            tasks_.emplace(std::forward<F>(f));
        }
        condition_.notify_one();
    }
};
```

### 无锁编程
```cpp
#include <atomic>

class LockFreeQueue {
private:
    struct Node {
        std::atomic<Node*> next;
        int data;
    };
    
    std::atomic<Node*> head_;
    std::atomic<Node*> tail_;
    
public:
    void enqueue(int item) {
        Node* new_node = new Node;
        new_node->data = item;
        new_node->next.store(nullptr);
        
        Node* prev_tail = tail_.exchange(new_node);
        prev_tail->next.store(new_node);
    }
    
    bool dequeue(int& result) {
        Node* head = head_.load();
        Node* next = head->next.load();
        
        if (next == nullptr) {
            return false;  // 队列为空
        }
        
        result = next->data;
        head_.store(next);
        delete head;
        return true;
    }
};
```

## I/O 性能优化

### 异步 I/O
```cpp
#include <future>
#include <fstream>

class AsyncFileReader {
public:
    std::future<std::string> readFileAsync(const std::string& filename) {
        return std::async(std::launch::async, [filename]() {
            std::ifstream file(filename);
            std::string content((std::istreambuf_iterator<char>(file)),
                               std::istreambuf_iterator<char>());
            return content;
        });
    }
};
```

### 内存映射文件
```cpp
#ifdef _WIN32
#include <windows.h>

class MemoryMappedFile {
private:
    HANDLE file_handle_;
    HANDLE mapping_handle_;
    void* mapped_data_;
    size_t file_size_;
    
public:
    bool open(const std::string& filename) {
        file_handle_ = CreateFileA(filename.c_str(), GENERIC_READ,
                                  FILE_SHARE_READ, nullptr, OPEN_EXISTING,
                                  FILE_ATTRIBUTE_NORMAL, nullptr);
        
        if (file_handle_ == INVALID_HANDLE_VALUE) return false;
        
        LARGE_INTEGER size;
        GetFileSizeEx(file_handle_, &size);
        file_size_ = static_cast<size_t>(size.QuadPart);
        
        mapping_handle_ = CreateFileMappingA(file_handle_, nullptr,
                                           PAGE_READONLY, 0, 0, nullptr);
        
        mapped_data_ = MapViewOfFile(mapping_handle_, FILE_MAP_READ, 0, 0, 0);
        
        return mapped_data_ != nullptr;
    }
    
    const void* data() const { return mapped_data_; }
    size_t size() const { return file_size_; }
};
#endif
```

## 编译时优化

### 模板元编程优化
```cpp
// 编译时计算
template<int N>
struct Factorial {
    static constexpr int value = N * Factorial<N - 1>::value;
};

template<>
struct Factorial<0> {
    static constexpr int value = 1;
};

// 使用 constexpr 函数
constexpr int fibonacci(int n) {
    return (n <= 1) ? n : fibonacci(n - 1) + fibonacci(n - 2);
}

// 编译时常量
constexpr int fact_5 = Factorial<5>::value;  // 编译时计算
constexpr int fib_10 = fibonacci(10);        // 编译时计算
```

### 预编译头文件优化
```cpp
// pch.h - 预编译头文件
#pragma once

// 标准库头文件
#include <iostream>
#include <vector>
#include <string>
#include <memory>
#include <algorithm>
#include <chrono>

// 第三方库头文件
#include <boost/algorithm/string.hpp>

// 项目通用头文件
#include "common_types.h"
#include "utility_functions.h"
```

### 模块化编译 (C++20)
```cpp
// math_module.ixx
export module math_utils;

export namespace math {
    int add(int a, int b) {
        return a + b;
    }
    
    double sqrt_approx(double x) {
        // 快速平方根近似算法
        return x;
    }
}

// main.cpp
import math_utils;

int main() {
    int result = math::add(3, 4);
    return 0;
}
```

## 性能测试和基准测试

### 微基准测试
```cpp
#include <chrono>
#include <iostream>

template<typename Func>
void benchmark(const std::string& name, Func&& func, int iterations = 1000000) {
    auto start = std::chrono::high_resolution_clock::now();
    
    for (int i = 0; i < iterations; ++i) {
        func();
    }
    
    auto end = std::chrono::high_resolution_clock::now();
    auto duration = std::chrono::duration_cast<std::chrono::nanoseconds>(end - start);
    
    std::cout << name << ": " << duration.count() / iterations << " ns per call\n";
}

void runBenchmarks() {
    std::vector<int> data(1000);
    std::iota(data.begin(), data.end(), 1);
    
    benchmark("std::sort", [&]() {
        std::sort(data.begin(), data.end());
    });
    
    benchmark("std::stable_sort", [&]() {
        std::stable_sort(data.begin(), data.end());
    });
}
```

### Google Benchmark 集成
```cpp
#include <benchmark/benchmark.h>

static void BM_VectorPushBack(benchmark::State& state) {
    for (auto _ : state) {
        std::vector<int> v;
        v.reserve(state.range(0));
        for (int i = 0; i < state.range(0); ++i) {
            v.push_back(i);
        }
    }
}
BENCHMARK(BM_VectorPushBack)->Range(8, 8<<10);

BENCHMARK_MAIN();
```

## 内存优化

### 对象池模式
```cpp
template<typename T>
class ObjectPool {
private:
    std::vector<std::unique_ptr<T>> pool_;
    std::queue<T*> available_;
    std::mutex mutex_;
    
public:
    T* acquire() {
        std::lock_guard<std::mutex> lock(mutex_);
        
        if (available_.empty()) {
            pool_.push_back(std::make_unique<T>());
            return pool_.back().get();
        }
        
        T* obj = available_.front();
        available_.pop();
        return obj;
    }
    
    void release(T* obj) {
        std::lock_guard<std::mutex> lock(mutex_);
        // 重置对象状态
        obj->reset();
        available_.push(obj);
    }
};
```

### 自定义内存分配器
```cpp
template<typename T>
class PoolAllocator {
private:
    static constexpr size_t BLOCK_SIZE = 4096;
    static constexpr size_t OBJECTS_PER_BLOCK = BLOCK_SIZE / sizeof(T);
    
    struct Block {
        alignas(T) char data[BLOCK_SIZE];
        Block* next;
    };
    
    Block* current_block_;
    size_t current_index_;
    
public:
    using value_type = T;
    
    T* allocate(size_t n) {
        if (n != 1) {
            throw std::bad_alloc();
        }
        
        if (!current_block_ || current_index_ >= OBJECTS_PER_BLOCK) {
            Block* new_block = static_cast<Block*>(std::malloc(sizeof(Block)));
            new_block->next = current_block_;
            current_block_ = new_block;
            current_index_ = 0;
        }
        
        T* result = reinterpret_cast<T*>(
            current_block_->data + current_index_ * sizeof(T));
        ++current_index_;
        return result;
    }
    
    void deallocate(T* ptr, size_t n) {
        // 池分配器通常不单独释放对象
    }
};
```

## 性能监控和分析

### 性能计数器
```cpp
class PerformanceCounter {
private:
    std::chrono::high_resolution_clock::time_point start_time_;
    std::string name_;
    
public:
    PerformanceCounter(const std::string& name) 
        : name_(name), start_time_(std::chrono::high_resolution_clock::now()) {}
    
    ~PerformanceCounter() {
        auto end_time = std::chrono::high_resolution_clock::now();
        auto duration = std::chrono::duration_cast<std::chrono::microseconds>(
            end_time - start_time_);
        std::cout << name_ << " took " << duration.count() << " microseconds\n";
    }
};

#define PERF_TIMER(name) PerformanceCounter _timer(name)
```

### 内存使用监控
```cpp
#ifdef _WIN32
#include <psapi.h>

class MemoryMonitor {
public:
    static size_t getCurrentMemoryUsage() {
        PROCESS_MEMORY_COUNTERS pmc;
        if (GetProcessMemoryInfo(GetCurrentProcess(), &pmc, sizeof(pmc))) {
            return pmc.WorkingSetSize;
        }
        return 0;
    }
    
    static size_t getPeakMemoryUsage() {
        PROCESS_MEMORY_COUNTERS pmc;
        if (GetProcessMemoryInfo(GetCurrentProcess(), &pmc, sizeof(pmc))) {
            return pmc.PeakWorkingSetSize;
        }
        return 0;
    }
};
#endif
```

## 最佳实践

### 1. 性能优化原则
- **测量优先**: 先测量再优化
- **热点优化**: 专注于性能瓶颈
- **渐进优化**: 逐步改进，避免过度优化

### 2. 编译器优化
- 使用适当的优化级别
- 启用链接时代码生成
- 考虑使用配置文件引导优化

### 3. 代码优化
- 减少不必要的内存分配
- 优化数据结构和算法
- 合理使用内联和模板

### 4. 并发优化
- 使用并行算法
- 避免不必要的同步
- 考虑无锁数据结构

### 5. I/O 优化
- 使用异步 I/O
- 批量处理操作
- 考虑内存映射文件

---

**提示**: 性能优化是一个持续的过程，需要结合实际应用场景和性能需求进行针对性优化。