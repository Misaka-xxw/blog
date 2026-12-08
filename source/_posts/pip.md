---
title: pip微记录：更新、设置镜像源和依赖
date: 2024-05-16 23:44:56
updated: "2025-01-21T15:49:39+08:00"
tags: [Python]
categories: [Python]
---

# 更新pip
```shell
python.exe -m pip install --upgrade pip
```
# 镜像源
+ 经常install时卡顿，一般会用[清华大学镜像源](https://mirrors.tuna.tsinghua.edu.cn)。
+ 单个安装使用镜像源
```shell
pip install 【要安装的库名】 -i https://pypi.tuna.tsinghua.edu.cn/simple
```
+ 永久设置镜像源
```shell
pip config set global.index-url https://pypi.tuna.tsinghua.edu.cn/simple
```
# requirement.txt
+ 有一堆要安装的，要一个一个pip Install？
+ 不，把requirement.txtre放到一个文件夹里，cd到这个文件夹，然后
```shell
pip install -r requirements.txt
```
导出分享给别人：
```shell
pip list --format=freeze > requirements.txt
```

