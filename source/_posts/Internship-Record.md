---
title: 记录我的第一段实习
date: 2025-10-19 18:10:54
updated: "2025-10-31T21:23:35+08:00"
tags: 
categories: [随笔]
---

<div class="linedown">css好玩捏</div>

<style>

</style>

---

# Re:从零开始的实习之旅

<!-- 横排排列 -->
<div style="display:flex;gap:16px;overflow-x:auto;padding:8px 0;">
<div class="date-card compact">
  <span class="date-year">2025 年</span>
  <span class="date-main">6月26日</span>
  <span class="date-weekday">星期四</span>
  <span class="date-caption">实习第一天</span>
  </div>
<div style="display:flex;justify-content:center;align-items:center;width:20%;height:40px;margin-top:18px;">
  <div class="my-arrow"></div>
</div>

<div class="date-card compact">
  <span class="date-year">2025 年</span>
  <span class="date-main">9月30日</span>
  <span class="date-weekday">星期二</span>
  <span class="date-caption">第一阶段结束</span>
</div>
</div>

转眼间到了厦门的盛夏，期末考试结束了，我决定专心找实习。我留在了厦门。希望能在实习期间学到更多的知识和技能，为将来的职业发展打下坚实的基础。

实习第一天进入公司，上午主要先办理入职，然后拿起上一位实习生配置好的 `c++` 代码就看。

---

# Python，启动！

<div class="date-card compact">
  <span class="date-year">2025 年</span>
  <span class="date-main">10月15日</span>
  <span class="date-weekday">星期三</span>
  
  <span class="date-caption"></span>
</div>


今天装了Pycharm、anaconda、Pytorch，跑机器学习模型案例。Pycharm和anaconda的配置还挺熟悉的，anaconda之前卸了装、装了卸的。Pytorch要装GPU版的，也是装过。机器学习也能跑，怎么调参还是要好好学习原理呢。

---

# ollama 本地部署大模型帮助数据分类

<div class="date-card compact">
  <span class="date-year">2025 年</span>
  <span class="date-main">10月19日</span>
  <span class="date-weekday">☁ 星期日</span>
  <span class="date-caption">Ollama替我工作</span>
</div>

很好，我装了个ollama，试了一下效果还不错。用的是`qwen3:8b-q4_K_M`模型，似乎跑的有点慢，就换成了`qwen3:4b-q4_K_M`。快了一点点。操作挺傻瓜的，下载安装一气呵成，然后下载模型也很快。直接在命令行里输入

```bash
ollama pull qwen3:4b-q4_K_M
```

<div class="loader"></div>

![alt text](ollama.png)

效果还不错！<div class="good"></div>

---

<div class="date-card compact">
  <span class="date-year">2025 年</span>
  <span class="date-main">10月22日</span>
  <span class="date-weekday">☁ 星期三</span>
  <span class="date-caption">小小实习生，小小汇报</span>
</div>

望着奇奇怪怪的计算几何算法，我一筹莫展。考虑的特殊情况和问题太多了！机器学习倒是能跑。导师让我做个小汇报，我自己快把自己说糊涂了。后面我可能要碰一点点前后端，自己跑成功了再留下文档。

---

# C++ 未定义行为打赏

<div class="date-card compact">
  <span class="date-year">2025 年</span>
  <span class="date-main">10月29日</span>
  <span class="date-weekday">星期三</span>
  <span class="date-caption">野指针领域大神</span>
</div>

今天写 `c++`，主要把之前写的几乎没法维护的代码，简化一下。之前完全按照大牛的论文来复现了，伪代码变成真代码太难了。然而，简化却出现了更多的问题。
 
## 比较键导致优先队列出现未定义行为
虽然`std::set`的比较键`comp`，当`comp(a,b)`和`comp(b,a)`都返回`false`时，`a`和`b`视为一样的值，不重复插入，但是，`std::set`的`comp(a,b)`和`comp(b,a)`不能都返回`false`，否则会出现诡计多端的未定义行为。这还是我自己的逻辑问题，不会报错，糟糕极了。

无论是 `comp(a, b)` 和 `comp(b, a)` 都返回 `false`，还是都返回 `true`，都破坏了优先队列依赖的严格弱序关系，会导致**未定义行为**。

比较器必须同时满足：
+ **非自反性**：`comp(a, a)` 必须为 `false`。
+ **非对称性**：如果 `comp(a, b)` 为 `true`，则 `comp(b, a)` 必须为 `false`。
+ **传递性**：如果 `comp(a, b)` 为 `true` 且 `comp(b, c)` 为 `true`，则 `comp(a, c)` 必须为 `true`。

| 比较场景 | 合规结果 (满足严格弱序) | 违规情况一 | 违规情况二 |
| :--- | :--- | :--- | :--- |
| `comp(a, b)` | `true` (表示 a < b) | `false` | **`true`** |
| `comp(b, a)` | `false` | `false` | **`true`** |
| **对严格弱序的违反** | - | 违反**完备性**（无法确定a和b的关系） | 违反**非对称性**（a<b和b<a同时成立）|
| **对优先队列的影响** | 正常构建堆结构 | 元素关系不确定，堆结构可能错乱 | 堆结构的逻辑基础完全崩塌 |

对于整数等基本类型，最安全的方法是使用标准库提供的比较函数对象（如 `std::less`）或避免使用可能产生歧义的自定义比较逻辑。对于自定义类型，可以使用 `std::tie` 来构造可靠的比较器。

我犯的错误是双`false`,有的时候它正常排序了，有的时候第一个元素的一个重要值给我替换成了一个接近零的浮点数？十分诡异。而且一开始我优先队列里还装指针，雪上加霜了

## 迭代器加指针是画蛇添足
迭代器已经很智能了，外部再记录不需要再使用“迭代器指针”了。
相当于`stl`已经帮你封装好了优化的迭代器。迭代器对象生命周期与所属的对象自然绑定，迭代器对象本身也不大。我却没事干搞了个双重指针，一个`erase`还没有`delete`，一不小心就把堆给破坏掉了，弊远大于利。

## std::vector可能导致原来的内存失效
我将指针指向了`std::vector`里装的东西，因为`push_back`扩容时，需要新开辟一块空间再复制进去，原空间废弃无主，所以原来的指针就变成了不美味的野生指针。`std::list`作为权宜之计，可以规避这个问题,但也要小心指针。

<style>
:root{
  --card-w:180px;
  --radius:12px;
}
.date-card{
    display:inline-block;
    width:var(--card-w);
    max-width:95%;
    padding:12px 14px;
    /* 和下面的元素空出一部分 */
    margin-bottom:16px;
    text-align:center;
    border-radius: 28px;
    background: linear-gradient(145deg, #dadada, #ffffff);
    box-shadow:  18px 18px 36px #c6c6c6,
             -18px -18px 36px #ffffff;
    font-family:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial;
    line-height:1;
    transition:border-radius .18s ease, transform .18s ease, box-shadow .18s ease;
}
.date-card:hover{ 
    border-radius: 20px;
    transform:translateY(4px);
    box-shadow:  13px 13px 26px #c6c6c6,
            -13px -13px 26px #ffffff;
    
}
.date-year{ display:block; font-size:.85rem; opacity:.95; letter-spacing:1px; margin-bottom:4px; }
.date-main{ 
    /* display:block;  */
    font-size:2rem; 
    line-height:1;
    margin:2px 0; 
    width: fit-content;
    /* font-family: system-ui,sans-serif; */
    font-weight: bold;
    color: #0000;
    -webkit-text-stroke: 0.8px #666666;
    background: 
    conic-gradient(from -135deg at 100% 50%,#000 90deg,#0000 0) text no-repeat,
    conic-gradient(from -135deg at 1lh  50%,#0000 90deg,#000 0) text no-repeat;
    animation: l6 2s linear infinite;
}
.date-weekday{ display:block; font-size:.95rem; opacity:.95; margin-top:6px; }
.date-caption{ display:block; font-size:.75rem; opacity:.9; margin-top:6px; }

.date-card.compact{ width:140px; padding:10px;  }
.date-card.compact .date-main{ font-size:1.4rem; }

/* 移动端微调 */
@media (max-width:480px){
  :root{ --card-w:150px; }
  .date-main{ font-size:1.6rem; }
}

@keyframes l6 {
  0%     {background-size: 0                200%;background-position:0 0   ,100% 0   }
  50%    {background-size: calc(60% + .5lh) 200%;background-position:0 0   ,100% 0   }
  50.01% {background-size: calc(60% + .5lh) 200%;background-position:0 100%,100% 100%}
  100%   {background-size: 0                200%;background-position:0 100%,100% 100%}
}

.loader {
  width: fit-content;
  font-family: monospace;
  clip-path: inset(0 3ch 0 0);
  animation: l4 1s steps(4) infinite;
}
.loader:before {
  content:"经过一段时间漫长的等待..."
}
@keyframes l4 {to{clip-path: inset(0 -1ch 0 0)}}

.good {
  display: inline-grid;
  font-size: 20px;
}
.good:before,
.good:after {
  content: "👍";
  grid-area: 1/1;
}
.good:after {
  animation: l10 1s infinite;
}
@keyframes l10 {
  to {transform:scale(1.8);opacity:0}
}

.linedown {
  width: fit-content;
  height: 1.75ch;
  font-size: 15px;
  background: linear-gradient(currentColor 0 0) 0 100%/0% 1px no-repeat;
  animation: l2 2s linear infinite;
}
@keyframes l2 {to{background-size: 100% 1px}}

.my-arrow {
  width: 100px;
  height: 30px;
  display: flex;
}
.my-arrow:before {
  content: "";
  background: #000;
  width: 15px;
  clip-path: polygon(0 10px,calc(100% - 15px) 10px,calc(100% - 15px) 0,100% 50%,calc(100% - 15px) 100%,calc(100% - 15px) calc(100% - 10px),0 calc(100% - 10px));
  animation: l1 1.5s infinite linear;
}
@keyframes l1 {
  90%,100%{flex-grow: 1}
}
</style>
