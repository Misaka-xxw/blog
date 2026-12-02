---
title: OpenUtau初学：从制作音源到让虚拟歌姬唱起来
date: 2026-11-24 10:23:32
tags: [VSinger]
categories: [杂项]
---

# 下载准备
## 软件

|软件|下载链接|说明|
|-|-|-|
|OpenUtau|https://openutau.com/|开放式歌声合成平台 / 开源 UTAU 后继|
|RecStar|https://github.com/sdercolin/recstar/releases|录音软件，支持安卓、Windows、macOS 和 Linux|
|TextGrid2oto|https://github.com/xiaobaijunya/TextGrid2oto/releases|把 TextGrid / wav 转换为 oto.ini 等多种标记的程序|
|Vlabeler|https://github.com/sdercolin/vlabeler/releases|打标签|

## 文件

|文件|下载链接|说明|
|-|-|-|
|mandarin-reclist|https://github.com/Slidingwall/mandarin-reclist|一个中文CVVC录音表|
|いつほし式8モーラガイドBGM|https://bowlroll.net/file/50209|录音时所用的引导bgm，一行8音|

如果使用 `TextGrid2oto` 软件的一些额外，需要下载模型

模型|下载地址|解压后放置位置
-|-|-
HubertFA|👉 https://github.com/xiaobaijunya/TextGrid2oto/releases/tag/v0.1.0|HubertFA_model/<模型名>/model.onnx
TIFA|👉 https://github.com/xiaobaijunya/TextGrid2oto/releases/download/v0.1.1/TIFA_model.zip|TIFA_model/TIFA-1.0-ST/（含 model.onnx、spectrogram.onnx、vocabulary.json、config.json 及字典 .txt）
Qwen3-ASR / ForcedAligner|👉 https://huggingface.co/Qwen/Qwen3-ASR-1.7B|ASR_model/Qwen3-ASR-1.7B/、ASR_model/Qwen3-ForcedAligner-0.6B/（见 ASR_model/README.md）

Hugging face下载模型提示：
1. 如果网络不行登不上，请使用镜像站代替：https://hf-mirror.com（例如：https://hf-mirror.com/Qwen/Qwen3-ASR-1.7B）
2. 长久方法：可以新建一个conda环境（不新建也行吧），激活后在命令行中输入
    ```bash
    pip install -U huggingface_hub
    hf download Qwen/Qwen3-ASR-1.7B --local-dir ASR_model/Qwen3-ASR-1.7B
    ```
3. 临时方法：点 Files and versions​，一个个点文件名右边的下载箭头。


# 音源制作
（暂时不想写，只把软件先列好，免得忘了）

## 录音
### BGM
#### 配布页中文翻译
（这里放一下作者说明的中文翻译。）

**いつほし式8モーラガイドBGM**（いつほし式 8 音拍引导 BGM）

**作者说明（正文直译）**

> 这次承蒙下载
> **“P 名いつかほしいP 式、有点轻飘飘的、oremo 用、支持到 8 音拍的引导 BGM”**
> ——简称 **「いつほし式 8 音拍引导 BGM」**，非常感谢。

- **文件夹名的数字就是 BPM（ tempo / 速度 ）**。
- 在生成 **oto.ini** 时，把**发声开始位置设为第 1 拍**，原音设定会轻松很多，不妨试试。
- **本曲未经改动的再配布一律谢绝**；**改造过后的版本如需再配布，请先与我联系**。
- 使用本引导 BGM 过程中发生的任何问题，**P 名いつかほしいP 概不负责**，敬请知悉。
- 有任何事都欢迎联系 P 名いつかほしいP。

**联系方式**
- Twitter：`@Itsuhoshi_P`（锁号）
- 业务用号：`@Itsuhoshi_` 或 `@Itsuhoshi_X`
- Mail：`ishikoroitsuhoshisan_1001〔at〕outlook.jp`

---

**BPM 文件夹一览**

| 文件夹名 | 用途 |
|---|---|
| **100** | れんたんじゅつ（连吐？连续音）用，**CVVC 连续音**向 |
| **120** | れんたんじゅつ 用，**CVVC 连续音**向 |
| **140** | **连续音**用 |
| **160** | **单独音**用（れんたんじゅつ 不适用）；实在赶时间时也可拿来做连续音收录 |

---

**使用软件**

- Domino
- Timidity
- Korede

【给“看不懂的人”的引导 BGM 设置方法】

1. 启动 **oremo**
2. 打开 **オプション（选项）**
3. 点击 **BGM ファイル（BGM 文件）** 即可更换

不知道，虚拟歌姬的歌声很曼妙。
