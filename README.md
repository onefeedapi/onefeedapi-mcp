# Claude 与 Cursor 接入小红书、抖音 MCP · Connect Claude and Cursor to RedNote and Douyin MCP

[Docker MCP Toolkit · 查询接口与价格](docker/README.md) · [只查价与参数 / Preview WeChat Channels, Xingtu and Pugongying costs](guides/preview.md)

OneFeedAPI 提供小红书笔记搜索、抖音热榜和微信公众号文章查询等多平台接口。可先查看[实时价格](https://onefeedapi.com/zh/pricing/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-mcp)，再决定是否调用。请求失败不扣费。成功返回空列表可能计费，批量任务按成功子请求结算。

Search RedNote notes, check Douyin trends or retrieve WeChat articles across the supported platforms. Check [live prices](https://onefeedapi.com/pricing/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-mcp) before making a request. Failed requests are free. Successful empty pages can cost credits. Batch jobs charge only for successful components.

[中文教程](README.zh-CN.md) · [English guide](README.en.md)

[免费注册并领取试用额度](https://onefeedapi.com/console/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-mcp&utm_content=readme_zh&capability=xiaohongshu.notes.search) · [查看定价](https://onefeedapi.com/zh/pricing/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-mcp&utm_content=readme_zh) · [Sign up for trial credit](https://onefeedapi.com/en/console/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-mcp&utm_content=readme_en&capability=xiaohongshu.notes.search) · [Pricing](https://onefeedapi.com/pricing/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-mcp&utm_content=readme_en)

先问助手能否查到星图达人搜索，再让它说明内容匹配参数。只需查价时停在 describe。远程地址和本地桥接任选一种，避免同一工具出现两次。

Ask the client to locate Xingtu creator search and explain content matching. Stop at describe for a price check. Choose one transport so the client does not register duplicate tools.

| 中文接口文档 | API reference |
|---|---|
| [抖音星图达人搜索](https://onefeedapi.com/zh/apis/douyin/xingtu/creators/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-mcp&utm_content=reference_zh) | [Douyin Xingtu creator search](https://onefeedapi.com/apis/douyin/xingtu/creators/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-mcp&utm_content=reference_en) |

The hosted Model Context Protocol server lets agents look up social data endpoints and inspect prices without a key. For live data, use a dedicated API key and set a spending limit for each request. Clients with Streamable HTTP support can connect directly. Clients that require stdio can use the local bridge below.

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-onefeedapi-onefeedapi-mcp-2d61560e/badge.svg)](https://www.tensorblock.co/mcp/servers/github-onefeedapi-onefeedapi-mcp-2d61560e)

[@onefeedapi/mcp on npm](https://www.npmjs.com/package/@onefeedapi/mcp) · Connect Claude Desktop and Cursor to OneFeedAPI social data tools through a local MCP stdio bridge.

[Claude setup](guides/claude.md) · [Cursor setup](guides/cursor.md) · [Glama MCP connector](https://glama.ai/mcp/connectors/io.github.onefeedapi/onefeedapi-mcp) · [Remote setup guide](https://onefeedapi.com/mcp/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-mcp)

Connect a Streamable HTTP client to https://onefeedapi.com/mcp or use this stdio configuration with Node.js 20+ in Claude Desktop or Cursor. Restart the client after saving.

```json
{"mcpServers":{"onefeedapi":{"command":"npx","args":["-y","@onefeedapi/mcp@0.1.3"]}}}
```

Try “Find Douyin creator search, describe its parameters and stop before spending credits.” Discovery with find and describe works without credentials. For authenticated tools supply ONEFEED_API_KEY through your client's secret settings. For direct HTTP clients use a Bearer header. Never paste keys into prompts.

The bridge requires a positive max_price string for call. Confirm the budget before each page. Successful empty pages may use credits. Failed requests are free. Use account for balance and read_more for a saved response. For development, clone the repository and run `node --test` offline.

中文：支持远程 MCP 和本地标准输入输出。先用 find 和 describe 查接口及定价，再确认预算。请勿把密钥写进聊天或公开配置。

[Docs](https://onefeedapi.com/docs/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-mcp) · [中文文档](https://onefeedapi.com/zh/docs/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-mcp) · [Pricing](https://onefeedapi.com/pricing/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-mcp)

Contact: support@onefeedapi.com

Requests include the fixed X-Source label npm-mcp for aggregate client statistics. No device identifier is generated. [Console](https://onefeedapi.com/console/?utm_source=github&utm_medium=package&utm_campaign=npm-mcp)

**[远程 MCP 与本地桥接](https://onefeedapi.com/mcp/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-mcp&utm_content=field_note)**

客户端支持 Streamable HTTP 时可直接配置远程地址。只支持 stdio 时使用本地桥接，避免同时注册两套同名工具。

Register one transport per client so each tool appears only once.

## [交付前检查字幕时间轴 · Check caption timing before delivery](https://github.com/onefeedapi/creator-desk/blob/main/caption-review/SKILL.md)

提供已保存的字幕和视频时长。第一段到 1800 毫秒结束，下一段从 1600 毫秒开始，应标记 200 毫秒重叠并保留原文。

Supply saved captions and the video duration. If one cue ends at 1800 ms and the next starts at 1600 ms, flag a 200 ms overlap and preserve the original text.

```sh
npx skills add onefeedapi/creator-desk --skill caption-review
```
