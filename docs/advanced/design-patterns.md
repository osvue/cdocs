# 设计模式

设计模式是解决常见软件设计问题的可重用解决方案。以下是C++中常用的设计模式实现。

## 创建型模式

### 单例模式 (Singleton)
```cpp
#include <iostream>
#include <mutex>

class Singleton {
private:
    static Singleton* instance;
    static std::mutex mutex;
    
    // 私有构造函数防止外部实例化
    Singleton() {}
    Singleton(const Singleton&) = delete;
    Singleton& operator=(const Singleton&) = delete;
    
public:
    static Singleton* getInstance() {
        std::lock_guard<std::mutex> lock(mutex);
        if (instance == nullptr) {
            instance = new Singleton();
        }
        return instance;
    }
    
    void showMessage() {
        std::cout << "Singleton instance: " << this << std::endl;
    }
};

// 静态成员初始化
Singleton* Singleton::instance = nullptr;
std::mutex Singleton::mutex;

// 使用示例
int main() {
    Singleton* s1 = Singleton::getInstance();
    Singleton* s2 = Singleton::getInstance();
    
    s1->showMessage();
    s2->showMessage();
    
    std::cout << "Are they the same? " << (s1 == s2) << std::endl;
    
    return 0;
}
```

### 工厂方法模式 (Factory Method)
```cpp
#include <iostream>
#include <memory>

// 产品接口
class Product {
public:
    virtual ~Product() = default;
    virtual void use() = 0;
};

// 具体产品
class ConcreteProductA : public Product {
public:
    void use() override {
        std::cout << "Using Product A" << std::endl;
    }
};

class ConcreteProductB : public Product {
public:
    void use() override {
        std::cout << "Using Product B" << std::endl;
    }
};

// 创建者接口
class Creator {
public:
    virtual ~Creator() = default;
    virtual std::unique_ptr<Product> createProduct() = 0;
    
    void someOperation() {
        auto product = createProduct();
        product->use();
    }
};

// 具体创建者
class ConcreteCreatorA : public Creator {
public:
    std::unique_ptr<Product> createProduct() override {
        return std::make_unique<ConcreteProductA>();
    }
};

class ConcreteCreatorB : public Creator {
public:
    std::unique_ptr<Product> createProduct() override {
        return std::make_unique<ConcreteProductB>();
    }
};

// 使用示例
int main() {
    ConcreteCreatorA creatorA;
    ConcreteCreatorB creatorB;
    
    creatorA.someOperation();  // Using Product A
    creatorB.someOperation();  // Using Product B
    
    return 0;
}
```

### 抽象工厂模式 (Abstract Factory)
```cpp
#include <iostream>
#include <memory>

// 抽象产品A
class AbstractProductA {
public:
    virtual ~AbstractProductA() = default;
    virtual void operationA() = 0;
};

// 抽象产品B
class AbstractProductB {
public:
    virtual ~AbstractProductB() = default;
    virtual void operationB() = 0;
};

// 具体产品A1
class ProductA1 : public AbstractProductA {
public:
    void operationA() override {
        std::cout << "Product A1 operation" << std::endl;
    }
};

// 具体产品A2
class ProductA2 : public AbstractProductA {
public:
    void operationA() override {
        std::cout << "Product A2 operation" << std::endl;
    }
};

// 具体产品B1
class ProductB1 : public AbstractProductB {
public:
    void operationB() override {
        std::cout << "Product B1 operation" << std::endl;
    }
};

// 具体产品B2
class ProductB2 : public AbstractProductB {
public:
    void operationB() override {
        std::cout << "Product B2 operation" << std::endl;
    }
};

// 抽象工厂
class AbstractFactory {
public:
    virtual ~AbstractFactory() = default;
    virtual std::unique_ptr<AbstractProductA> createProductA() = 0;
    virtual std::unique_ptr<AbstractProductB> createProductB() = 0;
};

// 具体工厂1
class ConcreteFactory1 : public AbstractFactory {
public:
    std::unique_ptr<AbstractProductA> createProductA() override {
        return std::make_unique<ProductA1>();
    }
    
    std::unique_ptr<AbstractProductB> createProductB() override {
        return std::make_unique<ProductB1>();
    }
};

// 具体工厂2
class ConcreteFactory2 : public AbstractFactory {
public:
    std::unique_ptr<AbstractProductA> createProductA() override {
        return std::make_unique<ProductA2>();
    }
    
    std::unique_ptr<AbstractProductB> createProductB() override {
        return std::make_unique<ProductB2>();
    }
};

// 使用示例
void clientCode(AbstractFactory& factory) {
    auto productA = factory.createProductA();
    auto productB = factory.createProductB();
    
    productA->operationA();
    productB->operationB();
}

int main() {
    ConcreteFactory1 factory1;
    ConcreteFactory2 factory2;
    
    std::cout << "Factory 1:" << std::endl;
    clientCode(factory1);
    
    std::cout << "\nFactory 2:" << std::endl;
    clientCode(factory2);
    
    return 0;
}
```

## 结构型模式

### 适配器模式 (Adapter)
```cpp
#include <iostream>

// 目标接口
class Target {
public:
    virtual ~Target() = default;
    virtual void request() = 0;
};

// 被适配者
class Adaptee {
public:
    void specificRequest() {
        std::cout << "Adaptee specific request" << std::endl;
    }
};

// 类适配器 (通过继承)
class ClassAdapter : public Target, private Adaptee {
public:
    void request() override {
        specificRequest();
    }
};

// 对象适配器 (通过组合)
class ObjectAdapter : public Target {
private:
    Adaptee* adaptee;
    
public:
    ObjectAdapter(Adaptee* a) : adaptee(a) {}
    
    void request() override {
        adaptee->specificRequest();
    }
};

// 使用示例
int main() {
    // 类适配器
    ClassAdapter classAdapter;
    classAdapter.request();
    
    // 对象适配器
    Adaptee adaptee;
    ObjectAdapter objectAdapter(&adaptee);
    objectAdapter.request();
    
    return 0;
}
```

### 装饰器模式 (Decorator)
```cpp
#include <iostream>
#include <memory>

// 组件接口
class Component {
public:
    virtual ~Component() = default;
    virtual void operation() = 0;
};

// 具体组件
class ConcreteComponent : public Component {
public:
    void operation() override {
        std::cout << "Concrete Component operation" << std::endl;
    }
};

// 装饰器基类
class Decorator : public Component {
protected:
    std::unique_ptr<Component> component;
    
public:
    Decorator(std::unique_ptr<Component> c) : component(std::move(c)) {}
    
    void operation() override {
        if (component) {
            component->operation();
        }
    }
};

// 具体装饰器A
class ConcreteDecoratorA : public Decorator {
public:
    ConcreteDecoratorA(std::unique_ptr<Component> c) : Decorator(std::move(c)) {}
    
    void operation() override {
        Decorator::operation();
        addedBehavior();
    }
    
    void addedBehavior() {
        std::cout << "Added behavior from Decorator A" << std::endl;
    }
};

// 具体装饰器B
class ConcreteDecoratorB : public Decorator {
public:
    ConcreteDecoratorB(std::unique_ptr<Component> c) : Decorator(std::move(c)) {}
    
    void operation() override {
        Decorator::operation();
        addedBehavior();
    }
    
    void addedBehavior() {
        std::cout << "Added behavior from Decorator B" << std::endl;
    }
};

// 使用示例
int main() {
    auto component = std::make_unique<ConcreteComponent>();
    
    // 装饰组件
    auto decorated = std::make_unique<ConcreteDecoratorA>(
        std::make_unique<ConcreteDecoratorB>(std::move(component))
    );
    
    decorated->operation();
    
    return 0;
}
```

### 观察者模式 (Observer)
```cpp
#include <iostream>
#include <vector>
#include <algorithm>
#include <memory>

// 观察者接口
class Observer {
public:
    virtual ~Observer() = default;
    virtual void update(const std::string& message) = 0;
};

// 主题接口
class Subject {
public:
    virtual ~Subject() = default;
    virtual void attach(Observer* observer) = 0;
    virtual void detach(Observer* observer) = 0;
    virtual void notify() = 0;
};

// 具体主题
class ConcreteSubject : public Subject {
private:
    std::vector<Observer*> observers;
    std::string state;
    
public:
    void attach(Observer* observer) override {
        observers.push_back(observer);
    }
    
    void detach(Observer* observer) override {
        observers.erase(std::remove(observers.begin(), observers.end(), observer), observers.end());
    }
    
    void notify() override {
        for (auto observer : observers) {
            observer->update(state);
        }
    }
    
    void setState(const std::string& newState) {
        state = newState;
        notify();
    }
    
    std::string getState() const {
        return state;
    }
};

// 具体观察者
class ConcreteObserver : public Observer {
private:
    std::string name;
    
public:
    ConcreteObserver(const std::string& n) : name(n) {}
    
    void update(const std::string& message) override {
        std::cout << name << " received: " << message << std::endl;
    }
};

// 使用示例
int main() {
    ConcreteSubject subject;
    
    ConcreteObserver observer1("Observer 1");
    ConcreteObserver observer2("Observer 2");
    ConcreteObserver observer3("Observer 3");
    
    subject.attach(&observer1);
    subject.attach(&observer2);
    subject.attach(&observer3);
    
    subject.setState("State changed to A");
    std::cout << std::endl;
    
    subject.detach(&observer2);
    subject.setState("State changed to B");
    
    return 0;
}
```

## 行为型模式

### 策略模式 (Strategy)
```cpp
#include <iostream>
#include <memory>

// 策略接口
class Strategy {
public:
    virtual ~Strategy() = default;
    virtual void execute() = 0;
};

// 具体策略A
class ConcreteStrategyA : public Strategy {
public:
    void execute() override {
        std::cout << "Executing Strategy A" << std::endl;
    }
};

// 具体策略B
class ConcreteStrategyB : public Strategy {
public:
    void execute() override {
        std::cout << "Executing Strategy B" << std::endl;
    }
};

// 具体策略C
class ConcreteStrategyC : public Strategy {
public:
    void execute() override {
        std::cout << "Executing Strategy C" << std::endl;
    }
};

// 上下文
class Context {
private:
    std::unique_ptr<Strategy> strategy;
    
public:
    void setStrategy(std::unique_ptr<Strategy> s) {
        strategy = std::move(s);
    }
    
    void executeStrategy() {
        if (strategy) {
            strategy->execute();
        }
    }
};

// 使用示例
int main() {
    Context context;
    
    context.setStrategy(std::make_unique<ConcreteStrategyA>());
    context.executeStrategy();
    
    context.setStrategy(std::make_unique<ConcreteStrategyB>());
    context.executeStrategy();
    
    context.setStrategy(std::make_unique<ConcreteStrategyC>());
    context.executeStrategy();
    
    return 0;
}
```

### 命令模式 (Command)
```cpp
#include <iostream>
#include <memory>
#include <vector>

// 命令接口
class Command {
public:
    virtual ~Command() = default;
    virtual void execute() = 0;
    virtual void undo() = 0;
};

// 接收者
class Receiver {
public:
    void action() {
        std::cout << "Receiver action performed" << std::endl;
    }
    
    void undoAction() {
        std::cout << "Receiver action undone" << std::endl;
    }
};

// 具体命令
class ConcreteCommand : public Command {
private:
    Receiver* receiver;
    
public:
    ConcreteCommand(Receiver* r) : receiver(r) {}
    
    void execute() override {
        receiver->action();
    }
    
    void undo() override {
        receiver->undoAction();
    }
};

// 调用者
class Invoker {
private:
    std::vector<std::unique_ptr<Command>> commands;
    std::vector<std::unique_ptr<Command>> history;
    
public:
    void addCommand(std::unique_ptr<Command> cmd) {
        commands.push_back(std::move(cmd));
    }
    
    void executeCommands() {
        for (auto& cmd : commands) {
            cmd->execute();
            history.push_back(std::move(cmd));
        }
        commands.clear();
    }
    
    void undoLast() {
        if (!history.empty()) {
            history.back()->undo();
            history.pop_back();
        }
    }
};

// 使用示例
int main() {
    Receiver receiver;
    Invoker invoker;
    
    invoker.addCommand(std::make_unique<ConcreteCommand>(&receiver));
    invoker.addCommand(std::make_unique<ConcreteCommand>(&receiver));
    invoker.addCommand(std::make_unique<ConcreteCommand>(&receiver));
    
    invoker.executeCommands();
    std::cout << std::endl;
    
    invoker.undoLast();
    invoker.undoLast();
    
    return 0;
}
```

### 模板方法模式 (Template Method)
```cpp
#include <iostream>

// 抽象类
class AbstractClass {
public:
    virtual ~AbstractClass() = default;
    
    // 模板方法
    void templateMethod() {
        primitiveOperation1();
        primitiveOperation2();
        hook();
    }
    
    // 基本操作
    virtual void primitiveOperation1() = 0;
    virtual void primitiveOperation2() = 0;
    
    // 钩子方法 (可选)
    virtual void hook() {}
};

// 具体类A
class ConcreteClassA : public AbstractClass {
public:
    void primitiveOperation1() override {
        std::cout << "ConcreteClassA: Operation 1" << std::endl;
    }
    
    void primitiveOperation2() override {
        std::cout << "ConcreteClassA: Operation 2" << std::endl;
    }
};

// 具体类B
class ConcreteClassB : public AbstractClass {
public:
    void primitiveOperation1() override {
        std::cout << "ConcreteClassB: Operation 1" << std::endl;
    }
    
    void primitiveOperation2() override {
        std::cout << "ConcreteClassB: Operation 2" << std::endl;
    }
    
    void hook() override {
        std::cout << "ConcreteClassB: Hook method" << std::endl;
    }
};

// 使用示例
int main() {
    ConcreteClassA classA;
    ConcreteClassB classB;
    
    std::cout << "Class A:" << std::endl;
    classA.templateMethod();
    
    std::cout << "\nClass B:" << std::endl;
    classB.templateMethod();
    
    return 0;
}
```

## 现代C++设计模式

### RAII模式
```cpp
#include <iostream>
#include <memory>

class File {
private:
    FILE* file;
    
public:
    File(const char* filename, const char* mode) {
        file = fopen(filename, mode);
        if (!file) {
            throw std::runtime_error("Failed to open file");
        }
    }
    
    ~File() {
        if (file) {
            fclose(file);
        }
    }
    
    // 禁用拷贝
    File(const File&) = delete;
    File& operator=(const File&) = delete;
    
    // 允许移动
    File(File&& other) noexcept : file(other.file) {
        other.file = nullptr;
    }
    
    File& operator=(File&& other) noexcept {
        if (this != &other) {
            if (file) {
                fclose(file);
            }
            file = other.file;
            other.file = nullptr;
        }
        return *this;
    }
    
    void write(const std::string& content) {
        if (file) {
            fwrite(content.c_str(), 1, content.size(), file);
        }
    }
};

// 使用示例
int main() {
    try {
        File file("test.txt", "w");
        file.write("Hello, RAII!");
    } catch (const std::exception& e) {
        std::cerr << "Error: " << e.what() << std::endl;
    }
    
    return 0;
}
```

### Pimpl模式 (Pointer to Implementation)
```cpp
#include <iostream>
#include <memory>

// 头文件接口
class MyClass {
private:
    class Impl; // 前向声明
    std::unique_ptr<Impl> pimpl;
    
public:
    MyClass();
    ~MyClass();
    
    void doSomething();
    int getValue() const;
};

// 实现文件
class MyClass::Impl {
private:
    int value;
    
public:
    Impl() : value(42) {}
    
    void doSomething() {
        std::cout << "Doing something with value: " << value << std::endl;
    }
    
    int getValue() const {
        return value;
    }
};

// MyClass 实现
MyClass::MyClass() : pimpl(std::make_unique<Impl>()) {}
MyClass::~MyClass() = default;

void MyClass::doSomething() {
    pimpl->doSomething();
}

int MyClass::getValue() const {
    return pimpl->getValue();
}

// 使用示例
int main() {
    MyClass obj;
    obj.doSomething();
    std::cout << "Value: " << obj.getValue() << std::endl;
    
    return 0;
}
```

## 设计模式最佳实践

### 1. 优先使用智能指针
```cpp
std::unique_ptr<MyClass> obj = std::make_unique<MyClass>();
std::shared_ptr<MyClass> sharedObj = std::make_shared<MyClass>();
```

### 2. 使用移动语义
```cpp
class Resource {
private:
    std::unique_ptr<int[]> data;
    
public:
    Resource(Resource&& other) noexcept : data(std::move(other.data)) {}
    Resource& operator=(Resource&& other) noexcept {
        if (this != &other) {
            data = std::move(other.data);
        }
        return *this;
    }
};
```

### 3. 使用lambda表达式
```cpp
// 策略模式与lambda
std::function<void()> strategy = []() {
    std::cout << "Custom strategy" << std::endl;
};

// 命令模式与lambda
std::vector<std::function<void()>> commands;
commands.push_back([]() { std::cout << "Command 1" << std::endl; });
```

### 4. 考虑性能影响
- 虚函数调用有开销
- 动态内存分配可能影响性能
- 模板元编程增加编译时间但运行时高效

设计模式帮助创建可维护、可扩展的代码，但要根据具体需求选择合适的设计模式。