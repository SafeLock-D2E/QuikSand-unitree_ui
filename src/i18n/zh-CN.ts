// Chinese (zh-CN) localization dictionary.
// Keys are the English source strings; values are Simplified Chinese translations.
//
// Strings with dynamic content use {0}, {1}, ... placeholders that the
// caller fills in via .replace() after t() lookup.
//
// Excluded from translation:
//   - Motor names (standard robotics nomenclature)
//   - Error catalog code labels (reference codes matched against robot firmware)
//   - console.log / console.warn / console.error (developer diagnostics)

export const zhCN: Record<string, string> = {
  // ═══════════════════════════════════════════════════════════════════
  // Navigation / Page Headers
  // ═══════════════════════════════════════════════════════════════════
  'Account Manager': '账户管理',
  'Robot Status': '机器人状态',
  Settings: '设置',
  'Close settings': '关闭设置',
  Bluetooth: '蓝牙',
  Mapping: '建图',
  Services: '服务',
  Errors: '错误',

  // ═══════════════════════════════════════════════════════════════════
  // account-page.ts — Tabs, Login, Register, Account, Devices, Info, Debug
  // ═══════════════════════════════════════════════════════════════════
  Devices: '设备',
  Info: '信息',
  Account: '账户',
  Debug: '调试',
  'Main page': '主页面',
  Login: '登录',
  'Email / Password': '邮箱 / 密码',
  Token: '令牌',
  Email: '邮箱',
  'Unitree account email': 'Unitree 账户邮箱',
  Password: '密码',
  'Account password': '账户密码',
  'Access Token': '访问令牌',
  'Paste access token': '粘贴访问令牌',
  'Logging in...': '登录中...',
  "Don't have an account?": '还没有账户？',
  'Create Account': '创建账户',
  'Back to Login': '返回登录',
  'you@example.com': 'you@example.com',
  'At least 8 characters': '至少 8 个字符',
  Captcha: '验证码',
  'Click to refresh': '点击刷新',
  '4 chars': '4 个字符',
  'Creating account…': '创建账户中…',
  Profile: '个人资料',
  'Edit Profile': '编辑资料',
  Nickname: '昵称',
  'Save Nickname': '保存昵称',
  'Update Avatar': '更新头像',
  'Avatar URL': '头像链接',
  'https://...': 'https://...',
  'Or upload image': '或上传图片',
  'Change Password': '修改密码',
  'Current Password': '当前密码',
  'New Password': '新密码',
  'Region Code': '地区代码',
  US: 'US',
  'Set Region': '设置地区',
  Session: '会话',
  Logout: '退出登录',
  'Danger Zone': '危险区域',
  'Permanently delete this Unitree account. This cannot be undone — bound robots, devices, and account data are removed server-side.':
    '永久删除此 Unitree 账户。此操作不可撤销 — 绑定的机器人、设备和账户数据将从服务器删除。',
  'Delete Account': '删除账户',
  'Confirm below…': '请在下方确认…',
  'Type <strong>DELETE</strong> (uppercase) to confirm:': '输入 <strong>DELETE</strong>（大写）以确认：',
  Cancel: '取消',
  'Confirm Delete': '确认删除',
  'Deleting…': '删除中…',
  'Cancelled — account not deleted.': '已取消 — 账户未删除。',
  'Deleting account…': '删除账户中…',
  'Account deleted. Returning to login…': '账户已删除，返回登录中…',
  'Failed: {0}': '失败: {0}',
  'Login failed: {0}': '登录失败: {0}',
  'Registration failed: {0}': '注册失败: {0}',
  'Error: {0}': '错误: {0}',
  '— or paste access token —': '— 或粘贴访问令牌 —',
  'Login with Token': '使用令牌登录',
  'Loading devices...': '加载设备中...',
  'Loading...': '加载中...',
  'My Robots ({0})': '我的机器人 ({0})',
  '+ Add': '+ 添加',
  'No robots bound to this account yet.': '此账户尚未绑定任何机器人。',
  'Click <strong>+ Add</strong> above to register one, or jump to another tab — your login is active.':
    '点击上方 <strong>+ 添加</strong> 注册一个，或切换到其他标签页——您的登录状态保持活跃。',
  '+ Add a robot': '+ 添加机器人',
  Online: '在线',
  Offline: '离线',
  SN: '序列号',
  Series: '系列',
  Model: '型号',
  IP: 'IP 地址',
  MAC: 'MAC 地址',
  Mode: '模式',
  'AES-128 Key': 'AES-128 密钥',
  Details: '详情',
  Share: '分享',
  '← Back to devices': '← 返回设备列表',
  'Serial Number': '序列号',
  Code: '代码',
  Owner: '所有者',
  Yes: '是',
  Shared: '已分享',
  Remark: '备注',
  Edit: '编辑',
  Alias: '别名',
  'Remark (optional)': '备注（可选）',
  Save: '保存',
  Updated: '已更新',
  'Firmware Updates': '固件更新',
  'Download .upk': '下载 .upk',
  'Refresh AES Key': '刷新 AES 密钥',
  'Paste the 344-char base64 blob from <strong style="color:#bbb;">BT page → robot panel → "344B RSA"</strong>. The cloud derives the 16-byte AES-128 key and stores it as <code style="color:#b3c0ff;">dev.key</code>.':
    '从 <strong style="color:#bbb;">蓝牙页面 → 机器人面板 → "344B RSA"</strong> 粘贴 344 字符的 base64 数据。云端将派生 16 字节 AES-128 密钥并存储为 <code style="color:#b3c0ff;">dev.key</code>。',
  'extData blob (344-char base64)': 'extData 数据（344 字符 base64）',
  'Unbind Robot': '解绑机器人',
  'Account (email or phone)': '账户（邮箱或手机号）',
  'Current Shares': '当前分享',
  Remove: '移除',
  'Bind New Robot': '绑定新机器人',
  'Pair the robot via BLE first. Copy the GCM key from the BT popup, then paste it below along with the SN and AP MAC. Submitting will register the robot to your account and have the cloud derive the AES-128 key — visible as <code style="color:#b3c0ff;">dev.key</code> on the next devices list refresh.':
    '请先通过 BLE 配对机器人。从蓝牙弹窗复制 GCM 密钥，然后与序列号和 AP MAC 一并粘贴到下方。提交后会将机器人注册到您的账户，并由云端派生 AES-128 密钥——下次刷新设备列表时可见 <code style="color:#b3c0ff;">dev.key</code>。',
  'AP MAC (xx:xx:xx:xx:xx:xx)': 'AP MAC (xx:xx:xx:xx:xx:xx)',
  'extData blob (344-char base64 — from BT popup, requires MTU=104)': 'extData 数据（344 字符 base64 — 从蓝牙弹窗获取，需要 MTU=104）',
  'Bind Robot': '绑定机器人',
  'Serial Number required.': '需要序列号。',
  'BLE GCM Key required (paste from BT popup).': '需要 BLE GCM 密钥（从蓝牙弹窗粘贴）。',
  'Encrypting SN…': '加密序列号中…',
  'Calling device/bind…': '调用 device/bind 中…',
  'Bound — refreshing devices list.': '已绑定 — 刷新设备列表中。',
  'App Version': '应用版本',
  Latest: '最新版本',
  Announcements: '公告',
  Changelog: '更新日志',
  Watch: '观看',
  Request: '请求',
  'Send Request': '发送请求',
  'endpoint/path': '接口路径',
  'key=value (one per line)': 'key=value（每行一个）',
  'Install via Cloud (OTA)': '通过云端安装 (OTA)',
  'Server-orchestrated upgrade — the Unitree cloud pushes V{0} to the robot. <strong style="color:#aaa;">{1}</strong>':
    '云端协调升级 — Unitree 云端将 V{0} 推送到机器人。<strong style="color:#aaa;">{1}</strong>',
  "Two-step (download then install).": '两步操作（先下载后安装）。',
  'Single-step.': '单步操作。',
  'The robot must stay powered on and online with the cloud throughout. Do not power-cycle until the upgrade reports completion. The robot will reboot at the end.':
    '机器人必须全程保持开机并与云端在线。在升级报告完成之前不要断电重启。升级完成后机器人将自动重启。',
  'Start Download': '开始下载',
  'Start Upgrade': '开始升级',
  'Install on Robot': '安装到机器人',
  'Stop Watching': '停止监控',
  'Starting…': '启动中…',
  'Downloading to robot': '下载到机器人',
  'Cloud → Robot': '云端 → 机器人',
  'Download complete. Tap Install to apply on the robot.': '下载完成。点击安装以应用到机器人。',
  'Installing on robot': '正在安装到机器人',
  'Upgrade Complete': '升级完成',
  Done: '完成',
  'Upgrade complete. The robot is rebooting and will reconnect shortly.': '升级完成。机器人正在重启，稍后将重新连接。',
  'Upgrade failed.': '升级失败。',
  'Retry Download': '重试下载',
  'Retry Upgrade': '重试升级',
  'Failed to start: {0}': '启动失败: {0}',
  'Install failed: {0}': '安装失败: {0}',
  'Stopped watching. The cloud job (if any) keeps running on the robot.': '已停止监控。云端任务（如有）将继续在机器人上运行。',
  'Resumed in-flight upgrade (updateId={0})': '已恢复进行中的升级 (updateId={0})',
  Mobile: '手机号',
  Gender: '性别',
  Male: '男',
  Female: '女',
  'Not set': '未设置',
  Roles: '角色',
  'Not a JWT — raw token shown above.': '非 JWT — 上方显示原始令牌。',
  'Enter email and password': '请输入邮箱和密码',
  'Paste an access token': '请粘贴访问令牌',
  'Enter a valid email': '请输入有效的邮箱',
  'Password must be at least 8 characters': '密码至少需要 8 个字符',
  'Captcha must be 4 characters': '验证码必须为 4 个字符',
  'Refresh the captcha and try again': '请刷新验证码后重试',
  'Password changed': '密码已修改',
  'Region updated': '地区已更新',
  'Provide an avatar URL or select a file': '请提供头像链接或选择文件',
  'Upload failed': '上传失败',
  'Upload failed: {0}': '上传失败: {0}',
  'Shared with {0}': '已分享给 {0}',
  'Permanently delete {0}?': '永久删除 {0}？',
  'The account, all bound robots, and any cloud-stored data will be removed and <strong>cannot be recovered</strong>.':
    '该账户、所有绑定的机器人以及任何云端存储的数据将被删除且<strong>无法恢复</strong>。',
  'this account': '此账户',
  DELETE: 'DELETE',

  // ═══════════════════════════════════════════════════════════════════
  // account-page.ts — internal labels used with infoRow()
  // ═══════════════════════════════════════════════════════════════════

  // ═══════════════════════════════════════════════════════════════════
  // connection-panel.ts
  'Connect to': '连接到',
  'Connection Mode': '连接模式',
  'Robot SN': '机器人序列号',
  'Robot IP Address': '机器人 IP 地址',
  'Scan network (broadcast + per-SN sweep for known devices)': '扫描网络（广播 + 针对已知设备逐 SN 扫描）',
  'Choose Robot': '选择机器人',
  '-- Select robot --': '-- 选择机器人 --',
  'Robot IP on local network': '本地网络上的机器人 IP',
  'Scanning network...': '扫描网络中...',
  'No robots found on network': '网络上未发现机器人',
  'Found robot at {0} (SN: {1})': '在 {0} 找到机器人 (SN: {1})',
  'Found {0} robots — pick one': '找到 {0} 个机器人 — 请选择一个',
  'Selected {0} (SN: {1})': '已选择 {0} (SN: {1})',
  'Scan failed: {0}': '扫描失败: {0}',
  'Login required — open Account Manager': '需要登录 — 打开账户管理',
  'Please select a robot': '请选择一个机器人',
  'No robots bound to this account. <a href="#" id="open-acct-link">Open Account Manager</a> to bind one.': '此账户未绑定机器人。<a href="#" id="open-acct-link">打开账户管理</a>来绑定。',
  'Robot: {0}': '机器人: {0}',
  'Local Network': '本地网络',
  'Access Point (Direct)': '热点直连',
  // bt-page.ts
  // ═══════════════════════════════════════════════════════════════════
  Adapter: '适配器',
  'No Bluetooth adapters found': '未发现蓝牙适配器',
  'Connected Devices': '已连接设备',
  'No devices connected': '无设备连接',
  Scan: '扫描',
  'Scanning...': '扫描中...',
  Robot: '机器人',
  'Connected to <strong style="font-family:monospace;">{0}</strong> ({1})': '已连接到 <strong style="font-family:monospace;">{0}</strong> ({1})',
  'Loading robot info...': '加载机器人信息中...',
  'Info unavailable': '信息不可用',
  'V3 (loading…)': 'V3（加载中…）',
  'AES-128 Key (required to unlock WiFi / SN / AP MAC)': 'AES-128 密钥（解锁 WiFi / SN / AP MAC 所必需）',
  '32 hex characters': '32 个十六进制字符',
  'WiFi Configuration': 'WiFi 配置',
  STA: 'STA',
  AP: 'AP',
  SSID: 'SSID',
  Region: '地区',
  'Apply WiFi': '应用 WiFi',
  Disconnect: '断开连接',
  'SSID required': '需要 SSID',
  'Applying...': '正在应用...',
  'Sending...': '发送中...',
  'Awaiting connection...': '等待连接中...',
  'WiFi configured': 'WiFi 已配置',
  'set mode': '设置模式',
  'set SSID': '设置 SSID',
  'set password': '设置密码',
  'apply country / start AP': '应用地区 / 启动 AP',
  'Failed at: {0}': '失败于: {0}',
  Failed: '失败',
  Remote: '远程',
  'Connected: <strong>{0}</strong>': '已连接: <strong>{0}</strong>',
  'Disconnect Remote': '断开遥控器',
  'Want to use the <strong style="color:#4fc3f7;">BT remote relay</strong> on the control screen? Press the page <strong>back button</strong> — Disconnect tears down the BLE link and the relay loses its source. (See README → "BT remote relay".)':
    '想在控制界面使用<strong style="color:#4fc3f7;">蓝牙遥控器转发</strong>？请按页面<strong>返回按钮</strong>——断开连接会断开 BLE 链接，转发将失去信号源。（参见 README → "BT remote relay"。）',
  Connected: '已连接',
  Connect: '连接',
  'No devices found': '未发现设备',
  'BLE server not reachable.': 'BLE 服务器不可达。',
  'Switch failed: {0}': '切换失败: {0}',
  'Connect failed: {0}': '连接失败: {0}',
  'V1 (FFE0)': 'V1 (FFE0)',
  'V2 (NUS)': 'V2 (NUS)',
  'Protocol:': '协议:',
  'SN:': 'SN:',
  'AP MAC:': 'AP MAC:',
  'FW Ver:': '固件版本:',
  '344B RSA:': '344B RSA:',
  '344B RSA (TRUNCATED {0} ch — MTU exchange failed):': '344B RSA（截断 {0} 字符 — MTU 交换失败）:',
  'paste key': '粘贴密钥',
  '✓ ready': '✓ 就绪',
  '✓ key armed': '✓ 密钥已激活',
  '… arming key': '… 激活密钥中',
  'key not armed — try reconnect': '密钥未激活 — 尝试重新连接',
  'send failed: {0}': '发送失败: {0}',
  'key rejected: {0}': '密钥被拒绝: {0}',
  down: '离线',
  active: '活动',
  'Signal: {0} dBm': '信号: {0} dBm',

  // ═══════════════════════════════════════════════════════════════════
  // settings-page.ts
  // ═══════════════════════════════════════════════════════════════════
  Multimedia: '多媒体',
  'Speaker Volume': '扬声器音量',
  'Voice prompts and beeps (0 = mute).': '语音提示和蜂鸣声（0 = 静音）。',
  'Head Lamp': '前灯',
  'Front flashlight brightness (0 = off).': '前灯亮度（0 = 关闭）。',
  Navigation: '导航',
  'Obstacle Avoidance': '避障',
  'Enable the radar-based obstacle-avoidance assist while moving.': '启用基于雷达的移动避障辅助。',
  LiDAR: 'LiDAR',
  'Stream MID-360 point cloud data (also drives the SLAM scene).': '传输 MID-360 点云数据（同时驱动 SLAM 场景）。',
  'Other Settings': '其他设置',
  'Waist Lock': '腰部锁定',
  'Locks the waist motor (demarcate_setup_machine_type.sh 6=lock / 5=unlock).': '锁定腰部电机（demarcate_setup_machine_type.sh 6=锁定 / 5=解锁）。',
  'Remote Control': '遥控器',
  'Enable the dog\'s RF remote-control receiver and bind a controller by ID.': '启用机器狗的 RF 遥控接收器并按 ID 绑定控制器。',
  'Remote Control ID': '遥控器 ID',
  Change: '修改',
  'Internet Remote Connection': '互联网远程连接',
  'Allow the robot to connect to Unitree\'s cloud relay so it can be reached over the internet (STA-T).': '允许机器人连接到 Unitree 的云端中继，以便通过互联网访问（STA-T）。',
  'Change Remote Control ID': '修改遥控器 ID',
  'Enter Remote Control ID': '输入遥控器 ID',
  Confirm: '确认',
  Allow: '允许',
  'Please note that when the robot\'s network connection is authorized and enabled by you and the connection is successful, some very basic device information (e.g., the device ID and health status) may be uploaded to the server.':
    '请注意，当您授权并启用机器人的网络连接且连接成功后，一些非常基本的设备信息（例如设备 ID 和健康状态）可能会上传到服务器。',
  'BT and USB Remote': '蓝牙和 USB 遥控器',
  'No BT or USB remote connected.': '未连接蓝牙或 USB 遥控器。',
  'Relaying input from {0}.': '正在从 {0} 转发输入。',
  'Available: {0}. Switch on to start relaying.': '可用: {0}。打开开关以开始转发。',
  '{0} sources available. Pick one below to start relaying.': '{0} 个信号源可用。从下方选择一个以开始转发。',
  ON: '开',

  // ═══════════════════════════════════════════════════════════════════
  // status-page.ts
  // ═══════════════════════════════════════════════════════════════════
  System: '系统',
  Family: '系列',
  'IP Address': 'IP 地址',
  'Hardware Version': '硬件版本',
  'Software Version': '软件版本',
  'Package Version': '包版本',
  'Motion Mode': '运动模式',
  'Connection Type': '连接类型',
  Battery: '电池',
  Charge: '电量',
  Voltage: '电压',
  Current: '电流',
  Temperature: '温度',
  'Charge Cycles': '充电周期',
  'Pack Voltage': '电池组电压',
  'Cell Voltage': '电芯电压',
  'MOS Temp': 'MOS 温度',
  'BAT1 Temp': 'BAT1 温度',
  'RES Temp': 'RES 温度',
  'temp 2': '温度 2',
  'Motor Data': '电机数据',
  'Communication Quality': '通信质量',
  'Max Motor Temp': '最高电机温度',
  'Foot Force': '足端力',
  'IMU & Position': 'IMU 与位置',
  'Robot Mode': '机器人模式',
  'Gait Type': '步态类型',
  'IMU Temperature': 'IMU 温度',
  'Position (x, y, z)': '位置 (x, y, z)',
  'Velocity (x, y, z)': '速度 (x, y, z)',
  'Body IMU (Torso)': '躯干 IMU（身体）',
  'Crotch IMU (Pelvis)': '骨盆 IMU（胯部）',
  'Roll / Pitch / Yaw': '横滚 / 俯仰 / 偏航',
  'Waiting for LiDAR state...': '等待 LiDAR 状态...',
  Unknown: '未知',
  Good: '良好',
  Motor: '电机',
  Pos: '位置',
  Vel: '速度',
  Torque: '扭矩',
  Temp: '温度',
  Lost: '丢失',
  OK: '正常',
  'Mode {0}': '模式 {0}',
  Idle: '空闲',
  Balancing: '平衡',
  Walking: '行走',
  Running: '跑步',
  'Stair Climbing': '爬梯',
  Standing: '站立',
  Sitting: '坐下',
  Damping: '阻尼',
  'Comm Quality': '通信质量',
  'Acc Loss': '累积丢失',
  Position: '位置',
  'Casing °C': '外壳 °C',
  'Winding °C': '绕组 °C',

  // ═══════════════════════════════════════════════════════════════════
  // errors-page.ts
  // ═══════════════════════════════════════════════════════════════════
  'No active errors.': '无活动错误。',
  '{0} active': '{0} 个活动',
  'just now': '刚刚',
  '{0}s ago': '{0}秒前',
  '{0}m ago': '{0}分钟前',
  '{0}h ago': '{0}小时前',
  '{0}d ago': '{0}天前',

  // ═══════════════════════════════════════════════════════════════════
  // errors-popover.ts
  // ═══════════════════════════════════════════════════════════════════
  'Active errors': '活动错误',

  // ═══════════════════════════════════════════════════════════════════
  // services-page.ts
  // ═══════════════════════════════════════════════════════════════════
  'Waiting for service data...': '等待服务数据中...',
  '{0}/{1} running': '{0}/{1} 运行中',
  Stopped: '已停止',
  'Wait...': '等待中...',
  Stop: '停止',
  Start: '启动',
  'Protected — cannot toggle': '受保护 — 无法切换',

  // ═══════════════════════════════════════════════════════════════════
  // action-bar.ts
  // ═══════════════════════════════════════════════════════════════════
  All: '全部',
  Action: '动作',
  Add: '添加',

  // ═══════════════════════════════════════════════════════════════════
  // side-buttons.ts (SettingBar)
  // ═══════════════════════════════════════════════════════════════════
  Radar: '雷达',
  Volume: '音量',
  Light: '灯光',
  'Waist Unlocked': '腰部已解锁',
  'Waist Locked': '腰部已锁定',
  'Input Source': '输入源',
  'Connect a BLE remote or plug in a USB/wireless gamepad': '连接蓝牙遥控器或插入 USB/无线手柄',
  'Active: {0} — click to switch / disable': '活跃: {0} — 点击切换 / 禁用',
  'Input source active — click to switch': '输入源活跃 — 点击切换',
  'Click to choose remote ({0} available)': '点击选择遥控器（{0} 个可用）',
  'No remotes available': '无可用遥控器',
  STOP: '急停',

  // ═══════════════════════════════════════════════════════════════════
  // mapping-page.ts — key UI strings
  // ═══════════════════════════════════════════════════════════════════
  'New Map': '新建地图',
  'Stop & Save': '停止并保存',
  'Load Map': '加载地图',
  'Delete Map': '删除地图',
  'Import Map': '导入地图',
  'Export Map': '导出地图',
  'Localization': '定位',
  'Map Name': '地图名称',
  'Enter a name for this map': '为地图输入名称',
  'map_{0}': 'map_{0}',
  'Saved Maps': '已保存的地图',
  'No saved maps yet.': '尚无已保存的地图。',
  'Start a new map or import one above.': '开始新建地图或从上方导入一个。',
  'Mapping active — drive the robot to build the map.': '建图中 — 驾驶机器人构建地图。',
  'Stop & Save will save the current map.': '停止并保存将保存当前地图。',
  'Map loaded: {0}': '已加载地图: {0}',
  'Map deleted: {0}': '已删除地图: {0}',
  'PCD not available from robot — saved from live scene instead': '无法从机器人获取 PCD — 改为从实时场景保存',
  'Cache failed: map.pcd not received from robot and no scene data available': '缓存失败: 未从机器人接收到 map.pcd 且无场景数据可用',
  'PCD parse failed: {0}': 'PCD 解析失败: {0}',
  'Auto-generated map ID: {0}': '自动生成的地图 ID: {0}',
  'Map saved: {0}': '地图已保存: {0}',
  'Import failed: {0}': '导入失败: {0}',
  'Export failed: {0}': '导出失败: {0}',
  'No map loaded — nothing to localize against': '未加载地图 — 没有可用于定位的地图',
  'Localization started': '定位已开始',
  'Localization stopped': '定位已停止',
  'Pointcloud resolution': '点云分辨率',
  'Navigation target set': '导航目标已设置',
  'Cancel navigation': '取消导航',
  'Saving...': '保存中...',
  'Loading map...': '加载地图中...',
  'Stopping mapping...': '停止建图中...',
  'Map stop failed: {0}': '地图停止失败: {0}',
  'Map set_id failed: {0}': '地图设置 ID 失败: {0}',
  'Map save failed: {0}': '地图保存失败: {0}',
  'Map load failed: {0}': '地图加载失败: {0}',

  // ═══════════════════════════════════════════════════════════════════
  // connection-panel.ts
  // ═══════════════════════════════════════════════════════════════════
  'Connect to Robot': '连接机器人',
  'Connecting...': '连接中...',

  // ═══════════════════════════════════════════════════════════════════
  // settings-drawer.ts
  // ═══════════════════════════════════════════════════════════════════

  // ═══════════════════════════════════════════════════════════════════
  // cloud-prefs.ts
  // ═══════════════════════════════════════════════════════════════════
  'Robot Family': '机器人系列',

  // ═══════════════════════════════════════════════════════════════════
  // local-connector.ts / remote-connector.ts — user-facing error messages
  // ═══════════════════════════════════════════════════════════════════
  'data2=3 needs an AES-128 key. Open Account → device tile → "AES Key" to derive one for this SN.':
    'data2=3 需要 AES-128 密钥。打开账户 → 设备卡片 → "AES Key" 为此序列号派生密钥。',
  'AES-128 key required to decrypt con_notify': '需要 AES-128 密钥来解密 con_notify',
  'AES-128 key (prompted again, previous key failed)': 'AES-128 密钥（再次提示，之前的密钥无效）',
  'AES-128 key (prompted)': 'AES-128 密钥（已提示）',
  'AES-128 decrypt failed after retries': 'AES-128 解密在重试后仍然失败',
  'Creating WebRTC offer...': '正在创建 WebRTC offer...',
  'Exchanging SDP with robot...': '正在与机器人交换 SDP...',
  'Setting remote description...': '正在设置远程描述...',
  'Device rejected connection — another client may be connected': '设备拒绝连接 — 可能有其他客户端已连接',
  'Unitree cloud API timed out — check your internet connection': 'Unitree 云端 API 超时 — 请检查互联网连接',
  'Cannot reach Unitree cloud API — check your internet connection': '无法访问 Unitree 云端 API — 请检查互联网连接',
  'TURN server request timed out': 'TURN 服务器请求超时',
  'Cannot reach Unitree WebRTC service': '无法访问 Unitree WebRTC 服务',
  'Invalid response from WebRTC service (not JSON)': 'WebRTC 服务的响应无效（非 JSON）',
  'Request rejected by server — try again': '服务器拒绝请求 — 请重试',
  'TURN server returned empty data': 'TURN 服务器返回空数据',
  'Robot did not respond — it may be offline or unreachable': '机器人未响应 — 可能处于离线或不可达状态',

  // ═══════════════════════════════════════════════════════════════════
  // Connection modes (modes.ts)
  // ═══════════════════════════════════════════════════════════════════
  Local: '本地',

  // ═══════════════════════════════════════════════════════════════════
  // status-bar.ts
  // ═══════════════════════════════════════════════════════════════════
  'Battery: {0}%': '电池: {0}%',

  // ═══════════════════════════════════════════════════════════════════
  // cloud-prefs.ts
  // ═══════════════════════════════════════════════════════════════════
  Global: '全球',
  China: '中国',

  // ═══════════════════════════════════════════════════════════════════
  // status-page.ts — MODE_NAMES
  // ═══════════════════════════════════════════════════════════════════
  'FR Hip': 'FR 髋', 'FR Thigh': 'FR 大腿', 'FR Calf': 'FR 小腿',
  'FL Hip': 'FL 髋', 'FL Thigh': 'FL 大腿', 'FL Calf': 'FL 小腿',
  'RR Hip': 'RR 髋', 'RR Thigh': 'RR 大腿', 'RR Calf': 'RR 小腿',
  'RL Hip': 'RL 髋', 'RL Thigh': 'RL 大腿', 'RL Calf': 'RL 小腿',
  FR: 'FR', FL: 'FL', RR: 'RR', RL: 'RL',

  // ═══════════════════════════════════════════════════════════════════
  // Connection panel
  // ═══════════════════════════════════════════════════════════════════
  'Connection': '连接方式',
  'No robots found on local network': '本地网络未发现机器人',
  'Connecting to {0}...': '正在连接到 {0}...',
  'Connected to {0}': '已连接到 {0}',
  'Disconnected': '已断开连接',
  'Reconnecting...': '重新连接中...',

  // ═══════════════════════════════════════════════════════════════════
  // cloud-prefs.ts
  // ═══════════════════════════════════════════════════════════════════
  'Region:': '地区:',
  'Family:': '系列:',
  Go2: 'Go2',
  G1: 'G1',

  // ═══════════════════════════════════════════════════════════════════
  // Additional bt-page.ts strings
  // ═══════════════════════════════════════════════════════════════════
  L2: 'L2', L1: 'L1', R1: 'R1', R2: 'R2',
  Up: '上', Down: '下', Left: '左', Right: '右',
  Y: 'Y', X: 'X', B: 'B', A: 'A',
  F1: 'F1', Select: '选择', F2: 'F2',
  Protocol: '协议',
// mapping-page.ts
  'Create New': '新建地图',
  'Import .zip': '导入 .zip',
  'Create or load a map first': '请先创建或加载地图',
  'Localize the robot first': '请先定位机器人',
  Limits: '限速',
  'Plate distance (m)': '板距 (m)',
  'Disable during patrol': '巡检时禁用',
  Template: '模板',
  'Command (editable)': '指令（可编辑）',
  'mapping/start': 'mapping/start',
  'Stop Localization': '停止定位',
  Resume: '继续',
  Pause: '暂停',
  'No saved maps': '无已保存的地图',
  Load: '加载',
  Rename: '重命名',
  Export: '导出',
  Del: '删除',
  'Switch to light theme': '切换到亮色主题',
  'Switch to dark theme': '切换到暗色主题',
};
