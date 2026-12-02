---
title: Hugging Face食用方式
date: 2026-07-18 14:48:25
tags: [Hugging Face, AI]
categories: [杂项]
---

Hugging Face太经常用了。随时记录一下吧。

# Hugging Face cli食用指南
转载自[说明文档中文镜像](https://hugging-face.cn/docs/huggingface_hub/guides/cli)，现在只有拿来主义，所以只管pull不管push。

## 命令速查
先写命令速查再写下载安装，是因为下载安装的频次少。

### 登录相关

```bash
# 登录
hf auth login
# 登录后重新登录
hf auth login --force
# 查看登录信息
hf auth whoami
# 完全登出
hf auth logout
```

### 下载相关
```bash
# 从某个库下载一个或多个文件
hf download repo_id名 文件名 文件名 文件名
# 过滤名称示范
hf download stabilityai/stable-diffusion-xl-base-1.0 --include "*.safetensors" --exclude "*.fp16.*"*
# 下载到本地文件夹
hf download 库名也许包括文件名 --local-dir 本地文件夹路径
```

试运行，不真下载：`--dry-run`
指定缓存目录：`--cache-dir 缓存目录路径`
闭嘴下载：`--quiet`

## 下载安装
一般我在服务器上激活conda环境后装。

```bash
pip install -U "huggingface_hub"
```

## AI Agent 专用 Hugging Face CLI
安装skill

只对某个项目安装：
```bash
# for Codex, Cursor, OpenCode, Pi and other agents that load skills from `.agents/skills`
hf skills add
# includes the above + Claude Code
hf skills add --claude
```

全局安装要在后面加上`--global`

# 碎碎念
Hugging Face网页搜索感觉怪怪的？一般都用bing搜索再点进去了。
