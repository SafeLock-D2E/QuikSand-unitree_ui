# Unitree WebRTC UI — 依赖安装指南

本文档说明如何从零开始安装本项目所需的所有依赖。

## 系统要求

| 依赖 | 最低版本 | 说明 |
|------|---------|------|
| **Node.js** | ≥ 18 | JavaScript 运行时 |
| **npm** | ≥ 9 | 随 Node.js 一并安装 |
| **Python** | ≥ 3.10 | BLE 蓝牙后端 (bleak 库要求) |
| **pip** | ≥ 22 | Python 包管理器 |
| **操作系统** | Linux (Ubuntu 20.04+ / Debian 11+) | BLE 依赖 BlueZ D-Bus，Windows/macOS 需额外处理 |

浏览器要求：**Chrome**（推荐），Firefox 实验性支持，Safari 未测试。

---

## 一、安装 Node.js 与 npm

### 方式 A：NodeSource 官方源 (推荐，Ubuntu/Debian)

```bash
# 添加 NodeSource 源 (Node.js 20 LTS)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -

# 安装
sudo apt-get install -y nodejs

# 验证
node --version    # 应输出 v20.x.x
npm --version     # 应输出 10.x.x
```

### 方式 B：nvm (多版本管理)

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
source ~/.bashrc
nvm install 20
nvm use 20
```

---

## 二、安装系统级 BLE 依赖

Python 蓝牙库 `bleak` 和 `pygatt` 需要底层 BlueZ 和 D-Bus 库：

```bash
sudo apt-get update
sudo apt-get install -y \
  libglib2.0-dev \
  libdbus-1-dev \
  libudev-dev \
  libical-dev \
  libreadline-dev \
  bluez \
  bluez-tools \
  bluetooth \
  python3-dev \
  python3-pip \
  python3-venv
```

启用蓝牙服务：

```bash
sudo systemctl enable bluetooth
sudo systemctl start bluetooth
```

---

## 三、安装 Python 依赖

项目 BLE 后端使用 FastAPI + Bleak，位于 `server/ble_server.py`。

```bash
cd unitree_ui

# 安装 Python 包（用户级）
pip3 install --user -r server/requirements.txt

# 或使用虚拟环境（推荐隔离）
python3 -m venv venv
source venv/bin/activate
pip install -r server/requirements.txt
```

### Python 包清单

| 包 | 版本要求 | 用途 |
|----|---------|------|
| `fastapi` | ≥ 0.110.0 | BLE 后端 HTTP/WebSocket 框架 |
| `uvicorn` | ≥ 0.27.0 | ASGI 服务器，运行 FastAPI 应用 |
| `websockets` | ≥ 11.0 | WebSocket 支持（uvicorn 需要 ≥ 11） |
| `bleak` | ≥ 0.22.0 | 跨平台 BLE 扫描/连接库 |
| `pycryptodome` | ≥ 3.20.0 | AES-GCM/ECB 加解密 |
| `pygatt` | ≥ 4.0.0 | BLE GATT 协议操作 |

> `pygatt` 某些版本在 Python 3.10+ 上有兼容性问题。如安装失败，可尝试：
> ```bash
> pip install git+https://github.com/peplin/pygatt.git
> ```

---

## 四、安装 npm 依赖

```bash
cd unitree_ui
npm install
```

### npm 包清单

**运行时依赖 (dependencies)：**

| 包 | 用途 |
|----|------|
| `three` | 3D 机器人模型渲染、场景管理 |
| `fflate` | ZIP 压缩/解压（SLAM 地图导入导出） |
| `node-forge` | RSA/AES 加密，WebRTC SDP 握手 |

**开发依赖 (devDependencies)：**

| 包 | 用途 |
|----|------|
| `typescript` | 类型检查与编译 |
| `vite` | 开发服务器 + 生产构建 |
| `@types/three` | Three.js TypeScript 类型声明 |
| `@types/node-forge` | node-forge TypeScript 类型声明 |

---

## 五、验证安装

### 检查 Node.js 端

```bash
npx tsc --noEmit        # 应输出空白（无类型错误）
npm run dev             # 应启动 Vite 开发服务器，浏览器打开 http://localhost:5173
```

### 检查 Python BLE 端

```bash
# 单独启动 BLE 后端，验证依赖正常导入
python3 -c "import fastapi, bleak, Crypto, websockets; print('OK')"
# 应输出: OK

# 启动完整 BLE 服务（需要蓝牙适配器）
python3 server/ble_server.py
# 应输出: Uvicorn running on http://127.0.0.1:5051
```

### 一键启动

```bash
npm run start            # Vite + Python BLE 后端一起启动
# 或
npm run start:no-ble     # 仅 Vite，无蓝牙功能
```

---

## 六、常见问题

### Ubuntu 22.04+ 上 `pygatt` 安装失败

`pygatt` 依赖 `gattlib`，在 Python 3.10+ 上预编译轮子可能不兼容。

**解决方案：**

```bash
# 方案 A：跳过 pygatt（BLE 连接仍可用 bleak）
# 编辑 server/requirements.txt，注释掉 pygatt 行，然后安装剩余包

# 方案 B：从 PyPI 预发布版安装
pip install pygatt --pre

# 方案 C：从源码构建
sudo apt-get install -y libboost-python-dev libboost-thread-dev
pip install pygatt --no-binary pygatt
```

### `bleak` 找不到蓝牙适配器

```bash
# 确认蓝牙适配器存在
hciconfig -a
# 或
bluetoothctl list

# 如无适配器，插入 USB 蓝牙适配器后重启服务
sudo systemctl restart bluetooth
```

### npm install 报 `EACCES` 权限错误

```bash
# 不要使用 sudo npm install。改用：
npm config set prefix ~/.npm-global
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bashrc
source ~/.bashrc
npm install
```

### Vite 启动报 `ENOSPC` (inotify 耗尽)

```bash
# 增加 inotify 监听上限
echo 'fs.inotify.max_user_watches=524288' | sudo tee -a /etc/sysctl.conf
sudo sysctl -p
```

---

## 六、启动流程与架构

### 整体架构

```
┌─────────────────────────────────────────────────────────────┐
│  浏览器 (Chrome)                                              │
│  http://localhost:5173  (或 http://192.168.x.x:5173)          │
└──────────┬──────────────────────────────────────────────────┘
           │ HTTP / WebSocket
           ▼
┌─────────────────────────────────────────────────────────────┐
│  Vite 开发服务器  (端口 5173)                                  │
│  ├─ 静态文件服务 (TypeScript/HTML/CSS/模型)                    │
│  ├─ HMR 热更新                                               │
│  └─ proxy-plugin 内置代理                                     │
│       ├─ /robot-api/*  ──→ 机器人 192.168.x.x:9991             │
│       ├─ /unitree-api/* ──→ Unitree 云端 API                  │
│       ├─ /ble-api/ws   ──→ BLE 后端 127.0.0.1:5051 (WebSocket)│
│       ├─ /ble-api/*    ──→ BLE 后端 127.0.0.1:5051 (HTTP)     │
│       └─ /scan         ──→ UDP 组播扫描 (端口 10131→10134)     │
└─────────────────────────────────────────────────────────────┘
           │
           ▼
┌─────────────────────────────────────────────────────────────┐
│  Python BLE 后端  (端口 5051, 仅本地)                          │
│  server/ble_server.py  (FastAPI + uvicorn)                   │
│  ├─ BLE 扫描 (bleak)                                         │
│  ├─ BLE 连接与 GATT 通信 (pygatt/bleak)                       │
│  ├─ WiFi 配置 (V1/V2/V3 协议)                                 │
│  └─ 遥控器配对与数据转发                                       │
└─────────────────────────────────────────────────────────────┘
```

### 启动方式

#### 方式一：一键启动（推荐）

```bash
cd unitree_ui
npm run start
```

此命令执行 `start.sh`，依次：
1. 检查并安装缺失的 Python 依赖
2. 启动 Python BLE 后端 → `http://127.0.0.1:5051`
3. 启动 Vite 开发服务器 → `http://0.0.0.0:5173`

终端会打印两条访问地址：

```
Local:    http://localhost:5173      # 本机浏览器打开
Network:  http://192.168.x.x:5173   # 手机/其他设备打开 (需同一局域网)
```

#### 方式二：仅前端（无蓝牙）

```bash
npm run start:no-ble     # 跳过 BLE 后端，仅启动 Vite
# 或
npm run dev              # Vite 仅监听 localhost
npm run dev:host         # Vite 监听所有网络接口 (等同于 start:no-ble)
```

#### 方式三：分步启动（调试用）

```bash
# 终端 1：启动 BLE 后端
python3 server/ble_server.py
# 输出: Uvicorn running on http://127.0.0.1:5051

# 终端 2：启动 Vite
npx vite --host
# 输出: http://localhost:5173 / http://192.168.x.x:5173
```

#### 方式四：独立 UDP 扫描器（可选）

```bash
# 内置扫描器已集成在 proxy-plugin 中，通常无需单独启动
# 如需调试扫描协议：
node server/scanner.mjs
# 监听 http://localhost:3001/scan?family=Go2
```

### 端口速查表

| 端口 | 服务 | 监听范围 | 说明 |
|------|------|---------|------|
| `5173` | Vite 前端 | `0.0.0.0` | 浏览器访问入口 |
| `5051` | BLE 后端 | `127.0.0.1` | Python FastAPI，仅本地 |
| `9991` | 机器人 HTTP | 机器人 IP | WebRTC SDP 握手 |
| `10131` | UDP 扫描 (发) | 组播 | 向机器人发送查询 |
| `10134` | UDP 扫描 (收) | 组播 | 接收机器人响应 |
| `3001` | 独立扫描器 | `127.0.0.1` | 仅 `scanner.mjs` 模式 |

### 连接机器人流程

#### 1. 前提：确保网络连通

机器人和运行本项目的电脑必须在同一网络：

| 连接模式 | 说明 |
|---------|------|
| **STA-L (本地网络)** | 机器人和电脑连接同一 WiFi 路由器 |
| **AP (热点直连)** | 电脑连接机器人发出的 `Unitree_Go2_xxxx` / `Unitree_G1_xxxx` WiFi 热点 |
| **STA-T (远程)** | 通过 Unitree 云端 TURN 中继，需登录账户 |

#### 2. 打开连接面板

浏览器访问 Vite 地址 → 点击 **Connect** 进入连接面板。

#### 3. 选择连接模式

- **STA-L / AP**：输入机器人 IP 地址（或点击 Scan 扫描网络），点击 Connect
- **STA-T**：需先在 Account Manager 登录 Unitree 账户，选择已绑定的机器人

#### 4. 首次连接 — 输入 AES-128 密钥

V3 固件 (G1 ≥ 1.5.1 / Go2 ≥ 1.1.15) 需要 AES-128 密钥进行 WebRTC 握手。获取密钥的方式：

- **方式 A（推荐）**：通过 BLE 配对自动获取
  1. 在连接面板设置正确的 Family (Go2/G1)
  2. 打开 **Bluetooth** 页面
  3. 扫描 → 连接机器人 → 输入 32 字符密钥（来自 Unitree 官方 App 或机器人标签）
  4. BLE 连接成功后，密钥自动缓存

- **方式 B**：通过 Account Manager 云端获取
  1. 在 Unitree 官方 App 中绑定机器人
  2. 在本项目 Account Manager 中登录同一账户
  3. 设备列表中的机器人会自动携带云端密钥

#### 5. 连接成功

连接建立后自动进入控制界面，左侧 3D 机器人模型开始显示实时关节角度，右侧显示相机画面和摇杆。

### BLE 蓝牙配网流程

如果机器人尚未连接 WiFi，可通过 BLE 配置：

1. **蓝牙页面** → 点击 **Scan** 扫描附近机器人
2. 从扫描结果中选择目标机器人 → 点击 **Connect**
3. 输入 AES-128 密钥（32 个十六进制字符）
4. 连接成功后，在 **WiFi Configuration** 区域：
   - 选择模式：**STA**（连接路由器）或 **AP**（自行发射热点）
   - 填写 SSID 和密码
   - 点击 **Apply WiFi**
5. 机器人切换网络后，BLE 断开，返回连接面板使用新网络连接

> V3 固件 (G1 ≥ 1.5.1 / Go2 ≥ 1.1.15) 使用 GCM 密钥交换协议，需先通过 BLE V3 流程获取 344 字符 extData，再通过 Account Manager 的 `Bind Robot` 功能绑定。

### 遥控器转发流程

支持通过 BLE 连接 Unitree 蓝牙遥控器，将遥控器输入通过 WebRTC 转发到机器人：

1. 先在连接面板连接到机器人（WebRTC 已建立）
2. 打开 **Bluetooth** 页面，在遥控器区域点击 **Scan**
3. 选择遥控器 → **Connect**
4. 连接后返回控制界面，遥控器的摇杆和按钮会通过 WebRTC 转发给机器人

### 开发模式 vs 生产模式

| | 开发模式 (`npm run dev`) | 生产模式 (`npm run build`) |
|------|---------|------|
| 启动速度 | 即时 | 需先构建 |
| 热更新 | 支持 HMR | 无 |
| 输出 | 源码映射 | 压缩优化 |
| 代理 | Vite proxy-plugin | 需自行配置反向代理 |
| BLE 后端 | 需单独启动 | 需单独启动 |
| 适用场景 | 开发调试 | 部署到服务器 |

生产构建后 `dist/` 为纯静态文件，可部署到 Nginx/Caddy 等任意静态服务器。注意：BLE 后端仍需单独运行 Python 服务，且 `/ble-api/`、`/robot-api/`、`/unitree-api/` 路径需要反向代理配置。

---

## 七、生产构建

```bash
npm run build          # tsc 类型检查 + vite build
npm run preview        # 预览构建结果
```

构建产物输出到 `dist/` 目录，可直接部署到任意静态文件服务器。

---

## 截图

<p align="center">
  <img src="1.jpg" width="90%" />
</p>

<p align="center">
  <img src="2.jpg" width="90%" />
</p>
