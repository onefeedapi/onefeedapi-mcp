# Claude × OneFeedAPI

## Check the connection for free · 免费验证连接

In Claude, open Connectors and add a custom connector named OneFeedAPI. Paste `https://onefeedapi.com/mcp` as the remote URL. Choose **No sign in** for public discovery if prompted. Enable the connector in a new chat.

在 Claude 的连接器中添加自定义连接器，使用上面的地址。组织账号可能需要管理员启用。新会话中选择 OneFeedAPI，发送以下指令。

> Find xiaohongshu.notes.search and describe its required inputs and maximum price. Use only find and describe. Do not run call.

> 只用 find 和 describe 查小红书笔记搜索需要的参数、单页价格和空结果计费。不要调用 call。

Look for the capability ID and a price in USD. This reads metadata only. If discovery fails, check that the URL ends in `/mcp` without a trailing slash. Opening the URL as a web page sends GET and can return 405.

## Local bridge · 本地连接

For Claude Desktop with Node.js 20+, merge the following entry into the existing desktop MCP configuration and restart. Keep other servers intact.

```json
{"mcpServers":{"onefeedapi":{"command":"npx","args":["-y","@onefeedapi/mcp@0.1.0"]}}}
```

For paid requests the bridge process must receive ONEFEED_API_KEY through a secure local environment. A desktop app may not inherit your terminal environment. Without it, use only public tools. Never put keys into chat or shared files.

付费查询前确认单页预算和关键词。每页独立计费，失败请求不扣费，成功返回空列表可能计费。先查看回执再决定是否重试。已保存结果可在一小时内用 read_more 读取。

[Claude connector instructions](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities) · [OneFeedAPI setup](https://onefeedapi.com/mcp/?utm_source=github&utm_medium=referral&utm_campaign=claude-guide) · [中文控制台](https://onefeedapi.com/console/?utm_source=github&utm_medium=referral&utm_campaign=claude-guide)
