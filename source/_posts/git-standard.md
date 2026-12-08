---
title: git速查表和提交标准
date: 2024-05-16 23:44:56
updated: "2025-01-21T15:45:53+08:00"
tags: [Git]
categories: [Git]
---

# git分支操作

[git分支操作 可以当速查表看看](https://blog.csdn.net/chen134225/article/details/95475960)

新建一个空白分支

```bash
git checkout --orphan newBranchName
```

# 签名认证

待填坑

# git commit message标准

## 基本格式

**type** + 描述

## type类型

- **feat** 新功能
- fix/to 
  - fix **产生diff**并自动修复问题。适合一次提交直接修复格式
  - to **只产生diff**不自动修复此问题。适合于多次提交。最终修复问题提交时使用fix
- docs 提交文档
- style 格式 不影响代码运行的变动 
- refactor 重构
- perf 优化
- test 测试 单元测试
- chore 构建过程或辅助工具的变动
- revert 回滚到上一个版本
- merge 代码合并
- sync 同步主线或分支的bug
