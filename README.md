# Surge 模块管理

在 iPhone 和 iPad 的 Scripting 中管理 Surge 模块，并可将模块脚本、规则集和 include 保存到 iCloud Drive，供离线使用。

## 安装

在 Scripting 中选择“导入远程脚本”，输入：

```text
https://github.com/ranzhigg/Scripting-Scripts
```

导入后运行“Surge模块管理”。

## 首次设置

1. 打开“设置” → “存储目录”，选择 `iCloud Drive/Surge` 根目录。
2. 授权时选择 Surge 文件夹本身；不要选 `Module` 或 `Script` 子目录，脚本会自动创建。
3. 如果要从系统分享文件或使用快捷指令，打开项目设置中的 Intent，并允许接收文件、链接或文本。

文件会按以下方式保存：

```text
iCloud Drive/Surge/
├── Module/   模块和模块备份
├── Script/   模块引用的脚本
└── 其他文件  规则集和 include
```

## 模块管理

“模块管理”页支持导入、更新、分类、移动、备份、回滚和删除 `.sgmodule`。新导入模块默认关闭；检查内容后，再到 Surge 中启用。

可以从 HTTPS 链接、剪贴板或本地 `.sgmodule` / `.plugin` 文件导入。也可以在“文件”中选择多个模块，通过系统分享菜单交给本脚本批量导入。

### 本地化远程资源

在“设置”中打开“下载时本地化脚本与规则集”并保存，现有远程模块会同步本地资源。之后导入或更新模块时也会自动处理：

- `[Script]` 脚本写入 `Surge/Script/`，模块引用更新为 `Script/文件名`。
- `RULE-SET`、`DOMAIN-SET` 和远程 `#!include` 写入 `Surge/` 根目录。
- 模块仍保存在 `Surge/Module/`，远程模块地址保留，方便后续更新。

关闭本地化并保存后，模块会恢复远程资源引用；已下载的资源文件会保留。每次写入都会读回校验，失败时会恢复原文件或清理未完成的新文件。

## Script-Hub 转换

“Script-Hub”页可转换远程链接或粘贴的文本：

1. 输入插件、模块或规则集链接，也可以切换为本地文本。
2. 选择来源格式和目标平台；不确定时先使用自动识别和默认选项。
3. 点击转换。目标为 Surge 模块时，可直接转换并写入已授权的 `Surge/Module/`。

转换由 Script-Hub 测试版提供。转换请求会发送你填写的来源内容、请求头和参数；不要输入 Cookie、Token 等敏感信息。使用转换功能前，需在 Surge 中启用对应的 Script-Hub 模块和重写。

## Surge HTTP API

“设置”中的“HTTP 远程控制”用于配置 Surge HTTP API、测试连接，以及同步模块状态和启停模块。模块文件的下载、本地化和备份由本脚本在 iCloud Drive 中处理。

## 快捷指令

Scripting 的“运行脚本”可传入以下参数：

- 不传参数或传入 `all`：更新全部远程模块。
- 传入分类名：更新该分类。
- 传入 JSON：按模块名、分类或目录筛选操作对象。

运行前先在脚本设置中授权 `iCloud Drive/Surge`。批量写入会依次执行。

## 通用磁力 → MoviePilot / 115

仓库还提供独立的 Safari Browser Script，安装地址：

```text
https://raw.githubusercontent.com/ranzhigg/Scripting-Scripts/main/Magnet-MoviePilot-115.user.js
```

在 Scripting 的 Safari Browser Scripts 扩展中选择“从 URL 安装”。脚本可将页面磁力链接提交到 MoviePilot 的 P115StrmHelper，或直接提交到 115；可配置目标目录、提交路线，并支持批量推送和失败重试。连接地址、Cookie 等设置保存在设备本地，不要把个人配置或 Cookie 分享出去。

## 常见问题

**Surge 中看不到模块**：确认脚本设置指向 `iCloud Drive/Surge`，且模块在 `Module/` 中；返回模块管理页刷新，必要时在 Surge 中重新启用模块。

**提示 `Invalid Local Resource`**：检查脚本是否位于 `Surge/Script/`，模块里的路径是否为 `Script/文件名`；规则集和 include 应位于 Surge 根目录。可对模块执行更新或“本地化脚本与规则集”。

**模块下载失败**：检查来源链接是否可访问。Script-Hub 转换模块更新依赖 Surge 中的 Script-Hub 模块与重写。

**无法接收分享文件**：在 Scripting 项目设置的 Intent 中允许接收文件，再重新分享。

源码与更新记录：<https://github.com/ranzhigg/Scripting-Scripts>
