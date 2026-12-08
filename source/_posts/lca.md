---
title: 最近公共祖先（LCA）倍增法
date: 2025-02-01 15:10:14
updated: "2025-02-03T21:10:14+08:00"
tags: [数据结构与算法, 树, LCA]
categories: [数据结构与算法]
mathjax: true
---

原题：https://www.luogu.com.cn/problem/P3379

# 【模板】最近公共祖先（LCA）

## 题目描述

如题，给定一棵有根多叉树，请求出指定两个点直接最近的公共祖先。

## 输入格式

第一行包含三个正整数 $N,M,S$，分别表示树的结点个数、询问的个数和树根结点的序号。

接下来 $N-1$ 行每行包含两个正整数 $x, y$，表示 $x$ 结点和 $y$ 结点之间有一条直接连接的边（数据保证可以构成树）。

接下来 $M$ 行每行包含两个正整数 $a, b$，表示询问 $a$ 结点和 $b$ 结点的最近公共祖先。

## 输出格式

输出包含 $M$ 行，每行包含一个正整数，依次为每一个询问的结果。

## 样例 #1

### 样例输入 #1

```
5 5 4
3 1
2 4
5 1
1 4
2 4
3 2
3 5
1 2
4 5
```

### 样例输出 #1

```
4
4
1
4
4
```

## 提示

对于 $30\%$ 的数据，$N\leq 10$，$M\leq 10$。

对于 $70\%$ 的数据，$N\leq 10000$，$M\leq 10000$。

对于 $100\%$ 的数据，$1 \leq N,M\leq 500000$，$1 \leq x, y,a ,b \leq N$，**不保证** $a \neq b$。


样例说明：

该树结构如下：

 ![](https://cdn.luogu.com.cn/upload/pic/2282.png) 

第一次询问：$2, 4$ 的最近公共祖先，故为 $4$。

第二次询问：$3, 2$ 的最近公共祖先，故为 $4$。

第三次询问：$3, 5$ 的最近公共祖先，故为 $1$。

第四次询问：$1, 2$ 的最近公共祖先，故为 $4$。

第五次询问：$4, 5$ 的最近公共祖先，故为 $4$。

故输出依次为 $4, 4, 1, 4, 4$。

---

倍增法是一种用于在树中快速找到两个节点的最近公共祖先（LCA）的算法。它的核心思想是通过预处理和二进制跳跃来高效地找到公共祖先。

看了里面的题解，大概分为三步

# 深度优先搜索，获得每个结点的深度和$2^j$祖先
<center>
    <img style="border-radius: 0.3125em;
    box-shadow: 0 2px 4px 0 rgba(34,36,38,.12),0 2px 10px 0 rgba(34,36,38,.08);"
    src="image.png" width = "80%" alt="(点击标题进来看就有图片了)"/>
    <br/>
    <div style="border-bottom: 1px solid #d9d9d9;
    display: inline-block;
    color: #999;
    padding: 2px;">
      dfs找深度和祖先
  	</div>
    <br/>
</center>

```cpp
void dfs(int me,int fa) {
    // 填充倍增表，父节点表的大小是log2(depth)+1
    for (int i = 1; i <= lg[depth[me]]; ++i)
        father[me][i] = father[father[me][i - 1]][i - 1];
    for (int son : g[me])
        if (son!=fa)//不回环
        {
            depth[son] = depth[me] + 1;
            father[son][0] = me;
            dfs(son,me);
        }
}
```
- `father[x][i]` 表示节点 `x` 向上跳 `2^i` 步后的祖先节点。
- `lg[depth[x]]` 表示节点 `x` 的深度的对数值，用于确定最大跳跃步数。对数表$log_2(x)$可以提前生成好

```cpp
void init_lg() {
    for (int i = 2; i < N; ++i)
        lg[i] = lg[i>>1] + 1;
}
```
表格如下：

|x|0|1|2|3|4|5|6|7|8|9|...|
|--|--|--|--|--|--|--|--|--|--|--|--|
|lg[x]|0|0|1|1|2|2|2|2|3|3|...|

# 寻找公共祖先，先将更深的点回溯到与另一个点深度相同的位置
<center>
    <img style="border-radius: 0.3125em;
    box-shadow: 0 2px 4px 0 rgba(34,36,38,.12),0 2px 10px 0 rgba(34,36,38,.08);"
    src="image-1.png" width = "80%" alt=""/>
    <br/>
    <div style="border-bottom: 1px solid #d9d9d9;
    display: inline-block;
    color: #999;
    padding: 2px;">
      快速回溯到深度相同
  	<br/>
</center>

```cpp
if (depth[x] < depth[y])
        swap(x, y);//让x比y深
while(depth[x]>depth[y])// 让x和y在同一深度
    x=father[x][lg[depth[x]-depth[y]]];
if (x == y) return x;
```

# 逐跳往上找公共祖先
<center>
    <img style="border-radius: 0.3125em;
    box-shadow: 0 2px 4px 0 rgba(34,36,38,.12),0 2px 10px 0 rgba(34,36,38,.08);"
    src="image-2.png" width = "80%" alt=""/>
    <br/>
    <div style="border-bottom: 1px solid #d9d9d9;
    display: inline-block;
    color: #999;
    padding: 2px;">
      逐跳往上找公共祖先
  	</div>
    <br/>
</center>

```cpp
for (int i = lg[depth[x]]; i >= 0; --i) // 逐步跳到二分的父节点
    if (father[x][i] != father[y][i])
        x = father[x][i],y = father[y][i];
return father[x][0];
```

- 从最大的 `i` 开始（即从最大的跳跃步数开始），逐步减少 `i`，检查节点 `x` 和 `y` 的 `2^i` 祖先是否相同。
- 如果 `father[x][i]` 和 `father[y][i]` 不相同，则将 `x` 和 `y` 更新为它们的 `2^i` 祖先。
- 目的：将 `x` 和 `y` 同时向上移动，直到它们的祖先相同。
- 当循环结束时，`x` 和 `y` 的最近公共祖先就是 `father[x][0]`，即 `x` 和 `y` 的直接父节点。



# 总代码
```cpp
#include <bits/stdc++.h>
using namespace std;
const int N = 500005;

int n, q, root;
vector<int> g[N];

int lg[N];  // 用于存储每个节点的最大深度所需的倍增表大小
int father[N][31];  // father[i][j]:结点i的2^j祖先
int depth[N];//depth[i]:结点i的深度

// 初始化lg数组，计算log2的值
void init_lg() {
    for (int i = 2; i < N; ++i)
        lg[i] = lg[i>>1] + 1;
}

// 深度优先搜索，计算每个节点的父节点倍增表
void dfs(int me,int fa) {
    // 填充倍增表，父节点表的大小是log2(depth)+1
    for (int i = 1; i <= lg[depth[me]]; ++i)
        father[me][i] = father[father[me][i - 1]][i - 1];
    for (int son : g[me])
        if (son!=fa)//不回环
        {
            depth[son] = depth[me] + 1;
            father[son][0] = me;
            dfs(son,me);
        }
}

// 查询x和y的最低公共祖先
int lca(int x, int y) {
    if (depth[x] < depth[y])
        swap(x, y);//让x比y深
    while(depth[x]>depth[y])// 让x和y在同一深度
        x=father[x][lg[depth[x]-depth[y]]];
    if (x == y) return x;
    for (int i = lg[depth[x]]; i >= 0; --i) // 逐步跳到二分的父节点
        if (father[x][i] != father[y][i])
            x = father[x][i],y = father[y][i];
    return father[x][0];
}

int main() {
    scanf("%d%d%d", &n, &q, &root);
    init_lg();  // 初始化lg数组
    int x, y;
    for (int i = 1; i < n; i++) {
        scanf("%d%d", &x, &y);
        g[x].push_back(y);
        g[y].push_back(x);
    }
    // 初始化根节点
    dfs(root,root);  // 执行DFS，填充倍增表
    while (q--) {
        scanf("%d%d", &x, &y);
        printf("%d\n", lca(x, y));  // 查询LCA
    }
    return 0;
}
```