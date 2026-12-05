# 项目上下文（CONTEXT）

这份文档固定两件事：**模块边界**和**项目词汇**。改代码前先读对应 owner 的实现和测试，
再看 [AGENTS.md](AGENTS.md) 的验证要求；这里是名词表，不是流程说明。

## 定位

SnowLuma 是**协议运行时**：把 QQ 客户端会话（Hook 出的 SSO 包）翻译成 OneBot v11 的动作与事件。
谁在什么时候回复、怎么编排业务，属于 OneBot 消费者，不属于本仓库。

## 数据流

正向（收）：

```
QQ 进程 → bridge Hook 注入 + HookSession → protocol packet-pipeline 解码为 QQEvent
       → IdentityService 解析 uid/uin → core 的 per-account Bridge 编排
       → onebot event-converter 转 OneBot 事件 → WS / HTTP 适配器 → 消费者
```

反向（发）：

```
OneBot 动作 → action-kit 校验 → core 的 api 层 → protocol element-builder 组包
            → highway 上传（媒体）→ 发回 QQ 进程
```

## 模块边界

| 位置 | 拥有 | 不允许 |
| --- | --- | --- |
| `packages/core` | 应用入口、per-account Bridge 编排、WebUI 后端、通知、发行装配 | 解析 QQ 报文 |
| `packages/bridge` | QQ 进程发现、Hook 注入、HookSession、原生传输生命周期 | OneBot 语义 |
| `packages/protocol` | 报文解码、QQEvent 词汇、IdentityService、组包、highway、OIDB 信封 | 直接改 OneBot 实例状态 |
| `packages/onebot` | 动作校验与分发、事件转换、消息/媒体存储、HTTP/WS 适配器 | 触碰 bridge 私有状态（只走 `bridge-interface.ts`） |
| `packages/common` | 日志、十六进制、运行时配置等叶子工具 | 业务依赖 |
| `packages/proto-defs` / `packages/proton` | 协议 schema；编译期编解码生成 | 运行时反射 |
| `packages/runtime` | 发行清单、launcher、随附原生产物 | 转换逻辑 |
| `packages/webui` | React 管理台（workspace 名 `webui`） | 后端语义 |
| `packages/sdk` / `packages/mcp` | 对外 TS 客户端；MCP 服务与生成目录 | 绕过 OneBot 校验 |

`packages/bridge` 拥有进程连接；账号级 Bridge 在 `packages/core/src/bridge`——两者不是一个东西。

## 词汇

- **Hook**：把原生成员注入 QQ 进程以截获会话流量；`HookSession` 表示单个 PID 的会话，`HookManager` 管发现与重启。
- **Bridge**：单个账号的编排者，实现 `bridge-interface.ts`，向上只暴露 `bridge.apis.<area>.method()`。
- **包（Packet）**：SSO 原始字节；`packet-pipeline` 把它变成 typed 事件。
- **元素（Element）**：消息组成单元（文本/图片/……）；`element-builder` 负责出 wire elems。
- **Identity**：uid↔uin 映射服务，SQLite 持久化，缺失时才请求。
- **Action / ActionSpec**：声明式 OneBot 动作；`describe()` 同时产出校验与文档元数据，`action-docs` 据此生成 `docs/onebot-actions.md`。
- **Message store / meta**：消息正文与元数据，持久记录，不是可随手丢的缓存。
- **Media store**：媒体落盘与索引，同样持久。
- **Highway**：QQ 媒体上传协议（图片、语音、视频、文件）。
- **Proton**：编译期把 TS 接口变成零运行时 protobuf 编解码。
- **事件转换（event converter）**：QQEvent → OneBot 事件，只翻译，不写活状态。
- **适配器（adapter）**：WS 服务端/客户端、HTTP 服务端/上报，只做传输策略。
- **Runtime 清单 / 原生产物 / 发行布局**：`packages/runtime` 与 `tools/check-release-layout.mjs` 定义的发行物契约。

## 易错点

- 解析与副作用分离：读历史不得改动活成员表或待处理请求。
- 账号隔离：身份、消息、会话状态都归属各自账号，拆除顺序不能乱。
- 持久数据不自动清理；迁移要覆盖失败与重启。
- TLS 启动失败不得静默降级成 HTTP。
- 错误要可观测：别把异常吞成空结果或成功响应。
- 生成物（`packages/mcp/src/generated/*`、`docs/onebot-actions.md`）只通过 generator 更新，不手改。
