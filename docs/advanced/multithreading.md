# 多线程编程

C++11 引入了标准的多线程支持，使得编写跨平台的多线程程序变得更加容易。

## 基本线程操作

### 创建线程
```cpp
#include <iostream>
#include <thread>
#include <chrono>

void threadFunction() {
    std::cout << "Thread ID: " << std::this_thread::get_id() << std::endl;
    std::this_thread::sleep_for(std::chrono::seconds(1));
    std::cout << "Thread finished" << std::endl;
}

int main() {
    std::thread t1(threadFunction);
    std::thread t2(threadFunction);
    
    t1.join();
    t2.join();
    
    std::cout << "Main thread finished" << std::endl;
    return 0;
}
```

### 带参数的线程函数
```cpp
#include <iostream>
#include <thread>

void printMessage(const std::string& message, int count) {
    for (int i = 0; i < count; ++i) {
        std::cout << message << std::endl;
    }
}

int main() {
    std::thread t(printMessage, "Hello from thread!", 3);
    t.join();
    
    return 0;
}
```

## 线程同步

### mutex 互斥锁
```cpp
#include <iostream>
#include <thread>
#include <mutex>

std::mutex mtx;
int sharedData = 0;

void increment() {
    for (int i = 0; i < 100000; ++i) {
        std::lock_guard<std::mutex> lock(mtx);
        ++sharedData;
    }
}

int main() {
    std::thread t1(increment);
    std::thread t2(increment);
    
    t1.join();
    t2.join();
    
    std::cout << "Final value: " << sharedData << std::endl;
    return 0;
}
```

### 使用 lock_guard 和 unique_lock
```cpp
#include <iostream>
#include <thread>
#include <mutex>

std::mutex mtx;

void processData() {
    // lock_guard: 简单的 RAII 包装
    {
        std::lock_guard<std::mutex> lock(mtx);
        std::cout << "Processing with lock_guard" << std::endl;
    }
    
    // unique_lock: 更灵活的控制
    std::unique_lock<std::mutex> ulock(mtx);
    std::cout << "Processing with unique_lock" << std::endl;
    ulock.unlock(); // 可以手动解锁
}

int main() {
    std::thread t(processData);
    t.join();
    
    return 0;
}
```

## 条件变量

```cpp
#include <iostream>
#include <thread>
#include <mutex>
#include <condition_variable>
#include <queue>

std::mutex mtx;
std::condition_variable cv;
std::queue<int> dataQueue;
bool finished = false;

void producer() {
    for (int i = 0; i < 5; ++i) {
        {
            std::lock_guard<std::mutex> lock(mtx);
            dataQueue.push(i);
            std::cout << "Produced: " << i << std::endl;
        }
        cv.notify_one();
        std::this_thread::sleep_for(std::chrono::seconds(1));
    }
    
    {
        std::lock_guard<std::mutex> lock(mtx);
        finished = true;
    }
    cv.notify_all();
}

void consumer() {
    while (true) {
        std::unique_lock<std::mutex> lock(mtx);
        cv.wait(lock, []{ return !dataQueue.empty() || finished; });
        
        if (finished && dataQueue.empty()) break;
        
        if (!dataQueue.empty()) {
            int data = dataQueue.front();
            dataQueue.pop();
            std::cout << "Consumed: " << data << std::endl;
        }
    }
}

int main() {
    std::thread prod(producer);
    std::thread cons(consumer);
    
    prod.join();
    cons.join();
    
    return 0;
}
```

## 原子操作

```cpp
#include <iostream>
#include <thread>
#include <atomic>

std::atomic<int> counter(0);

void increment() {
    for (int i = 0; i < 100000; ++i) {
        ++counter;
    }
}

int main() {
    std::thread t1(increment);
    std::thread t2(increment);
    
    t1.join();
    t2.join();
    
    std::cout << "Final counter: " << counter << std::endl;
    return 0;
}
```

## 异步编程

### async 和 future
```cpp
#include <iostream>
#include <future>
#include <chrono>

int compute(int x) {
    std::this_thread::sleep_for(std::chrono::seconds(1));
    return x * x;
}

int main() {
    // 异步执行
    std::future<int> fut = std::async(std::launch::async, compute, 5);
    
    // 可以做其他事情
    std::cout << "Doing other work..." << std::endl;
    
    // 获取结果（会阻塞直到完成）
    int result = fut.get();
    std::cout << "Result: " << result << std::endl;
    
    return 0;
}
```

### packaged_task
```cpp
#include <iostream>
#include <future>
#include <thread>

int main() {
    std::packaged_task<int(int)> task([](int x) {
        return x * x;
    });
    
    std::future<int> fut = task.get_future();
    
    std::thread t(std::move(task), 5);
    t.join();
    
    std::cout << "Result: " << fut.get() << std::endl;
    return 0;
}
```

## 线程池模式

```cpp
#include <iostream>
#include <vector>
#include <thread>
#include <queue>
#include <functional>
#include <mutex>
#include <condition_variable>

class ThreadPool {
private:
    std::vector<std::thread> workers;
    std::queue<std::function<void()>> tasks;
    std::mutex queueMutex;
    std::condition_variable condition;
    bool stop = false;
    
public:
    ThreadPool(size_t threads) {
        for (size_t i = 0; i < threads; ++i) {
            workers.emplace_back([this] {
                while (true) {
                    std::function<void()> task;
                    
                    {
                        std::unique_lock<std::mutex> lock(queueMutex);
                        condition.wait(lock, [this] {
                            return stop || !tasks.empty();
                        });
                        
                        if (stop && tasks.empty()) return;
                        
                        task = std::move(tasks.front());
                        tasks.pop();
                    }
                    
                    task();
                }
            });
        }
    }
    
    template<class F>
    void enqueue(F&& f) {
        {
            std::unique_lock<std::mutex> lock(queueMutex);
            tasks.emplace(std::forward<F>(f));
        }
        condition.notify_one();
    }
    
    ~ThreadPool() {
        {
            std::unique_lock<std::mutex> lock(queueMutex);
            stop = true;
        }
        condition.notify_all();
        
        for (std::thread& worker : workers) {
            worker.join();
        }
    }
};

int main() {
    ThreadPool pool(4);
    
    for (int i = 0; i < 8; ++i) {
        pool.enqueue([i] {
            std::cout << "Task " << i << " executed by thread " 
                      << std::this_thread::get_id() << std::endl;
        });
    }
    
    return 0;
}
```

## 最佳实践

### 1. 使用 RAII 管理资源
```cpp
class ThreadGuard {
    std::thread& t;
public:
    explicit ThreadGuard(std::thread& t_) : t(t_) {}
    ~ThreadGuard() {
        if (t.joinable()) {
            t.join();
        }
    }
    ThreadGuard(const ThreadGuard&) = delete;
    ThreadGuard& operator=(const ThreadGuard&) = delete;
};
```

### 2. 避免数据竞争
```cpp
// 使用原子操作或互斥锁保护共享数据
std::atomic<int> safeCounter(0);
```

### 3. 合理使用线程数量
```cpp
unsigned int numThreads = std::thread::hardware_concurrency();
if (numThreads == 0) numThreads = 2; // 默认值
```

### 4. 异常安全
```cpp
void threadFunction() {
    try {
        // 工作代码
    } catch (const std::exception& e) {
        std::cerr << "Thread exception: " << e.what() << std::endl;
    }
}
```

## 性能考虑

- 线程创建和销毁有开销
- 同步操作（锁、条件变量）可能成为瓶颈
- 考虑使用无锁数据结构
- 合理设置线程池大小

多线程编程可以显著提高程序性能，但需要仔细处理同步和并发问题。