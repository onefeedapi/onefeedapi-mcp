# Cursor × OneFeedAPI

Merge this server into the project's `.cursor/mcp.json` or your personal `~/.cursor/mcp.json`. Enable OneFeedAPI in MCP settings. The example contains no secret and allows public catalog lookups.

将下面的 onefeedapi 节点合并进现有配置。保留其他服务，启用后在 Agent 中进行免费验证。

```json
{"mcpServers":{"onefeedapi":{"url":"https://onefeedapi.com/mcp"}}}
```

> Use only find and describe. Compare douyin.videos.search and xiaohongshu.notes.search by required inputs, pagination and max price. Stop before any paid request.

> 只查目录，对比抖音视频搜索与小红书笔记搜索的参数、翻页方式和单次费用上限。不要执行付费查询。

Expect two operation IDs and their contracts. If no tools appear, check the URL and reload the MCP server. A 401 on call means an authenticated setup is required.

For paid requests use a personal configuration and inject a secret using the client's environment variable support. Set ONEFEED_API_KEY outside the project. Never paste a real key into a tracked file.

```json
{"mcpServers":{"onefeedapi":{"url":"https://onefeedapi.com/mcp","headers":{"Authorization":"Bearer ${env:ONEFEED_API_KEY}"}}}}
```

每次 call 前核实请求参数、实际价格和美元上限 max_price。只授权一页，先看回执再决定是否继续。失败请求不扣费，成功返回空列表可能计费。

[Cursor MCP documentation](https://cursor.com/docs/context/mcp) · [OneFeedAPI guide](https://onefeedapi.com/mcp/?utm_source=github&utm_medium=referral&utm_campaign=cursor-guide) · [中文控制台](https://onefeedapi.com/console/?utm_source=github&utm_medium=referral&utm_campaign=cursor-guide)
