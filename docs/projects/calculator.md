# 计算器程序

这是一个功能完整的控制台计算器程序，支持基本的四则运算、科学计算和表达式求值。

## 项目目标

- 实现基本的四则运算 (+, -, *, /)
- 支持括号优先级
- 添加科学计算功能 (sin, cos, sqrt, pow 等)
- 提供友好的用户界面
- 实现表达式解析和求值

## 技术要点

- 函数的设计和使用
- 字符串处理
- 错误处理
- 递归算法 (表达式解析)
- 面向对象设计

## 基础版本

### 简单计算器

```cpp
#include <iostream>
#include <string>
#include <cmath>
#include <iomanip>
using namespace std;

class SimpleCalculator {
private:
    double result;
    
public:
    SimpleCalculator() : result(0.0) {}
    
    // 基本运算
    double add(double a, double b) {
        return a + b;
    }
    
    double subtract(double a, double b) {
        return a - b;
    }
    
    double multiply(double a, double b) {
        return a * b;
    }
    
    double divide(double a, double b) {
        if (b == 0) {
            throw runtime_error("除数不能为零");
        }
        return a / b;
    }
    
    // 科学计算
    double power(double base, double exponent) {
        return pow(base, exponent);
    }
    
    double squareRoot(double x) {
        if (x < 0) {
            throw runtime_error("负数不能开平方根");
        }
        return sqrt(x);
    }
    
    double sine(double x) {
        return sin(x);
    }
    
    double cosine(double x) {
        return cos(x);
    }
    
    double tangent(double x) {
        return tan(x);
    }
    
    double logarithm(double x) {
        if (x <= 0) {
            throw runtime_error("对数的真数必须大于零");
        }
        return log(x);
    }
    
    // 显示菜单
    void showMenu() {
        cout << "\n=== 科学计算器 ===" << endl;
        cout << "1. 加法 (+)" << endl;
        cout << "2. 减法 (-)" << endl;
        cout << "3. 乘法 (*)" << endl;
        cout << "4. 除法 (/)" << endl;
        cout << "5. 幂运算 (^)" << endl;
        cout << "6. 平方根 (√)" << endl;
        cout << "7. 正弦 (sin)" << endl;
        cout << "8. 余弦 (cos)" << endl;
        cout << "9. 正切 (tan)" << endl;
        cout << "10. 自然对数 (ln)" << endl;
        cout << "0. 退出" << endl;
        cout << "请选择操作: ";
    }
    
    // 运行计算器
    void run() {
        int choice;
        double num1, num2, result;
        
        cout << "欢迎使用科学计算器！" << endl;
        
        do {
            showMenu();
            cin >> choice;
            
            try {
                switch (choice) {
                    case 1:
                        cout << "输入两个数字: ";
                        cin >> num1 >> num2;
                        result = add(num1, num2);
                        cout << num1 << " + " << num2 << " = " << result << endl;
                        break;
                        
                    case 2:
                        cout << "输入两个数字: ";
                        cin >> num1 >> num2;
                        result = subtract(num1, num2);
                        cout << num1 << " - " << num2 << " = " << result << endl;
                        break;
                        
                    case 3:
                        cout << "输入两个数字: ";
                        cin >> num1 >> num2;
                        result = multiply(num1, num2);
                        cout << num1 << " * " << num2 << " = " << result << endl;
                        break;
                        
                    case 4:
                        cout << "输入两个数字: ";
                        cin >> num1 >> num2;
                        result = divide(num1, num2);
                        cout << num1 << " / " << num2 << " = " << result << endl;
                        break;
                        
                    case 5:
                        cout << "输入底数和指数: ";
                        cin >> num1 >> num2;
                        result = power(num1, num2);
                        cout << num1 << " ^ " << num2 << " = " << result << endl;
                        break;
                        
                    case 6:
                        cout << "输入数字: ";
                        cin >> num1;
                        result = squareRoot(num1);
                        cout << "√" << num1 << " = " << result << endl;
                        break;
                        
                    case 7:
                        cout << "输入角度 (弧度): ";
                        cin >> num1;
                        result = sine(num1);
                        cout << "sin(" << num1 << ") = " << result << endl;
                        break;
                        
                    case 8:
                        cout << "输入角度 (弧度): ";
                        cin >> num1;
                        result = cosine(num1);
                        cout << "cos(" << num1 << ") = " << result << endl;
                        break;
                        
                    case 9:
                        cout << "输入角度 (弧度): ";
                        cin >> num1;
                        result = tangent(num1);
                        cout << "tan(" << num1 << ") = " << result << endl;
                        break;
                        
                    case 10:
                        cout << "输入数字: ";
                        cin >> num1;
                        result = logarithm(num1);
                        cout << "ln(" << num1 << ") = " << result << endl;
                        break;
                        
                    case 0:
                        cout << "谢谢使用！再见！" << endl;
                        break;
                        
                    default:
                        cout << "无效选择，请重新输入。" << endl;
                }
            } catch (const exception& e) {
                cout << "错误: " << e.what() << endl;
            }
            
        } while (choice != 0);
    }
};

int main() {
    SimpleCalculator calc;
    calc.run();
    return 0;
}
```

## 进阶版本 - 表达式计算器

### 表达式解析器

```cpp
#include <iostream>
#include <string>
#include <stack>
#include <queue>
#include <cmath>
#include <cctype>
#include <map>
#include <sstream>
using namespace std;

class ExpressionCalculator {
private:
    map<string, double> functions;
    map<string, double> constants;
    
    // 运算符优先级
    map<char, int> precedence = {
        {'+', 1}, {'-', 1},
        {'*', 2}, {'/', 2},
        {'^', 3}
    };
    
public:
    ExpressionCalculator() {
        // 初始化数学常数
        constants["pi"] = M_PI;
        constants["e"] = M_E;
        
        // 初始化函数
        functions["sin"] = 0;
        functions["cos"] = 0;
        functions["tan"] = 0;
        functions["sqrt"] = 0;
        functions["ln"] = 0;
        functions["log"] = 0;
    }
    
    // 检查字符是否为运算符
    bool isOperator(char c) {
        return c == '+' || c == '-' || c == '*' || c == '/' || c == '^';
    }
    
    // 检查字符是否为函数
    bool isFunction(const string& token) {
        return functions.find(token) != functions.end();
    }
    
    // 检查字符是否为常数
    bool isConstant(const string& token) {
        return constants.find(token) != constants.end();
    }
    
    // 执行运算
    double performOperation(double a, double b, char op) {
        switch (op) {
            case '+': return a + b;
            case '-': return a - b;
            case '*': return a * b;
            case '/':
                if (b == 0) throw runtime_error("除数不能为零");
                return a / b;
            case '^': return pow(a, b);
            default: throw runtime_error("未知运算符");
        }
    }
    
    // 执行函数
    double performFunction(const string& func, double x) {
        if (func == "sin") return sin(x);
        if (func == "cos") return cos(x);
        if (func == "tan") return tan(x);
        if (func == "sqrt") {
            if (x < 0) throw runtime_error("负数不能开平方根");
            return sqrt(x);
        }
        if (func == "ln") {
            if (x <= 0) throw runtime_error("对数的真数必须大于零");
            return log(x);
        }
        if (func == "log") {
            if (x <= 0) throw runtime_error("对数的真数必须大于零");
            return log10(x);
        }
        throw runtime_error("未知函数: " + func);
    }
    
    // 分词器
    vector<string> tokenize(const string& expression) {
        vector<string> tokens;
        string current_token;
        
        for (size_t i = 0; i < expression.length(); i++) {
            char c = expression[i];
            
            if (isspace(c)) {
                if (!current_token.empty()) {
                    tokens.push_back(current_token);
                    current_token.clear();
                }
            } else if (isOperator(c) || c == '(' || c == ')') {
                if (!current_token.empty()) {
                    tokens.push_back(current_token);
                    current_token.clear();
                }
                tokens.push_back(string(1, c));
            } else {
                current_token += c;
            }
        }
        
        if (!current_token.empty()) {
            tokens.push_back(current_token);
        }
        
        return tokens;
    }
    
    // 中缀转后缀 (调度场算法)
    queue<string> infixToPostfix(const vector<string>& tokens) {
        queue<string> output;
        stack<string> operators;
        
        for (const string& token : tokens) {
            if (isdigit(token[0]) || (token[0] == '.' && token.length() > 1)) {
                // 数字
                output.push(token);
            } else if (isConstant(token)) {
                // 常数
                output.push(to_string(constants[token]));
            } else if (isFunction(token)) {
                // 函数
                operators.push(token);
            } else if (token.length() == 1 && isOperator(token[0])) {
                // 运算符
                while (!operators.empty() && 
                       operators.top() != "(" &&
                       (isFunction(operators.top()) || 
                        (operators.top().length() == 1 && 
                         isOperator(operators.top()[0]) &&
                         precedence[operators.top()[0]] >= precedence[token[0]]))) {
                    output.push(operators.top());
                    operators.pop();
                }
                operators.push(token);
            } else if (token == "(") {
                operators.push(token);
            } else if (token == ")") {
                while (!operators.empty() && operators.top() != "(") {
                    output.push(operators.top());
                    operators.pop();
                }
                if (operators.empty()) {
                    throw runtime_error("括号不匹配");
                }
                operators.pop(); // 移除 "("
                
                // 如果栈顶是函数，也要弹出
                if (!operators.empty() && isFunction(operators.top())) {
                    output.push(operators.top());
                    operators.pop();
                }
            }
        }
        
        while (!operators.empty()) {
            if (operators.top() == "(" || operators.top() == ")") {
                throw runtime_error("括号不匹配");
            }
            output.push(operators.top());
            operators.pop();
        }
        
        return output;
    }
    
    // 计算后缀表达式
    double evaluatePostfix(queue<string> postfix) {
        stack<double> values;
        
        while (!postfix.empty()) {
            string token = postfix.front();
            postfix.pop();
            
            if (isdigit(token[0]) || (token[0] == '.' && token.length() > 1)) {
                // 数字
                values.push(stod(token));
            } else if (isFunction(token)) {
                // 函数
                if (values.empty()) {
                    throw runtime_error("函数参数不足");
                }
                double x = values.top();
                values.pop();
                values.push(performFunction(token, x));
            } else if (token.length() == 1 && isOperator(token[0])) {
                // 运算符
                if (values.size() < 2) {
                    throw runtime_error("运算符操作数不足");
                }
                double b = values.top(); values.pop();
                double a = values.top(); values.pop();
                values.push(performOperation(a, b, token[0]));
            }
        }
        
        if (values.size() != 1) {
            throw runtime_error("表达式格式错误");
        }
        
        return values.top();
    }
    
    // 计算表达式
    double evaluate(const string& expression) {
        vector<string> tokens = tokenize(expression);
        queue<string> postfix = infixToPostfix(tokens);
        return evaluatePostfix(postfix);
    }
    
    // 运行计算器
    void run() {
        string expression;
        
        cout << "=== 表达式计算器 ===" << endl;
        cout << "支持的运算符: +, -, *, /, ^" << endl;
        cout << "支持的函数: sin, cos, tan, sqrt, ln, log" << endl;
        cout << "支持的常数: pi, e" << endl;
        cout << "输入 'quit' 退出" << endl;
        cout << endl;
        
        while (true) {
            cout << "请输入表达式: ";
            getline(cin, expression);
            
            if (expression == "quit") {
                cout << "谢谢使用！" << endl;
                break;
            }
            
            try {
                double result = evaluate(expression);
                cout << "结果: " << fixed << setprecision(6) << result << endl;
            } catch (const exception& e) {
                cout << "错误: " << e.what() << endl;
            }
            
            cout << endl;
        }
    }
};

int main() {
    ExpressionCalculator calc;
    calc.run();
    return 0;
}
```

## 使用示例

### 基础计算
```
请输入表达式: 2 + 3 * 4
结果: 14.000000

请输入表达式: (2 + 3) * 4
结果: 20.000000

请输入表达式: 2 ^ 3
结果: 8.000000
```

### 科学计算
```
请输入表达式: sin(pi / 2)
结果: 1.000000

请输入表达式: sqrt(16)
结果: 4.000000

请输入表达式: ln(e)
结果: 1.000000
```

### 复杂表达式
```
请输入表达式: 2 * sin(pi / 4) + sqrt(9)
结果: 4.414214

请输入表达式: (3 + 4) * 2 ^ 3 / 4
结果: 14.000000
```

## 扩展功能

### 1. 历史记录

```cpp
class CalculatorHistory {
private:
    vector<pair<string, double>> history;
    
public:
    void addRecord(const string& expression, double result) {
        history.push_back({expression, result});
    }
    
    void showHistory() {
        cout << "\n=== 计算历史 ===" << endl;
        for (size_t i = 0; i < history.size(); i++) {
            cout << i + 1 << ". " << history[i].first 
                 << " = " << history[i].second << endl;
        }
    }
    
    void clearHistory() {
        history.clear();
        cout << "历史记录已清空" << endl;
    }
};
```

### 2. 变量支持

```cpp
class VariableManager {
private:
    map<string, double> variables;
    
public:
    void setVariable(const string& name, double value) {
        variables[name] = value;
    }
    
    double getVariable(const string& name) {
        auto it = variables.find(name);
        if (it != variables.end()) {
            return it->second;
        }
        throw runtime_error("未定义的变量: " + name);
    }
    
    bool hasVariable(const string& name) {
        return variables.find(name) != variables.end();
    }
    
    void showVariables() {
        cout << "\n=== 变量列表 ===" << endl;
        for (const auto& var : variables) {
            cout << var.first << " = " << var.second << endl;
        }
    }
};
```

## 编译和运行

```bash
# 编译
g++ -std=c++11 -o calculator calculator.cpp -lm

# 运行
./calculator
```

## 学习要点

1. **面向对象设计**：使用类来组织代码
2. **异常处理**：处理各种错误情况
3. **算法实现**：调度场算法、后缀表达式求值
4. **STL 使用**：stack、queue、map、vector 等容器
5. **字符串处理**：分词、解析

## 扩展建议

1. **图形界面**：使用 Qt 或其他 GUI 库
2. **更多函数**：添加更多数学函数
3. **单位转换**：支持不同单位之间的转换
4. **编程模式**：支持编程语言式的变量和函数定义
5. **文件操作**：保存和加载计算历史

这个计算器项目展示了 C++ 的多个重要概念，是一个很好的练习项目！