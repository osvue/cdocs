# 游戏开发项目

使用C++和SFML库创建一个简单的2D游戏，展示游戏开发的基本概念和技术。

## 项目概述

创建一个2D太空射击游戏，包含以下功能：
- 玩家控制的飞船
- 敌人生成和移动
- 射击和碰撞检测
- 分数系统和生命值
- 游戏状态管理

## 技术栈

- **SFML 2.5+**: 图形、音频和输入处理
- **C++17**: 现代C++特性
- **CMake**: 项目构建
- **Git**: 版本控制

## 项目结构

```
space-shooter/
├── include/
│   ├── Game.h
│   ├── Player.h
│   ├── Enemy.h
│   ├── Bullet.h
│   ├── GameState.h
│   └── ResourceManager.h
├── src/
│   ├── main.cpp
│   ├── Game.cpp
│   ├── Player.cpp
│   ├── Enemy.cpp
│   ├── Bullet.cpp
│   ├── GameState.cpp
│   └── ResourceManager.cpp
├── assets/
│   ├── textures/
│   ├── sounds/
│   └── fonts/
├── CMakeLists.txt
└── README.md
```

## 核心实现

### Game.h
```cpp
#ifndef GAME_H
#define GAME_H

#include <SFML/Graphics.hpp>
#include <memory>
#include "Player.h"
#include "Enemy.h"
#include "Bullet.h"
#include "GameState.h"
#include "ResourceManager.h"

class Game {
private:
    sf::RenderWindow window;
    sf::Clock clock;
    sf::Time deltaTime;
    
    std::unique_ptr<GameState> currentState;
    ResourceManager resources;
    
    void processEvents();
    void update();
    void render();
    
public:
    Game();
    ~Game();
    
    void run();
    void changeState(std::unique_ptr<GameState> newState);
    
    sf::RenderWindow& getWindow() { return window; }
    ResourceManager& getResources() { return resources; }
};

#endif
```

### Player.h
```cpp
#ifndef PLAYER_H
#define PLAYER_H

#include <SFML/Graphics.hpp>
#include <memory>
#include <vector>
#include "Bullet.h"

class Player {
private:
    sf::Sprite sprite;
    sf::Vector2f velocity;
    float speed;
    int health;
    int score;
    
    std::vector<std::unique_ptr<Bullet>> bullets;
    sf::Time shootCooldown;
    sf::Time lastShotTime;
    
    void move(float dx, float dy);
    void keepInBounds();
    
public:
    Player();
    
    void update(sf::Time deltaTime);
    void draw(sf::RenderWindow& window) const;
    void handleInput();
    void shoot();
    
    void takeDamage(int damage);
    void addScore(int points);
    
    bool isAlive() const { return health > 0; }
    int getHealth() const { return health; }
    int getScore() const { return score; }
    
    sf::FloatRect getBounds() const;
    const std::vector<std::unique_ptr<Bullet>>& getBullets() const { return bullets; }
};

#endif
```

### Enemy.h
```cpp
#ifndef ENEMY_H
#define ENEMY_H

#include <SFML/Graphics.hpp>
#include <memory>
#include <vector>

enum class EnemyType {
    BASIC,
    FAST,
    STRONG,
    BOSS
};

class Enemy {
private:
    sf::Sprite sprite;
    sf::Vector2f velocity;
    EnemyType type;
    int health;
    int damage;
    int scoreValue;
    
    static std::vector<sf::Texture> textures;
    
public:
    Enemy(EnemyType type, sf::Vector2f position);
    
    void update(sf::Time deltaTime);
    void draw(sf::RenderWindow& window) const;
    
    void takeDamage(int damage);
    bool isAlive() const { return health > 0; }
    
    sf::FloatRect getBounds() const;
    int getDamage() const { return damage; }
    int getScoreValue() const { return scoreValue; }
    
    static void loadTextures();
};

#endif
```

### Bullet.h
```cpp
#ifndef BULLET_H
#define BULLET_H

#include <SFML/Graphics.hpp>

enum class BulletType {
    PLAYER,
    ENEMY
};

class Bullet {
private:
    sf::Sprite sprite;
    sf::Vector2f velocity;
    BulletType type;
    int damage;
    
public:
    Bullet(BulletType type, sf::Vector2f position, sf::Vector2f direction);
    
    void update(sf::Time deltaTime);
    void draw(sf::RenderWindow& window) const;
    
    bool isActive() const;
    sf::FloatRect getBounds() const;
    BulletType getType() const { return type; }
    int getDamage() const { return damage; }
};

#endif
```

### GameState.h
```cpp
#ifndef GAMESTATE_H
#define GAMESTATE_H

#include <SFML/Graphics.hpp>
#include <memory>

class Game;

class GameState {
public:
    virtual ~GameState() = default;
    
    virtual void handleEvents(Game& game) = 0;
    virtual void update(Game& game, sf::Time deltaTime) = 0;
    virtual void render(Game& game) = 0;
};

class MainMenuState : public GameState {
public:
    void handleEvents(Game& game) override;
    void update(Game& game, sf::Time deltaTime) override;
    void render(Game& game) override;
};

class PlayingState : public GameState {
public:
    void handleEvents(Game& game) override;
    void update(Game& game, sf::Time deltaTime) override;
    void render(Game& game) override;
};

class GameOverState : public GameState {
public:
    void handleEvents(Game& game) override;
    void update(Game& game, sf::Time deltaTime) override;
    void render(Game& game) override;
};

#endif
```

### ResourceManager.h
```cpp
#ifndef RESOURCE_MANAGER_H
#define RESOURCE_MANAGER_H

#include <SFML/Graphics.hpp>
#include <SFML/Audio.hpp>
#include <unordered_map>
#include <string>
#include <memory>

class ResourceManager {
private:
    std::unordered_map<std::string, sf::Texture> textures;
    std::unordered_map<std::string, sf::Font> fonts;
    std::unordered_map<std::string, sf::SoundBuffer> soundBuffers;
    
public:
    bool loadTexture(const std::string& name, const std::string& filename);
    bool loadFont(const std::string& name, const std::string& filename);
    bool loadSoundBuffer(const std::string& name, const std::string& filename);
    
    sf::Texture& getTexture(const std::string& name);
    sf::Font& getFont(const std::string& name);
    sf::SoundBuffer& getSoundBuffer(const std::string& name);
};

#endif
```

## 实现文件

### Game.cpp
```cpp
#include "Game.h"
#include "MainMenuState.h"
#include <iostream>

Game::Game() : window(sf::VideoMode(800, 600), "Space Shooter") {
    window.setFramerateLimit(60);
    
    // 加载资源
    if (!resources.loadTexture("player", "assets/textures/player.png")) {
        std::cerr << "Failed to load player texture!" << std::endl;
    }
    // 加载其他资源...
    
    currentState = std::make_unique<MainMenuState>();
}

Game::~Game() {}

void Game::run() {
    while (window.isOpen()) {
        deltaTime = clock.restart();
        
        processEvents();
        update();
        render();
    }
}

void Game::processEvents() {
    sf::Event event;
    while (window.pollEvent(event)) {
        if (event.type == sf::Event::Closed) {
            window.close();
        }
        currentState->handleEvents(*this);
    }
}

void Game::update() {
    currentState->update(*this, deltaTime);
}

void Game::render() {
    window.clear(sf::Color::Black);
    currentState->render(*this);
    window.display();
}

void Game::changeState(std::unique_ptr<GameState> newState) {
    currentState = std::move(newState);
}
```

### Player.cpp
```cpp
#include "Player.h"
#include "Game.h"
#include <iostream>

Player::Player() : speed(300.0f), health(100), score(0) {
    // 初始化精灵等
}

void Player::update(sf::Time deltaTime) {
    // 更新位置
    sprite.move(velocity * deltaTime.asSeconds());
    keepInBounds();
    
    // 更新子弹
    for (auto it = bullets.begin(); it != bullets.end();) {
        (*it)->update(deltaTime);
        if (!(*it)->isActive()) {
            it = bullets.erase(it);
        } else {
            ++it;
        }
    }
}

void Player::draw(sf::RenderWindow& window) const {
    window.draw(sprite);
    for (const auto& bullet : bullets) {
        bullet->draw(window);
    }
}

void Player::handleInput() {
    velocity.x = 0;
    velocity.y = 0;
    
    if (sf::Keyboard::isKeyPressed(sf::Keyboard::Left)) {
        velocity.x = -speed;
    }
    if (sf::Keyboard::isKeyPressed(sf::Keyboard::Right)) {
        velocity.x = speed;
    }
    if (sf::Keyboard::isKeyPressed(sf::Keyboard::Up)) {
        velocity.y = -speed;
    }
    if (sf::Keyboard::isKeyPressed(sf::Keyboard::Down)) {
        velocity.y = speed;
    }
    if (sf::Keyboard::isKeyPressed(sf::Keyboard::Space)) {
        shoot();
    }
}

void Player::shoot() {
    sf::Time currentTime = clock.getElapsedTime();
    if (currentTime - lastShotTime >= shootCooldown) {
        bullets.push_back(std::make_unique<Bullet>(
            BulletType::PLAYER, 
            sprite.getPosition(), 
            sf::Vector2f(0, -1)
        ));
        lastShotTime = currentTime;
    }
}

void Player::takeDamage(int damage) {
    health -= damage;
    if (health < 0) health = 0;
}

void Player::addScore(int points) {
    score += points;
}

sf::FloatRect Player::getBounds() const {
    return sprite.getGlobalBounds();
}

void Player::keepInBounds() {
    sf::FloatRect bounds = sprite.getGlobalBounds();
    sf::Vector2f position = sprite.getPosition();
    
    if (position.x < 0) sprite.setPosition(0, position.y);
    if (position.x + bounds.width > 800) sprite.setPosition(800 - bounds.width, position.y);
    if (position.y < 0) sprite.setPosition(position.x, 0);
    if (position.y + bounds.height > 600) sprite.setPosition(position.x, 600 - bounds.height);
}
```

### main.cpp
```cpp
#include "Game.h"

int main() {
    try {
        Game game;
        game.run();
    } catch (const std::exception& e) {
        std::cerr << "Game crashed: " << e.what() << std::endl;
        return 1;
    }
    
    return 0;
}
```

## CMakeLists.txt
```cmake
cmake_minimum_required(VERSION 3.12)
project(SpaceShooter VERSION 1.0.0)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# 查找SFML
find_package(SFML 2.5 COMPONENTS graphics window system audio REQUIRED)

# 可执行文件
add_executable(space-shooter
    src/main.cpp
    src/Game.cpp
    src/Player.cpp
    src/Enemy.cpp
    src/Bullet.cpp
    src/GameState.cpp
    src/ResourceManager.cpp
)

# 包含目录
target_include_directories(space-shooter PRIVATE include)

# 链接SFML
target_link_libraries(space-shooter sfml-graphics sfml-window sfml-system sfml-audio)

# 复制资源文件
add_custom_command(TARGET space-shooter POST_BUILD
    COMMAND ${CMAKE_COMMAND} -E copy_directory
    ${CMAKE_SOURCE_DIR}/assets
    $<TARGET_FILE_DIR:space-shooter>/assets
)
```

## 游戏特性

### 1. 实体组件系统
```cpp
// 简单的ECS实现
class Entity {
private:
    std::unordered_map<std::type_index, std::unique_ptr<Component>> components;
    
public:
    template<typename T, typename... Args>
    T& addComponent(Args&&... args) {
        auto component = std::make_unique<T>(std::forward<Args>(args)...);
        auto& ref = *component;
        components[typeid(T)] = std::move(component);
        return ref;
    }
    
    template<typename T>
    T* getComponent() {
        auto it = components.find(typeid(T));
        return it != components.end() ? static_cast<T*>(it->second.get()) : nullptr;
    }
};
```

### 2. 粒子系统
```cpp
class ParticleSystem {
private:
    struct Particle {
        sf::Vector2f position;
        sf::Vector2f velocity;
        sf::Color color;
        float lifetime;
        float totalLifetime;
    };
    
    std::vector<Particle> particles;
    sf::VertexArray vertices;
    
public:
    void emit(sf::Vector2f position, int count);
    void update(sf::Time deltaTime);
    void draw(sf::RenderWindow& window);
};
```

### 3. 动画系统
```cpp
class Animation {
private:
    sf::Sprite& sprite;
    std::vector<sf::IntRect> frames;
    sf::Time frameTime;
    sf::Time currentTime;
    int currentFrame;
    bool looping;
    
public:
    Animation(sf::Sprite& sprite, const std::vector<sf::IntRect>& frames, 
              sf::Time frameTime, bool looping = true);
    
    void update(sf::Time deltaTime);
    void reset();
    bool isFinished() const;
};
```

## 编译和运行

### 安装SFML
```bash
# Ubuntu/Debian
sudo apt-get install libsfml-dev

# macOS with Homebrew
brew install sfml

# Windows: 下载SFML并设置环境变量
```

### 编译项目
```bash
mkdir build
cd build
cmake ..
make
./space-shooter
```

## 扩展功能

1. **关卡系统**: 设计多个关卡，每个关卡有不同的敌人配置
2. **能量系统**: 添加特殊武器和能力升级
3. **存档系统**: 保存游戏进度和高分
4. **多人模式**: 添加本地或网络多人游戏
5. **编辑器**: 创建关卡编辑器工具

这个游戏项目涵盖了C++游戏开发的核心概念，包括图形渲染、输入处理、游戏逻辑、资源管理和状态模式等。