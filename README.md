# 华为 AGC 移动端布局

用于华为 HarmonyOS 开发者中心的用户脚本，让窄屏上的导航、表格和图表更容易查看和操作。脚本在宽度不超过 760 px 时启用适配，以触屏等粗指针为主要输入的设备，适配宽度上限为 950 px。

**隐私说明　脚本仅在浏览器本地调整页面布局，不收集、不上传用户数据。它通过页面已有的标题、按钮文字和表格内容识别需要适配的区域，只申请了添加样式的权限（`GM_addStyle`）。加载更多应用、保存草稿和提交审核等操作仍由华为 AGC 处理。**

## 安装

1. 安装支持用户脚本的浏览器，例如 [Aira 浏览器](https://appgallery.huawei.com/app/detail?id=com.aira.browser&channelId=SHARE&source=appshare)。也可以在现有浏览器中安装油猴（Tampermonkey）插件。

   **注：目前仅测试过 Aira 浏览器和安装了油猴插件的浏览器。其他浏览器即使能安装用户脚本，也可能存在兼容性问题。**

2. 用浏览器打开以下任一安装源，在脚本管理器中确认安装或更新。

   - [GitHub 源](https://raw.githubusercontent.com/Tlntin/agc-mobile-layout/refs/heads/main/agc-mobile-layout.user.js)
   - [GitHub 国内镜像源](https://v4.gh-proxy.org/https://github.com/Tlntin/agc-mobile-layout/blob/main/agc-mobile-layout.user.js)
   - [GitCode 镜像源](https://raw.gitcode.com/Tlntin/agc-mobile-layout/raw/main/agc-mobile-layout.user.js)

   如果浏览器直接显示源码，从 [脚本文件](./agc-mobile-layout.user.js) 复制完整内容到脚本管理器，保存并启用。
3. 打开 [HarmonyOS 开发者中心](https://developer.huawei.com/consumer/cn/hdc-console)，刷新页面。也可以用桌面浏览器的设备模拟模式预览窄屏布局。

## 适配前后对比

### 开发者总览

侧栏收进顶部导航按钮，应用卡片直接显示版本状态。

| 适配前 | 适配后 |
| --- | --- |
| <img src="img/before/001.jpg" alt="适配前，侧栏挤占开发者总览的应用列表" width="280"> | <img src="img/after/001.jpg" alt="适配后，开发者导航收进按钮，应用列表改为卡片" width="280"> |

### 应用基础信息

字段名和内容上下排列，应用名称、支持设备等信息更容易查看。

| 适配前 | 适配后 |
| --- | --- |
| <img src="img/before/002.jpg" alt="适配前，基础信息字段挤在屏幕右侧" width="280"> | <img src="img/after/002.jpg" alt="适配后，基础信息字段按窄屏纵向排列" width="280"> |

### 测试版本列表

表格改为卡片，每张卡片集中显示测试状态、阶段和操作入口。

| 适配前 | 适配后 |
| --- | --- |
| <img src="img/before/003.jpg" alt="适配前，测试版本表格的内容被裁切" width="280"> | <img src="img/after/003.jpg" alt="适配后，测试版本卡片展示状态、阶段和操作" width="280"> |

### 版本提交页

从 0.14.0 起，“保存草稿”“智能预检”和“提交审核”固定在页面底部，填写表单时不用滚回顶部。底栏只显示 AGC 当前提供的按钮，保留原有的禁用提示、校验和确认流程。“删除”“撤销审核”等其他操作仍在标题区。

长文案在窄屏上可以分两排显示。页面可用高度不足 320 px 时，所有按钮都留在标题区。

备案信息中的“校验证件号”按钮和验证提示显示在证件号下方。选择“指定时间”上架时，日期和时间显示在选项下方，对应的 UTC 时间另起一行。

隐私标签的汇总页和各业务场景页签按卡片展示数据。当前页签的记录全部展开，数据说明自动换行，随页面一起滚动。可编辑的业务场景保留“添加”和“删除”操作。

“新版本特性”编辑框占满可用宽度，字数、场景化模板和“从上个版本复制”显示在下方。联系方式输入框随屏幕宽度调整，区号和字数提示都能看全。

隐私政策和用户协议的“协议服务”链接显示在各自的选择框下方。发布国家或地区时，点按区域名称即可在下方查看该区域的全部国家或地区，列表随页面一起滚动。签约主体和对应色标单独列在下方。

| 适配前 | 适配后 |
| --- | --- |
| <img src="img/before/004.jpg" alt="适配前，版本提交提示被挤成窄列" width="280"> | <img src="img/after/004.jpg" alt="适配后，版本提交提示、操作按钮和发布步骤按窄屏排列" width="280"> |

### 商店截图管理

设备和素材页签可换行，竖版截图双列预览，横版截图单列显示。

| 适配前 | 适配后 |
| --- | --- |
| <img src="img/before/005.jpg" alt="适配前，素材管理区被挤在屏幕右侧" width="280"> | <img src="img/after/005.jpg" alt="适配后，设备和素材页签按窄屏排列，竖版截图双列预览" width="280"> |

## 支持的页面

| 页面 | 窄屏适配 |
| --- | --- |
| 顶部导航、开发者总览、应用导航 | 侧栏按钮与管理入口下拉菜单并排，开发者总览的应用卡片随页面滚动，后续应用自动加载 |
| 应用管理 → 基础信息 | 适配页签和字段布局，SDK 配置、证书指纹、OAuth 凭据和回调地址支持窄屏换行 |
| 应用管理 → 版本信息 | “保存草稿”“智能预检”和“提交审核”吸底显示，发布步骤、审核意见和软件包信息按窄屏排列 |
| 测试版本、测试用户、软件包管理 | 表格改为卡片，保留原有筛选、复选框和操作 |
| 收益结算、退款管理 | 整理日期和搜索控件，收起的结算单显示月份、金额、业务类型和状态 |
| 数据总览 | 图表改为单列排列，随可用宽度调整大小 |
| 协议服务、应用信息 | 协议列表改为可展开卡片，应用信息表单适配窄屏 |
| 应用信息、版本信息的素材管理 | 设备和素材页签可在窄屏换行，竖图双列，横图单列 |

脚本只在元数据声明的华为开发者中心地址运行。这是一个独立项目，与华为官方无隶属关系。

## 反馈

欢迎在 Issues 中说明出现问题的页面、浏览器、设备或视口宽度，以及复现步骤。附图时请遮盖应用 ID、账号和结算金额等信息。

## 本地检查

脚本无需构建或安装依赖。可用 Node.js 检查 JavaScript 语法。

```sh
node --check agc-mobile-layout.user.js
```

## 你可能感兴趣的其它 App

这三款 App 均有 HarmonyOS 版。点击图标可打开华为应用市场。

| 应用 | 一句话介绍 | 官网 | 下载 |
| :---: | --- | :---: | :---: |
| <a href="https://appgallery.huawei.com/app/detail?id=com.tlntin.sonawave&amp;channelId=SHARE&amp;source=appshare"><img src="img/apps/sonawave.png" width="48" alt="在华为应用市场查看听澜盒"></a><br>**听澜盒** | 多音源音乐播放器，支持鸿蒙、安卓、Windows、macOS 和 Linux，可连接 Navidrome、Emby、Jellyfin 等音乐库，也能播放本地音乐。 | [官网](https://music.http5.cn/) | [下载](https://music.http5.cn/#download) |
| <a href="https://appgallery.huawei.com/app/detail?id=com.tlntin.frp&amp;channelId=SHARE&amp;source=appshare"><img src="img/apps/frp.png" width="48" alt="在华为应用市场查看 frp 助手"></a><br>**frp 助手** | 鸿蒙版 frp 内网穿透工具，支持导入多套配置、一键启停和查看实时日志，配置和日志保存在本机。 | [官网](https://frp.http5.cn/) | [下载](https://appgallery.huawei.com/app/detail?id=com.tlntin.frp&channelId=SHARE&source=appshare) |
| <a href="https://appgallery.huawei.com/app/detail?id=com.tlntin.homecloudbox&amp;channelId=SHARE&amp;source=appshare"><img src="img/apps/home-cloud-box.png" width="48" alt="在华为应用市场查看栖云盒"></a><br>**栖云盒** | 鸿蒙端的 Home Assistant 管理应用，可在手机上查看和控制智能家居设备。 | [官网](https://box.http5.cn/) | [下载](https://appgallery.huawei.com/app/detail?id=com.tlntin.homecloudbox&channelId=SHARE&source=appshare) |

## 支持项目

如果这个脚本帮你在手机上少横滑几次，欢迎点颗 ⭐ 支持一下。[GitHub 仓库](https://github.com/Tlntin/agc-mobile-layout)

<a href="https://www.star-history.com/?type=date&amp;repos=Tlntin%2Fagc-mobile-layout">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=Tlntin/agc-mobile-layout&amp;type=Date&amp;theme=dark">
    <img src="https://api.star-history.com/svg?repos=Tlntin/agc-mobile-layout&amp;type=Date" alt="华为 AGC 移动端布局的 GitHub 星标趋势图">
  </picture>
</a>
