---
title: st表（稀疏表）
date: 2025-02-06 13:55:01
tags: [数据结构与算法, st表]
categories: [数据结构与算法]
mathjax: true
---

原题与参考：
https://www.luogu.com.cn/problem/P3865
https://oi-wiki.org/ds/sparse-table/

# 模板题题意

给定$n$个数，有$m$个询问，对于每个询问，你需要回答区间$[l,r]$中的最大值

# 简介

ST 表（Sparse Table，稀疏表）是用于解决可重复贡献问题的数据结构。
> 可重复贡献问题：对于运算opt，满足$x\ opt\ x = x$，如$max$和$gcd$。

比起线段树，只能静态查询，不能修改信息。
使用**倍增思想**，时间复杂度：$o(n\ log\ n)$

# 步骤

## 对数初处理

```cpp
int lg[N];//对数表
for(int i=2;i<=n;i++){//初始化对数表
    lg[i]=lg[i>>1]+1;
}
```

## 转移方程

设$a_1,a_2,...,a_n$为数序列，$f_{ij}$为区间$[i,i+2^j-1]$的最大值，则$\begin{aligned}\begin{cases}
f_{i0}=a_i\\
f_{ij}=max(f_{i,j-1},f_{i+2^{j-1},j-1})
\end{cases}\end{aligned}$

![这里有张动图来着](table-build.gif)

```cpp
int w=1;
for(int j=1;j<=lg[n];j++){
    for(int i=1;i<=n-w;i++){
        f[i][j]=max(f[i][j-1],f[i+w][j-1]);
    }
    w<<=1;
}
```

## 询问

询问时，把区间$[l,r]$分成$[l,l+2^s-1]$和$[r-2^s+1,r]$，其中$s=\lfloor log_2(r-l+1) \rfloor$
即查询$max(f_{l,s},f_{r-2^s+1,s})$
![这里有张动图来着](table-find.gif)

```cpp
scanf("%d%d",&l,&r);
s=lg[r-l+1];
printf("%d\n",max(f[l][s],f[r-(1<<s)+1][s]));
```

## 总代码

```cpp
#include<bits/stdc++.h>
const int N=(1e5)+5;
using namespace std;
int n,m;//数列的长度,询问的个数
int f[N][22];//区间[i,i+2^j-1]的最大值
int lg[N];//对数表
int main() {
    scanf("%d%d",&n,&m);
    for(int i=2;i<=n;i++){//初始化对数表
        lg[i]=lg[i>>1]+1;
    }
    for(int i=1;i<=n;i++){
        scanf("%d",&f[i][0]);
    }
    int w=1;
    for(int j=1;j<=lg[n];j++){
        for(int i=1;i<=n-w;i++){
            f[i][j]=max(f[i][j-1],f[i+w][j-1]);
        }
        w<<=1;
    }
    int l,r,s;
    while(m--){
        scanf("%d%d",&l,&r);
        s=lg[r-l+1];
        printf("%d\n",max(f[l][s],f[r-(1<<s)+1][s]));
    }
    return 0;
}
```
