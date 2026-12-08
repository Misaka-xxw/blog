---
title: 计算机中的数
date: 2026-09-01 21:46:33
updated: "2026-11-02T15:46:29+08:00"
tags: [计算机组成原理]
categories: [计算机组成原理]
mathjax: true
---

前言：这大概是在8月12日左右写的。完全没更新。

纸质笔记电子化计划，~~并不是因为纸质笔记字体过于不羁而导致很难看懂~~

# 定点数

$
x_s | x_1x_2x_3\cdots x_{n-1}x_n
$

其中，
+ $x_s$ 是符号位
+ $x_1x_2x_3\cdots x_{n-1}x_n$ 是数值位

<table>
<tr>
<th rowspan="2">数制</th><th colspan="2">定点小数</th><th colspan="2">定点整数</th>
</tr>
<tr>
<th>真值 $x$ 的区间</th><th>定义</th><th>真值 $x$ 的区间</th><th>定义</th>
</tr>
<tr>
<th rowspan=2>$[x]_{\text{原}}$</th>
<td>$[0,1)$</td><td>$x$</td><td>$[0,2^n)$</td><td>$x$</td>
</tr>
<tr>
<td>$(-1,0]$</td><td>$1-x=1+|x|$</td><td>$(-2^n,0]$</td><td>$2^n-x=2^n+|x|$</td>
</tr>
<tr>
<th rowspan=2>$[x]_{\text{反}}$</th>
<td>$[0,1)$</td><td>$x$</td><td>$[0,2^n)$</td><td>$x$</td>
</tr>
<tr>
<td>$(-1,0]$</td><td>$(2-2^{-n})+x$</td><td>$(-2^n,0]$</td><td>$(2^{n+1}-1)+x$</td>
</tr>
<tr>
<th rowspan=3>$[x]_{\text{补}}$</th>
<td>$[0,1)$</td><td>$x$</td><td>$[0,2^n)$</td><td>$x$</td>
</tr>
<tr>
<td rowspan="2">$[-1,0]$</td><td>$2+x=2-|x|$</td><td rowspan="2">$[-2^n,0]$</td><td>$2^{n+1}+x=2^{n+1}-|x|$</td>
</tr>
<tr>
<td>$[x]_{\text{反}}+2^{-n}$</td><td>$[x]_{\text{反}}+1$</td>
</tr>
<tr>
<th>$[x]_{\text{移}}$</th>
<td>$~$</td><td>$~$</td><td>$[-2^n,2^n)$</td><td>$2^n+x$</td>
</tr>
</table>



移码 = 补码**符号位**取反；移码的大小关系与真值的大小关系相同。

# 浮点数

## 浮点数的表示

$
N=M\times R^E
$

其中，
+ $M$ 为尾数
+ $R$ 为基数（R进制）
+ $E$ 为指数

$
E_S|E_1E_2\cdots E_k||M_S|M_1M_2\cdots M_n
$

其中，
+ $E_S$ 为阶符
+ $E_1E_2\cdots E_k$ 为阶码
+ $M_S$ 为数符
+ $M_1M_2\cdots M_n$ 为尾数

规格化
: 当 $M\neq0$ 时，
if 用原码表示，`0.1xxx`或`1.1xxx`，$\frac1 2 \leq|m|<1$（○●●○）
if 用补码表示，`0.1xxx`或`1.0xxx`，$\frac1 2 \leq m<1$ 或 $-1 \leq m<\frac1 2$（●○●○）

（学习时需要反复推的一张表）

**浮点数表示范围**

|特殊值|阶码 $E_k$ |尾数 $M_n$ |真值|
|-|-|-|-|
|最大正数（最大数）|$ $|$ $|$ $|
|最小正数|$ $|$ $|$ $|
|绝对值最大负数（最小数）|$ $|$ $|$ $|
|绝对值最小负数|$ $|$ $|$ $|
|规格化绝对值最小负数|$ $|$ $|$ $|
|规格化最小正数|$ $|$ $|$ $|

算了先放这儿。
