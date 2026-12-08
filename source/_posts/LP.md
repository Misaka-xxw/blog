---
title: 线性规划
date: 2026-08-03 21:51:42
updated: "2026-09-01T21:58:41+08:00"
tags: [线性规划]
categories: [数据结构与算法]
mathjax: true
---


# 线性规划的定义
线性规划（英语：Linear Programming，简称LP）是一种数学方法，通过线性方程或不等式描述问题的约束条件和目标，以实现最佳结果（例如利润最大化或成本最小化）。作为最优化的一种特例，线性规划在许多领域都有重要应用。

那一堆概念就不学了（？），主打一个会算就行。

[线性规划 维基百科](https://zh.wikipedia.org/wiki/线性规划)

# 图解法

$
目标函数：\max z=2x_1+3x_2\\\\
约束条件
\begin{cases}
\begin{aligned}
&x_1+&2x_2&\leq8\\
4&x_1&&\leq16\\
&&4x_2&\leq12\\
&x_1,x_2&&\geq0
\end{aligned}
\end{cases}
$

画图，获得一个**有界凸多边形**

![alt text](image.png)
![alt text](image-1.png)

上例中求解得到问题的最优解是唯一的。
但对一般线性规划问题, 求解结果还可能出现以下几种情况:
1. **无穷多最优解**(多重最优解)，见图2-4。（目标函数直线最终与约束条件边界线重合）
2. **无界解**，见图2-5。（可行域无界, 目标函数值可以增大到无穷大）（模型有误，缺乏必要的约束条件）
3. **无可行解**，见图2-6。（可行域为空集）（模型有误，有矛盾的约束条件）

![alt text](image-2.png)

- 当线性规划问题的可行域非空时, 它是**有界或无界凸多边形**。
- 若线性规划问题存在最优解, 它一定在**有界可行域的某个顶点得到**; 
- 若在两个顶点同时得到最优解, 则它们连线上的任意一点都是最优解, 即有无穷多最优解。

图解法只适合变量数为2的情况。

# 单纯型法
概念是不懂的，但是我算算算。

## 线性规划的标准型
规则：
1. 目标函数：若为最小化（$\min z=CX$），左右取负转化为最大化（$\max z=-CX$）
2. 约束方程：加/减松弛变量，然后不等式变等式
    1. 约束方程为“$\leq$”不等式，则可在“$\leq$”不等式的左端**加**入非负松弛变量，把原“$\leq$”不等式变为等式；
    2. 约束方程为“$\geq$”不等式，则可在“$\geq$”不等式的左端**减**去一个非负剩余变量(也可称松弛变量)，把原“$\geq$”不等式变为等式。
    3. 若存在取值无约束的变量$x_k$，可令$x_k=x_i-x_j$，其中$x_i,x_j\geq0$

其中，**松弛变量**表示没有被利用的资源

例1：

$
\max z=2x_1+3x_2\\\\
\begin{cases}
\begin{aligned}
&x_1+&2x_2&\leq8\\
4&x_1&&\leq16\\
&&4x_2&\leq12\\
&x_1,x_2&&\geq0
\end{aligned}
\end{cases}
$

变为：

$
\max z=2x_1+3x_2+0x_3+0x_4+0x_5\\\\
\begin{cases}
\begin{aligned}
&x_1&+2x_2&+x_3&&=8\\
&4x_1&&+x_4&&=16\\
&&4x_2&&+x_5&=12
\end{aligned}\\
x_1,x_2,x_3,x_4,x_5\geq0
\end{cases}
$

例2：

$
\min z=-x_1+2x_2-3x_3\\
\begin{cases}
\begin{aligned}
x_1+x_2+x_3\leq7\\
x_1-x_2+x_3\geq3\\
-3x_1+x_2+x_3=5\\
x_1,x_2\geq0\\
x_3为无约束
\end{aligned}
\end{cases}
$

变为

$
\max z=x_1-2x_2+3(x_4-x_5)+0x_6+0x_7\\
\begin{cases}
\begin{aligned}
x_1+x_2+(x_4-x_5)+x_6=7\\
x_1-x_2+(x_4-x_5)-x_7=3\\
-3x_1+x_2+(x_4-x_5)=5\\
x_1,x_2,x_4,x_5,x_6,x_7\geq0\\
\end{aligned}
\end{cases}
$

## 单纯形表
例1：

$
\max z=2x_1+3x_2+0x_3+0x_4+0x_5\\\\
\begin{cases}
\begin{aligned}
&x_1&+2x_2&+x_3&&=8\\
&4x_1&&+x_4&&=16\\
&&4x_2&&+x_5&=12
\end{aligned}\\
x_1,x_2,x_3,x_4,x_5\geq0
\end{cases}
$

<table>
<tr>
<td colspan="3">$c_j\rightarrow$</td>
<td>$2$</td>
<td>$3$</td>
<td>$0$</td>
<td>$0$</td>
<td>$0$</td>
<td></td>
</tr>
<tr>
<td>$C_B$</td>
<td>$X_B$</td>
<td>$b$</td>
<td>$x_1$</td>
<td>$x_2$</td>
<td>$x_3$</td>
<td>$x_4$</td>
<td>$x_5$</td>
<td>$\theta$</td>
</tr>
<tr>
<td>$0$</td>
<td>$x_3$</td>
<td>$8$</td>
<td>$1$</td>
<td>$2$</td>
<td>$1$</td>
<td>$0$</td>
<td>$0$</td>
<td>$8/2=4$</td>
</tr>
<tr>
<td>$0$</td>
<td>$x_4$</td>
<td>$16$</td>
<td>$4$</td>
<td>$0$</td>
<td>$0$</td>
<td>$1$</td>
<td>$0$</td>
<td>(分母为零)</td>
</tr>
<tr>
<td>$0$</td>
<td>$x_5$</td>
<td>$12$</td>
<td>$0$</td>
<td>$4$</td>
<td>$0$</td>
<td>$0$</td>
<td>$1$</td>
<td>$12/4=3$</td>
</tr>
<tr>
<td colspan="3">$c_j-z_j$</td>
<td>$2$</td>
<td>$3$</td>
<td>$0$</td>
<td>$0$</td>
<td>$0$</td>
<td></td>
</tr>
</table>

列表方法：
1. 将目标函数和约束条件填入表中。$b_i$ 分别为约束条件右侧的常数，$C_B$ 是对应 $X_B$ 的价值变量（初始都为0，是$X_B$ 乘上目标函数的对应系数）。
2. 看最后一行`[2,3,0,0,0]`，其中最大的是 $x_2$ 列的 $3$，即 $k=2$
3. 对于第 $i$ 行，若 $b_{ik}\geq0$，求 $\theta=\frac{b_i}{x_{ik}}$（$b_{ik}<0$ 时不算）
4. 取 $\theta$ 的最小值，对应 $x_5$ 出基。
5. 以 $[4]$ 为主元素进行初等行变换（旋转或迭代），使第 $2$ 列变换为 ${(0,0,1,0)}^T$，在 $X_B$ 列用 $x_2$行 替换 $x_5$ 行

第5步，具体的：

首先，$[4]$ 对应行进行初等行变换 $r_3=r_3/4$，将 $[4]$ 化为 $1$
<table>
<tr>
<th>状态</th>
<td>$b$</td>
<td>$x_1$</td>
<td>$x_2$</td>
<td>$x_3$</td>
<td>$x_4$</td>
<td>$x_5$</td>
</tr>
<tr>
<th>第3行变换前</th>
<td>$12$</td>
<td>$0$</td>
<td>$[4]$</td>
<td>$0$</td>
<td>$0$</td>
<td>$1$</td>
</tr>
<tr>
<th>第3行变换后</th>
<td>$3$</td>
<td>$0$</td>
<td>$[1]$</td>
<td>$0$</td>
<td>$0$</td>
<td>$1/4$</td>
</tr>
</table>

接着，其它行进行初等行变换的倍加操作，将 $x_2$ 列的数化 0。

<table>
<tr>
<th colspan="6">
变换前
</th>
</tr>
<tr>
<td>$b$</td>
<td>$x_1$</td>
<td>$x_2$</td>
<td>$x_3$</td>
<td>$x_4$</td>
<td>$x_5$</td>
</tr>
<tr>
<td>$8$</td>
<td>$1$</td>
<td>$2$</td>
<td>$1$</td>
<td>$0$</td>
<td>$0$</td>
</tr>
<tr>
<td>$16$</td>
<td>$4$</td>
<td>$0$</td>
<td>$0$</td>
<td>$1$</td>
<td>$0$</td>
</tr>
<tr>
<tr>
<td>$3$</td>
<td>$0$</td>
<td bgcolor=yellow>$[1]$</td>
<td>$0$</td>
<td>$0$</td>
<td>$1/4$</td>
</tr>
</tr>
<tr>
<td>$c_j-z_j$</td>
<td>$2$</td>
<td>$3$</td>
<td>$0$</td>
<td>$0$</td>
<td>$0$</td>
</tr>
<tr>
<th colspan="7">
变换后
</th>
</tr>
<tr>
<td>$b$</td>
<td>$x_1$</td>
<td>$x_2$</td>
<td>$x_3$</td>
<td>$x_4$</td>
<td>$x_5$</td>
<th>变换</th>
</tr>
<tr>
<td>$2$</td>
<td>$1$</td>
<td>$0$</td>
<td>$1$</td>
<td>$0$</td>
<td>$-1/2$</td>
<td>$r_1-2r_3$</td>
</tr>
<tr>
<td>$16$</td>
<td>$4$</td>
<td>$0$</td>
<td>$0$</td>
<td>$1$</td>
<td>$0$</td>
<td>无</td>
</tr>
<tr>
<tr>
<td>$3$</td>
<td>$0$</td>
<td bgcolor=yellow>$[1]$</td>
<td>$0$</td>
<td>$0$</td>
<td>$1/4$</td>
<td>无</td>
</tr>
</tr>
<tr>
<td>$c_j-z_j$</td>
<td>$2$</td>
<td>$0$</td>
<td>$0$</td>
<td>$0$</td>
<td>$-3/4$</td>
<td>$r_4-3r_3$</td>
</tr>
</table>



这一轮变化下来，求得新表

<table>
<tr>
<td colspan="3">$c_j\rightarrow$</td>
<td>$2$</td>
<td>$3$</td>
<td>$0$</td>
<td>$0$</td>
<td>$0$</td>
<td></td>
</tr>
<tr>
<td>$C_B$</td>
<td>$X_B$</td>
<td>$b$</td>
<td>$x_1$</td>
<td>$x_2$</td>
<td>$x_3$</td>
<td>$x_4$</td>
<td>$x_5$</td>
<td>$\theta$</td>
</tr>
<tr>
<td>$0$</td>
<td>$x_3$</td>
<td>$2$</td>
<td bgcolor=yellow>$[1]$</td>
<td>$0$</td>
<td>$1$</td>
<td>$0$</td>
<td>$-1/2$</td>
<td>$2/1=2$</td>
</tr>
<tr>
<td>$0$</td>
<td>$x_4$</td>
<td>$16$</td>
<td>$4$</td>
<td>$0$</td>
<td>$0$</td>
<td>$1$</td>
<td>$0$</td>
<td>$16/4=4$</td>
</tr>
<tr>
<td>$3$</td>
<td>$x_2$</td>
<td>$3$</td>
<td>$0$</td>
<td>$1$</td>
<td>$0$</td>
<td>$0$</td>
<td>$1/4$</td>
<td>$-$</td>
</tr>
<tr>
<td colspan="2">$-z$</td>
<td>$-9$</td>
<td>$2$</td>
<td>$0$</td>
<td>$0$</td>
<td>$0$</td>
<td>$-3/4$</td>
<td></td>
</tr>
</table>

最后一行的检验数依然有正数，取最大正数。
重复第5步的换入变量和初等行变换，并求新的 $\theta$，得到

<table>
<tr>
<td colspan="3">$c_j\rightarrow$</td>
<td>$2$</td>
<td>$3$</td>
<td>$0$</td>
<td>$0$</td>
<td>$0$</td>
<td></td>
</tr>
<tr>
<td>$C_B$</td>
<td>$X_B$</td>
<td>$b$</td>
<td>$x_1$</td>
<td>$x_2$</td>
<td>$x_3$</td>
<td>$x_4$</td>
<td>$x_5$</td>
<td>$\theta$</td>
</tr>
<tr>
<td>$2$</td>
<td>$x_1$</td>
<td>$2$</td>
<td>$1$</td>
<td>$0$</td>
<td>$1$</td>
<td>$0$</td>
<td>$-1/2$</td>
<td>分母为负</td>
</tr>
<tr>
<td>$0$</td>
<td>$x_4$</td>
<td>$8$</td>
<td>$0$</td>
<td>$0$</td>
<td>$-4$</td>
<td>$1$</td>
<td bgcolor=yellow>$[2]$</td>
<td>$8/2=4$</td>
</tr>
<tr>
<td>$3$</td>
<td>$x_2$</td>
<td>$3$</td>
<td>$0$</td>
<td>$1$</td>
<td>$0$</td>
<td>$0$</td>
<td>$1/4$</td>
<td>$3/(1/4)=12$</td>
</tr>
<tr>
<td colspan="2">$-z$</td>
<td>$-13$</td>
<td>$0$</td>
<td>$0$</td>
<td>$-2$</td>
<td>$0$</td>
<td>$1/4$</td>
<td></td>
</tr>
</table>

最后一行的检验数依然有正数，取最大正数。
重复第5步的换入变量和初等行变换，并求新的 $\theta$，得到

<table>
<tr>
<td colspan="3">$c_j\rightarrow$</td>
<td>$2$</td>
<td>$3$</td>
<td>$0$</td>
<td>$0$</td>
<td>$0$</td>
<td></td>
</tr>
<tr>
<td>$C_B$</td>
<td>$X_B$</td>
<td>$b$</td>
<td>$x_1$</td>
<td>$x_2$</td>
<td>$x_3$</td>
<td>$x_4$</td>
<td>$x_5$</td>
<td>$\theta$</td>
</tr>
<tr>
<td>$2$</td>
<td>$x_1$</td>
<td>$4$</td>
<td>$1$</td>
<td>$0$</td>
<td>$0$</td>
<td>$1/4$</td>
<td>$0$</td>
<td></td>
</tr>
<tr>
<td>$0$</td>
<td>$x_5$</td>
<td>$4$</td>
<td>$0$</td>
<td>$0$</td>
<td>$-2$</td>
<td>$1/2$</td>
<td>$1$</td>
<td></td>
</tr>
<tr>
<td>$3$</td>
<td>$x_2$</td>
<td>$2$</td>
<td>$0$</td>
<td>$1$</td>
<td>$1/2$</td>
<td>$-1/8$</td>
<td>$0$</td>
<td></td>
</tr>
<tr>
<td colspan="2">$-z$</td>
<td>$-14$</td>
<td>$0$</td>
<td>$0$</td>
<td>$-3/2$</td>
<td>$-1/8$</td>
<td>$0$</td>
<td></td>
</tr>
</table>

最后一行的检验数已经没有正数了

解得最优解 $X^{\ast}=X^{(3)}={(4,2,0,0,4)}^T$
目标函数的最大值 $z^{\ast}=14$

参考[❀华科mooc](https://www.icourse163.org/learn/HUST-1207167805?tid=1487242444)

此博客后面修改了计算错误（应该是从纸到电子稿，表格抄错了）
