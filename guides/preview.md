# Preview social data costs · 只查参数与价格

[MCP Registry record](https://registry.modelcontextprotocol.io/v0.1/servers?search=onefeedapi) · [Glama connector](https://glama.ai/mcp/connectors/io.github.onefeedapi/onefeedapi-mcp) · [Claude](claude.md) · [Cursor](cursor.md)

Choose one connection. For a read-only walkthrough, use the remote endpoint `https://onefeedapi.com/mcp` without an Authorization header and allow only `find` and `describe`. Stop if the client cannot restrict tools. No user content or account access is needed.

在客户端只启用 find 和 describe，不填密钥。任选以下一项。查价结果应包含参数和费用说明。若助手要求提供视频、任务凭据或授权查询，先停止。

| Task | Paste into your client | Install individually if needed |
|---|---|---|
| WeChat Channels / 视频号 | Describe `wechat_channels.videos.transcript.get` only. Explain how duration affects the cost and how to resume a pending transcript. Stop before submission. | [Transcript skill](https://github.com/onefeedapi/skills/tree/main/wechat-channels-transcript) |
| Douyin Xingtu / 星图 | Describe `douyin.xingtu.creators.rates.get` only. Identify the creator ID input and quote the API fee separately from the creator’s rate. Do not fetch a profile. | [Rate card](https://github.com/onefeedapi/skills/tree/main/xingtu-rate-card) |
| RedNote Pugongying / 蒲公英 | Describe `xiaohongshu.pgy.creators.costs.history` only. List supported windows and content types. Stop after showing the cost for one selection. | [Cost history](https://github.com/onefeedapi/skills/tree/main/pgy-cost-trend) |

首轮只核对视频号计费单位和续查方式、星图的查询费用与达人报价区别，或蒲公英的统计窗口和内容类型。需要看成品时，用 [Dify 示例](https://github.com/onefeedapi/dify-plugin-onefeedapi/releases/tag/research-workflows-v1) 留空试跑。已有数据可以直接使用，无需再次请求。

[Other tasks and single-skill commands](https://github.com/onefeedapi/skills/blob/main/FIELD-GUIDE.md)
