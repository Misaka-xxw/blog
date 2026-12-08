---
title: 从斐波那契数列说起
date: 2026-03-09 23:12:32
updated: "2026-03-12T13:05:07+08:00"
tags: [高等数学, 线性代数, 离散数学, 快速幂]
categories: [数据结构与算法]
mathjax: true
---

![百度百科中的黄金螺旋](https://bkimg.cdn.bcebos.com/pic/63d0f703918fa0ec5e978378219759ee3d6ddb77?x-bce-process=image/format,f_auto/watermark,image_d2F0ZXIvYmFpa2UyNzI,g_7,xp_5,yp_5,P_20/resize,m_lfit,limit_1,h_1080)

*从前有一只求知若渴的兔子，ta来自一个神奇的不亡兔家族：*

*他们的祖先亚当兔和夏娃兔（雄兔和雌兔），每个月都会生下一雄一雌两只兔，每对小兔子都要花一个月长大，长大后也继承了祖辈的优良基因，再过一个月，每对兔子每个月都会生下一雄一雌两只兔。*

*这些兔子受到了永生的祝福抑或是诅咒。子子孙孙无穷匮也，造成了极大的生态破坏。于是，这只智慧的小兔几就想通过自己的努力学习，来修复一些损失。*

<!-- 雄兔脚扑朔，雌兔眼迷离 -->

兔子问题的建模如下，设第$n$个月有 $f_n$ 对兔子：

$
f_n=\begin{cases}
f_{n-1}+f_{n-2},&n\geq2\\
1,&n=1\\
1,&n=1\\
\end{cases}
$

~~对不起高树老师和小火炉老师，全还给老师了。现在翻到离散数学第206页（第十二章 递推函数与生成函数），让我们一起温新而知新。~~

# 数学复习
## 递推方程的定义
复习高等数学/离散数学中的概念：

**递推方程**：给定数的序列 $f(0), f(1), f(2), \cdots,f(n)$，把 $f(n)$ 与一些 $a_i(0\leq i\leq n)$ 联系起来的等式

**初值**：（字面意思，初值是初值）

**常系数线性齐次递推方程**：
$
f(n)-a_1f(n-1)-a_2f(n-2)-\cdots-a_kf(n-k)=0
$

其中 $n\geq k,a_1,a_2$,$\cdots a_k$ 是常数，$a_k\neq0$

该递推方程的**特征方程**：
$
x^k-a_1x^{k-1}-a_2x^{k-2}-\cdots-a_k=0
$

方程的**特征根**：它的 $k$ 个根 $q_1,q_2,\cdots,q_k$

# 斐波那契数列问题的求解
## 斐波那契数列的递推方程
使用书上的例题

$
f_n=\begin{cases}
f_{n-1}+f_{n-2},&n\geq2\\
1,&n=1\\
1,&n=0\\
\end{cases}
$

$n\geq 2$ 时，得到常系数线性齐次递推方程：

$
f_n-f_{n-1}-f_{n-2}=0
$

该递推方程的特征方程:
$
x^2-x-1=0
$

解一元二次方程：
$
\begin{aligned}
\Delta&=b^2-4ac\\
&=(-1)^2-4\times1\times(-1)\\
&=5\\
x_{1,2}&=\frac{-b\pm\sqrt{\Delta}}{2a}\\
&=\frac{-(-1)\pm\sqrt{5}}{2\times1}\\
&=\frac{1\pm\sqrt{5}}{2}
\end{aligned}
$

$
\therefore f(n)=c_1(\frac{1+\sqrt{5}}{2})^n+c_2(\frac{1-\sqrt{5}}{2})^n
$

代入 $f(0)=1,f(1)=1$,得

$
\begin{cases}
f(0)=c_1+c_2=1\\
f(1)=c_1(\frac{1+\sqrt{5}}{2})+c_2(\frac{1-\sqrt{5}}{2})=1\\
\end{cases}
$

矩阵形式：

$
\begin{bmatrix}
1 & 1 \\
\frac{1+\sqrt{5}}{2} & \frac{1-\sqrt{5}}{2}
\end{bmatrix}
\begin{bmatrix} c_1 \\ c_2 \end{bmatrix}=\begin{bmatrix} 1 \\ 1 \end{bmatrix}
$

高斯消元法解矩阵方程，增广矩阵为：
$
\begin{aligned}
& \left[\begin{array}{cc|c}
1 & 1 & 1 \\
\frac{1+\sqrt{5}}{2} & \frac{1-\sqrt{5}}{2} & 1
\end{array}\right] \\
\xrightarrow{r_2 - \frac{1+\sqrt{5}}{2}r_1}
& \left[\begin{array}{cc|c}
1 & 1 & 1 \\
0 & -\sqrt{5} & \frac{1-\sqrt{5}}{2}
\end{array}\right] \\
\xrightarrow{-\frac{1}{\sqrt{5}}r_2}
& \left[\begin{array}{cc|c}
1 & 1 & 1 \\
0 & 1 & \frac{\sqrt{5}-1}{2\sqrt{5}}
\end{array}\right] \\
\xrightarrow{r_1 - r_2}
& \left[\begin{array}{cc|c}
1 & 0 & 1 - \frac{\sqrt{5}-1}{2\sqrt{5}} \\
0 & 1 & \frac{\sqrt{5}-1}{2\sqrt{5}}
\end{array}\right]
\end{aligned}
$

得：
$
c_1 = \frac{1+\sqrt{5}}{2\sqrt{5}}, \quad c_2 = \frac{\sqrt{5}-1}{2\sqrt{5}}.
$

$
\therefore f(n)=\frac1{\sqrt{5}}[(\frac{1+\sqrt{5}}{2})^{n+1}+(\frac{1-\sqrt{5}}{2})^{n+1}]
$

从这个结果中可以发现，在实际的计算中，$f(0)=0$ 的初值更方便运算，这样公式直接变成 $f(n)=\frac1{\sqrt{5}}[(\frac{1+\sqrt{5}}{2})^{n}+(\frac{1-\sqrt{5}}{2})^{n}]$ 就好了。计算过程是一样的。

## 斐波那契数列的快速幂矩阵算法
### 数学证明
为了方便计算，重新定义一下初值

$
F_n=\begin{cases}
F_{n-1}+F_{n-2},&n\geq2\\
1,&n=1\\
0,&n=0\\
\end{cases}
$

#### 状态向量

构造状态向量：
$
\mathbf{v}_n = \begin{bmatrix} F_{n+1} \\ F_n \end{bmatrix}.
$

则前一状态为：
$
\mathbf{v}_{n-1} = \begin{bmatrix} F_n \\ F_{n-1} \end{bmatrix}.
$

将递推关系用矩阵表示：
$
\begin{aligned}
F_{n+1} &= 1 \cdot F_n + 1 \cdot F_{n-1}, \\
F_n &= 1 \cdot F_n + 0 \cdot F_{n-1}.
\end{aligned}
$

因此：
$
\mathbf{v}_n = \begin{bmatrix} 1 & 1 \\ 1 & 0 \end{bmatrix} \mathbf{v}_{n-1} \triangleq A \mathbf{v}_{n-1},
$

> $\triangleq$ 的意思是按定义等于

#### 转移矩阵

其中转移矩阵：
$
A = \begin{bmatrix} 1 & 1 \\ 1 & 0 \end{bmatrix}.
$

反复应用递推：
$
\mathbf{v}_n = A \mathbf{v}_{n-1} = A^2 \mathbf{v}_{n-2} = \cdots = A^n \mathbf{v}_0,
$

而初始向量：
$
\mathbf{v}_0 = \begin{bmatrix} F_1 \\ F_0 \end{bmatrix} = \begin{bmatrix} 1 \\ 0 \end{bmatrix}.
$
故：
$
\begin{bmatrix} F_{n+1} \\ F_n \end{bmatrix} = A^n \begin{bmatrix} 1 \\ 0 \end{bmatrix}.
$

要求 $A^n$，有两种主要方法

##### 观察法 + 数学归纳法

先观察 $A_n$ 的规律，

$
\begin{aligned}
A^1 &= \begin{bmatrix} 1 & 1 \\ 1 & 0 \end{bmatrix}, \\
A^2 &= \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}, \\
A^3 &= \begin{bmatrix} 3 & 2 \\ 2 & 1 \end{bmatrix}, \\
A^4 &= \begin{bmatrix} 5 & 3 \\ 3 & 2 \end{bmatrix}, \\
A^5 &= \begin{bmatrix} 8 & 5 \\ 5 & 3 \end{bmatrix}.
\end{aligned}
$
可以猜想：
$
A^n = \begin{bmatrix} F_{n+1} & F_n \\ F_n & F_{n-1} \end{bmatrix}, \quad n\ge 1.
$

通过归纳法可证：
$
A^n = \begin{bmatrix} F_{n+1} & F_n \\ F_n & F_{n-1} \end{bmatrix}, \quad n \ge 1.
$

当 $n=1$ 时，
$
A^1 = \begin{bmatrix} 1 & 1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} F_2 & F_1 \\ F_1 & F_0 \end{bmatrix}.
$

假设对 $n=k$ 成立，即
$
A^k = \begin{bmatrix} F_{k+1} & F_k \\ F_k & F_{k-1} \end{bmatrix},
$

则
$
A^{k+1} = A \cdot A^k = \begin{bmatrix} 1 & 1 \\ 1 & 0 \end{bmatrix} \begin{bmatrix} F_{k+1} & F_k \\ F_k & F_{k-1} \end{bmatrix} = \begin{bmatrix} F_{k+1}+F_k & F_k+F_{k-1} \\ F_{k+1} & F_k \end{bmatrix} = \begin{bmatrix} F_{k+2} & F_{k+1} \\ F_{k+1} & F_k \end{bmatrix}.
$

结论成立,即
$
A^n = \begin{bmatrix} F_{n+1} & F_n \\ F_n & F_{n-1} \end{bmatrix},
$

#### 结论
设转移矩阵：$A = \begin{bmatrix} 1 & 1 \\ 1 & 0 \end{bmatrix}.$

则$A^n = \begin{bmatrix} F_{n+1} & F_n \\ F_n & F_{n-1} \end{bmatrix},$

即 $F^n$ 是 $A^n$ 右上角或者左下角的数值

### 快速幂算法
关于 $a^{b}\mod p$，常常使用快速幂算法。时间复杂度为 $O(logb)$。

该算法通过不断将指数$b$右移（相当于除以2），并根据当前指数的奇偶性决定是否将当前的$a$乘到结果中。

`Python` 自带快速幂算法，比自己实现的快

```python
pow(a,b,p)
```

自己实现`C++`代码：
```cpp
using ll = long long;
using namespace std;
ll quick_pow(ll a, ll b, ll p)
{
    ll ret = 1; // 零次方为 1
    while (b) //指数还没除完
    {
        if (b & 1) // 指数是奇数
            ret = ret * a % p; //乘上当前底数
        a = a * a % p; // 奖池平方累计
        b >>= 1; //指数除以2
    }
    return ret;
}
```

### 快速幂矩阵算法
同样采用快速幂算法的思想。
（此模块施工中）

# 编程例题：“斐波那契数列”
https://www.luogu.com.cn/problem/P12847

## 题目描述

斐波那契数列是一个满足如下要求的数列

$\begin{cases} F_1 = 1 \\ F_2 = 1 \\ F_i = F_{i-1} + F_{i-2} \ (i > 2) \end{cases}$

我们规定一个类似的数列满足

$\begin{cases} G_1 = 2 \\ G_2 = 3 \\ G_i = G_{i-1} \times G_{i-2} \ (i > 2) \end{cases}$

求该数列 $G$ 的前 $n$ 项的乘积对 $998244353$ 取模的结果。

## 输入格式

输入一行包含一个正整数 $n$。

## 输出格式

输出一行包含一个整数表示答案。

## 输入输出样例 #1

### 输入 #1

```
5
```

### 输出 #1

```
69984
```

## 说明/提示

**【评测用例规模与约定】**

对于 70% 的评测用例，$n \leq 10^6$；

对于所有评测用例，$1 \leq n \leq 10^{18}$。

## 解题
已知

$\begin{cases} G_1 = 2 \\ G_2 = 3 \\ G_i = G_{i-1} \times G_{i-2} \ (i > 2) \end{cases}$

设 $h_{i,j}=2^i\times 3^j$

则 $h_{a+b,c+d}=h_{a,c}\times h_{b,d}$

由此找规律：
$
G_1=h_{1,0}\\
G_2=h_{0,1}\\
G_3=h_{1,1}\\
G_4=h_{1,2}\\
G_5=h_{2,3}\\
G_6=h_{3,5}\\
G_7=h_{5,8}\\
G_8=h_{8,13}\\
\cdots\\
$

设斐波那契数列
$\begin{cases} f_1 = 0 \\ f_2 = 1 \\ f_i = f_{i-1} + f_{i-2} \ (i > 2) \end{cases}$

即当 $i>2$ 时
$
\begin{aligned}
G_i &= h(f(i-2),f(i-1)) \ (i > 2)\\
 &=2^{f(i-2)}\times 3^{f(i-1)}\\
\end{aligned}
$

由于评测用例可能高达 $10^{18}$，完整的求解一定要优化

通过解常系数线性齐次递推方程可得 $f(n)=\frac1{\sqrt{5}}[(\frac{1+\sqrt{5}}{2})^{n}+(\frac{1-\sqrt{5}}{2})^{n}]$ ，然而这个方法会造成很大的精度误差，而编程环境不一定有高精度库，所以要用“整数方法”。

# 总结
1. 通过特征方程，可以求解递推方程的表达式
2. 矩阵方程的解法有增广矩阵法和逆矩阵法
