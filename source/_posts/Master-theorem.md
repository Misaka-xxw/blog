---
title: 渐近符号与主定理求解递归式
date: 2026-07-28 12:27:27
tags: [数据结构与算法, 并查集]
categories: [数据结构与算法]
mathjax: true
---

参考《算法导论》的版本

# 渐近符号

|符号|表示|界限|情况|集合表示|
|-|-|-|-|-|
|$O$|$O(g(n))$|渐近上界|最坏复杂度|$0 \leq f(n)\leq c g(n)$|
|$\Theta$|$\Theta(g(n))$|渐近上界和渐近下界|平均复杂度|$0\leq c_1 g(n) \leq f(n)\leq c_2 g(n)$|
|$\Omega$|$\Omega(g(n))$|渐近下界|最好复杂度|$0\leq c g(n) \leq f(n)$|

集合表示的条件与格式为：$\{f(n):存在正常量c（c_1、c_2）和n_0，使得对所有n\geq n_0，有\cdots\}$

# 主定理
令 $a\geq 1$ 和 $b>1$ 是常数，$f(n)$ 是一个函数，$T(n)$ 是定义在非负整数上的递归式。

$
T(n)=aT(n/b)+f(n)
$

规模为$n$的问题分解为 $a$ 个子问题，每个子问题规模为 $n/b$

其中将 $n/b$ 解释为 $\lceil n/b \rceil$ 或 $\lfloor n/b \rfloor$，$\varepsilon$ 是某个常数且 $\varepsilon>0$，那么 $T(n)$ 有如下渐近界：

|条件|结论|理解|
|-|-|-|
|$f(n) = O(n^{\log_b a - \varepsilon})$| $ T(n) = \Theta(n^{\log_b a}) $ | $f(n)$渐近**小于** $n^{\log_b a}$
|$f(n) = \Theta(n^{\log_b a})$| $ T(n) = \Theta(n^{\log_b a} \cdot \lg n) $| 两者**等于**，乘上对数因子
|$f(n) = \Omega(n^{\log_b a + \varepsilon})$，且对某个常数 $c < 1$ 和所有足够大的 $n$，有 $ af(n/b) \leq cf(n)$ | $T(n) = \Theta(f(n))$| $f(n)$ 在多项式意义上**大于** $n^{\log_b a}$，且满足“正则”条件

(书中跟[维基](https://zh.wikipedia.org/wiki/%E4%B8%BB%E5%AE%9A%E7%90%86)里的不一样，书简化了。)

注意三种情况中间有“缝隙”，就不能用主定理求解。

## 题目
出自算法导论54页

1. $T(n)=9T(n/3)+n$
2. $T(n)=T(2n/3)+1$
3. $T(n)=3T(n/4)+n \lg n$
4. $T(n)=2T(n/2)+n \lg n$

<details>
<summary>
答案
</summary>

1. 情况1，$T(n)=\Theta(n^2)$

2. 情况2，$T(n)=\Theta(\lg n)$

3. 情况3，$T(n)=\Theta(n \lg n)$

4. 情况2与3的缝隙，不能用主定理求

</details>
