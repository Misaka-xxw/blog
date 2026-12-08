---
title: 线段树
date: 2025-02-02 17:34:22
updated: "2025-02-19T23:28:30+08:00"
tags: [数据结构与算法, 线段树, 树]
categories: [数据结构与算法]
mathjax: true
---

原题：https://www.luogu.com.cn/problem/P3372
教程：https://oi-wiki.org/ds/seg/

# 【模板】线段树 1

## 题目描述

如题，已知一个数列，你需要进行下面两种操作：

1. 将某区间每一个数加上 $k$。
2. 求出某区间每一个数的和。

## 输入格式

第一行包含两个整数 $n, m$，分别表示该数列数字的个数和操作的总个数。

第二行包含 $n$ 个用空格分隔的整数，其中第 $i$ 个数字表示数列第 $i$ 项的初始值。

接下来 $m$ 行每行包含 $3$ 或 $4$ 个整数，表示一个操作，具体如下：

1. `1 x y k`：将区间 $[x, y]$ 内每个数加上 $k$。
2. `2 x y`：输出区间 $[x, y]$ 内每个数的和。

## 输出格式

输出包含若干行整数，即为所有操作 2 的结果。

## 样例 #1

### 样例输入 #1

```
5 5
1 5 4 2 3
2 2 4
1 2 3 2
2 3 4
1 1 5 1
2 1 4
```

### 样例输出 #1

```
11
8
20
```

## 提示

对于 $30\%$ 的数据：$n \le 8$，$m \le 10$。  
对于 $70\%$ 的数据：$n \le {10}^3$，$m \le {10}^4$。  
对于 $100\%$ 的数据：$1 \le n, m \le {10}^5$。

保证任意时刻数列中所有元素的绝对值之和 $\le {10}^{18}$。

**【样例解释】**

![](https://cdn.luogu.com.cn/upload/pic/2251.jpg)

---

# 线段树的结构

这个数据结构，可以高效地对区间进行更新和查询

![alt text](segtree.jpg)

```cpp
int t[N];      // 线段树的值（和）
int a[N];      // 原始数组
int lazy[N];   // 懒惰标记
```

# 线段树的建立

![alt text](segtree_build.jpg)

对一整个区间和，递归，对半分成两个区间和，直到区间长度为1为止。

```cpp
build(1, n, 1); //开始建树

// 构造函数：初始化原始数组，构建线段树
void build(int l, int r, int p) {
    if (l == r) {//区间长度为1
        t[p] = a[l];
        return;
    }
    int mid = l + ((r - l) >> 1);  //中分mid=(l+r)/2
    int lc = (p << 1), rc = lc | 1;//左子树lc=p*2,右子树rc=lc+1
    build(l, mid, lc);             //左递归建树
    build(mid + 1, r, rc);         //右递归建树
    t[p] = t[lc] + t[rc];          //求和
}
```

# 线段树的更新

**懒惰标记**

没必要每次更新，都把每个点修改。而是引入一个懒惰标记。
每当访问到一个节点时，如果它有懒惰标记，就会先更新该节点和其子节点，然后清空该节点的懒惰标记。
懒惰标记表示，此区间的子区间都还欠着多少没加。

<div style="display: flex; justify-content: space-between;">
    <div style="width: 33%; text-align: center;">
        <img src="image.jpg" width="100%" alt="(点击标题进来看就有图片了)"/>
        <br/>
        <div style="border-bottom: 1px solid #d9d9d9; display: inline-block; color: #999; padding: 2px;">
            操作前
        </div>
    </div>
    <div style="width: 33%; text-align: center;">
        <img src="image-1.jpg" width="100%" alt="(首页看排版应该是乱的)"/>
        <br/>
        <div style="border-bottom: 1px solid #d9d9d9; display: inline-block; color: #999; padding: 2px;">
            [2,4]区间内所有数加2
        </div>
    </div>
    <div style="width: 33%; text-align: center;">
        <img src="image-2.jpg" width="100%" alt="(所以点击标题喵)"/>
        <br/>
        <div style="border-bottom: 1px solid #d9d9d9; display: inline-block; color: #999; padding: 2px;">
            [3,4]区间内所有数加1
        </div>
    </div>
    <br/>
</div>

```cpp
// 区间加法操作,对区间[l,r]加上c
void add(int l, int r, int i, int j, int p, int c) {
    if (l <= i && j <= r) {     //[i,j]在更新区间[l,r]里
        t[p] += (j - i + 1) * c;//该区间[i,j]更新求和
        lazy[p] += c;           //懒惰标记，先不往子树更新，等下一次操作再说
        return;
    }
    int mid = i + ((j - i) >> 1); //中分mid=(l+r)/2
    int lc = (p << 1), rc = lc | 1;//左子树lc=p*2,右子树rc=lc+1
    if (lazy[p] && i != j) {             //已经有懒惰标记，而且长度大于1
        t[lc] += lazy[p] * (mid - i + 1);//左子树更新和
        t[rc] += lazy[p] * (j - mid);//右子树更新和
        lazy[lc] += lazy[p];//左子树更新懒惰标记
        lazy[rc] += lazy[p];//右子树更新懒惰标记
        lazy[p] = 0;//清除懒惰标记
    }
    if (l <= mid) add(l, r, i, mid, lc, c);   //左子树递归更新
    if (mid < r) add(l, r, mid + 1, j, rc, c);//右子树递归更新
    t[p] = t[lc] + t[rc];
}
```

# 线段树的求和

```cpp
// 区间求和操作，求[l,r]的和
int getsum(int l, int r, int i, int j, int p) {
    if (l <= i && j <= r) return t[p];//[i,j]在[l,r]里，直接查询
    int mid = i + ((j - i) >> 1);     //中分mid=(l+r)/2
    int lc = (p << 1), rc = lc | 1;   //左子树lc=p*2,右子树rc=lc+1
    if (lazy[p]) {                       //有未更新的懒惰标记
        t[lc] += lazy[p] * (mid - i + 1);//左子树更新和
        t[rc] += lazy[p] * (j - mid);    //右子树更新和
        lazy[lc] += lazy[p];             //左子树更新懒惰标记
        lazy[rc] += lazy[p];             //右子树更新懒惰标记
    }
    lazy[p] = 0;//清除懒惰标记
    int sum = 0;
    if (l <= mid) sum = getsum(l, r, i, mid, lc);//左子树递归求和
    if (mid < r) sum += getsum(l, r, mid + 1, j, rc);//右子树递归求和
    return sum;
}
```

# 流程图

<table>
    <tr>
        <th></th>
        <th>建立</th>
        <th>更新</th>
        <th>查询</th>
    </tr>
    <tr>
        <th rowspan="2">递归出口</th>
        <td>if 区间长度为1</td>
        <td colspan="2">if 窗口[i,j]包含于更新区间[l,r]里</td>
    </tr>
    <tr>
        <td>t[p] = a[l]</td>
        <td>更新当前区间和，加懒惰标志</td>
        <td>返回当前区间和</td>
    </tr>
    <tr>
        <th rowspan="3">设分界点</th>
        <td colspan="3">中分mid</td>
    </tr>
    <tr>
        <td colspan="3">左子树的索引 lc</td>
    </tr>
    <tr>
        <td colspan="3">右子树的索引 rc</td>
    </tr>
    <tr>
        <th rowspan="3">分支判断</th>
        <td rowspan="3">无</td>
        <td>if 有懒惰 并且 长度不为1</td>
        <td>if 只有懒惰 </td>
    </tr>
    <tr>
        <td colspan="2">左、右子树更新和、懒惰标记</td>
    </tr>
    <tr>
        <td>无</td>
        <td>清除当前区间的懒惰标记</td>
    </tr>
    <tr>
        <th>递归左右子树</th>
        <td>无判断递归</td>
        <td colspan="2">判断区间是否越界：l <= mid < r </td>
    </tr>
</table>

# 总代码

```cpp
#include <bits/stdc++.h>
using namespace std;
#define N 400005
#define int long long

int t[N];      // 线段树的值（和）
int a[N];      // 原始数组
int lazy[N];   // 懒惰标记

// 构造函数：初始化原始数组，构建线段树
void build(int l, int r, int p) {
    if (l == r) {//区间长度为1
        t[p] = a[l];
        return;
    }
    int mid = l + ((r - l) >> 1);  //中分mid=(l+r)/2
    int lc = (p << 1), rc = lc | 1;//左子树lc=p*2,右子树rc=lc+1
    build(l, mid, lc);             //左递归建树
    build(mid + 1, r, rc);         //右递归建树
    t[p] = t[lc] + t[rc];          //求和
}

void init(int n) {
    for (int i = 1; i <= n; i++) {
        cin >> a[i];
    }
    build(1, n, 1);  // 构建线段树
}

// 区间加法操作,对区间[l,r]加上c
void add(int l, int r, int i, int j, int p, int c) {
    if (l <= i && j <= r) {     //[i,j]在更新区间[l,r]里
        t[p] += (j - i + 1) * c;//该区间[i,j]更新求和
        lazy[p] += c;           //懒惰标记，先不往子树更新，等下一次操作再说
        return;
    }
    int mid = i + ((j - i) >> 1); //中分mid=(l+r)/2
    int lc = (p << 1), rc = lc | 1;//左子树lc=p*2,右子树rc=lc+1
    if (lazy[p] && i != j) {             //已经有懒惰标记，而且长度大于1
        t[lc] += lazy[p] * (mid - i + 1);//左子树更新和
        t[rc] += lazy[p] * (j - mid);//右子树更新和
        lazy[lc] += lazy[p];//左子树更新懒惰标记
        lazy[rc] += lazy[p];//右子树更新懒惰标记
        lazy[p] = 0;//清除懒惰标记
    }
    if (l <= mid) add(l, r, i, mid, lc, c);   //左子树递归更新
    if (mid < r) add(l, r, mid + 1, j, rc, c);//右子树递归更新
    t[p] = t[lc] + t[rc];
}

// 区间求和操作，求[l,r]的和
int getsum(int l, int r, int i, int j, int p) {
    if (l <= i && j <= r) return t[p];//[i,j]在[l,r]里，直接查询
    int mid = i + ((j - i) >> 1);     //中分mid=(l+r)/2
    int lc = (p << 1), rc = lc | 1;   //左子树lc=p*2,右子树rc=lc+1
    if (lazy[p]) {                       //有未更新的懒惰标记
        t[lc] += lazy[p] * (mid - i + 1);//左子树更新和
        t[rc] += lazy[p] * (j - mid);    //右子树更新和
        lazy[lc] += lazy[p];             //左子树更新懒惰标记
        lazy[rc] += lazy[p];             //右子树更新懒惰标记
    }
    lazy[p] = 0;//清除懒惰标记
    int sum = 0;
    if (l <= mid) sum = getsum(l, r, i, mid, lc);//左子树递归求和
    if (mid < r) sum += getsum(l, r, mid + 1, j, rc);//右子树递归求和
    return sum;
}

signed main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr), cout.tie(nullptr);
    int n, m, x, y, cmd, k;
    cin >> n >> m;
    // 创建并初始化线段树
    init(n);
    // 处理操作
    while (m--) {
        cin >> cmd;
        if (cmd == 1) {
            cin >> x >> y >> k;
            add(x, y, 1, n, 1, k);  // 对区间 [x, y] 加上 k
        } else {
            cin >> x >> y;
            cout << getsum(x, y, 1, n, 1) << endl;  // 查询区间 [x, y] 的和
        }
    }
    return 0;
}
```

# 【模板】线段树 2

带乘法和加法

https://www.luogu.com.cn/problem/P3373

```cpp
#include <bits/stdc++.h>
using namespace std;
const int N = 1e5 + 5, M = 4e5 + 5;
using ll = long long;
#define int long long
int n, m, q, t[M], a[N], lazy1[M], lazy2[M];//乘法、加法懒标记
void build(int l, int r, int p)
{
    lazy1[p]=1;
    if (l == r)
    {
        t[p] = a[l] % m;
        return;
    }
    int mid = l + ((r - l) >> 1), lc = p << 1, rc = lc | 1;
    build(l, mid, lc);
    build(mid + 1, r, rc);
    t[p] = (t[lc] + t[rc]) % m;
}
inline void update(int i,int j,int p,int mid,int lc,int rc)
{
    t[lc] = (t[lc] * lazy1[p] % m + lazy2[p] * (mid - i + 1) % m) % m; // 算出来
    t[rc] = (t[rc] * lazy1[p] % m + lazy2[p] * (j - mid) % m) % m;
    lazy1[lc] = lazy1[lc] * lazy1[p] % m;
    lazy1[rc] = lazy1[rc] * lazy1[p] % m;
    lazy2[lc] = (lazy2[lc] * lazy1[p] % m + lazy2[p]) % m;
    lazy2[rc] = (lazy2[rc] * lazy1[p] % m + lazy2[p]) % m;
    lazy1[p] = 1;
    lazy2[p] = 0;
}
void add(int l, int r, int i, int j, int p, int k)
{
    if (l <= i && j <= r)
    {
        t[p] = (t[p] + (j - i + 1) * k % m) % m;
        lazy2[p] = (lazy2[p] + k) % m;
        return;
    }
    int mid = i + ((j - i) >> 1), lc = p << 1, rc = lc | 1;
    update(i,j,p,mid,lc,rc);
    if (l <= mid)
        add(l, r, i, mid, lc, k);
    if (mid < r)
        add(l, r, mid + 1, j, rc, k);
    t[p] = (t[lc] + t[rc]) % m;
}
void mul(int l, int r, int i, int j, int p, int k)
{
    if (l <= i && j <= r)
    {
        t[p] = t[p] * k % m;
        lazy1[p] = lazy1[p] * k % m;
        lazy2[p] = lazy2[p] * k % m;
        return;
    }
    int mid = i + ((j - i) >> 1), lc = p << 1, rc = lc | 1;
    update(i,j,p,mid,lc,rc);
    if (l <= mid)
        mul(l, r, i, mid, lc, k);
    if (mid < r)
        mul(l, r, mid + 1, j, rc, k);
    t[p] = (t[lc] + t[rc]) % m;
}
int getsum(int l, int r, int i, int j, int p)
{
    if (l <= i && j <= r)
    {
        return t[p];
    }
    int mid = i + ((j - i) >> 1), lc = p << 1, rc = lc | 1;
    update(i,j,p,mid,lc,rc);
    int sum = 0;
    if (l <= mid)
        sum = getsum(l, r, i, mid, lc);
    if (mid < r)
        sum += getsum(l, r, mid + 1, j, rc);
    return sum % m;
}
signed main()
{
    ios::sync_with_stdio(false);
    cin.tie(nullptr), cout.tie(nullptr);
    cin >> n >> q >> m;
    for (int i = 1; i <= n; i++)
        cin >> a[i];
    build(1, n, 1);
    int cmd, l, r, k;
    while (q--)
    {
        cin >> cmd;
        switch (cmd)
        {
        case 1:
            cin >> l >> r >> k;
            mul(l, r, 1, n, 1, k % m);
            break;
        case 2:
            cin >> l >> r >> k;
            add(l, r, 1, n, 1, k % m);
            break;
        default:
            cin >> l >> r;
            cout << getsum(l, r, 1, n, 1) << endl;
            break;
        }
    }
    return 0;
}
```
