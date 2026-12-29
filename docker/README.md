# OneFeedAPI discovery profile for Docker MCP Toolkit

Use this local profile to explore which social search operations exist and what parameters they accept. It contains no credentials. This is a community configuration, independent of Docker Hub catalog approval.

From the repository root, with a version of Docker MCP Toolkit that supports [file-based profiles](https://github.com/docker/mcp-gateway/blob/main/docs/profiles.md), choose a new file and profile name. The following example stops if the destination already exists.

```sh
(
  set -eu
  dir="$HOME/.docker/mcp/catalogs"
  mkdir -p "$dir"
  test ! -e "$dir/onefeedapi.yaml"
  cp docker/onefeedapi.yaml "$dir/onefeedapi.yaml"
  docker mcp profile create --name onefeedapi-discovery --server "file://$dir/onefeedapi.yaml"
)
```

After connecting your client to the profile, ask it to use only find and describe to identify the parameters for Xiaohongshu note search. Stop before retrieving posts. Live access requires separate authentication and may cost money. Keep API keys out of shared YAML. See the [preview guide](../guides/preview.md).

The flat file follows the [gateway entry format](https://github.com/docker/mcp-gateway/blob/main/docs/server-entry-spec.md). The separate servers/onefeedapi directory contains the registry proposal format with dynamic tool discovery. Do not pass the nested proposal to the profile command.

## 中文说明

这是用于查询接口和价格的本地配置。请从仓库根目录执行上面的命令，使用独立的 Docker MCP 配置，不会覆盖已有的同名文件。连接客户端后只用 find 和 describe 查看小红书笔记搜索的参数和价格。配置没有密钥，不要把个人密钥写入共享文件。
