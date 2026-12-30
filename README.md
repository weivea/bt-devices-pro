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

### 免费桌面伴侣一览

| 平台 | 系统要求 | 交付物 | 使用说明 |
| --- | --- | --- | --- |
| **macOS** | macOS 14.0 Sonoma 及以上（Apple Silicon + Intel 通用） | `BTDevicesCompanion-v*-macOS.dmg` | Apple `Developer ID Application` 签名并完成官方公证与离线装订；拖入「应用程序」运行，按引导授予辅助功能（及截屏批注所需的录屏权限）。 |
| **Windows** | Windows 10 (2004+) / Windows 11 (x64) | `BTDevicesCompanion-Setup-v*-win-x64.exe` | 自包含 `.NET 8` 安装器（零运行库依赖，支持管理员与仅当前用户免管理员安装）；同时免费提供 Windows 蓝牙 HID 休眠防断连保活与 `Code 10` 异常恢复（兼容开源版）。 |

每个版本均随附 `SHA256SUMS.txt` 校验摘要，安装前可直接核验文件完整性。
