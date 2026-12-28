# 贸伴｜从下载安装到第一次打开

这是 **电脑 Chrome 浏览器的扩展**，不是独立 App。请在 Windows 或 Mac 上操作，手机和 WhatsApp 桌面客户端不适用。

1. **打开 Google Chrome（谷歌浏览器）**。Windows 点「开始」搜索 Chrome；Mac 按 ⌘ 空格，输入 Google Chrome 并回车。
2. **[点击下载最新版 trade-companion.zip](https://github.com/Creeper998/trade-companion/releases/latest/download/trade-companion.zip)**。下载后点 Chrome 右上角的下载箭头，再点文件夹图标。不要下载 GitHub 的 Source code。
3. **解压 ZIP**。Windows 右键文件 →「全部提取」→「提取」；Mac 双击 ZIP。解压后可以看到「先看这里-安装说明.html」和 **trade-companion** 文件夹。将该文件夹放到一个以后不会删除的位置（例如「文稿」）。里面应该直接看到 **manifest.json**。
4. **打开扩展管理页**。在 Chrome 新建一个标签页，把 <code>chrome://extensions/</code> 复制到顶部网址栏，按回车。也可以点右上角「⋮」→「扩展程序」→「管理扩展程序」。
5. **装入插件**。打开右上角「开发者模式」→ 点击左上角「加载已解压的扩展程序」（Load unpacked）→ 选中上一步存好的 **trade-companion 文件夹** → 点「选择文件夹」或「打开」。**不是选 ZIP、说明文件或 manifest.json 本身。** 看到「贸伴」卡片且开关已打开，才表示安装成功。
6. **打开贸伴**。在同一个 Chrome 中打开 [WhatsApp 网页版](https://web.whatsapp.com/)，已打开就刷新。首次登录可在手机 WhatsApp「已关联设备」→「关联设备」扫码。选一个聊天，点击聊天顶部 **「✦ 贸伴」**，会弹出可拖动的贸伴窗口。点联系人姓名打开的是 WhatsApp 自带的联系人资料。
7. **试一次翻译**。在「回复助手」展开「翻译设置」，选择客户语言 →「准备翻译」，再点上方「翻译对话」。要回复时，写中文 →「预览译文」→ 核对后点「填入 WhatsApp」，再手动发送。本地翻译不需要 API Key，首次可能需要下载语言包。

**安装失败？** 提示找不到清单时，通常是多选了一层目录。打开所选目录，确认能直接看到 manifest.json。没有「开发者模式」时，检查是否在用受单位管理的浏览器。

**已装旧版？** 在「贸伴 → 设置」导出备份，关闭多余的旧版。用新包内的文件覆盖原插件目录，保持路径不变。在 Chrome 扩展管理页点贸伴卡片的「重新加载」↻，再刷新 WhatsApp 网页。不要先卸载。各设备的客户资料不会自动同步，安装包不含账号或 API Key。
