---
title: 轻量级重装
date: 2026-03-13 18:35:23
updated: "2026-07-18T14:31:36+08:00"
tags: []
categories: [杂项]

---

起因：我的电脑有点老，不知不觉C盘爆满了，千里江山一片红。我照常关机重启来“清C盘”，结果关机时真清理了什么底层的东西，无法正常开机。尝试了各种方法无济于事，用了“微PE”做了PE U盘，重装系统。虽然D盘数据不会被覆盖，但是为了清理也用固态硬盘备份了，于是我得到了一个挺新的电脑，需要装一些必要的软件。

这告诉我们C盘爆满的时候不要轻易关机！

> 要以管理员权限打开cmd或者powershell的话，在文件栏/运行中输入cmd或者powershell，然后按`Ctrl+Shift+Enter`。

# 重新装软件
## 编程环境
### C++
https://github.com/niXman/mingw-builds-binaries/releases

### Python
我尝试了新的Python环境管理工具。

首先，以管理员权限打开powershell，输入命令，回车后输入y再回车。这样能打开安全权限。
```bash
set-ExecutionPolicy RemoteSigned
```

设置镜像源，秒速下载Python。新建一个系统变量`PYTHON_BUILD_MIRROR_URL`,值为以下选的一个网址

装你需要的Python版本
```bash
pyenv install 3.8.6
```

输出大概是：`:: [Info] ::  Mirror: "https://registry.npmmirror.com/-/binary/python"`

查看已经装的Python版本号列表
```bash
pyenv versions
```

我显示的是`3.8.6`，是对的。

然后创建项目的时候，需要用venv创建虚拟环境即可。

### Node.js
使用nvm进行Node.js的版本管理
https://github.com/coreybutler/nvm-windows/releases，设置环境变量NVM_HOME（例如D:\dev\nvm）和NVM_SYMLINK（例如D:\dev\nodejs），然后

```bash
nvm install 20
nvm use 20
```

### Java
下载 MSI installer：https://adoptium.net/zh-CN
直接装，依旧设置环境变量为什么什么bin

### C#
去官网下载安装https://dotnet.microsoft.com/en-us/download/dotnet/9.0，再设环境变量……

### 总结
去官网下载，再设置环境变量，对。
软件也从官网下载，通通去D盘待着。
