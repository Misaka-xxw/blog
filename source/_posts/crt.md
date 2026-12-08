---
title: 中国剩余定理
date: 2026-03-19 22:22:07
updated: "2026-07-16T12:29:48+08:00"
tags: [数据结构与算法, 数论, 中国剩余定理]
categories: [数据结构与算法]
mathjax: true
---

参考：百度百科，OI wiki

# 中国剩余定理背景
中国剩余定理 (Chinese Remainder Theorem, CRT)，又称孙子定理。​
	
源于中国南北朝时期《孙子算经》的“物不知数”问题：

> 今有物不知其数，三三数之剩二，五五数之剩三，七七数之剩二，问物几何？

题目意思：一个整数分别被3，5，7除时，余数分别为2，3，2，求这个整数

解法歌诀：

> 三人同行七十稀，五树梅花廿一支，七子团圆正半月，除百零五使得知

即

$
2\times 70+3\times 21+2\times 15=233=2\times 105+23
$

看这个式子还是看不出什么的。让我们仔细地展开看一看。

# 中国剩余定理陈述
设 $ n_1, n_2, \dots, n_k $ 是两两互质的正整数。

考虑同余方程组：

$
\begin{cases}
x \equiv a_1 \pmod{n_1} \\
x \equiv a_2 \pmod{n_2} \\
\vdots \\
x \equiv a_k \pmod{n_k}
\end{cases}
$

> 同余式：$x \equiv a \pmod{n}$ 的意思是整数 $x$ 除以模数 $n$ 后，得到的余数等于$a$

解法：
1. 计算所有模数（除数）的积 $n=\prod\limits_{i=1}^kn_i$
2. 对于第i个方程：
    1. 计算 $m_i=
    \frac{n}{n_i}$
    2. 计算 $m_i$ 在模 $n_i$ 意义下的逆元 $m_i^{-1}$（即$m_i m_i^{-1}\equiv1\pmod{n_i}$）；
3. 方程组在模 $n$ 意义下的唯一解为：$x=\sum_{i=1}^k a_im_im_i^{-1} \pmod n$．

## 逆元的算法复习
逆元的直观理解：$(被除数a\times被除数a的逆元a^{-1})\div模数p=商\cdots1$

常用算法：

### 快速幂算法
快速幂算法：`pow(a,p-2,p)`（python自带函数）。时间复杂度为 $	
O(log p)$。<mark>注意只有 $p$ 是质数时可以用。</mark>

### 线性递推法
$
inv[i]=(p−⌊p/i⌋)\times inv[p\mod i]\mod p,\ \ i=1,2,\cdots,n
$

可以求出 $1$ 到 $n$ 的逆元。显而易见，时间复杂度为$O(n)$。<mark>注意只有 $p$ 是质数时可以用。</mark>

### 扩展欧几里得算法
欧几里得算法，就是刚学c语言时最喜欢的辗转相除法。
```cpp
int gcd(int a, int b) {
    return b == 0 ? a : gcd(b, a % b);
}
```

扩展一下就可以获得扩展欧几里得算法。时间复杂度为 $O(\log \min(a,m))$
```python
def gcd(a, b):
    '''
    欧几里得算法
    '''
    if b == 0:
        return a
    return gcd(b, a % b)


def exgcd(a, b):
    '''
    扩展欧几里得算法
    返回 (x, y, g) 满足 a*x + b*y = g = gcd(a, b)
    '''
    if b == 0:
        return 1, 0, a
    x, y, g = exgcd(b, a % b)
    return y, x-a//b*y, g

def mod_inv(a, m):
    x, _, _ = exgcd(a, m)
    return x % m
```

# 中国剩余定理计算例题
$
\begin{cases}
x \equiv 2 \pmod{3} \\
x \equiv 3 \pmod{5} \\
x \equiv 2 \pmod{7}
\end{cases}
$


例题解法：
计算所有模数的积:
$
n=3\times5\times 7=105
$

计算每个模数排除自己的积：
$
m_1=105\div3=35\\
m_2=105\div5=21\\
m_3=105\div7=15
$

在模上模数的意义下，算这个积的逆元。
![逆元计算过程](crt1.jpg)

答案是233.

# 中国剩余定理编程例题

[P1495 【模板】中国剩余定理（CRT）/ 曹冲养猪](https://www.luogu.com.cn/problem/P1495)

## 题目描述

自从曹冲搞定了大象以后，曹操就开始琢磨让儿子干些事业，于是派他到中原养猪场养猪，可是曹冲满不高兴，于是在工作中马马虎虎，有一次曹操想知道母猪的数量，于是曹冲想狠狠耍曹操一把。举个例子，假如有 $16$ 头母猪，如果建了 $3$ 个猪圈，剩下 $1$ 头猪就没有地方安家了。如果建造了 $5$ 个猪圈，但是仍然有 $1$ 头猪没有地方去，然后如果建造了 $7$ 个猪圈，还有 $2$ 头没有地方去。你作为曹总的私人秘书理所当然要将准确的猪数报给曹总，你该怎么办？

## 输入格式

第一行包含一个整数 $n$ —— 建立猪圈的次数，接下来 $n$ 行，每行两个整数 $a_i, b_i$，表示建立了 $a_i$ 个猪圈，有 $b_i$ 头猪没有去处。你可以假定 $a_1 \sim a_n$ 互质。

## 输出格式

输出包含一个自然数，即为曹冲至少养母猪的数目。

## 输入输出样例 #1

### 输入 #1

```
3
3 1
5 1
7 2
```

### 输出 #1

```
16
```

## 说明/提示

$1 \leq n\le10$，$0 \leq b_i\lt a_i\le100000$，$1 \leq \prod a_i \leq 10^{18}$

## 题解

注意题目说了互质，但没有说数是质数。所以要用扩展欧几里得算法来算逆元。

```python
n = int(input())
a = [0 for i in range(n)]  # 猪圈数量，模数
b = [0 for i in range(n)]  # 无家可归的猪猪，余数
a_prod = 1
pigs = 0


def exgcd(a, b):
    if b == 0:
        return 1, 0
    x, y = exgcd(b, a % b)
    return y, x-a//b*y


def mod_inv(a, m):
    x, _ = exgcd(a, m)
    return x % m


for i in range(n):
    a[i], b[i] = map(int, input().split())
    a_prod *= a[i] # 模数的积
for i in range(n):
    m = a_prod//a[i] # 除了该模数的积
    m_inv = mod_inv(m, a[i]) # 求逆元
    pigs = (pigs+b[i]*m*m_inv % a_prod) % a_prod
print(pigs)
```

# 扩展中国剩余定理
以上的定理建立在模数互质的情况下，如果不互质的话，进行：

$
\begin{cases}
x \equiv a_1 \pmod{n_1} \\
x \equiv a_2 \pmod{n_2} \\
\vdots \\
x \equiv a_k \pmod{n_k}
\end{cases}
$

进行两两判断，

**合并两个方程的步骤**：
1. 考虑方程组：
   $
   \begin{cases}
   x \equiv a \pmod{m} \\
   x \equiv b \pmod{n}
   \end{cases}
   $
2. 设 $d = \gcd(m, n)$，检查是否有解：当 $b-a$ 不能被 $d$ 整除时，无解。
3. 若有解，将方程改写为：
   $
   \begin{cases}
   x = a + m \cdot p \\
   x = b + n \cdot q
   \end{cases}
   $
   其中 $p, q$ 是整数变量。
4. 得到线性方程：
   $
   m \cdot p - n \cdot q = b - a
   $
5. 使用扩展欧几里得算法求解特解 $p_0$（实际上只需要 $p_0$）：
   - 先解 $m \cdot p + n \cdot q = d$，得到一组解 $(p', q')$ 满足 $m p' + n q' = d$
   - 由于 $d \mid (b-a)$，原方程的一组特解为：
     $
     p_0 = p' \cdot \frac{b-a}{d}
     $
6. 则通解为：
   $
   p = p_0 + \frac{n}{d} \cdot t, \quad t \in \mathbb{Z}
   $
7. 代入 $x = a + m \cdot p$ 得：
   $
   x = a + m \cdot \left( p_0 + \frac{n}{d} \cdot t \right) = (a + m p_0) + \frac{m n}{d} \cdot t
   $
8. 合并后的新方程为：
   $
   x \equiv a + m p_0 \pmod{\mathrm{lcm}(m, n)}
   $
   其中 $\mathrm{lcm}(m, n) = \frac{m n}{d}$。

