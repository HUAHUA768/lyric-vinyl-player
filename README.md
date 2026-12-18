# LyricVinyl · 歌词黑胶播放器

> 把一首歌、一张封面、一个 LRC 文件，变成一条可以直接发出去的歌词视频。

LyricVinyl 是一个面向 Windows 的桌面小工具。导入音频、封面与 LRC 歌词后，它会以"黑胶唱片 + 卡拉OK 逐字歌词 + 实时频谱"的样式播放，并把整段画面导出为 1920×1080 / 30fps 的成品 MP4——**音轨可选位级无损直通**。

## 特性

- **黑胶播放器视觉**：旋转唱片（盘面即封面）、细线进度条、32 柱频谱、歌词逐字点亮
- **逐字卡拉OK**：行内按字宽与长音加权估算字级时间轴，支持整体偏移与单行微调
- **双音轨总线**：音乐保持原始质量，背景视频自带声音独立可调（默认静音）
- **导出即所见**：预览与导出共用同一个 Canvas 渲染函数，杜绝"预览好看、成品错位"
- **音轨两条路线**：背景静音 → `-c:a copy` 位级直通；背景有声 → 混音后高码率重编码
- **工程文件**：`.mvp.json` 保存全部素材引用与样式参数，下次双击还原

## 路线图

- [x] M0 工程骨架（Electron + Vite + React + TS，16:9 Canvas 舞台）
- [ ] M1 静态画面：封面卡 / 唱片 / 频谱 / 进度条 / 控制按钮 / 歌词区
- [ ] M2 播放交互：播放暂停、seek、双音轨音量、设置抽屉
- [ ] M3 歌词引擎：解析、滚动、逐字、偏移微调
- [ ] M4 频谱：离线 FFT 预计算 + 逐帧取值
- [ ] M5 导出：ffmpeg 管线、直通/混音、进度与取消
- [ ] M6 打包：NSIS 安装包、内置 ffmpeg、工程文件读写

详细方案见 [docs/施工方案-v1.md](docs/施工方案-v1.md)。

## 开发

环境要求：Node.js ≥ 20、Windows 10/11。

```bash
npm install
npm run dev        # 开发模式（Vite + Electron）
npm run build      # 类型检查 + 构建
npm run package    # 打包 Windows exe（NSIS）
```

国内网络下若 Electron 二进制下载卡住：

```powershell
$env:ELECTRON_MIRROR="https://npmmirror.com/mirrors/electron/"
npm install
```

## 技术栈

Electron · Vite · React · TypeScript · Canvas 2D · Web Audio API · ffmpeg（内置，原生进程）

## 目录结构

```
electron/   主进程、preload 桥、ffmpeg 调度
src/render/ 版面参数与 drawFrame 纯函数渲染层
src/lyrics/ LRC 解析与字级时间轴
src/audio/  双音轨增益总线
src/state/  应用状态
public/     字体与内置兜底素材
docs/       施工方案
```

## 许可证

本项目以 **GNU General Public License v3.0** 发布，见 [LICENSE](LICENSE)。

发行包内置的 `ffmpeg`（gyan.dev full build）同为 GPL 许可；内置字体为 SIL Open Font License 授权的免费商用字体。二次分发请遵守相应条款。
