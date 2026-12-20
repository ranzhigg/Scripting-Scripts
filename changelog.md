# 更新日志

## v4.2.25

- Surge 高级控制增加 Scripting 引擎开关，并读取当前 Profile 的脚本清单。
- 脚本面板只展示配置，不会自动执行脚本或编辑 Profile；脚本运行继续由 Surge CLI/MCP 的显式操作负责。
- 对未提供 Scripting HTTP API 的旧版 Surge 显示能力不可用，不影响模块管理、策略避让和抓包功能。

## v4.2.24

- 按 Surge HTTP API 新能力迭代远程控制：支持规范化 `/v1` 路径、X-Key/Bearer 认证和更明确的超时/错误回读。
- 新增“Surge 高级控制”：查看并切换临时策略避让，配置内存/磁盘 HTTP 抓包筛选参数，读取已保存抓包会话。
- 抓包开关保留 Surge 的运行时语义提示：开启或停止会关闭现有连接，筛选范围、匹配类型、关键词、HTTP/Apple/UDP 隐藏项均按官方接口字段提交。

## v4.2.23

- 模块、脚本、规则集和 include 统一写入已授权的 `iCloud Drive/Surge` 目录。
- 脚本统一保存到 `Surge/Script`，模块中的路径同步为 `Script/<文件名>`。
- 规则集和 include 保存到 Surge 根目录，文件名与模块引用保持一致。
- 更新、导入、本地化、分类和回滚失败时自动恢复，避免生成不可用的本地资源。
- 设置页可开启或关闭本地化；关闭后恢复远程引用，已下载文件保留。

## 2026-11-13

- 新增 `Magnet-MoviePilot-115.user.js`：适用于 Scripting Safari Browser Scripts 的通用磁力推送脚本。
- 直接调用 P115StrmHelper 的 115 离线任务接口，支持用户自定义目录，不绑定单一站点。
- 自动清理 MoviePilot 地址中的 `#/login`、`/login` 等前端路由，避免拼接 API 时产生无效 URL。
- 增加批量推送未提交磁力、统一响应解析和失败项重试，减少多磁力逐条请求失败。
- 升级为 MoviePilot / 115 Cookie 双路线：没有 MP 时可直接调用 115 离线接口，目录支持路径自动解析/创建或直接填写目录 ID。
- 增加 Infuse、VLC、浏览器和自定义 URL Scheme 播放入口，优先使用 P115StrmHelper 匿名 302；纯 115 模式使用一次性下载地址。
- 增加脚本自动更新地址和本机配置说明；Cookie 只保存于 Scripting 本机存储，不进入仓库。
- 因部分 Scripting 版本会按旧脚本身份保留本地 `0.2.0` 条目，发布身份调整为“通用磁力 → MoviePilot 115（双路线）”，版本升至 `0.3.2`，避免重新安装时被旧条目拦截。
- `v0.4.0` 移除播放器拉起、pickcode 和播放地址配置，避免把尚未完成的离线任务误当作可播放文件；保留 MoviePilot 与 115 Cookie 直存路线。
