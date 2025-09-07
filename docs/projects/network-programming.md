# 网络编程项目

使用C++和Boost.Asio库创建一个简单的客户端-服务器应用程序，展示网络编程的基本概念。

## 项目概述

创建一个基于TCP的聊天应用程序，包含以下功能：
- 多客户端连接的服务器
- 实时消息广播
- 用户认证和会话管理
- 心跳检测和连接状态监控
- 简单的命令行界面

## 技术栈

- **Boost.Asio 1.70+**: 异步I/O操作和网络编程
- **C++17**: 现代C++特性（智能指针、lambda表达式等）
- **CMake**: 项目构建
- **OpenSSL**: 可选的安全通信支持
- **Google Test**: 单元测试框架

## 项目结构

```
network-chat/
├── include/
│   ├── Server.h
│   ├── Client.h
│   ├── Session.h
│   ├── Message.h
│   ├── Protocol.h
│   └── ThreadPool.h
├── src/
│   ├── server/
│   │   ├── main.cpp
│   │   ├── Server.cpp
│   │   ├── Session.cpp
│   │   └── ThreadPool.cpp
│   ├── client/
│   │   ├── main.cpp
│   │   └── Client.cpp
│   └── common/
│       ├── Message.cpp
│       └── Protocol.cpp
├── tests/
│   ├── test_server.cpp
│   ├── test_client.cpp
│   └── test_protocol.cpp
├── CMakeLists.txt
└── README.md
```

## 核心实现

### Protocol.h - 通信协议定义
```cpp
#ifndef PROTOCOL_H
#define PROTOCOL_H

#include <cstdint>
#include <string>
#include <vector>
#include <boost/asio.hpp>

namespace Protocol {

// 消息类型枚举
enum class MessageType : uint8_t {
    LOGIN = 0x01,
    LOGOUT = 0x02,
    MESSAGE = 0x03,
    BROADCAST = 0x04,
    ERROR = 0x05,
    HEARTBEAT = 0x06,
    USER_LIST = 0x07
};

// 消息头结构
struct MessageHeader {
    uint32_t message_length;    // 消息总长度
    MessageType message_type;   // 消息类型
    uint32_t timestamp;         // 时间戳
    uint32_t sequence_number;   // 序列号
};

// 完整的消息结构
class Message {
private:
    MessageHeader header;
    std::vector<uint8_t> payload;
    
public:
    Message(MessageType type, const std::string& data = "");
    
    // 序列化和反序列化
    std::vector<uint8_t> serialize() const;
    static Message deserialize(const std::vector<uint8_t>& data);
    
    // 获取消息内容
    MessageType getType() const { return header.message_type; }
    std::string getPayload() const;
    void setPayload(const std::string& data);
    
    // 工具方法
    static constexpr size_t header_size() {
        return sizeof(MessageHeader);
    }
    
    bool isValid() const;
};

// 协议错误异常
class ProtocolError : public std::runtime_error {
public:
    ProtocolError(const std::string& what) : std::runtime_error(what) {}
};

} // namespace Protocol

#endif
```

### Server.h - 服务器主类
```cpp
#ifndef SERVER_H
#define SERVER_H

#include <boost/asio.hpp>
#include <memory>
#include <unordered_set>
#include <thread>
#include <atomic>
#include "Session.h"
#include "ThreadPool.h"

class Server {
private:
    boost::asio::io_context io_context;
    boost::asio::ip::tcp::acceptor acceptor;
    std::unique_ptr<boost::asio::io_context::work> work;
    
    std::unordered_set<std::shared_ptr<Session>> sessions;
    std::mutex sessions_mutex;
    
    ThreadPool thread_pool;
    std::atomic<bool> is_running;
    
    // 服务器配置
    unsigned short port;
    int max_clients;
    
    void start_accept();
    void handle_accept(std::shared_ptr<Session> new_session, 
                      const boost::system::error_code& error);
    
    void remove_session(std::shared_ptr<Session> session);
    
public:
    Server(unsigned short port, int max_clients = 100);
    ~Server();
    
    void run();
    void stop();
    
    void broadcast(const Protocol::Message& message, 
                  std::shared_ptr<Session> exclude = nullptr);
    
    std::vector<std::string> get_connected_users() const;
    size_t get_client_count() const;
    
    unsigned short get_port() const { return port; }
    bool is_running() const { return is_running.load(); }
};

#endif
```

### Session.h - 客户端会话管理
```cpp
#ifndef SESSION_H
#define SESSION_H

#include <boost/asio.hpp>
#include <memory>
#include <string>
#include <queue>
#include "Message.h"
#include "Protocol.h"

class Server;

class Session : public std::enable_shared_from_this<Session> {
private:
    boost::asio::ip::tcp::socket socket;
    Server& server;
    
    std::string username;
    bool authenticated;
    
    // 读写缓冲区
    std::vector<uint8_t> read_buffer;
    std::vector<uint8_t> write_buffer;
    std::queue<Protocol::Message> message_queue;
    
    // 超时和心跳
    boost::asio::steady_timer heartbeat_timer;
    std::atomic<bool> heartbeat_received;
    
    void start_read();
    void handle_read(const boost::system::error_code& error, 
                    size_t bytes_transferred);
    
    void start_write();
    void handle_write(const boost::system::error_code& error, 
                     size_t bytes_transferred);
    
    void handle_message(const Protocol::Message& message);
    void send_message(const Protocol::Message& message);
    
    void start_heartbeat();
    void check_heartbeat();
    
public:
    Session(boost::asio::ip::tcp::socket socket, Server& server);
    ~Session();
    
    void start();
    void stop();
    
    const std::string& get_username() const { return username; }
    bool is_authenticated() const { return authenticated; }
    boost::asio::ip::tcp::endpoint get_endpoint() const;
    
    void deliver(const Protocol::Message& message);
};

#endif
```

### Client.h - 客户端实现
```cpp
#ifndef CLIENT_H
#define CLIENT_H

#include <boost/asio.hpp>
#include <thread>
#include <atomic>
#include <functional>
#include "Message.h"
#include "Protocol.h"

class Client {
public:
    using MessageHandler = std::function<void(const Protocol::Message&)>;
    using ErrorHandler = std::function<void(const std::string&)>;
    
private:
    boost::asio::io_context io_context;
    boost::asio::ip::tcp::socket socket;
    std::unique_ptr<boost::asio::io_context::work> work;
    std::thread io_thread;
    
    std::vector<uint8_t> read_buffer;
    std::atomic<bool> connected;
    std::atomic<bool> authenticated;
    
    MessageHandler message_handler;
    ErrorHandler error_handler;
    
    std::string username;
    std::string server_address;
    unsigned short server_port;
    
    void start_read();
    void handle_read(const boost::system::error_code& error, 
                    size_t bytes_transferred);
    
    void handle_message(const Protocol::Message& message);
    void handle_error(const std::string& error_message);
    
public:
    Client(const std::string& address, unsigned short port);
    ~Client();
    
    bool connect();
    void disconnect();
    bool is_connected() const { return connected.load(); }
    
    bool login(const std::string& username, const std::string& password);
    bool logout();
    
    void send_message(const std::string& content);
    void send_heartbeat();
    
    void set_message_handler(MessageHandler handler) { 
        message_handler = std::move(handler); 
    }
    
    void set_error_handler(ErrorHandler handler) { 
        error_handler = std::move(handler); 
    }
    
    const std::string& get_username() const { return username; }
};

#endif
```

### ThreadPool.h - 线程池实现
```cpp
#ifndef THREAD_POOL_H
#define THREAD_POOL_H

#include <vector>
#include <thread>
#include <queue>
#include <functional>
#include <mutex>
#include <condition_variable>
#include <future>
#include <atomic>

class ThreadPool {
private:
    std::vector<std::thread> workers;
    std::queue<std::function<void()>> tasks;
    
    std::mutex queue_mutex;
    std::condition_variable condition;
    std::atomic<bool> stop;
    
public:
    ThreadPool(size_t threads = std::thread::hardware_concurrency());
    ~ThreadPool();
    
    template<class F, class... Args>
    auto enqueue(F&& f, Args&&... args) 
        -> std::future<typename std::result_of<F(Args...)>::type>;
    
    size_t get_task_count() const;
    size_t get_thread_count() const;
    
    void wait_all();
};

template<class F, class... Args>
auto ThreadPool::enqueue(F&& f, Args&&... args) 
    -> std::future<typename std::result_of<F(Args...)>::type> {
    
    using return_type = typename std::result_of<F(Args...)>::type;
    
    auto task = std::make_shared<std::packaged_task<return_type()>>(
        std::bind(std::forward<F>(f), std::forward<Args>(args)...)
    );
    
    std::future<return_type> res = task->get_future();
    {
        std::unique_lock<std::mutex> lock(queue_mutex);
        if (stop) {
            throw std::runtime_error("enqueue on stopped ThreadPool");
        }
        tasks.emplace([task](){ (*task)(); });
    }
    condition.notify_one();
    return res;
}

#endif
```

## 实现文件

### Protocol.cpp
```cpp
#include "Protocol.h"
#include <stdexcept>
#include <chrono>
#include <arpa/inet.h>

namespace Protocol {

Message::Message(MessageType type, const std::string& data) {
    header.message_type = type;
    header.timestamp = std::chrono::system_clock::now().time_since_epoch().count();
    header.sequence_number = 0;
    setPayload(data);
}

std::vector<uint8_t> Message::serialize() const {
    std::vector<uint8_t> buffer(header_size() + payload.size());
    
    // 拷贝消息头
    MessageHeader network_header = header;
    network_header.message_length = htonl(header.message_length);
    network_header.timestamp = htonl(header.timestamp);
    network_header.sequence_number = htonl(header.sequence_number);
    
    std::memcpy(buffer.data(), &network_header, header_size());
    
    // 拷贝负载
    if (!payload.empty()) {
        std::memcpy(buffer.data() + header_size(), payload.data(), payload.size());
    }
    
    return buffer;
}

Message Message::deserialize(const std::vector<uint8_t>& data) {
    if (data.size() < header_size()) {
        throw ProtocolError("Message too short");
    }
    
    Message message;
    std::memcpy(&message.header, data.data(), header_size());
    
    // 转换网络字节序到主机字节序
    message.header.message_length = ntohl(message.header.message_length);
    message.header.timestamp = ntohl(message.header.timestamp);
    message.header.sequence_number = ntohl(message.header.sequence_number);
    
    if (data.size() != message.header.message_length) {
        throw ProtocolError("Message length mismatch");
    }
    
    // 拷贝负载
    size_t payload_size = data.size() - header_size();
    if (payload_size > 0) {
        message.payload.resize(payload_size);
        std::memcpy(message.payload.data(), data.data() + header_size(), payload_size);
    }
    
    return message;
}

std::string Message::getPayload() const {
    return std::string(payload.begin(), payload.end());
}

void Message::setPayload(const std::string& data) {
    payload.assign(data.begin(), data.end());
    header.message_length = header_size() + payload.size();
}

bool Message::isValid() const {
    return header.message_length >= header_size() && 
           static_cast<uint8_t>(header.message_type) <= 0x07;
}

} // namespace Protocol
```

### Server.cpp
```cpp
#include "Server.h"
#include <iostream>
#include <boost/bind/bind.hpp>

Server::Server(unsigned short port, int max_clients) 
    : acceptor(io_context, boost::asio::ip::tcp::endpoint(boost::asio::ip::tcp::v4(), port)),
      port(port), max_clients(max_clients), thread_pool(4), is_running(false) {
    
    work = std::make_unique<boost::asio::io_context::work>(io_context);
}

Server::~Server() {
    stop();
}

void Server::run() {
    is_running = true;
    
    // 启动IO上下文处理线程
    for (int i = 0; i < 4; ++i) {
        thread_pool.enqueue([this]() {
            io_context.run();
        });
    }
    
    start_accept();
    std::cout << "Server started on port " << port << std::endl;
}

void Server::stop() {
    is_running = false;
    work.reset();
    io_context.stop();
    
    {
        std::lock_guard<std::mutex> lock(sessions_mutex);
        for (auto& session : sessions) {
            session->stop();
        }
        sessions.clear();
    }
    
    thread_pool.wait_all();
}

void Server::start_accept() {
    auto new_session = std::make_shared<Session>(
        boost::asio::ip::tcp::socket(io_context), *this
    );
    
    acceptor.async_accept(new_session->get_socket(),
        boost::bind(&Server::handle_accept, this, new_session,
            boost::asio::placeholders::error));
}

void Server::handle_accept(std::shared_ptr<Session> new_session, 
                          const boost::system::error_code& error) {
    if (!error) {
        if (sessions.size() < max_clients) {
            {
                std::lock_guard<std::mutex> lock(sessions_mutex);
                sessions.insert(new_session);
            }
            new_session->start();
            std::cout << "New client connected. Total: " << sessions.size() << std::endl;
        } else {
            std::cout << "Client rejected: server full" << std::endl;
        }
    } else {
        std::cerr << "Accept error: " << error.message() << std::endl;
    }
    
    if (is_running) {
        start_accept();
    }
}

void Server::broadcast(const Protocol::Message& message, 
                      std::shared_ptr<Session> exclude) {
    std::lock_guard<std::mutex> lock(sessions_mutex);
    for (auto& session : sessions) {
        if (session != exclude && session->is_authenticated()) {
            session->deliver(message);
        }
    }
}

void Server::remove_session(std::shared_ptr<Session> session) {
    std::lock_guard<std::mutex> lock(sessions_mutex);
    sessions.erase(session);
    std::cout << "Client disconnected. Total: " << sessions.size() << std::endl;
}

std::vector<std::string> Server::get_connected_users() const {
    std::vector<std::string> users;
    std::lock_guard<std::mutex> lock(sessions_mutex);
    for (const auto& session : sessions) {
        if (session->is_authenticated()) {
            users.push_back(session->get_username());
        }
    }
    return users;
}

size_t Server::get_client_count() const {
    std::lock_guard<std::mutex> lock(sessions_mutex);
    return sessions.size();
}
```

### Session.cpp
```cpp
#include "Session.h"
#include "Server.h"
#include <iostream>
#include <boost/bind/bind.hpp>

Session::Session(boost::asio::ip::tcp::socket socket, Server& server)
    : socket(std::move(socket)), server(server), authenticated(false),
      heartbeat_timer(socket.get_executor()), heartbeat_received(false) {
    
    read_buffer.resize(1024);
}

Session::~Session() {
    stop();
}

void Session::start() {
    start_read();
    start_heartbeat();
}

void Session::stop() {
    boost::system::error_code ec;
    socket.close(ec);
    heartbeat_timer.cancel();
    
    if (authenticated) {
        Protocol::Message logout_msg(Protocol::MessageType::LOGOUT);
        server.broadcast(logout_msg, shared_from_this());
    }
    
    server.remove_session(shared_from_this());
}

void Session::start_read() {
    auto self = shared_from_this();
    socket.async_read_some(boost::asio::buffer(read_buffer),
        [this, self](boost::system::error_code ec, size_t length) {
            if (!ec) {
                // 处理接收到的数据
                handle_read(ec, length);
                start_read();
            } else {
                stop();
            }
        });
}

void Session::handle_read(const boost::system::error_code& ec, size_t length) {
    if (ec) {
        stop();
        return;
    }
    
    try {
        // 解析消息
        std::vector<uint8_t> data(read_buffer.begin(), read_buffer.begin() + length);
        Protocol::Message message = Protocol::Message::deserialize(data);
        
        if (message.isValid()) {
            handle_message(message);
        } else {
            throw Protocol::ProtocolError("Invalid message format");
        }
    } catch (const Protocol::ProtocolError& e) {
        std::cerr << "Protocol error: " << e.what() << std::endl;
        Protocol::Message error_msg(Protocol::MessageType::ERROR);
        error_msg.setPayload(e.what());
        send_message(error_msg);
    }
}

void Session::handle_message(const Protocol::Message& message) {
    switch (message.getType()) {
        case Protocol::MessageType::LOGIN: {
            // 处理登录逻辑
            std::string credentials = message.getPayload();
            // 简单的认证逻辑
            if (!credentials.empty()) {
                username = credentials;
                authenticated = true;
                
                Protocol::Message login_ok(Protocol::MessageType::LOGIN);
                login_ok.setPayload("Login successful");
                send_message(login_ok);
                
                // 广播用户加入消息
                Protocol::Message broadcast_msg(Protocol::MessageType::BROADCAST);
                broadcast_msg.setPayload(username + " joined the chat");
                server.broadcast(broadcast_msg);
            }
            break;
        }
        case Protocol::MessageType::MESSAGE: {
            if (authenticated) {
                // 广播消息
                Protocol::Message broadcast_msg(Protocol::MessageType::BROADCAST);
                broadcast_msg.setPayload(username + ": " + message.getPayload());
                server.broadcast(broadcast_msg);
            }
            break;
        }
        case Protocol::MessageType::HEARTBEAT: {
            heartbeat_received = true;
            break;
        }
        default:
            break;
    }
}

void Session::deliver(const Protocol::Message& message) {
    bool write_in_progress = !message_queue.empty();
    message_queue.push(message);
    
    if (!write_in_progress) {
        start_write();
    }
}

void Session::start_write() {
    if (message_queue.empty()) {
        return;
    }
    
    Protocol::Message message = message_queue.front();
    message_queue.pop();
    
    auto data = message.serialize();
    auto self = shared_from_this();
    
    boost::asio::async_write(socket, boost::asio::buffer(data),
        [this, self](boost::system::error_code ec, size_t /*length*/) {
            if (!ec) {
                if (!message_queue.empty()) {
                    start_write();
                }
            } else {
                stop();
            }
        });
}

void Session::start_heartbeat() {
    heartbeat_timer.expires_after(std::chrono::seconds(30));
    heartbeat_timer.async_wait(
        [this](boost::system::error_code ec) {
            if (!ec) {
                check_heartbeat();
            }
        });
}

void Session::check_heartbeat() {
    if (!heartbeat_received) {
        std::cout << "Client " << username << " heartbeat timeout" << std::endl;
        stop();
        return;
    }
    
    heartbeat_received = false;
    
    // 发送心跳请求
    Protocol::Message heartbeat(Protocol::MessageType::HEARTBEAT);
    deliver(heartbeat);
    
    start_heartbeat();
}
```

### Client.cpp
```cpp
#include "Client.h"
#include <iostream>
#include <boost/bind/bind.hpp>

Client::Client(const std::string& address, unsigned short port)
    : socket(io_context), server_address(address), server_port(port),
      connected(false), authenticated(false) {
    
    work = std::make_unique<boost::asio::io_context::work>(io_context);
}

Client::~Client() {
    disconnect();
}

bool Client::connect() {
    try {
        boost::asio::ip::tcp::resolver resolver(io_context);
        auto endpoints = resolver.resolve(server_address, std::to_string(server_port));
        
        boost::asio::connect(socket, endpoints);
        connected = true;
        
        // 启动IO线程
        io_thread = std::thread([this]() { io_context.run(); });
        
        start_read();
        return true;
    } catch (const std::exception& e) {
        std::cerr << "Connection failed: " << e.what() << std::endl;
        return false;
    }
}

void Client::disconnect() {
    connected = false;
    work.reset();
    
    boost::system::error_code ec;
    socket.close(ec);
    
    if (io_thread.joinable()) {
        io_thread.join();
    }
}

bool Client::login(const std::string& user, const std::string& password) {
    Protocol::Message login_msg(Protocol::MessageType::LOGIN);
    login_msg.setPayload(user);
    
    try {
        auto data = login_msg.serialize();
        boost::asio::write(socket, boost::asio::buffer(data));
        
        // 等待登录响应
        std::vector<uint8_t> response(1024);
        size_t length = socket.read_some(boost::asio::buffer(response));
        
        Protocol::Message response_msg = Protocol::Message::deserialize(
            std::vector<uint8_t>(response.begin(), response.begin() + length));
        
        if (response_msg.getType() == Protocol::MessageType::LOGIN) {
            username = user;
            authenticated = true;
            return true;
        }
    } catch (const std::exception& e) {
        handle_error("Login failed: " + std::string(e.what()));
    }
    
    return false;
}

void Client::send_message(const std::string& content) {
    if (!connected || !authenticated) {
        handle_error("Not connected or authenticated");
        return;
    }
    
    Protocol::Message msg(Protocol::MessageType::MESSAGE);
    msg.setPayload(content);
    
    try {
        auto data = msg.serialize();
        boost::asio::write(socket, boost::asio::buffer(data));
    } catch (const std::exception& e) {
        handle_error("Send message failed: " + std::string(e.what()));
    }
}

void Client::start_read() {
    auto self = shared_from_this();
    socket.async_read_some(boost::asio::buffer(read_buffer),
        [this](boost::system::error_code ec, size_t length) {
            if (!ec) {
                try {
                    std::vector<uint8_t> data(read_buffer.begin(), read_buffer.begin() + length);
                    Protocol::Message message = Protocol::Message::deserialize(data);
                    
                    if (message_handler) {
                        message_handler(message);
                    }
                    
                    start_read();
                } catch (const Protocol::ProtocolError& e) {
                    handle_error("Protocol error: " + std::string(e.what()));
                }
            } else {
                handle_error("Read error: " + ec.message());
            }
        });
}

void Client::handle_error(const std::string& error_message) {
    std::cerr << error_message << std::endl;
    if (error_handler) {
        error_handler(error_message);
    }
    disconnect();
}
```

## CMakeLists.txt
```cmake
cmake_minimum_required(VERSION 3.12)
project(NetworkChat VERSION 1.0.0)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# 查找Boost
find_package(Boost 1.70.0 REQUIRED COMPONENTS system)

# 服务器可执行文件
add_executable(chat-server
    src/server/main.cpp
    src/Server.cpp
    src/Session.cpp
    src/ThreadPool.cpp
    src/common/Message.cpp
    src/common/Protocol.cpp
)

target_include_directories(chat-server PRIVATE include)
target_link_libraries(chat-server Boost::system pthread)

# 客户端可执行文件
add_executable(chat-client
    src/client/main.cpp
    src/Client.cpp
    src/common/Message.cpp
    src/common/Protocol.cpp
)

target_include_directories(chat-client PRIVATE include)
target_link_libraries(chat-client Boost::system pthread)

# 测试可执行文件
enable_testing()
add_executable(test-network
    tests/test_server.cpp
    tests/test_client.cpp
    tests/test_protocol.cpp
    src/Server.cpp
    src/Session.cpp
    src/ThreadPool.cpp
    src/common/Message.cpp
    src/common/Protocol.cpp
)

target_include_directories(test-network PRIVATE include)
target_link_libraries(test-network Boost::system pthread GTest::gtest GTest::gtest_main)

add_test(NAME NetworkTests COMMAND test-network)
```

## 编译和运行

### 安装依赖
```bash
# Ubuntu/Debian
sudo apt-get install libboost-all-dev libssl-dev

# macOS with Homebrew
brew install boost openssl

# Windows: 下载Boost并设置环境变量
```

### 编译项目
```bash
mkdir build
cd build
cmake ..
make

# 启动服务器
./chat-server 8080

# 启动客户端 (另一个终端)
./chat-client localhost 8080
```

## 扩展功能

1. **加密通信**: 使用OpenSSL实现TLS加密
2. **数据库集成**: 用户信息和消息历史存储
3. **Web界面**: 使用WebSocket提供浏览器客户端
4. **集群支持**: 多服务器负载均衡
5. **消息持久化**: 消息队列和数据库存储
6. **监控系统**: 性能监控和日志记录
7. **API网关**: RESTful API接口

这个网络编程项目涵盖了C++网络开发的核心概念，包括异步I/O、多线程、协议设计、错误处理和资源管理等。