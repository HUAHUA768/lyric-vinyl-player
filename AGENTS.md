# AGENTS.md

## 项目定位

**LyricVinyl · 歌词黑胶播放器**（仓库名 `lyric-vinyl`）—— 一个 Windows 桌面端单曲工作台：导入音频 + 封面 + LRC + 背景素材，实时预览"唱片旋转 + 逐字歌词 + 频谱"的播放器画面，并导出为 1920×1080 / 30fps 的成品 MP4。

完整需求与实现方案见 [docs/施工方案-v1.md](docs/施工方案-v1.md)，改动方案前先读它。

## 技术栈（已定，勿擅自更换）

- Electron + Vite + React + TypeScript
- 画面渲染：**单一 Canvas 2D，固定 1920×1080 逻辑画布**，全部视觉元素用 `drawFrame(ctx, state, t)` 绘制
- 音频：Web Audio API（双音轨增益总线）
- 导出：Electron 主进程调度原生 `ffmpeg.exe`，渲染器按音频时钟逐帧推送 rawvideo
- 打包：electron-builder（NSIS，输出 exe）

## 硬性约定

1. **预览与导出必须共用同一个渲染函数**。禁止为导出另写一套绘制逻辑；禁止在 DOM/CSS 里实现任何会被录进成品的视觉元素（唱片、歌词、进度条、频谱都必须在 canvas 内）。
2. **导出音频有两条互斥路线**，不得混用：
   - 背景音轨增益 = 0 → 音轨 `-c:a copy` 直通封装，位级无损；
   - 背景音轨增益 > 0 → 混音后重编码（AAC 320k），并明确告知用户非无损。
3. **直通时容器兼容性优先于后缀美观**：源音频若为 FLAC/Opus/OGG 等 MP4 不兼容格式，输出自动改 `.mkv` 而不是重新编码。
4. **字体只用免费可商用字体**（默认站酷快乐体系列），用户可自行替换本地字体文件；不得打包任何商业字体。
5. 项目整体以 **GPL-3.0** 分发，新增依赖必须与 GPL-3.0 兼容；不得引入 GPL 不兼容的许可证代码。
6. 渲染必须是**确定性**的：频谱、歌词字级时间、唱片角度、进度条位置全部由时间 `t` 纯函数推导；导出时禁止读取实时 `currentTime` 的抖动值。
7. 画布内所有坐标按 1920×1080 基准比例计算，不写死到屏幕像素。

## 常用命令

```bash
npm run dev        # Vite + Electron 开发模式
npm run build      # 构建渲染层与主进程
npm run package    # electron-builder 打包 exe
npm run typecheck  # 类型检查（tsc --noEmit）
```

## 本机环境

- Node.js v24 / npm 12
- ffmpeg 与 ffprobe：`C:\Program Files\ffmpeg\bin\`（打包时复制进 `vendor/ffmpeg/`，运行时不依赖系统安装）
- 开发用素材：`一弯明月.lrc`、`微信图片_20261218190523_102_4.jpg`（内置兜底背景）

## 禁止事项

- 不要提交 `node_modules/`、`release/`、导出的成品视频、`vendor/ffmpeg/`
- 不要在未经确认的情况下引入新的重型依赖（如 ffmpeg.wasm、视频编辑框架）
- 不要把用户上传的音频/视频素材提交进仓库
