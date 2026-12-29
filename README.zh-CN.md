# Claude 与 Cursor 接入小红书、抖音 MCP

[Docker MCP Toolkit · 查询接口与价格](docker/README.md) · [只查价与参数 / Preview WeChat Channels, Xingtu and Pugongying costs](guides/preview.md)

[English](README.en.md) · [OneFeedAPI](README.md)

先问助手能否查到星图达人搜索，再让它说明内容匹配参数。只需查价时停在 describe。远程地址和本地桥接任选一种，避免同一工具出现两次。

## 示例与结果核对

在仓库根目录运行。
```sh
node --test test/guard.test.js
```
本地桥接配置示例。合并到客户端配置后重启，首次启动会下载依赖。
```json
{"mcpServers":{"onefeedapi":{"command":"npx","args":["-y","@onefeedapi/mcp@0.1.3"]}}}
```

> 只查看 douyin.xingtu.creators.search 的入参和费用，列出必填项后停止，不查询真实数据。

用于核对操作的目录字段节选，价格请读取当前回执。
```json
{
  "id": "douyin.xingtu.creators.search",
  "path": "/v1/douyin/xingtu/creators/search",
  "method": "GET"
}
```

## 相关接口与参数

- [抖音星图达人搜索](https://onefeedapi.com/zh/apis/douyin/xingtu/creators/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-mcp&utm_content=reference_zh)

仅使用已授权的公开数据。样例中的记录是虚构的。实时请求可能计费，翻页前请查看单次费用并设置预算。

[免费注册并领取试用额度](https://onefeedapi.com/console/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-mcp&utm_content=guide_zh&capability=xiaohongshu.notes.search) · [查看定价](https://onefeedapi.com/zh/pricing/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-mcp&utm_content=guide_zh)

## [交付前检查字幕时间轴](https://github.com/onefeedapi/creator-desk/blob/main/caption-review/SKILL.md)

提供已保存的字幕和视频时长。第一段到 1800 毫秒结束，下一段从 1600 毫秒开始，应标记 200 毫秒重叠并保留原文。

```sh
npx skills add onefeedapi/creator-desk --skill caption-review
```
