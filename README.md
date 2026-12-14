# OneFeedAPI MCP

[Glama MCP connector](https://glama.ai/mcp/connectors/io.github.onefeedapi/onefeedapi-mcp) · [Remote setup guide](https://onefeedapi.com/mcp/)

Connect a Streamable HTTP client to https://onefeedapi.com/mcp or clone this repository and run the local bridge with Node.js 20+. Replace the example path with the absolute path to bridge.js.

```json
{"mcpServers":{"onefeedapi":{"command":"node","args":["/path/to/bridge.js"]}}}
```

Try “Find Douyin creator search, describe its parameters and stop before spending credits.” Discovery with find and describe works without credentials. For authenticated tools supply ONEFEED_API_KEY through your client's secret settings. For direct HTTP clients use a Bearer header. Never paste keys into prompts.

The bridge requires a positive max_price string for call. Confirm the budget before each page. An empty page or an error can incur charges. Use account for balance and read_more for a saved response. Run `node --test` offline.

中文：支持远程 MCP 和本地标准输入输出。先用 find 和 describe 查接口及定价，再确认预算。请勿把密钥写进聊天或公开配置。

[Docs](https://onefeedapi.com/docs/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-mcp) · [中文文档](https://onefeedapi.com/zh/docs/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-mcp) · [Pricing](https://onefeedapi.com/pricing/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-mcp) · [Console](https://onefeedapi.com/console/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-mcp)

Contact: support@onefeedapi.com
