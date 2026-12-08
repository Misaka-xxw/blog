---
title: 2024年蓝桥杯省赛C/C++大学A组代码
date: 2025-02-03 21:04:37
updated: "2025-05-10T22:08:36+08:00"
tags: 
  - 蓝桥杯
  - 贪心
  - 树
  - LCA
  - 动态规划
  - 前缀和
  - 二分查找
  - 线段树
categories: [蓝桥杯]
mathjax: true
---

---

# [蓝桥杯 2024 省 A] 艺术与篮球

## 题目描述

小蓝出生在一个艺术与运动并重的家庭中。  
妈妈是位书法家，她希望小蓝能通过练习书法，继承她的艺术天赋，并练就一手好字。爸爸是一名篮球教练，他希望小蓝能通过篮球锻炼身体，培养运
动的激情和团队合作的精神。  
为了既满足妈妈的期望，又不辜负爸爸的心意，小蓝决定根据日期的笔画数来安排自己的练习。首先，他会将当天的日期按照 `YYYYMMDD` 的格式
转换成一个 $8$ 位数，然后将这 $8$ 位数对应到汉字上，计算这些汉字的总笔画数。如果总笔画数超过 $50$，他就去练习篮球；如果总笔画数不超过 $50$，他就去练习书法。  
例如，在 $2024$ 年 $1$ 月 $1$ 日这天，日期可表示为一个 $8$ 位数字 $20240101$，其转换为汉字是“二零二四零一零一”。日期的总笔画数为 $2 + 13 + 2 + 5 + 13 +
1 + 13 + 1 = 50$，因此在这天，小蓝会去练习书法。  
以下是汉字的笔画数对照表：

|汉字|笔画数|汉字|笔画数|
| -----------: | -----------: | -----------: | -----------: |
|零 |$13 $|五 |$4$|
|一 |$1$|  六 |$4$|
|二 |$2$|  七 |$2$|
|三 |$3$|  八 |$2$|
|四 |$5$| 九 |$2$|

现在，请你帮助小蓝统计一下，在 $2000$ 年 $1$ 月 $1$ 日到 $2024$ 年 $4$ 月 $13$ 日
这段时间内，小蓝有多少天是在练习篮球？

## 输入格式

这是一道结果填空题，你只需要算出结果后提交即可。本题的结果为一个整数，在提交答案时只填写这个整数，填写多余的内容将无法得分。

## 输出格式

这是一道结果填空题，你只需要算出结果后提交即可。本题的结果为一个整数，在提交答案时只填写这个整数，填写多余的内容将无法得分。

## 解法

模拟

```cpp
#include<bits/stdc++.h>
const int N=(1e5)+5;
using namespace std;
int bh[]={13,1,2,3,5,4,4,2,2,2};
int bihua[32]={0};
int month[]={0,31,28,31,30,31,30,31,31,30,31,30,31};
int res=0;
int main() {
    int ans=0;
    for(int i=0;i<=31;i++){
        bihua[i]=bh[i/10]+bh[i%10];
    }
    int y;
    for(y=2000;y<=2023;y++){
        int year_days=bihua[y/100]+bihua[y%100];
        if(y%4==0)
            month[2]=29;
        else
            month[2]=28;
        for(int m=1;m<=12;m++){
            int mon_days=year_days+bihua[m];
            for(int d=1;d<=month[m];d++){
                if(mon_days+bihua[d]>50)
                    ans++;
            }
        }
    }
    month[2]=29;
    month[4]=13;
    int year_days=bihua[y/100]+bihua[y%100];
    for(int m=1;m<=4;m++){
        int mon_days=year_days+bihua[m];
        for(int d=1;d<=month[m];d++){
            if(mon_days+bihua[d]>50)
                ans++;
        }
    }
    cout<<ans<<endl;
    return 0;
}
//3228
```

---

# [蓝桥杯 2024 省 A] 五子棋对弈

## 题目描述

“在五子棋的对弈中，友谊的小船说翻就翻？” 不！对小蓝和小桥来说，五子棋不仅是棋盘上的较量，更是心与心之间的沟通。这两位挚友秉承着 “友谊第一，比赛第二” 的宗旨，决定在一块 $5 × 5$ 的棋盘上，用黑白两色的棋子来决出胜负。但他们又都不忍心让对方失落，于是决定用一场**和棋（平局）** 作为彼此友谊的见证。
比赛遵循以下规则：
1. 棋盘规模：比赛在一个 $5 × 5$ 的方格棋盘上进行，共有 $25$ 个格子供下棋使用。
2. 棋子类型：两种棋子，黑棋与白棋，代表双方。小蓝持白棋，小桥持黑棋。
3. 先手规则：白棋（小蓝）具有先手优势，即在棋盘空白时率先落子（下棋）。
4. 轮流落子：玩家们交替在棋盘上放置各自的棋子，每次仅放置一枚。
5. 胜利条件：率先在横线、竖线或斜线上形成连续的五个同色棋子的一方获胜。
6. 平局条件：当所有 $25$ 个棋盘格都被下满棋子，而未决出胜负时，游戏以平局告终。

在这一设定下，小蓝和小桥想知道，有多少种不同的棋局情况（终局不同看成不同情况，终局相同而落子顺序不同看成同一种情况），既确保棋盘下满又保证比赛结果为平局。

## 输入格式

这是一道结果填空题，你只需要算出结果后提交即可。本题的结果为一个整数，在提交答案时只填写这个整数，填写多余的内容将无法得分。

## 输出格式

这是一道结果填空题，你只需要算出结果后提交即可。本题的结果为一个整数，在提交答案时只填写这个整数，填写多余的内容将无法得分。

## 解法
dfs，模拟
```cpp
#include<bits/stdc++.h>
const int N=(1e5)+5;
using namespace std;
using ll=unsigned long long;
int arr[26];
/*
 * 1  2  3  4  5
 * 6  7  8  9  10
 * 11 12 13 14 15
 * 16 17 18 19 20
 * 21 22 23 24 25
 */
ll ans=0;
void dfs(int d,int b){
    if(b>13||d-b>13)
        return;
    if(d==26){
        bool ok=false;
        for(int i=7;i<=25;i+=6)
            if(arr[1]!=arr[i]){
                ok=true;
                break;
            }
        if(ok)
            ans++;
        return;
    }
    for(int i=0;i<=1;i++){
        arr[d]=i;
        if(d%5==0){
            bool ok=false;
            for(int j=1;j<=4;j++){//0,1,2,3,4
                if(arr[d]!=arr[d-j]){
                    ok=true;
                    break;
                }
            }
            if(!ok)
                continue;
        }
        if(d==21){
            bool ok=false;
            for(int j=9;j<=21;j+=4){//5,9,13,17,21
                if(arr[5]!=arr[j]){
                    ok=true;
                    break;
                }
            }
            if(!ok)
                continue;
        }
        if(d>=21){
            bool ok=false;
            for(int j=5;j<=20;j+=5){
                if(arr[d]!=arr[d-j]){
                    ok=true;
                    break;
                }
            }
            if(!ok)
                continue;
        }
        dfs(d+1,b+i);
    }
}
int main() {
    dfs(1,0);
    cout<<ans<<endl;
}
//3126376
```

---

# [蓝桥杯 2024 省 A] 训练士兵

## 题目描述

在蓝桥王国中，有 $n$ 名士兵，这些士兵需要接受一系列特殊的训练，以提升他们的战斗技能。对于第 $i$ 名士兵来说，进行一次训练所需的成本为 $p_i$ 枚金币，而要想成为顶尖战士，他至少需要进行 $c_i$ 次训练。  
为了确保训练的高效性，王国推出了一种组团训练的方案。该方案包含每位士兵所需的一次训练，且总共只需支付 $S$ 枚金币（组团训练方案可以多次购买，即士兵可以进行多次组团训练）。  
作为训练指挥官，请你计算出最少需要花费多少金币，才能使得所有的士兵都成为顶尖战士？

## 输入格式

输入的第一行包含两个整数 $n$ 和 $S $，用一个空格分隔，表示士兵的数量和进行一次组团训练所需的金币数。  
接下来的 $n$ 行，每行包含两个整数 $p_i$ 和 $c_i$，用一个空格分隔，表示第 $i$ 名士兵进行一次训练的金币成本和要成为顶尖战士所需的训练次数。

## 输出格式

输出一行包含一个整数，表示使所有士兵成为顶尖战士所需的最少金币数。

## 样例 #1

### 样例输入 #1

```
3 6
5 2
2 4
3 2
```

### 样例输出 #1

```
16
```

## 提示

花费金币最少的训练方式为：进行 $2$ 次组团训练，花费 $2 × 6 = 12$ 枚金币，此时士兵 $1, 3$ 已成为顶尖战士；再花费 $4$ 枚金币，让士兵 $2$ 进行两次训练，成为顶尖战士。总花费为 $12 + 4 = 16$。

对于 $40\%$ 的评测用例，$1 ≤ n ≤ 10^3，1 ≤ p_i
, c_i ≤ 10^5，1 ≤ S ≤ 10^7$。

对于所有评测用例，$1 ≤ n ≤ 10^5，1 ≤ p_i
, c_i ≤ 10^6，1 ≤ S ≤ 10^{10}$。

## 解法
按照需要训练数，从多往少贪心
```cpp
#include <bits/stdc++.h>
#define pay second
#define num first
using namespace std;
using ll = long long;
#define int long long // 十年oi一场空，不开 long long见祖宗
typedef pair<int, int> pp;

signed main()
{
    ios::sync_with_stdio(false);
    cin.tie(nullptr), cout.tie(nullptr); // 正式比赛不要用这两行，用scanf和printf
    int n, s;
    cin >> n >> s;
    vector<pair<int, int>> arr(n);
    for (int i = 0; i < n; i++)
    {
        cin >> arr[i].pay >> arr[i].num;
    }
    sort(arr.begin(), arr.end());
    int single_paid = 0, sum = 0, i;
    for (i = n - 1; i >= 0; i--)
    {
        single_paid += arr[i].pay;
        if (single_paid >= s) // 从第i个开始往前，集体训练更便宜，使用集体训练
        {
            break;
        }
    }
    int c;
    if (i == -1) // 全都是单独训练便宜
    {
        i = 0;
        c = 0;
    }
    else
    {
        c = arr[i].num;
    }
    sum = c * s;
    for (int j = i; j < n; j++)
    {
        sum += arr[j].pay * (arr[j].num - c);
    }
    cout << sum << endl;
    return 0;
}
```

---

# [蓝桥杯 2024 省 A] 团建

## 题目描述

小蓝正在和朋友们团建，有一个游戏项目需要两人合作，两个人分别拿到一棵大小为 $n$ 和 $m$ 的树，树上的每个结点上有一个正整数权值。  
两个人需要从各自树的根结点 $1$ 出发走向某个叶结点，从根到这个叶结点的路径上经过的所有结点上的权值构成了一个正整数序列，两人的序列的最长公共前缀即为他们的得分。给出两棵树，请计算两个人最多的得分是多少。

## 输入格式

输入的第一行包含两个正整数 $n, m $，用一个空格分隔。  
第二行包含 $n$ 个正整数 $c_1, c_2,\cdots , c_n $，相邻整数之间使用一个空格分隔，其中 $c_i$ 表示第一棵树结点 $i$ 上的权值。  
第三行包含 $m$ 个正整数 $d_1, d_2,\cdots, d_m$，相邻整数之间使用一个空格分隔，其中 di 表示第二棵树结点 $i$ 上的权值。  
接下来 $n - 1$ 行，每行包含两个正整数 $u_i
, v_i$ 表示第一棵树中包含一条 $u_i$ 和
$v_i$ 之间的边。  
接下来 $m - 1$ 行，每行包含两个正整数 $p_i
, q_i$ 表示第二棵树中包含一条 $p_i$
和 $q_i$ 之间的边。

## 输出格式

输出一行包含一个整数表示答案。

## 样例 #1

### 样例输入 #1

```
2 2
10 20
10 30
1 2
2 1
```

### 样例输出 #1

```
1
```

## 样例 #2

### 样例输入 #2

```
5 4
10 20 30 40 50
10 40 20 30
1 2
1 3
2 4
3 5
1 2
1 3
3 4
```

### 样例输出 #2

```
2
```

## 提示

对于 $20\%$ 的评测用例，$1 ≤ n, m ≤ 500 $；  
对于所有评测用例，$1 ≤ n, m ≤ 2 × 10^5，1 ≤ c_i
, d_i ≤ 10^8 ，1 ≤ u_i
, v_i ≤ n ，
1 ≤ p_i
, q_i ≤ m $，对于任意结点，其儿子结点的权重互不相同。
## 解法
对两个树进行dfs
```cpp
#include <bits/stdc++.h>
#define N 200005
using namespace std;
using ll = long long;

int n[2], res = 0;

vector<vector<int>> node(2);
vector<vector<vector<int>>> g(2);
vector<vector<bool>> vis(2, vector<bool>(N));

void dfs(int u, int v, int d)
{
    res = max(res, d);
    map<int, int> mp; // tree2 value in tree1 value?不用map，只用双重循环过不了
    for (int i = 0, l = g[0][u].size(); i < l; i++)
    {
        int uu = g[0][u][i];
        if (vis[0][uu])
            continue;
        mp[node[0][uu]] = uu;
    }
    for (int j = 0, s = g[1][v].size(); j < s; j++)
    {
        int vv = g[1][v][j];
        if (vis[1][vv])
            continue;
        if (mp.count(node[1][vv]) > 0)
        {
            int uu = mp[node[1][vv]];
            vis[0][uu] = vis[1][vv] = true;
            dfs(uu, vv, d + 1);
        }
    }
}
signed main()
{
    for (int i = 0; i < 2; i++)
        scanf("%d", &n[i]);
    for (int i = 0; i < 2; i++)
    {
        node[i].resize(n[i] + 1);
        for (int j = 1; j <= n[i]; j++)
            scanf("%d", &node[i][j]);
    }
    int u, v;
    for (int i = 0; i < 2; i++)
    {
        g[i].resize(n[i] + 1);
        for (int j = 1; j < n[i]; j++)
        {
            scanf("%d%d", &u, &v);
            g[i][u].push_back(v);
            g[i][v].push_back(u);
        }
    }
    vis[0][1] = vis[1][1] = true;
    if (node[0][1] == node[1][1])
        dfs(1, 1, 1);
    printf("%d\n", res);
    return 0;
}
```

---

# [蓝桥杯 2024 省 A] 成绩统计

## 题目描述

小蓝的班上有 $n$ 个人，一次考试之后小蓝想统计同学们的成绩，第 $i$ 名同学的成绩为 $a_i$。当小蓝统计完前 $x$ 名同学的成绩后，他可以从 $1 \sim x$ 中选出任意 $k$ 名同学的成绩，计算出这 $k$ 个成绩的方差。小蓝至少要检查多少个人的成
绩，才有可能选出 $k$ 名同学，他们的方差小于一个给定的值 $T$？
提示：$k$ 个数 $v_1, v_2, \cdots , v_k$ 的方差 $\sigma^2$ 定义为：$\sigma^2=\dfrac  {\sum_{i=1}^k(v_i-\bar v)^2} k$，其中 $\bar v$ 表示
$v_i$ 的平均值，$\bar v = \dfrac {\sum_{i=1}^k v_i} k$。

## 输入格式

输入的第一行包含三个正整数 $n, k, T $，相邻整数之间使用一个空格分隔。

第二行包含 $n$ 个正整数 $a_1, a2, \cdots, a_n$ ，相邻整数之间使用一个空格分隔。

## 输出格式

输出一行包含一个整数表示答案。如果不能满足条件，输出 $-1$ 。

## 样例 #1

### 样例输入 #1

```
5 3 1
3 2 5 2 3
```

### 样例输出 #1

```
4
```

## 提示

检查完前三名同学的成绩后，只能选出 $3, 2, 5 $，方差为 $1.56 $；

检查完前四名同学的成绩后，可以选出 $3, 2, 2 $，方差为 $0.22 < 1 $，所以答案为 $4 $。

对于 $10\%$ 的评测用例，保证 $1 ≤ n, k ≤ 10^2$；  
对于 $30\%$ 的评测用例，保证 $1 ≤ n, k ≤ 10^3$ ；  
对于所有评测用例，保证 $1 ≤ n, k ≤ 10^5 $，$1 ≤ T ≤ 2
^{31} -1 $，$1 ≤ a_i ≤ n $。

## 解法
前缀和, 二分
$$
\begin{aligned}
  \bar{v} &= \frac{\sum_{i=1}^{k}v_i}{k} \\
\sigma^2 &= \frac{\sum_{i=1}^{k}(v_i - \bar{v})^2}{k} <t\\
k\sigma^2 &= \sum_{i=1}^{k}(v_i - \bar{v})^2 \\
&=\sum_{i=1}^{k}v_i^2 - 2\bar{v}\sum_{i=1}^{k}v_i+k\bar{v}^2\\
&=\sum_{i=1}^{k}v_i^2 - 2\frac{\sum_{i=1}^{k}v_i}{k}\sum_{i=1}^{k}v_i+k(\frac{\sum_{i=1}^{k}v_i}{k})^2\\
&=\sum_{i=1}^{k}v_i^2 - \frac{2}{k}(\sum_{i=1}^{k}v_i)^2+\frac{1}{k}(\sum_{i=1}^{k}v_i)^2\\
&=\sum_{i=1}^{k}v_i^2 -\frac{1}{k}(\sum_{i=1}^{k}v_i)^2<kt
\end{aligned}
$$
```cpp
#include <bits/stdc++.h>
#define N 100005
using namespace std;
using ll = long long;
ll n, k, t, kt;
ll a[N], v[N];
ll sum[N], sum2[N];
inline ll pow2(ll x)
{
    return x * x;
}
bool check(int x)
{
    memcpy(v + 1, a + 1, x * sizeof(ll));
    sort(v + 1, v + 1 + x);
    for (int i = 1; i <= x; i++)
    {
        sum[i] = sum[i - 1] + v[i];
        sum2[i] = sum2[i - 1] + pow2(v[i]);
    }
    for (int i = k; i <= x; i++)
    {
        double ds = 1.0 * sum[i] - sum[i - k];
        if ((1.0 * sum2[i] - sum2[i - k]) - (ds / k) * ds < kt)
        {
            return true;
        }
    }
    return false;
}
signed main()
{
    scanf("%lld%lld%lld", &n, &k, &t);
    kt = k * t;
    for (int i = 1; i <= n; i++)
    {
        scanf("%lld", &a[i]);
    }
    int l = k, r = n, res = -1;
    while (l <= r)
    {
        int mid = l + ((r - l) >> 1);
        if (check(mid))
        {
            res = mid;
            r = mid - 1;
        }
        else
        {
            l = mid + 1;
        }
    }
    printf("%d\n", res);
    return 0;
}
```

---

# [蓝桥杯 2024 省 A] 因数计数

## 题目描述

小蓝随手写出了含有 $n$ 个正整数的数组 $\{a_1, a_2,\cdots, a_n\}$，他发现可以轻松地算出有多少个有序二元组 $(i, j)$ 满足 $a_j$ 是 $a_i$ 的一个因数。因此他定义一个整数对 $(x_1, y_1)$ 是一个整数对 $(x_2, y_2)$ 的“因数”当且仅当 $x_1$ 和 $y_1$ 分别是 $x_2$ 和 $y_2$ 的因数。他想知道有多少个有序四元组 $(i, j, k, l)$ 满足 $(a_i
, a_j)$ 是 $(a_k, a_l)$ 的因数，其中 $i, j, k, l$ 互不相等。

## 输入格式

输入的第一行包含一个正整数 $n$。  
第二行包含 $n$ 个正整数 $a_1, a_2,\cdots, a_n $，相邻整数之间使用一个空格分隔。

## 输出格式

输出一行包含一个整数表示答案。

## 样例 #1

### 样例输入 #1

```
5
3 6 2 2 7
```

### 样例输出 #1

```
4
```

## 提示

四元组 $(1, 4, 2, 3) $：$(3, 2)$ 为 $(6, 2)$ 的因子；  
四元组 $(1, 3, 2, 4) $：$(3, 2)$ 为 $(6, 2)$ 的因子；  
四元组 $(4, 1, 3, 2) $：$(2, 3)$ 为 $(2, 6)$ 的因子；  
四元组 $(3, 1, 4, 2) $：$(2, 3)$ 为 $(2, 6)$ 的因子。

对于 $20\%$ 的评测用例，$n ≤ 50 $；  
对于 $40\%$ 的评测用例，$n ≤ 10^4$；  
对于所有评测用例，$1 ≤ n ≤ 10^5 ，1 ≤ a_i ≤ 10^5$。

## 解法
样例输入：
找到不同的两对因数
```plaintext
5
3 6 2 2 7
```
能找到(1,2), (3,2), (4,2), (3,4), (4,3)五对因数（对于(i,j), i≤j)
四元组，满足四个元素不重叠的两组因数，有{(1,2),(3,4)}, {(1,2),(4,3)},{(3,4),(1,2)},{(4,3),(1,2)}

先写了个直接按题意的代码```void baoli()```，造出测试例。
再尝试写了一个$o(n^2)$复杂度的代码，会有一半的测试例**TLE**
```cpp
/*尝试的笨代码*/
#include <bits/stdc++.h>
#define N 100005
using namespace std;
using ll = long long;
ll res = 0ll;
int n;              // 数据数量
int a[N];           // 数据
ll e_sum, e_same;   // 边的总数量,端点对应数值相同的边的总数量（双向边总数量）
ll e[N];            // 连接边的数量
void baoli();       // 暴力验证
inline ll c2(int a) // 组合数,n*(n+1)/2，因为最后结果要*2就抵消了
{
    return a * (a - 1);
}
signed main()
{
    scanf("%d", &n);
    for (int i = 0; i < n; i++)
    {
        scanf("%d", &a[i]);
    }
    // baoli();
    // return 0;
    sort(a, a + n);
    for (int i = 0; i < n; i++)
    {
        for (int j = i + 1; j < n; j++)
        {
            if (a[j] % a[i] == 0)
            {

                if (a[i] == a[j])
                {
                    e[i] += 2;
                    e[j] += 2;
                    e_sum += 2;
                    e_same += 2;
                }
                else
                {
                    e[i]++;
                    e[j]++;
                    e_sum++;
                }
            }
        }
    }
    res = c2(e_sum) + e_same;
    for (int i = 0; i < n; i++)
    {
        // cout << e[i] << ' ';
        res -= c2(e[i]);
    }
    printf("%lld\n", res);
    return 0;
}
// 以下是纯暴力验证
int baoli_ans = 0;
int t[4];
void baoli_dfs(int d)
{
    if (d == 4)
    {
        for (int i = 0; i < 4; i++)
            for (int j = i + 1; j < 4; j++)
                if (t[i] == t[j])
                    return;
        if (a[t[1]] % a[t[0]] == 0 && a[t[3]] % a[t[2]] == 0)
        {
            baoli_ans++;
        }
        return;
    }
    for (int i = 0; i < n; i++)
    {
        t[d] = i;
        baoli_dfs(d + 1);
    }
}
void baoli()
{
    baoli_dfs(0);
    cout << baoli_ans << endl;
}
/*
input:
10
1 2 2 3 3 3 4 5 6 6
//ouput: 564
*/
```
说明至少思路是对的，只是爆时间了👉👈。换一种方式找它们之间的因数关系。
设点$x$输入的数量为$cnt_x$，最大的因子为$m(1\leq m\leq 10^5)$，$e_x$是点$x$和多少个点有因数关系。把两个端点是因数关系的称作**一条边**。两条样的边称为**一对边**。
对每一个因子$x$，乘以倍数$1, 2, 3,...,\frac{m}{x}$，获得它的倍数$y$，直到$y$超过$10^5$为止。这样，$y\ mod\ x=0$，点x和y之间连边，它们增加边的数量均为$cnt_x\times cnt_y$。
时间复杂度：$m\times(1+\frac{1}{2}+\frac{1}{3}+...+\frac{1}{m})=o(m\ ln(m))$，比$o(n^2)$好。

一个答案：
```cpp
#include <bits/stdc++.h>
#define N 100005
#define M 100000
using namespace std;
using ll = unsigned long long;

ll n, m;           // 数据数量,不重复的数据的数量
ll num[N];         // 不重复数据排列
ll cnt[N];         // 桶
ll e[N];           // 连接到的值不一样的边
ll res;            // 结果
inline ll c2(ll a) // 组合数,n*(n+1)/2，因为最后结果要*2就抵消了
{
    return a * (a - 1);
}
signed main()
{
    scanf("%d", &n);
    ll a;
    for (register ll i = 0; i < n; i++)
    {
        scanf("%d", &a);
        cnt[a]++;
    }
    for (register ll i = 1; i <= M; i++)
    {
        if (cnt[i] == 0)
            continue;
        num[m++] = i;
        res += c2(cnt[i]);
        for (register ll j = i * 2; j <= M; j += i)
        {
            e[i] += cnt[j];
            e[j] += cnt[i];
            res += cnt[i] * cnt[j];
        }
    }
    res = c2(res);
    for (register ll i = 0; i < m; i++)
    {
        res -= c2(e[num[i]] + 2 * (cnt[num[i]] - 1)) * cnt[num[i]];
        res += c2(cnt[num[i]]);
    }
    cout << res<< endl;
    return 0;
}
```

---

# [蓝桥杯 2024 省 A] 零食采购

## 题目描述

小蓝准备去星际旅行，出发前想在本星系采购一些零食，星系内有 $n$ 颗星球，由 $n-1$ 条航路连接为连通图，第 $i$ 颗星球卖第 $c_i$ 种零食特产。小蓝想出了 $q$ 个采购方案，第 $i$ 个方案的起点为星球 $s_i$ ，终点为星球 $t_i$ ，对于每种采购方案，小蓝将从起点走最短的航路到终点，并且可以购买所有经过的星球上的零食（包括起点终点），请计算每种采购方案最多能买多少种不同的零食。

## 输入格式

输入的第一行包含两个正整数 $n$，$q$，用一个空格分隔。  
第二行包含 $n$ 个整数 $c_1,c_2,\cdots, c_n$，相邻整数之间使用一个空格分隔。  
接下来 $n - 1$ 行，第 $i$ 行包含两个整数 $u_i,v_i$，用一个空格分隔，表示一条
航路将星球 $u_i$ 与 $v_i$ 相连。  
接下来 $q$ 行，第 $i$ 行包含两个整数 $s_i
, t_i $，用一个空格分隔，表示一个采购方案。

## 输出格式

输出 $q$ 行，每行包含一个整数，依次表示每个采购方案的答案。

## 样例 #1

### 样例输入 #1

```
4 2
1 2 3 1
1 2
1 3
2 4
4 3
1 4
```

### 样例输出 #1

```
3
2
```

## 提示

第一个方案路线为 $\{4, 2, 1, 3\}$，可以买到第 $1, 2, 3$ 种零食；  
第二个方案路线为 $\{1, 2, 4\}$，可以买到第 $1, 2$ 种零食。

对于 20% 的评测用例，$1 ≤ n, q ≤ 5000 $；    
对于所有评测用例，$1 ≤ n, q ≤ 10^5，1 ≤ c_i ≤ 20，1 ≤ u_i
, v_i ≤ n，1 ≤ s_i
, t_i ≤ n$。

## 解法
<mark>使用最近公共祖先LCA板子，在其中加上状态压缩DP</mark>
我博客里的lca: https://misaka-xxw.github.io/2025/02/01/lca/

首先，注意审题，题目里说<mark>n个节点，n-1条边，连通图</mark>，所以这是一个<mark>树</mark>。任意选中一个根节点，那么点s到点e的最短路径，就是从s往上走到根节点，再往下走到点e。

```cpp
#include<bits/stdc++.h>
using namespace std;
const int N=(5e5)+5;

int n,s,e;//结点数，起点，终点
vector<int> g[N];//树
int lg[N];//对数表
int c[N];//每个结点对应的食物
int depth[N],father[N][31],dp[N][31];//深度，第i结点的2^j个祖先，以及这条链路对应相应的食物购买情况
void init_lg() {
    for (int i = 2; i <= n; ++i) {
        lg[i] = lg[i>>1] + 1;
    }
}
//利用补码的性质，找二进制里最后一个1
inline int lastof1(int x){
    return x & -x;
}
//统计二进制里有多少1
inline int numof1(int x){
    int a=0;
    while(x){
        x-= lastof1(x);
        a++;
    }
    return a;
}
// 深度优先搜索，计算每个节点的父节点倍增表
void dfs(int me,int fa) {
    for (int i = 1; i <= lg[depth[me]]; ++i){
        dp[me][i]=dp[father[me][i - 1]][i - 1]|dp[me][i - 1];
        father[me][i] = father[father[me][i - 1]][i - 1];
    }
    for (int son : g[me])
        if (son!=fa){
            depth[son] = depth[me] + 1;
            father[son][0] = me;
            dp[son][0]=c[son]|c[me];
            dfs(son,me);
        }
}
// 查询x和y的最低公共祖先用lca算法，改变
int lca(int x,int y){
    int res=c[x]|c[y];
    if(depth[x]<depth[y])
        swap(x,y);
    while(depth[x]>depth[y]){
        int delta=lg[depth[x]-depth[y]];
        res|=dp[x][delta];
        x=father[x][delta];
    }
    if(x!=y){
        for(int i=lg[depth[x]];i>=0;--i){
            if(father[x][i]!=father[y][i]){
                res|=(dp[x][i]|dp[y][i]);
                x=father[x][i];
                y=father[y][i];
            }
        }
        res|=dp[x][0];
    }
    return numof1(res);
}
int main() {
    int u,v,q;
    scanf("%d%d",&n,&q);
    init_lg();
    for(int i=1;i<=n;i++){
        scanf("%d",&u);
        c[i]=(1<<u);
    }
    for(int i=1;i<n;i++){
        scanf("%d%d",&u,&v);
        g[u].push_back(v);
        g[v].push_back(u);
    }
    dfs(1,1);
    while(q--){
        scanf("%d%d",&s,&e);
        printf("%d\n",lca(s,e));
    }
    return 0;
}
```

---

# [蓝桥杯 2024 省 A] 封印宝石

## 题目描述

在一次探险中，勇者小蓝发现了 $n$ 颗闪烁着奇异光芒的宝石，每颗宝石都蕴含着魔法能量，分别记作 $a_1, a_2,\cdots, a_n$。小蓝计划用 $n$ 个特制的魔法盒子来封
印这些宝石，防止其魔法能量被滥用。  
封印宝石会消耗小蓝的体力，具体地，将第 $i$ 颗宝石放入第 $j$ 个盒子会消耗小蓝 $i - j$ 点体力（注：需满足 $j ≤ i$ 才能将第 $i$ 颗宝石放入第 $j$ 个盒子进行有效的封印）。小蓝也可以选择将魔法盒留空，以保存体力供后续使用。  
此外，为了避免魔力相冲，每个盒子最多存放一颗宝石（每个宝石也只能放进一个盒子），且任意两个相邻盒子不能存放魔力值相同的宝石，相邻的盒子允许同时为空。  
小蓝初始的体力值为 $k$。在不超出体力限制的条件下，小蓝希望找出一种宝石的放置方法，使得宝石的魔力值在这 $n$ 个盒子中的排列顺序具有最大的字典序（注：未放置宝石的盒子在此序列中记为 $-1$）。  
作为勇者小蓝的追随者，请你帮他找出这一放置宝石的方法。  

**字典序的解释**： 在本题中，字典序的大小是按照宝石的魔力值进行比较的。对于两个长度同为 $L$ 的魔力值序列 $a$ 和 $b$，如果存在一个位置 $i$，使得 $a_j = b_j$ 对所有 $1 ≤ j < i$ 成立，但是 $a_i < b_i$，则序列 $a$ 在字典序上小于序列 $b$。  
反之，如果 $a_i > b_i$，则序列 $a$ 在字典序上大于序列 $b$。如果不存在这样的 $i$，则序列 $a$ 和序列 $b$ 的字典序相等。

## 输入格式

输入的第一行包含两个整数 $n$ 和 $k $，用一个空格分隔，分别表示宝石的数量和小蓝的初始体力值。  
第二行包含 $n$ 个整数 $a_1, a_2,\cdots , a_n $，相邻整数之间使用一个空格分隔，分别表示每颗宝石的魔法能量值。

## 输出格式

输出一行包含 $n$ 个整数，相邻整数之间使用一个空格分隔，表示每个魔法盒中宝石的魔法能量值。如果某个魔法盒为空，则对应位置输出 $-1$。

## 样例 #1

### 样例输入 #1

```
3 3
1 3 2
```

### 样例输出 #1

```
3 2 -1
```

## 提示

在开始放置宝石之前，体力为 $3$，宝石在盒子中的排列为 $[-1, -1, -1]$。  
1. 将第 $2$ 个宝石放进第 $1$ 个盒子，得到 $[3, -1, -1]$，体力剩余 $2$。
2. 将第 $3$ 个宝石放进第 $2$ 个盒子，得到 $[3, 2, -1]$，体力剩余 $1$。  

最后宝石在盒子中的排列为 $[3, 2, −1]$。显然，没有比这更优的放置方法。

对于 $20\%$ 的评测用例，$1 ≤ n ≤ 5 × 10^3 ，0 ≤ k ≤ 3 × 10^6 ，1 ≤ a_i ≤ 10^5$。  
对于所有评测用例，$1 ≤ n ≤ 10^5 ，0 ≤ k ≤ 10^9 ，1 ≤ a_i ≤ 10^9$。

## 解法
贪心+线段树
我博客里的线段树:https://misaka-xxw.github.io/2025/02/02/segment-tree/

### 解释
给定$n$个数$a_1,a_2,...,a_n$放到$n$个位置上，$a_i$放到位置$j$上消耗$i-j$个代价$(i\geq j)$，合理放置这些数，让它们在代价范围$m$内有最大的字典序。
要求：
+ 数$a_i$可以放在$[1,j]$的位置区间
+ 位置$j$可以放置区间$[j,min(j+m,n)]$的数
+ 可以有空的位置，相邻位置不能有相同的数。
+ 字典序的解释：两个排列方法，对于最**靠前**的放置了不相等的数的位置，放**更大**的数的那个字典序更大。没有放数就是-1。如：[5,4,3,...]比[5,4,2,...]大

**贪心**
+ 优先将**更大**的数放置到更**靠前**的位置
+ 对于相等的数，选更**靠前**的
+ 两个位置不能同时放一样的数

**线段树**
+ 作用：区间$[l,r]$内最大值和次大值的查询和更新
+ $j$从1遍历到n，查询$[j,min(j+m,n)]$区间内的最大值，放在位置$j$上。
	+ 如果和上一个答案相同，选次大值。
	+ 使用了宝石，就要更新线段树

```cpp
#include<bits/stdc++.h>

using namespace std;
const int N = (1e5) + 5;

struct node {
    int num; // 数值
    int pos; // 第几个数值
    node() : num(-1), pos(0) {}

    node(int a, int b) : num(a), pos(b) {}

    bool operator>(const node &other) const {
        return num != other.num ? num > other.num : pos < other.pos;
    }
} node0;//空结点
typedef pair<node, node> maxs;//最大值和次大值,对应first和second
int n, m;//数量，代价，当前搜索
int a[N];//宝石数值
int loc[N];//判断叶子节点位置与线段树位置的对应关系
int ans[N];//答案，放置方法
maxs t[4 * N];//线段树，最大值和次大值
maxs res;//存放find_max时的最大值和次大值

// 更新某个节点的最大值和次大值，可能稍微快一点
void update_max(maxs &cur, const maxs l, const maxs r) {
    //根据l和r，更新cur的最大值和次大值
    if (l.first.num > r.first.num) {//左最大值大
        cur.first = l.first;
        if (l.second.num >= r.first.num)
            cur.second = l.second;
        else
            cur.second = r.first;
    } else if (l.first.num < r.first.num) {//右最大值大
        cur.first = r.first;
        if (l.first.num >= r.second.num)
            cur.second = l.first;
        else
            cur.second = r.second;
    } else {//左右最大值相同
        cur.first = l.first;
        if (l.second.num != cur.first.num && l.second.num >= r.second.num)
            cur.second = l.second;
        else if (r.second.num < cur.first.num)
            cur.second = r.second;
        else
            cur.second = node0;
    }
}

//效果一样的函数，似乎稍微慢一点点
void update_max2(maxs &cur, const maxs l, const maxs r) {
    //根据l和r，更新cur的最大值和次大值
    node tmp[] = {l.first, l.second, r.first, r.second};
    sort(tmp, tmp + 4, greater<>());//从大到小排
    cur.first = tmp[0];
    for (int i = 1; i < 4; i++) {
        if (cur.first.num != tmp[i].num) {
            cur.second = tmp[i];
            return;
        }
    }
    cur.second = node0;
}

//建立线段树
void build(int l, int r, int p) {
    if (l == r) {
        t[p].first = node(a[l], l);
        t[p].second = node0;
        loc[l] = p;
        return;
    }
    int mid = l + ((r - l) >> 1), lc = p << 1, rc = lc | 1;
    build(l, mid, lc);
    build(mid + 1, r, rc);
    update_max(t[p], t[lc], t[rc]);
}

//查找最大值
void find_max(int l, int r, int i, int j, int p) {
    if (l <= i && j <= r) {//找到了合适的区间
        update_max(res, res, t[p]);
        return;
    }
    int lc = p << 1, rc = lc | 1;
    int mid = i + ((j - i) >> 1);
    if (l <= mid) find_max(l, r, i, mid, lc);
    if (mid < r) find_max(l, r, mid + 1, j, rc);
}
// 自底而上，修改被影响节点的最大值和次大值
void modify(int pos) {
    int p = loc[pos];
    t[p].first = node0;
    t[p].second = node0;
    for (p >>= 1; p >= 1; p >>= 1) {
        update_max(t[p], t[p << 1], t[(p << 1) | 1]);
    }
}

int main() {
    scanf("%d%d", &n, &m);
    for (int i = 1; i <= n; i++) {
        scanf("%d", &a[i]);
    }
    memset(ans, -1, sizeof(ans));//初始化为-1，盒子为空
    build(1, n, 1);//建立线段树
    for (int i = 1; i <= n; i++) {
        res = {node0, node0};
        find_max(i, min(i + m, n), 1, n, 1);
        int pos;
        if (res.first.pos == 0)//最大值是一个空节点
            continue;
        else if (res.first.num == ans[i - 1]) {//最大值跟前一个盒子相同撞了，找次大值
            if (res.second.pos == 0)//次大值是一个空节点
                continue;
            ans[i] = res.second.num;//选次大值
            pos = res.second.pos;
        } else {
            ans[i] = res.first.num;//选最大值
            pos = res.first.pos;
        }
        m -= (pos - i);
        modify(pos);
    }
    for (int i = 1; i < n; i++) {
        printf("%d ", ans[i]);
    }
    printf("%d\n", ans[n]);
    return 0;
}

```
