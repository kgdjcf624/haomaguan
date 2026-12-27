# 标签字体（按需下载）

变电站 APP 标签补充页的字体放这里，谁需要谁下载：App 里选中未下载字体时先弹窗提示，确认后从 GitHub Pages 下载，保存在手机里离线可用。不打包进 App。

GitHub 连接器只能传文本且单文件限大小，woff2 以 base64 分片文本存放（`<名>.woff2.b64.01`、`.02`…每片约 1MB），App 按序下载拼接后解码加载。

| 文件 | 字体 | 用途 |
|---|---|---|
| noto-sans-sc-400/700.woff2.b64.* | 思源黑体 Regular/Bold | 黑体、雅黑 |
| noto-serif-sc-400/700.woff2.b64.* | 思源宋体 Regular/Bold | 宋体、仿宋 |
| lxgw-wenkai-400.woff2.b64.* | 霞鹜文楷 Regular | 楷体 |
| ma-shan-zheng-400.woff2.b64.* | 马善政体 | 手写体 |

## 许可证

四个字体均为 SIL Open Font License 1.1 开源字体，可自由使用与再分发。完整许可证文本见本目录 `LICENSE-OFL.txt`（含各字体版权声明）。霞鹜文楷的保留字体名按其 OFL 附加许可：转换为 WOFF2 仅作网页字体投递时可继续使用原名。
