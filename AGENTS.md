# Git 提交规范

- 使用中文生成提交信息。第一行只写一个标题，格式为 `type(scope): description`，冒号后留一个空格。
- `type` 仅限 `feat`、`fix`、`docs`、`style`、`refactor`、`perf`、`test`、`chore`。
- `scope` 必填，用小写英文标明主要模块或功能，例如 `home`、`posts`、`rss`、`blog`、`repo`。
- `description` 以中文动词开头，概括本次改动，尽量控制在 50 字以内，末尾不加句号。
- 标题与正文之间空一行。正文用 `- ` 分条说明相关改动，省去代码片段、文件路径、个人信息和敏感信息。

示例

```text
fix(rss): 避免订阅源提前收录定时文章

- 生成订阅源时过滤尚未到达发布时间的文章
```
