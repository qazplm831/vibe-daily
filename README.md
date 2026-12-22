# Vibe Daily · 每日 Vibe 知识大赏

一个用于制作中文无旁白科普动画的 Codex Skill。用一句话提出选题，让创作助手核对资料、编写分镜与动画脚本，再通过本地引擎生成横竖两版视频。

![月亮的背面 · 横屏分镜](references/moon-h.jpg)

[竖屏分镜](references/moon-v.jpg) · [创作流程](SKILL.md) · [导演手册与检查清单](references/director.md)

## 快速开始

将仓库下载并解压，或克隆到本机的 ~/.codex/skills/vibe-daily 目录，确保 SKILL.md 位于该目录的第一层。在新的 Codex 对话中输入下面的提示词。

> $vibe-daily 为什么时间过得越来越快？请用一个动画实验解释，区分数学模型和研究结论。做成 108 秒的纯音乐横竖版，先给我看分镜。

创作助手负责调研、编写本期 episode.cjs 和检查输出。渲染器执行已有的动画脚本，不能单独把一句话转换成视频。默认只输出本地文件。

## 直接运行示例

需要 Python 3.9+、Node.js 20+、npm 和中文字体，推荐 Noto Serif SC。首次运行需要联网下载依赖。可使用 PATH 中的 FFmpeg 或通过 VIBE_FFMPEG 指定路径，未找到时由脚本尝试安装 imageio-ffmpeg。测试环境为 Windows。

在仓库根目录运行以下命令。

~~~powershell
python scripts/run.py check
python scripts/run.py preview references/time.cjs proof
python scripts/run.py render references/time.cjs final
~~~

只生成竖屏时附加 --format v，横屏使用 --format h。重新渲染请选择新的输出目录。请只运行你信任的脚本。

| 示例 | 时长 | 演示内容 |
| --- | --- | --- |
| [时间的中点](references/time.cjs) | 108 秒 | 对数模型、动态刻度、矢量根号、车窗对照 |
| [摆的秘密](references/pendulum.cjs) | 48 秒 | 改变质量或摆长，观察摆动周期 |

## 输出与检查

- 竖屏 1080×1920 和横屏 1920×1080，24 fps，H.264 视频与 AAC 立体声。
- 预览生成封面、分镜、逐镜动作对照、SRT 字幕和配套文案。渲染完成后对成片执行解码检查。
- 新片建议 90–120 秒，旧脚本未填写 duration 时按 48 秒处理。
- 渲染前请核对资料、公式、示意图的适用条件与素材权利。发布前请在手机上检查字幕和界面遮挡。
