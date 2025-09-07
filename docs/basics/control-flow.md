# 控制结构

控制结构决定了程序的执行流程。C++ 提供了多种控制结构来实现条件判断、循环和跳转。

## 条件语句

### if 语句

```cpp
#include <iostream>
using namespace std;

int main() {
    int score = 85;
    
    // 简单 if 语句
    if (score >= 60) {
        cout << "及格了！" << endl;
    }
    
    // if-else 语句
    if (score >= 90) {
        cout << "优秀" << endl;
    } else {
        cout << "良好" << endl;
    }
    
    // if-else if-else 语句
    if (score >= 90) {
        cout << "等级：A" << endl;
    } else if (score >= 80) {
        cout << "等级：B" << endl;
    } else if (score >= 70) {
        cout << "等级：C" << endl;
    } else if (score >= 60) {
        cout << "等级：D" << endl;
    } else {
        cout << "等级：F" << endl;
    }
    
    return 0;
}
```

### 嵌套 if 语句

```cpp
#include <iostream>
using namespace std;

int main() {
    int age = 20;
    bool has_license = true;
    bool has_car = false;
    
    if (age >= 18) {
        cout << "成年人" << endl;
        
        if (has_license) {
            cout << "有驾照" << endl;
            
            if (has_car) {
                cout << "可以开车" << endl;
            } else {
                cout << "需要借车或租车" << endl;
            }
        } else {
            cout << "需要考驾照" << endl;
        }
    } else {
        cout << "未成年，不能开车" << endl;
    }
    
    return 0;
}
```

### 条件运算符 (三元运算符)

```cpp
#include <iostream>
using namespace std;

int main() {
    int a = 10, b = 20;
    
    // 基本用法
    int max = (a > b) ? a : b;
    cout << "最大值: " << max << endl;
    
    // 嵌套条件运算符
    int x = 15;
    string grade = (x >= 90) ? "A" : 
                   (x >= 80) ? "B" : 
                   (x >= 70) ? "C" : 
                   (x >= 60) ? "D" : "F";
    cout << "成绩等级: " << grade << endl;
    
    // 在函数调用中使用
    cout << "绝对值: " << ((x >= 0) ? x : -x) << endl;
    
    return 0;
}
```

### switch 语句

```cpp
#include <iostream>
using namespace std;

int main() {
    int choice = 2;
    
    // 基本 switch 语句
    switch (choice) {
        case 1:
            cout << "选择了选项 1" << endl;
            break;
        case 2:
            cout << "选择了选项 2" << endl;
            break;
        case 3:
            cout << "选择了选项 3" << endl;
            break;
        default:
            cout << "无效选择" << endl;
            break;
    }
    
    // 字符 switch
    char grade = 'B';
    switch (grade) {
        case 'A':
        case 'a':
            cout << "优秀！" << endl;
            break;
        case 'B':
        case 'b':
            cout << "良好！" << endl;
            break;
        case 'C':
        case 'c':
            cout << "及格" << endl;
            break;
        case 'D':
        case 'd':
        case 'F':
        case 'f':
            cout << "不及格" << endl;
            break;
        default:
            cout << "无效等级" << endl;
    }
    
    // 枚举 switch
    enum Day { MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY };
    Day today = FRIDAY;
    
    switch (today) {
        case MONDAY:
        case TUESDAY:
        case WEDNESDAY:
        case THURSDAY:
        case FRIDAY:
            cout << "工作日" << endl;
            break;
        case SATURDAY:
        case SUNDAY:
            cout << "周末" << endl;
            break;
    }
    
    return 0;
}
```

## 循环语句

### for 循环

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    // 基本 for 循环
    cout << "基本 for 循环:" << endl;
    for (int i = 0; i < 5; i++) {
        cout << i << " ";
    }
    cout << endl;
    
    // 倒序循环
    cout << "倒序循环:" << endl;
    for (int i = 10; i >= 1; i--) {
        cout << i << " ";
    }
    cout << endl;
    
    // 步长不为1的循环
    cout << "步长为2的循环:" << endl;
    for (int i = 0; i <= 20; i += 2) {
        cout << i << " ";
    }
    cout << endl;
    
    // 多个变量的 for 循环
    cout << "多变量循环:" << endl;
    for (int i = 0, j = 10; i < j; i++, j--) {
        cout << "i=" << i << ", j=" << j << endl;
    }
    
    // 范围 for 循环 (C++11)
    vector<int> numbers = {1, 2, 3, 4, 5};
    cout << "范围 for 循环:" << endl;
    for (const auto& num : numbers) {
        cout << num << " ";
    }
    cout << endl;
    
    // 修改元素的范围 for 循环
    cout << "修改元素:" << endl;
    for (auto& num : numbers) {
        num *= 2;
    }
    for (const auto& num : numbers) {
        cout << num << " ";
    }
    cout << endl;
    
    return 0;
}
```

### while 循环

```cpp
#include <iostream>
using namespace std;

int main() {
    // 基本 while 循环
    int count = 0;
    cout << "while 循环计数:" << endl;
    while (count < 5) {
        cout << "Count: " << count << endl;
        count++;
    }
    
    // 用户输入验证
    int number;
    cout << "请输入一个正数 (输入负数退出): ";
    cin >> number;
    
    while (number >= 0) {
        cout << "你输入的数是: " << number << endl;
        cout << "请输入下一个正数 (输入负数退出): ";
        cin >> number;
    }
    
    // 无限循环 (需要 break 退出)
    int input = 0;
    while (true) {
        cout << "输入 0 退出，其他数字继续: ";
        cin >> input;
        
        if (input == 0) {
            break;
        }
        
        cout << "你输入了: " << input << endl;
    }
    
    return 0;
}
```

### do-while 循环

```cpp
#include <iostream>
using namespace std;

int main() {
    // 基本 do-while 循环
    int i = 0;
    cout << "do-while 循环:" << endl;
    do {
        cout << "i = " << i << endl;
        i++;
    } while (i < 3);
    
    // 菜单系统示例
    int choice;
    do {
        cout << "\n=== 菜单 ===" << endl;
        cout << "1. 选项一" << endl;
        cout << "2. 选项二" << endl;
        cout << "3. 选项三" << endl;
        cout << "0. 退出" << endl;
        cout << "请选择: ";
        cin >> choice;
        
        switch (choice) {
            case 1:
                cout << "执行选项一" << endl;
                break;
            case 2:
                cout << "执行选项二" << endl;
                break;
            case 3:
                cout << "执行选项三" << endl;
                break;
            case 0:
                cout << "退出程序" << endl;
                break;
            default:
                cout << "无效选择，请重新输入" << endl;
        }
    } while (choice != 0);
    
    return 0;
}
```

## 跳转语句

### break 语句

```cpp
#include <iostream>
using namespace std;

int main() {
    // 在循环中使用 break
    cout << "查找第一个偶数:" << endl;
    for (int i = 1; i <= 10; i++) {
        if (i % 2 == 0) {
            cout << "找到第一个偶数: " << i << endl;
            break;  // 跳出循环
        }
        cout << "检查: " << i << endl;
    }
    
    // 在嵌套循环中使用 break
    cout << "\n嵌套循环中的 break:" << endl;
    for (int i = 1; i <= 3; i++) {
        cout << "外层循环 i = " << i << endl;
        for (int j = 1; j <= 5; j++) {
            if (j == 3) {
                cout << "  内层循环在 j = 3 时 break" << endl;
                break;  // 只跳出内层循环
            }
            cout << "  内层循环 j = " << j << endl;
        }
    }
    
    return 0;
}
```

### continue 语句

```cpp
#include <iostream>
using namespace std;

int main() {
    // 跳过偶数
    cout << "输出奇数 (1-10):" << endl;
    for (int i = 1; i <= 10; i++) {
        if (i % 2 == 0) {
            continue;  // 跳过本次循环的剩余部分
        }
        cout << i << " ";
    }
    cout << endl;
    
    // 在 while 循环中使用 continue
    cout << "输出非3的倍数:" << endl;
    int num = 0;
    while (num < 15) {
        num++;
        if (num % 3 == 0) {
            continue;
        }
        cout << num << " ";
    }
    cout << endl;
    
    return 0;
}
```

### goto 语句 (不推荐使用)

```cpp
#include <iostream>
using namespace std;

int main() {
    int choice;
    
    // goto 示例 (仅作演示，实际开发中应避免使用)
    menu:
    cout << "\n=== 简单菜单 ===" << endl;
    cout << "1. 打印消息" << endl;
    cout << "2. 退出" << endl;
    cout << "请选择: ";
    cin >> choice;
    
    if (choice == 1) {
        cout << "Hello World!" << endl;
        goto menu;  // 跳转到 menu 标签
    } else if (choice == 2) {
        goto exit;  // 跳转到 exit 标签
    } else {
        cout << "无效选择" << endl;
        goto menu;
    }
    
    exit:
    cout << "程序结束" << endl;
    
    return 0;
}
```

## 循环控制技巧

### 循环优化

```cpp
#include <iostream>
#include <vector>
#include <chrono>
using namespace std;

int main() {
    const int SIZE = 1000000;
    vector<int> data(SIZE);
    
    // 填充数据
    for (int i = 0; i < SIZE; i++) {
        data[i] = i;
    }
    
    // 测量不同循环方式的性能
    auto start = chrono::high_resolution_clock::now();
    
    // 方式1: 传统索引循环
    long long sum1 = 0;
    for (int i = 0; i < SIZE; i++) {
        sum1 += data[i];
    }
    
    auto end1 = chrono::high_resolution_clock::now();
    auto duration1 = chrono::duration_cast<chrono::microseconds>(end1 - start);
    
    // 方式2: 范围 for 循环
    start = chrono::high_resolution_clock::now();
    long long sum2 = 0;
    for (const auto& value : data) {
        sum2 += value;
    }
    
    auto end2 = chrono::high_resolution_clock::now();
    auto duration2 = chrono::duration_cast<chrono::microseconds>(end2 - start);
    
    // 方式3: 迭代器循环
    start = chrono::high_resolution_clock::now();
    long long sum3 = 0;
    for (auto it = data.begin(); it != data.end(); ++it) {
        sum3 += *it;
    }
    
    auto end3 = chrono::high_resolution_clock::now();
    auto duration3 = chrono::duration_cast<chrono::microseconds>(end3 - start);
    
    cout << "索引循环: " << sum1 << ", 时间: " << duration1.count() << " 微秒" << endl;
    cout << "范围循环: " << sum2 << ", 时间: " << duration2.count() << " 微秒" << endl;
    cout << "迭代器循环: " << sum3 << ", 时间: " << duration3.count() << " 微秒" << endl;
    
    return 0;
}
```

### 循环展开

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> arr = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12};
    
    // 普通循环
    cout << "普通循环求和:" << endl;
    int sum1 = 0;
    for (size_t i = 0; i < arr.size(); i++) {
        sum1 += arr[i];
    }
    cout << "结果: " << sum1 << endl;
    
    // 循环展开 (手动优化)
    cout << "循环展开求和:" << endl;
    int sum2 = 0;
    size_t i = 0;
    
    // 每次处理4个元素
    for (; i + 3 < arr.size(); i += 4) {
        sum2 += arr[i] + arr[i+1] + arr[i+2] + arr[i+3];
    }
    
    // 处理剩余元素
    for (; i < arr.size(); i++) {
        sum2 += arr[i];
    }
    
    cout << "结果: " << sum2 << endl;
    
    return 0;
}
```

## 实际应用示例

### 数字猜测游戏

```cpp
#include <iostream>
#include <random>
#include <ctime>
using namespace std;

int main() {
    // 初始化随机数生成器
    random_device rd;
    mt19937 gen(rd());
    uniform_int_distribution<> dis(1, 100);
    
    int secret_number = dis(gen);
    int guess;
    int attempts = 0;
    const int MAX_ATTEMPTS = 7;
    
    cout << "=== 数字猜测游戏 ===" << endl;
    cout << "我想了一个1到100之间的数字，你有" << MAX_ATTEMPTS << "次机会猜中它！" << endl;
    
    do {
        cout << "请输入你的猜测 (剩余机会: " << (MAX_ATTEMPTS - attempts) << "): ";
        cin >> guess;
        attempts++;
        
        if (guess == secret_number) {
            cout << "恭喜！你猜中了！数字就是 " << secret_number << endl;
            cout << "你用了 " << attempts << " 次尝试。" << endl;
            break;
        } else if (guess < secret_number) {
            cout << "太小了！" << endl;
        } else {
            cout << "太大了！" << endl;
        }
        
        if (attempts >= MAX_ATTEMPTS) {
            cout << "很遗憾，你的机会用完了！正确答案是 " << secret_number << endl;
            break;
        }
        
    } while (true);
    
    return 0;
}
```

### 简单计算器

```cpp
#include <iostream>
using namespace std;

int main() {
    double num1, num2, result;
    char operation;
    char continue_calc;
    
    do {
        cout << "\n=== 简单计算器 ===" << endl;
        cout << "输入第一个数字: ";
        cin >> num1;
        
        cout << "输入运算符 (+, -, *, /): ";
        cin >> operation;
        
        cout << "输入第二个数字: ";
        cin >> num2;
        
        switch (operation) {
            case '+':
                result = num1 + num2;
                cout << num1 << " + " << num2 << " = " << result << endl;
                break;
            case '-':
                result = num1 - num2;
                cout << num1 << " - " << num2 << " = " << result << endl;
                break;
            case '*':
                result = num1 * num2;
                cout << num1 << " * " << num2 << " = " << result << endl;
                break;
            case '/':
                if (num2 != 0) {
                    result = num1 / num2;
                    cout << num1 << " / " << num2 << " = " << result << endl;
                } else {
                    cout << "错误：除数不能为零！" << endl;
                }
                break;
            default:
                cout << "错误：无效的运算符！" << endl;
                continue;
        }
        
        cout << "继续计算吗？(y/n): ";
        cin >> continue_calc;
        
    } while (continue_calc == 'y' || continue_calc == 'Y');
    
    cout << "谢谢使用计算器！" << endl;
    return 0;
}
```

## 练习题

1. **成绩统计**：编写程序输入多个学生成绩，计算平均分，并统计各等级人数。

2. **质数判断**：编写程序判断一个数是否为质数，并找出指定范围内的所有质数。

3. **九九乘法表**：使用嵌套循环打印九九乘法表。

```cpp
// 练习答案示例
#include <iostream>
#include <vector>
#include <cmath>
using namespace std;

// 练习1: 成绩统计
void grade_statistics() {
    vector<double> scores;
    double score;
    int count_A = 0, count_B = 0, count_C = 0, count_D = 0, count_F = 0;
    
    cout << "输入学生成绩 (输入-1结束):" << endl;
    while (cin >> score && score != -1) {
        scores.push_back(score);
        
        if (score >= 90) count_A++;
        else if (score >= 80) count_B++;
        else if (score >= 70) count_C++;
        else if (score >= 60) count_D++;
        else count_F++;
    }
    
    if (!scores.empty()) {
        double sum = 0;
        for (const auto& s : scores) {
            sum += s;
        }
        double average = sum / scores.size();
        
        cout << "平均分: " << average << endl;
        cout << "等级统计:" << endl;
        cout << "A (90-100): " << count_A << " 人" << endl;
        cout << "B (80-89): " << count_B << " 人" << endl;
        cout << "C (70-79): " << count_C << " 人" << endl;
        cout << "D (60-69): " << count_D << " 人" << endl;
        cout << "F (0-59): " << count_F << " 人" << endl;
    }
}

// 练习2: 质数判断
bool is_prime(int n) {
    if (n <= 1) return false;
    if (n <= 3) return true;
    if (n % 2 == 0 || n % 3 == 0) return false;
    
    for (int i = 5; i * i <= n; i += 6) {
        if (n % i == 0 || n % (i + 2) == 0) {
            return false;
        }
    }
    return true;
}

void find_primes(int start, int end) {
    cout << start << " 到 " << end << " 之间的质数:" << endl;
    for (int i = start; i <= end; i++) {
        if (is_prime(i)) {
            cout << i << " ";
        }
    }
    cout << endl;
}

// 练习3: 九九乘法表
void multiplication_table() {
    cout << "九九乘法表:" << endl;
    for (int i = 1; i <= 9; i++) {
        for (int j = 1; j <= i; j++) {
            cout << j << "×" << i << "=" << i * j << "\t";
        }
        cout << endl;
    }
}

int main() {
    cout << "=== 练习1: 成绩统计 ===" << endl;
    grade_statistics();
    
    cout << "\n=== 练习2: 质数查找 ===" << endl;
    find_primes(1, 50);
    
    cout << "\n=== 练习3: 九九乘法表 ===" << endl;
    multiplication_table();
    
    return 0;
}
```

## 下一步

掌握了控制结构后，让我们学习 [函数](./functions)，了解如何组织和重用代码。