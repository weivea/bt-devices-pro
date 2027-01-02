# BT Devices · BT 外设 (Pro)

[English](#english) | [简体中文](#简体中文)

---

## English

Official public website, privacy policy, support portal, and free Desktop Companion releases (macOS & Windows) for **BT Devices** (`io.github.weivea.bluetooth-devices`) — a standalone pure-Bluetooth (BLE HID) wireless keyboard, trackpad, air mouse, and gamepad app for iPhone & iPad, with an optional one-time Pro unlock for encrypted desktop companion workflows.

> Note: This public repository hosts static web pages, support documentation, and signed/verified Desktop Companion release binaries only.

### Links

- 🌐 **Official Website & Downloads**: <https://weivea.github.io/bt-devices-pro/>
- 🔒 **Privacy Policy**: <https://weivea.github.io/bt-devices-pro/privacy.html>
- 🛠️ **Support & Troubleshooting**: <https://weivea.github.io/bt-devices-pro/support.html>
- 📦 **Desktop Companion Downloads (macOS & Windows Releases)**: <https://github.com/weivea/bt-devices-pro/releases>
- 💬 **Bug Reports & Feature Requests (Issues)**: <https://github.com/weivea/bt-devices-pro/issues>
- 🆓 **Open-Source Pure-BLE Edition (`BT 外设` · GPL-3.0)**: <https://weivea.github.io/bluetooth-device-open/> · [weivea/bluetooth-device-open](https://github.com/weivea/bluetooth-device-open)

### Interactive product tour

The [home page](./index.html) pairs public iPhone and Mac [screenshots](./assets/screenshots/) with local simulations. The [presentation playground](https://weivea.github.io/bt-devices-pro/#presenter) works with a pointer, touch or arrow keys (Space toggles drawing). The demos do not pair devices, send files or call an AI service.

Preview with `python3 -m http.server 8000 --bind 127.0.0.1` and open `http://127.0.0.1:8000/index.html?lang=en`. No build or CDN is needed. Homepage styles and interactions live in [home.css](./home.css) and [demos.js](./demos.js); release links and language/theme controls are shared via [i18n.js](./i18n.js).

- [Companion voice input](./index.html?lang=en#voice): hold the voice key for 0.4 seconds or longer and release to type, or slide up to cancel. Tap to preview, pause, edit and resume. Compare Send with Send ↵. Keyboard: hold Space, Esc to cancel.
- [Vibe Coding](./index.html?lang=en#vibe-coding): inspect the built-in 5×12 portrait and 12×5 landscape panels. The [four-step walkthrough](./index.html?lang=en#coding-workflow) follows a download card from dictation to UI feedback, an OCR error report or sketch, and a test review.

The page uses sample dictation and simulated agent responses. It does not access a microphone, camera or IDE, run commands or send text to another device.

### Free Desktop Companions

| Platform | Requirements | Distribution Artifacts | Notes |
| --- | --- | --- | --- |
| **macOS** | macOS 14.0 Sonoma or later (Apple Silicon & Intel) | `BTDevicesCompanion-v*-macOS.dmg` | Signed with Apple `Developer ID Application`, Apple Notarized & stapled. Drag to `/Applications` and grant Accessibility (+ Screen Recording for capture/annotation). |
| **Windows** | Windows 10 (2004+) / Windows 11 (x64) | `BTDevicesCompanion-Setup-v*-win-x64.exe` | Self-contained `.NET 8` installer (zero runtime prerequisites; supports both Admin and per-user non-admin installation). Also provides free Windows BLE HID sleep keep-alive and `Code 10` recovery for the open-source edition. |

Every release includes a `SHA256SUMS.txt` manifest so you can verify file integrity before installing.

---

## 简体中文

本仓库为 **BT 外设**（英文 **BT Devices**，`io.github.weivea.bluetooth-devices`，免费纯蓝牙 BLE HID + 可选一次性买断解锁 Pro）的官方公开站点、隐私政策、技术支持与免费桌面伴侣（macOS / Windows）安装包发布仓库。

> 说明：本公开仓库仅承载官网静态页面、隐私/技术支持文档及桌面伴侣二进制安装包，不包含私有客户端源码。

### 常用入口

- 🌐 **官方主页与下载**：<https://weivea.github.io/bt-devices-pro/>
- 🔒 **隐私政策（Privacy Policy）**：<https://weivea.github.io/bt-devices-pro/privacy.html>
- 🛠️ **技术支持与常见问题（Support）**：<https://weivea.github.io/bt-devices-pro/support.html>
- 📦 **Mac / Windows 伴侣下载（Releases）**：<https://github.com/weivea/bt-devices-pro/releases>
- 💬 **问题反馈与建议（Issues）**：<https://github.com/weivea/bt-devices-pro/issues>
- 🆓 **纯蓝牙开源版（BT 外设 · GPL-3.0）**：<https://weivea.github.io/bluetooth-device-open/> · [weivea/bluetooth-device-open](https://github.com/weivea/bluetooth-device-open)

### 产品互动演示

[首页](./index.html) 将可公开的 iPhone 和 Mac [截图](./assets/screenshots/) 与本地模拟演示配对展示。[演讲画布](https://weivea.github.io/bt-devices-pro/#presenter) 支持鼠标、触屏和方向键，空格控制落笔与抬笔。演示不会实际配对设备、传输文件或调用 AI 服务。

运行 `python3 -m http.server 8000 --bind 127.0.0.1` 后访问 `http://127.0.0.1:8000/index.html?lang=zh`，无需构建或 CDN。首页样式与交互分别位于 [home.css](./home.css) 和 [demos.js](./demos.js)，下载链接与语言、主题控制共用 [i18n.js](./i18n.js)。

- [伴侣快捷语音输入](./index.html?lang=zh#voice)：按住语音键至少 0.4 秒，松手输入，上滑取消；轻点打开听写卡，停麦、编辑、续说，体验「发送」和「发 ↵」的区别。键盘可按住空格，按 Esc 取消。
- [Vibe Coding](./index.html?lang=zh#vibe-coding)：查看内置的 5×12 竖屏与 12×5 横屏控台。[四步实战](./index.html?lang=zh#coding-workflow) 以下载卡片为例，演示口述需求、白板圈改、OCR 报错或草图输入和检查测试结果。

网页使用预设听写文本与模拟的 Agent 回复，不访问麦克风、摄像头或 IDE，不执行命令，也不会将文字发送到其他设备。

### 免费桌面伴侣一览

| 平台 | 系统要求 | 交付物 | 使用说明 |
| --- | --- | --- | --- |
| **macOS** | macOS 14.0 Sonoma 及以上（Apple Silicon + Intel 通用） | `BTDevicesCompanion-v*-macOS.dmg` | Apple `Developer ID Application` 签名并完成官方公证与离线装订；拖入「应用程序」运行，按引导授予辅助功能（及截屏批注所需的录屏权限）。 |
| **Windows** | Windows 10 (2004+) / Windows 11 (x64) | `BTDevicesCompanion-Setup-v*-win-x64.exe` | 自包含 `.NET 8` 安装器（零运行库依赖，支持管理员与仅当前用户免管理员安装）；同时免费提供 Windows 蓝牙 HID 休眠防断连保活与 `Code 10` 异常恢复（兼容开源版）。 |

每个版本均随附 `SHA256SUMS.txt` 校验摘要，安装前可直接核验文件完整性。
