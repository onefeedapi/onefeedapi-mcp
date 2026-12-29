# Connect Claude and Cursor to RedNote and Douyin MCP

[Docker MCP Toolkit · 查询接口与价格](docker/README.md) · [只查价与参数 / Preview WeChat Channels, Xingtu and Pugongying costs](guides/preview.md)

[简体中文](README.zh-CN.md) · [OneFeedAPI](README.md)

Ask the client to locate Xingtu creator search and explain content matching. Stop at describe for a price check. Choose one transport so the client does not register duplicate tools.

## Try the example and check the result

Run from the repository root.
```sh
node --test test/guard.test.js
```
Merge this local bridge into the client configuration and restart. The first launch downloads dependencies.
```json
{"mcpServers":{"onefeedapi":{"command":"npx","args":["-y","@onefeedapi/mcp@0.1.3"]}}}
```

> Describe douyin.xingtu.creators.search and its price. List the required inputs and stop before fetching live records.

Catalog excerpt for identifying the operation. Read the current quote before running it.
```json
{
  "id": "douyin.xingtu.creators.search",
  "path": "/v1/douyin/xingtu/creators/search",
  "method": "GET"
}
```

## Endpoint reference

- [Douyin Xingtu creator search](https://onefeedapi.com/apis/douyin/xingtu/creators/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-mcp&utm_content=reference_en)

Use only public data you are authorized to process. Sample records are fictional. Live calls may incur charges. Review the price and set a budget before requesting another page.

[Sign up for trial credit](https://onefeedapi.com/en/console/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-mcp&utm_content=guide_en&capability=xiaohongshu.notes.search) · [Pricing](https://onefeedapi.com/pricing/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-mcp&utm_content=guide_en)

## [Check caption timing before delivery](https://github.com/onefeedapi/creator-desk/blob/main/caption-review/SKILL.md)

Supply saved captions and the video duration. If one cue ends at 1800 ms and the next starts at 1600 ms, flag a 200 ms overlap and preserve the original text.

```sh
npx skills add onefeedapi/creator-desk --skill caption-review
```
