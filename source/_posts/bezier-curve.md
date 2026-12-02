---
title: 贝塞尔曲线
date: 2026-03-05 15:14:21
tags: [计算机图形学]
categories: [计算机图形学+计算几何]
mathjax: true
---

*本笔记图片来自[知乎](https://zhuanlan.zhihu.com/p/688186803)，详细的学习可以参考这篇知乎，这里只写简单的定义。*

# 构造曲线/曲面的方式

|方式|说明|例子|
|-|-|-|
|插值|连接若干离散点|拉格朗日插值曲线、埃尔米特插值曲线|
|拟合|贴近给定的型值点|最小二乘拟合曲线|
|逼近|逼近折线轮廓，折线轮廓构成的多边形称为“**控制多边形**”|贝塞尔曲线、B样条曲线、NURBS|

# 贝塞尔曲线定义
通过`n+1`个顶点，定义$n$次贝塞尔曲线（Bézier curve）。

多项式参数方程：

$
P(t)=\sum\limits_{i=0}^n p_iB_{i,n}(t),\ \ t\in[0,1]
$

其中
1. $t$ 可以理解成从起点（$t=0$）到终点（$t=1$）的“进度”
2. $p_i$ 为点的位置矢量
3. 伯恩基坦（Bernstein）函数：
    $
    B_{i,n}(t) = \binom{n}{i} t^i (1-t)^{n-i}
    $

    其中 $\binom{n}{i} = \frac{n!}{i!(n-i)!}$ 是组合数（即 $n$ 选 $i$）。

# 低次贝塞尔曲线
## 一次贝塞尔曲线
$n=1$ 时，一次贝塞尔曲线是一个直线段。
$
P(t)=(1-t)p_0+tp_1,\ \ t\in[0,1]
$

$
P(t)=\left[\begin{array}{rr}
t & 1 \\
\end{array}\right]
\left[\begin{array}{rr}
-1 & 1 \\
1 & 0 \\
\end{array}\right] \left[\begin{array}{rr}
p_0 \\ p_1 \\
\end{array}\right]
$

## 二次贝塞尔曲线
$n=2$ 时，
$
P(t)=(t^2-2t+1)p_0+(-2t^2+2t)p_1+t^2p_2,\ \ t\in[0,1]
$

$
P(t)=\left[\begin{array}{rr}
t^2 & t & 1 \\
\end{array}\right]
\left[\begin{array}{rr}
1 & -2 & 1\\
-2 & 2 & 0\\
1 & 0 & 0\\
\end{array}\right] \left[\begin{array}{rr}
p_0 \\ p_1 \\ p_2 \\
\end{array}\right]
$

![知乎动图](https://pic4.zhimg.com/v2-e40165c7c4d059db8c913daecf337d85_b.webp)

## 三次贝塞尔曲线
$n=3$ 时，
$
P(t)=(-t^3+3t^2-3t+1)p_0+(3t^3-6t^2+3t)p_1+(-3t^3+3t^2)p_2+t^3p_3,\ \ t\in[0,1]
$

$
P(t)=\left[\begin{array}{rr}
t^3 & t^2 & t & 1 \\
\end{array}\right]
\left[\begin{array}{rr}
-1 & 3 & -3 & 1\\
3 & -6 & 3 & 0\\
-3 & 3 & 0 & 0\\
1 & 0 & 0 & 0\\
\end{array}\right] \left[\begin{array}{rr}
p_0 \\ p_1 \\ p_2 \\
\end{array}\right]
$

![知乎动图](https://picx.zhimg.com/v2-45d35cb4e1b446501fcefac07b3dab55_b.webp)

# 贝塞尔曲线的递推生成算法
de Casteljau 算法：

$
p_i^k=
\begin{cases}
p_i,&k=0\\
(1-t)p_i^{k-1} + t p_{i+1}^{k-1}, &k=1,2,\cdots,n;\ i=0,1,2,\cdots,n-k\\
\end{cases}
$

+ $p_i$ 是贝塞尔曲线的控制点
+ $p_0^n$ 是贝塞尔曲线在参数 $t$ 处的坐标值 $P(t)$。

# 贝塞尔曲线的性质
1. **端点性质**：
    1. 端点插值性：曲线经过第一个控制点（起点，t=0）和最后一个控制点（终点，t=1）。
    2. 端点切向性：曲线在起点和终点，分别与控制多边形的第一边和最后一边相切
2. **对称性**：控制点顺序反转，曲线形状不变（方向相反）。
3. **几何不变性与多值性**：形状不依赖坐标系，仅由控制多边形的顶点决定；同一曲线可有不同参数表示。
4. **全局性控制**：动一点，整曲线变。（缺点：不能局部修改。）
5. **凸包性**：曲线必在控制点凸包内。

