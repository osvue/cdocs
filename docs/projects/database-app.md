# 数据库应用项目

使用C++和SQLite3创建一个简单的数据库应用程序，展示数据库操作和ORM的基本概念。

## 项目概述

创建一个学生信息管理系统，包含以下功能：
- 学生信息的CRUD操作
- 课程管理和成绩录入
- 数据查询和统计报表
- 简单的ORM实现
- 数据备份和恢复

## 技术栈

- **SQLite3**: 嵌入式数据库引擎
- **C++17**: 现代C++特性
- **CMake**: 项目构建
- **Google Test**: 单元测试框架
- **nlohmann/json**: JSON序列化支持

## 项目结构

```
student-management/
├── include/
│   ├── Database.h
│   ├── Student.h
│   ├── Course.h
│   ├── Grade.h
│   ├── ORM.h
│   ├── QueryBuilder.h
│   └── ReportGenerator.h
├── src/
│   ├── main.cpp
│   ├── Database.cpp
│   ├── Student.cpp
│   ├── Course.cpp
│   ├── Grade.cpp
│   ├── ORM.cpp
│   ├── QueryBuilder.cpp
│   └── ReportGenerator.cpp
├── tests/
│   ├── test_database.cpp
│   ├── test_orm.cpp
│   └── test_queries.cpp
├── data/
│   └── student.db
├── CMakeLists.txt
└── README.md
```

## 核心实现

### Database.h - 数据库连接和管理
```cpp
#ifndef DATABASE_H
#define DATABASE_H

#include <sqlite3.h>
#include <string>
#include <memory>
#include <functional>
#include <vector>
#include <stdexcept>

class DatabaseException : public std::runtime_error {
public:
    DatabaseException(const std::string& message, int error_code = 0)
        : std::runtime_error(message + " (code: " + std::to_string(error_code) + ")"),
          error_code(error_code) {}
    
    int get_error_code() const { return error_code; }
    
private:
    int error_code;
};

class Database {
public:
    using Callback = std::function<int(int, char**, char**)>;
    
    Database(const std::string& filename);
    ~Database();
    
    void execute(const std::string& sql);
    void execute(const std::string& sql, const Callback& callback);
    
    template<typename... Args>
    void execute_with_params(const std::string& sql, Args&&... args);
    
    template<typename T>
    T execute_scalar(const std::string& sql);
    
    int get_last_insert_id() const;
    bool table_exists(const std::string& table_name);
    
    void begin_transaction();
    void commit();
    void rollback();
    
    void backup(const std::string& backup_file);
    void restore(const std::string& backup_file);
    
    static std::string escape_string(const std::string& str);
    
private:
    sqlite3* db;
    std::string filename;
    
    void check_error(int result, const std::string& operation);
    static int default_callback(void* data, int argc, char** argv, char** col_names);
};

// 模板方法实现
template<typename... Args>
void Database::execute_with_params(const std::string& sql, Args&&... args) {
    sqlite3_stmt* stmt;
    int result = sqlite3_prepare_v2(db, sql.c_str(), -1, &stmt, nullptr);
    check_error(result, "prepare statement");
    
    // 参数绑定
    int param_index = 1;
    ((sqlite3_bind_text(stmt, param_index++, std::forward<Args>(args), -1, SQLITE_TRANSIENT)), ...);
    
    result = sqlite3_step(stmt);
    if (result != SQLITE_DONE) {
        sqlite3_finalize(stmt);
        check_error(result, "execute statement");
    }
    
    sqlite3_finalize(stmt);
}

template<typename T>
T Database::execute_scalar(const std::string& sql) {
    T result{};
    execute(sql, [&result](int argc, char** argv, char**) -> int {
        if (argc > 0 && argv[0]) {
            if constexpr (std::is_same_v<T, int>) {
                result = std::stoi(argv[0]);
            } else if constexpr (std::is_same_v<T, double>) {
                result = std::stod(argv[0]);
            } else if constexpr (std::is_same_v<T, std::string>) {
                result = argv[0];
            }
        }
        return 0;
    });
    return result;
}

#endif
```

### ORM.h - 简单的ORM实现
```cpp
#ifndef ORM_H
#define ORM_H

#include <string>
#include <vector>
#include <type_traits>
#include <functional>
#include "Database.h"

// 字段类型标签
struct IntegerField {};
struct TextField {};
struct RealField {};
struct DateTimeField {};

// 字段定义
template<typename Tag, typename T>
class Field {
public:
    Field(const std::string& name, const T& default_value = T{})
        : name(name), value(default_value), has_value(false) {}
    
    const std::string& get_name() const { return name; }
    const T& get() const { return value; }
    void set(const T& new_value) { value = new_value; has_value = true; }
    
    bool is_null() const { return !has_value; }
    void set_null() { has_value = false; }
    
    std::string to_sql() const;
    
private:
    std::string name;
    T value;
    bool has_value;
};

// 模型基类
class Model {
public:
    virtual ~Model() = default;
    
    virtual std::string get_table_name() const = 0;
    virtual std::vector<std::string> get_field_names() const = 0;
    virtual void from_row(const std::vector<std::string>& row) = 0;
    virtual std::vector<std::string> to_row() const = 0;
    
    virtual int get_id() const = 0;
    virtual void set_id(int id) = 0;
    
    void save(Database& db);
    void update(Database& db);
    void delete(Database& db);
    
    static void create_table(Database& db, const std::string& table_name, 
                           const std::vector<std::string>& columns);
};

// CRUD操作
template<typename T>
class CRUD {
public:
    static T find_by_id(Database& db, int id);
    static std::vector<T> find_all(Database& db);
    static std::vector<T> find_by_condition(Database& db, const std::string& condition);
    
    static int count(Database& db);
    static int count_by_condition(Database& db, const std::string& condition);
    
    static bool exists(Database& db, int id);
};

#endif
```

### Student.h - 学生实体类
```cpp
#ifndef STUDENT_H
#define STUDENT_H

#include "ORM.h"
#include <string>
#include <ctime>

class Student : public Model {
public:
    Field<IntegerField, int> id{"id"};
    Field<TextField, std::string> name{"name"};
    Field<IntegerField, int> age{"age"};
    Field<TextField, std::string> gender{"gender"};
    Field<TextField, std::string> major{"major"};
    Field<DateTimeField, std::time_t> enrollment_date{"enrollment_date"};
    
    Student();
    Student(const std::string& name, int age, const std::string& gender, 
           const std::string& major, std::time_t enrollment_date);
    
    // Model接口实现
    std::string get_table_name() const override { return "students"; }
    std::vector<std::string> get_field_names() const override;
    void from_row(const std::vector<std::string>& row) override;
    std::vector<std::string> to_row() const override;
    
    int get_id() const override { return id.get(); }
    void set_id(int new_id) override { id.set(new_id); }
    
    // 业务方法
    double calculate_gpa(Database& db) const;
    std::vector<std::string> get_courses(Database& db) const;
    int get_total_credits(Database& db) const;
    
    static void initialize_table(Database& db);
};

#endif
```

### Course.h - 课程实体类
```cpp
#ifndef COURSE_H
#define COURSE_H

#include "ORM.h"
#include <string>

class Course : public Model {
public:
    Field<IntegerField, int> id{"id"};
    Field<TextField, std::string> code{"code"};
    Field<TextField, std::string> name{"name"};
    Field<IntegerField, int> credits{"credits"};
    Field<TextField, std::string> instructor{"instructor"};
    Field<TextField, std::string> semester{"semester"};
    
    Course();
    Course(const std::string& code, const std::string& name, int credits,
          const std::string& instructor, const std::string& semester);
    
    std::string get_table_name() const override { return "courses"; }
    std::vector<std::string> get_field_names() const override;
    void from_row(const std::vector<std::string>& row) override;
    std::vector<std::string> to_row() const override;
    
    int get_id() const override { return id.get(); }
    void set_id(int new_id) override { id.set(new_id); }
    
    static void initialize_table(Database& db);
};

#endif
```

### Grade.h - 成绩实体类
```cpp
#ifndef GRADE_H
#define GRADE_H

#include "ORM.h"

class Grade : public Model {
public:
    Field<IntegerField, int> id{"id"};
    Field<IntegerField, int> student_id{"student_id"};
    Field<IntegerField, int> course_id{"course_id"};
    Field<RealField, double> score{"score"};
    Field<TextField, std::string> grade{"grade"};
    Field<DateTimeField, std::time_t> exam_date{"exam_date"};
    
    Grade();
    Grade(int student_id, int course_id, double score, 
          std::time_t exam_date);
    
    std::string get_table_name() const override { return "grades"; }
    std::vector<std::string> get_field_names() const override;
    void from_row(const std::vector<std::string>& row) override;
    std::vector<std::string> to_row() const override;
    
    int get_id() const override { return id.get(); }
    void set_id(int new_id) override { id.set(new_id); }
    
    // 计算等级
    static std::string calculate_grade(double score);
    
    // 业务方法
    static double get_student_gpa(Database& db, int student_id);
    static int get_student_total_credits(Database& db, int student_id);
    
    static void initialize_table(Database& db);
};

#endif
```

### QueryBuilder.h - 查询构建器
```cpp
#ifndef QUERY_BUILDER_H
#define QUERY_BUILDER_H

#include <string>
#include <vector>
#include <map>
#include <memory>
#include "Database.h"

class QueryBuilder {
public:
    QueryBuilder& select(const std::string& columns = "*");
    QueryBuilder& from(const std::string& table);
    QueryBuilder& where(const std::string& condition);
    QueryBuilder& order_by(const std::string& column, bool ascending = true);
    QueryBuilder& group_by(const std::string& column);
    QueryBuilder& having(const std::string& condition);
    QueryBuilder& limit(int count);
    QueryBuilder& offset(int count);
    
    QueryBuilder& join(const std::string& table, const std::string& condition, 
                      const std::string& type = "INNER");
    QueryBuilder& left_join(const std::string& table, const std::string& condition);
    QueryBuilder& right_join(const std::string& table, const std::string& condition);
    
    template<typename... Args>
    QueryBuilder& with_params(Args&&... args);
    
    std::string build() const;
    
    template<typename T>
    std::vector<T> execute(Database& db);
    
    int execute_update(Database& db);
    int execute_delete(Database& db);
    
    void reset();
    
private:
    std::string select_clause;
    std::string from_clause;
    std::vector<std::string> where_clauses;
    std::vector<std::string> join_clauses;
    std::string order_by_clause;
    std::string group_by_clause;
    std::string having_clause;
    std::string limit_clause;
    std::string offset_clause;
    
    std::vector<std::string> parameters;
    
    void add_where(const std::string& condition);
};

// 链式调用示例
auto query = QueryBuilder()
    .select("s.name, c.name, g.score")
    .from("students s")
    .join("grades g", "s.id = g.student_id")
    .join("courses c", "g.course_id = c.id")
    .where("g.score >= 90")
    .order_by("s.name")
    .limit(10);

#endif
```

### ReportGenerator.h - 报表生成器
```cpp
#ifndef REPORT_GENERATOR_H
#define REPORT_GENERATOR_H

#include <string>
#include <vector>
#include <map>
#include "Database.h"
#include "Student.h"
#include "Course.h"
#include "Grade.h"

class ReportGenerator {
public:
    struct StudentReport {
        Student student;
        double gpa;
        int total_credits;
        std::vector<std::pair<Course, Grade>> courses_grades;
    };
    
    struct CourseReport {
        Course course;
        int enrolled_students;
        double average_score;
        std::map<std::string, int> grade_distribution;
    };
    
    struct DepartmentReport {
        std::string department;
        int total_students;
        double average_gpa;
        std::map<std::string, int> major_distribution;
    };
    
    ReportGenerator(Database& db);
    
    // 学生相关报表
    StudentReport generate_student_report(int student_id);
    std::vector<StudentReport> generate_top_students(int limit = 10);
    std::vector<StudentReport> generate_students_by_major(const std::string& major);
    
    // 课程相关报表
    CourseReport generate_course_report(int course_id);
    std::vector<CourseReport> generate_popular_courses(int limit = 10);
    std::vector<CourseReport> generate_courses_by_instructor(const std::string& instructor);
    
    // 院系相关报表
    DepartmentReport generate_department_report(const std::string& department);
    std::vector<DepartmentReport> generate_all_departments_report();
    
    // 统计报表
    std::map<std::string, int> get_gender_distribution();
    std::map<std::string, int> get_major_distribution();
    std::map<int, int> get_age_distribution();
    
    // 导出功能
    void export_to_csv(const std::string& filename, const std::vector<StudentReport>& reports);
    void export_to_json(const std::string& filename, const std::vector<CourseReport>& reports);
    void export_to_html(const std::string& filename, const DepartmentReport& report);
    
private:
    Database& db;
    
    double calculate_course_average(int course_id);
    std::map<std::string, int> calculate_grade_distribution(int course_id);
    int count_students_by_major(const std::string& major);
};

#endif
```

## 实现文件

### Database.cpp
```cpp
#include "Database.h"
#include <iostream>
#include <sstream>

Database::Database(const std::string& filename) : filename(filename) {
    int result = sqlite3_open(filename.c_str(), &db);
    if (result != SQLITE_OK) {
        throw DatabaseException("Failed to open database: " + filename, result);
    }
    
    // 启用外键约束
    execute("PRAGMA foreign_keys = ON;");
}

Database::~Database() {
    if (db) {
        sqlite3_close(db);
    }
}

void Database::execute(const std::string& sql) {
    char* error_message = nullptr;
    int result = sqlite3_exec(db, sql.c_str(), nullptr, nullptr, &error_message);
    
    if (result != SQLITE_OK) {
        std::string error = error_message ? error_message : "Unknown error";
        sqlite3_free(error_message);
        throw DatabaseException("SQL execution failed: " + error, result);
    }
}

void Database::execute(const std::string& sql, const Callback& callback) {
    char* error_message = nullptr;
    int result = sqlite3_exec(db, sql.c_str(), 
        [](void* data, int argc, char** argv, char** col_names) -> int {
            auto& callback = *static_cast<Callback*>(data);
            return callback(argc, argv, col_names);
        }, &callback, &error_message);
    
    if (result != SQLITE_OK) {
        std::string error = error_message ? error_message : "Unknown error";
        sqlite3_free(error_message);
        throw DatabaseException("SQL execution failed: " + error, result);
    }
}

void Database::check_error(int result, const std::string& operation) {
    if (result != SQLITE_OK) {
        throw DatabaseException("Database operation failed: " + operation, result);
    }
}

int Database::get_last_insert_id() const {
    return sqlite3_last_insert_rowid(db);
}

bool Database::table_exists(const std::string& table_name) {
    std::string sql = "SELECT name FROM sqlite_master WHERE type='table' AND name='" + 
                     escape_string(table_name) + "';";
    
    bool exists = false;
    execute(sql, [&exists](int argc, char** argv, char**) -> int {
        exists = (argc > 0);
        return 0;
    });
    
    return exists;
}

void Database::begin_transaction() {
    execute("BEGIN TRANSACTION;");
}

void Database::commit() {
    execute("COMMIT;");
}

void Database::rollback() {
    execute("ROLLBACK;");
}

void Database::backup(const std::string& backup_file) {
    sqlite3* backup_db;
    int result = sqlite3_open(backup_file.c_str(), &backup_db);
    if (result != SQLITE_OK) {
        throw DatabaseException("Failed to open backup database", result);
    }
    
    sqlite3_backup* backup = sqlite3_backup_init(backup_db, "main", db, "main");
    if (!backup) {
        sqlite3_close(backup_db);
        throw DatabaseException("Failed to initialize backup", sqlite3_errcode(backup_db));
    }
    
    result = sqlite3_backup_step(backup, -1);
    if (result != SQLITE_DONE) {
        sqlite3_backup_finish(backup);
        sqlite3_close(backup_db);
        throw DatabaseException("Backup failed", result);
    }
    
    result = sqlite3_backup_finish(backup);
    sqlite3_close(backup_db);
    
    if (result != SQLITE_OK) {
        throw DatabaseException("Backup finish failed", result);
    }
}

void Database::restore(const std::string& backup_file) {
    sqlite3* source_db;
    int result = sqlite3_open(backup_file.c_str(), &source_db);
    if (result != SQLITE_OK) {
        throw DatabaseException("Failed to open source database", result);
    }
    
    sqlite3_backup* backup = sqlite3_backup_init(db, "main", source_db, "main");
    if (!backup) {
        sqlite3_close(source_db);
        throw DatabaseException("Failed to initialize restore", sqlite3_errcode(db));
    }
    
    result = sqlite3_backup_step(backup, -1);
    if (result != SQLITE_DONE) {
        sqlite3_backup_finish(backup);
        sqlite3_close(source_db);
        throw DatabaseException("Restore failed", result);
    }
    
    result = sqlite3_backup_finish(backup);
    sqlite3_close(source_db);
    
    if (result != SQLITE_OK) {
        throw DatabaseException("Restore finish failed", result);
    }
}

std::string Database::escape_string(const std::string& str) {
    std::string result;
    for (char c : str) {
        if (c == '\'') {
            result += "''";
        } else {
            result += c;
        }
    }
    return result;
}
```

### Student.cpp
```cpp
#include "Student.h"
#include <sstream>
#include <iomanip>

Student::Student() : enrollment_date("enrollment_date", std::time(nullptr)) {}

Student::Student(const std::string& name, int age, const std::string& gender,
               const std::string& major, std::time_t enrollment_date)
    : name("name", name), age("age", age), gender("gender", gender),
      major("major", major), enrollment_date("enrollment_date", enrollment_date) {}

std::vector<std::string> Student::get_field_names() const {
    return {
        id.get_name(), name.get_name(), age.get_name(),
        gender.get_name(), major.get_name(), enrollment_date.get_name()
    };
}

void Student::from_row(const std::vector<std::string>& row) {
    if (row.size() >= 6) {
        id.set(std::stoi(row[0]));
        name.set(row[1]);
        age.set(std::stoi(row[2]));
        gender.set(row[3]);
        major.set(row[4]);
        enrollment_date.set(std::stol(row[5]));
    }
}

std::vector<std::string> Student::to_row() const {
    return {
        std::to_string(id.get()),
        name.get(),
        std::to_string(age.get()),
        gender.get(),
        major.get(),
        std::to_string(enrollment_date.get())
    };
}

double Student::calculate_gpa(Database& db) const {
    return Grade::get_student_gpa(db, id.get());
}

std::vector<std::string> Student::get_courses(Database& db) const {
    std::vector<std::string> courses;
    std::string sql = R"(
        SELECT c.name 
        FROM courses c
        JOIN grades g ON c.id = g.course_id
        WHERE g.student_id = ?
    )";
    
    db.execute_with_params(sql, std::to_string(id.get()).c_str());
    // 这里需要实现回调函数来获取结果
    
    return courses;
}

int Student::get_total_credits(Database& db) const {
    return Grade::get_student_total_credits(db, id.get());
}

void Student::initialize_table(Database& db) {
    std::string sql = R"(
        CREATE TABLE IF NOT EXISTS students (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            age INTEGER NOT NULL,
            gender TEXT NOT NULL,
            major TEXT NOT NULL,
            enrollment_date INTEGER NOT NULL,
            created_at INTEGER DEFAULT (strftime('%s', 'now')),
            updated_at INTEGER DEFAULT (strftime('%s', 'now'))
        )
    )";
    
    db.execute(sql);
}
```

### main.cpp - 主应用程序
```cpp
#include <iostream>
#include <iomanip>
#include <ctime>
#include "Database.h"
#include "Student.h"
#include "Course.h"
#include "Grade.h"
#include "ReportGenerator.h"

void print_menu() {
    std::cout << "\n=== 学生信息管理系统 ===\n";
    std::cout << "1. 添加学生\n";
    std::cout << "2. 查看学生列表\n";
    std::cout << "3. 添加课程\n";
    std::cout << "4. 录入成绩\n";
    std::cout << "5. 生成报表\n";
    std::cout << "6. 数据备份\n";
    std::cout << "7. 数据恢复\n";
    std::cout << "8. 退出\n";
    std::cout << "请选择操作: ";
}

void add_student(Database& db) {
    std::string name, gender, major;
    int age;
    
    std::cout << "请输入学生姓名: ";
    std::getline(std::cin, name);
    std::cout << "请输入年龄: ";
    std::cin >> age;
    std::cin.ignore();
    std::cout << "请输入性别: ";
    std::getline(std::cin, gender);
    std::cout << "请输入专业: ";
    std::getline(std::cin, major);
    
    Student student(name, age, gender, major, std::time(nullptr));
    student.save(db);
    
    std::cout << "学生添加成功! ID: " << student.get_id() << std::endl;
}

void list_students(Database& db) {
    auto students = CRUD<Student>::find_all(db);
    
    std::cout << "\n学生列表:\n";
    std::cout << std::setw(5) << "ID" << std::setw(15) << "姓名" 
              << std::setw(5) << "年龄" << std::setw(8) << "性别" 
              << std::setw(15) << "专业" << std::endl;
    
    for (const auto& student : students) {
        std::cout << std::setw(5) << student.get_id() 
                  << std::setw(15) << student.name.get()
                  << std::setw(5) << student.age.get()
                  << std::setw(8) << student.gender.get()
                  << std::setw(15) << student.major.get() << std::endl;
    }
}

int main() {
    try {
        Database db("data/student.db");
        
        // 初始化表
        Student::initialize_table(db);
        Course::initialize_table(db);
        Grade::initialize_table(db);
        
        int choice;
        do {
            print_menu();
            std::cin >> choice;
            std::cin.ignore();
            
            switch (choice) {
                case 1:
                    add_student(db);
                    break;
                case 2:
                    list_students(db);
                    break;
                case 8:
                    std::cout << "谢谢使用!\n";
                    break;
                default:
                    std::cout << "无效选择，请重新输入!\n";
            }
        } while (choice != 8);
        
    } catch (const DatabaseException& e) {
        std::cerr << "数据库错误: " << e.what() << std::endl;
        return 1;
    } catch (const std::exception& e) {
        std::cerr << "程序错误: " << e.what() << std::endl;
        return 1;
    }
    
    return 0;
}
```

## CMakeLists.txt
```cmake
cmake_minimum_required(VERSION 3.12)
project(StudentManagement VERSION 1.0.0)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# 查找SQLite3
find_package(SQLite3 REQUIRED)

# 查找nlohmann/json
find_package(nlohmann_json 3.9.1 REQUIRED)

# 主可执行文件
add_executable(student-management
    src/main.cpp
    src/Database.cpp
    src/Student.cpp
    src/Course.cpp
    src/Grade.cpp
    src/ORM.cpp
    src/QueryBuilder.cpp
    src/ReportGenerator.cpp
)

target_include_directories(student-management PRIVATE include)
target_link_libraries(student-management SQLite::SQLite nlohmann_json::nlohmann_json)

# 测试可执行文件
enable_testing()
add_executable(test-student-management
    tests/test_database.cpp
    tests/test_orm.cpp
    tests/test_queries.cpp
    src/Database.cpp
    src/Student.cpp
    src/Course.cpp
    src/Grade.cpp
    src/ORM.cpp
    src/QueryBuilder.cpp
)

target_include_directories(test-student-management PRIVATE include)
target_link_libraries(test-student-management SQLite::SQLite GTest::gtest GTest::gtest_main)

add_test(NAME StudentManagementTests COMMAND test-student-management)

# 创建数据目录
add_custom_command(TARGET student-management POST_BUILD
    COMMAND ${CMAKE_COMMAND} -E make_directory ${CMAKE_CURRENT_BINARY_DIR}/data
)
```

## 编译和运行

### 安装依赖
```bash
# Ubuntu/Debian
sudo apt-get install libsqlite3-dev nlohmann-json3-dev

# macOS with Homebrew
brew install sqlite3 nlohmann-json

# Windows: 下载SQLite3并设置环境变量
```

### 编译项目
```bash
mkdir build
cd build
cmake ..
make

# 运行程序
./student-management
```

## 扩展功能

1. **Web界面**: 使用C++ Web框架提供浏览器界面
2. **数据可视化**: 集成图表库生成统计图表
3. **用户认证**: 添加用户登录和权限管理
4. **数据导入导出**: 支持Excel、CSV格式
5. **通知系统**: 邮件或短信通知功能
6. **移动端应用**: 使用跨平台框架开发移动应用
7. **云存储**: 集成云存储服务备份数据
8. **API服务**: 提供RESTful API接口

这个数据库应用项目涵盖了C++数据库开发的核心概念，包括SQL操作、事务管理、ORM设计、查询构建和报表生成等。