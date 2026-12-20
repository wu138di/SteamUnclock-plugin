/*
 * 「我的游戏+」主题插件（SteamUnlock）
 * 上游：https://github.com/wu138di/SteamUnclock-plugin (v3.14.1)
 * 由上游 main.js 合并 Reina 侧栏 / 软件菜单 / 主题样式构建；不改主程序源码。
 */
const REINA_THEME_CSS = "/*\n * ============================================================================\n * SteamUnlock · 「我的游戏+」/ Reina 主题\n * ----------------------------------------------------------------------------\n * 取自「我的游戏+」插件（game-library-plus-reina）的视觉语言：\n *   页面底色 #f5f8fb · 白色卡片 #fff · 边框 #dfe7ef · 主色 #1670c8 / #166dc4\n *   正文 #18283c · 次级文字 #64778a · 16–19px 大圆角 · 柔和蓝调阴影\n *\n * 引入方式（index.html，放在所有页面样式之后）：\n *   <link rel=\"stylesheet\" href=\"css/theme-reina.css\" />\n *\n * 约定：\n *   1. 本文件所有规则都限定在 :root[data-theme='light'] 下，不修改 tokens.css，\n *      不会影响 data-theme=\"light\" / \"dark\" 的现有观感。\n *   2. Reina 是浅色主题（color-scheme: light）；深色主题仍是独立的 \"dark\"。\n *   3. 不覆盖 .content / .page / .page-body / .page-header 的尺寸与布局，\n *      因此「我的游戏+」路由（/game-plus）在 game-plus.js 中注入的\n *      满宽 / 满高 / 隐藏页头规则保持原样生效。\n *   4. 仅当原始样式里存在硬编码色值、阴影、圆角，或在 light/dark 下有专属\n *      选择器（.theme-toggle、.navview::before、.app-store-img-*、\n *      .activate-submit、.page-hero::after 等）时，才做显式覆盖。\n * ============================================================================\n */\n\n/* ==========================================================================\n * 1. 设计令牌（:root[data-theme='light']）\n * ========================================================================== */\n:root[data-theme='light'] {\n  color-scheme: light;\n\n  /* Reina 私有色板，供本文件后续覆盖规则复用 */\n  --reina-bg: #f5f8fb;\n  --reina-surface: #ffffff;\n  --reina-line: #dfe7ef;\n  --reina-line-strong: #cfdbe8;\n  --reina-blue: #1670c8;\n  --reina-blue-strong: #166dc4;\n  --reina-blue-deep: #125eb4;\n  --reina-blue-soft: #e8f1fc;\n  --reina-ink: #18283c;\n  --reina-muted: #64778a;\n  --reina-faint: #8596a8;\n\n  /* -- Shape：插件的大圆角语言 -------------------------------------- */\n  --radius-sm: 10px;   /* 按钮、输入框、导航项、分段控件、小标签 */\n  --radius-md: 14px;   /* 通用卡片、悬浮面板、下拉 */\n  --radius-lg: 18px;   /* 主卡片、英雄区、设置分组、弹窗 */\n  --radius-pill: 999px;\n\n  /* -- Accent --------------------------------------------------------- */\n  --accent: #1670c8;\n  --accent-hover: #125fb4;\n  --accent-pressed: #0e55a3;\n  --on-accent: #ffffff;\n  --accent-subtle-bg: rgba(22, 112, 200, 0.08);\n  --accent-subtle-hover: rgba(22, 112, 200, 0.14);\n\n  /* -- Surfaces -------------------------------------------------------- */\n  /* 注意：--bg-base 必须与 Python 侧 window.py 的窗口底色 #F5F8FB 完全一致，\n   * 否则启动首帧会闪一下。 */\n  --bg-base: #f5f8fb;\n  --mica-tint-a: rgba(22, 112, 200, 0.05);\n  --mica-tint-b: rgba(120, 168, 220, 0.07);\n  --bg-layer: #ffffff;\n  --card-bg: #ffffff;\n  --card-bg-hover: #ffffff;\n  --card-stroke: #dfe7ef;\n  --card-stroke-strong: #cfdbe8;\n  --card-sheen: none;\n  --card-highlight: #ffffff;\n  --card-shadow: 0 1px 2px rgba(40, 68, 103, 0.05),\n    0 8px 22px -14px rgba(34, 78, 132, 0.18);\n  --card-shadow-hover: 0 4px 12px rgba(40, 68, 103, 0.08),\n    0 18px 38px -18px rgba(34, 78, 132, 0.26);\n  --flyout-bg: #ffffff;\n  --flyout-shadow: 0 18px 44px -18px rgba(24, 40, 60, 0.24),\n    0 4px 12px rgba(24, 40, 60, 0.08);\n  --overlay-backdrop: rgba(24, 40, 60, 0.34);\n\n  /* -- Title bar ------------------------------------------------------- */\n  --titlebar-sheen-a: rgba(255, 255, 255, 0.94);\n  --titlebar-sheen-b: rgba(248, 251, 254, 0.86);\n  --titlebar-highlight: rgba(255, 255, 255, 0.92);\n  --titlebar-hairline: #dfe7ef;\n  --titlebar-shadow: 0 10px 24px -22px rgba(24, 40, 60, 0.42);\n\n  /* -- Text ------------------------------------------------------------ */\n  --text-primary: #18283c;\n  --text-secondary: #64778a;\n  --text-tertiary: #8596a8;\n  --text-disabled: #a9b7c5;\n\n  /* -- Controls -------------------------------------------------------- */\n  --control-fill: #ffffff;\n  --control-fill-hover: #f2f7fd;\n  --control-fill-pressed: #e9f2fb;\n  --control-stroke: #d5e1ee;\n  --control-stroke-strong: #c4d4e4;\n  --subtle-hover: #eef4fb;\n  --subtle-pressed: #e3eef9;\n\n  /* -- Card secondary tools（锁定 / 仅DLC） --------------------------- */\n  --card-tool-divider: rgba(22, 112, 200, 0.16);\n  --card-tool-fill: rgba(22, 112, 200, 0.08);\n  --card-tool-stroke: rgba(22, 112, 200, 0.18);\n  --card-tool-stroke-hover: rgba(22, 112, 200, 0.32);\n  --card-tool-icon: color-mix(in srgb, var(--accent) 78%, var(--text-primary));\n  --card-tool-hover-fill: rgba(22, 112, 200, 0.16);\n  --card-tool-hover-icon: var(--accent);\n\n  --focus-outer: #1670c8;\n  --focus-inner: #ffffff;\n\n  /* -- Status（向插件的绿 / 琥珀 / 砖红靠拢） ------------------------ */\n  --info: #1670c8;\n  --success: #117a52;\n  --warning: #9a6412;\n  --critical: #b83a2e;\n  --info-bg: rgba(22, 112, 200, 0.08);\n  --success-bg: rgba(17, 122, 82, 0.09);\n  --warning-bg: rgba(154, 100, 18, 0.1);\n  --critical-bg: rgba(184, 58, 46, 0.09);\n\n  /* -- Title bar controls --------------------------------------------- */\n  --caption-hover: rgba(22, 112, 200, 0.08);\n  --caption-pressed: rgba(22, 112, 200, 0.14);\n  --caption-close-hover: #c42b1c;\n  --caption-close-pressed: #b02819;\n\n  /* -- Scrollbar ------------------------------------------------------- */\n  --scrollbar-thumb: rgba(100, 119, 138, 0.32);\n  --scrollbar-thumb-hover: rgba(100, 119, 138, 0.5);\n  --scrollbar-track: transparent;\n}\n\n/* ==========================================================================\n * 2. 外壳：标题栏 / 主题按钮 / 侧栏 / 导航\n * ========================================================================== */\n\n/* 标题栏：白底 + #dfe7ef 发丝线；底色仍走半透明白，自定义背景时能透出壁纸。 */\n:root[data-theme='light'] .titlebar::after {\n  opacity: 0.32;\n}\n\n:root[data-theme='light'] .brand-name {\n  color: var(--reina-ink);\n  font-weight: 650;\n  letter-spacing: 0.01em;\n}\n\n:root[data-theme='light'] .titlebar-divider {\n  background: var(--reina-line);\n  opacity: 1;\n}\n\n/* 标题栏主题按钮：浅色→深色→我的游戏+→浅色；reina 下显示太阳，下一步回浅色。 */\n:root[data-theme='light'] .theme-toggle {\n  border-radius: 10px;\n  color: #36506b;\n}\n\n:root[data-theme='light'] .theme-toggle:hover {\n  background: #eef4fb;\n  color: var(--reina-blue);\n}\n\n:root[data-theme='light'] .theme-toggle:active {\n  background: #e3eef9;\n}\n\n:root[data-theme='light'] .theme-toggle .icon-sun {\n  opacity: 1;\n  transform: rotate(0deg) scale(1);\n}\n\n:root[data-theme='light'] .theme-toggle .icon-moon {\n  opacity: 0;\n  transform: rotate(90deg) scale(0.4);\n}\n\n/* 侧栏：白底、右侧 1px #dfe7ef 分隔线、极浅的右投影（替换 dark 专属规则）。 */\n:root[data-theme='light'] .navview::after {\n  width: 1px;\n  background: var(--reina-line);\n}\n\n:root[data-theme='light'] .navview::before {\n  right: -8px;\n  width: 8px;\n  background: linear-gradient(90deg, rgba(34, 78, 132, 0.07), transparent);\n}\n\n/* 侧栏条目：11px 圆角、蓝灰文字、选中时浅蓝胶囊 + 蓝字。 */\n:root[data-theme='light'] .nav-item,\n:root[data-theme='light'] .nav-action {\n  height: 42px;\n  border-radius: 11px;\n  color: #2b4259;\n  font-weight: 500;\n}\n\n:root[data-theme='light'] .nav-item .icon,\n:root[data-theme='light'] .nav-action .icon {\n  color: #5b7188;\n}\n\n:root[data-theme='light'] .nav-item:not([aria-current='page']):hover,\n:root[data-theme='light'] .nav-action:hover {\n  background: #eef4fb;\n  color: #1c3a58;\n}\n\n:root[data-theme='light'] .nav-item[aria-current='page'] {\n  color: var(--reina-blue-deep);\n}\n\n:root[data-theme='light'] .nav-item[aria-current='page'] .icon {\n  color: var(--reina-blue);\n}\n\n:root[data-theme='light'] .nav-item[aria-current='page'] .nav-item-label {\n  font-weight: 650;\n}\n\n:root[data-theme='light'] .nav-selection {\n  border-radius: 11px;\n  background: var(--reina-blue-soft);\n}\n\n:root[data-theme='light'] .nav-selection::before {\n  width: 3px;\n  height: 18px;\n  background: var(--reina-blue);\n  opacity: 1;\n}\n\n/* 侧栏图标：「我的游戏+」头像做成圆形小头像，去掉插件图标默认的灰色方块底；\n * 插件自定义页面（.nav-item-plugin）的图标同样去掉方块底色。 */\n:root[data-theme='light'] .nav-item .nav-item-img {\n  background: transparent;\n  border-radius: 7px;\n  object-fit: cover;\n}\n\n:root[data-theme='light'] .nav-item[data-route='/game-plus'] .nav-item-img {\n  width: 20px;\n  height: 20px;\n  border-radius: 50%;\n  background: transparent;\n  box-shadow: 0 0 0 1px rgba(22, 112, 200, 0.2), 0 1px 3px rgba(24, 40, 60, 0.16);\n}\n\n:root[data-theme='light'] .nav-item-plugin .nav-item-img {\n  background: transparent;\n  border-radius: 7px;\n  object-fit: cover;\n}\n\n@media (max-width: 940px) {\n  :root[data-theme='light'] .nav-item,\n  :root[data-theme='light'] .nav-action {\n    height: 40px;\n  }\n\n  :root[data-theme='light'] .nav-item[data-route='/game-plus'] .nav-item-img {\n    width: 18px;\n    height: 18px;\n  }\n}\n\n/* 标题栏许可证徽标：只改底色，保留 timed / permanent / expired 各自的彩色描边 */\n:root[data-theme='light'] .navview-license {\n  background: var(--card-bg);\n}\n\n/* ==========================================================================\n * 3. 通用组件（令牌未覆盖或需要 Reina 手感的局部）\n * ========================================================================== */\n\n/* 页面标题与说明 */\n:root[data-theme='light'] .page-title {\n  font-weight: 650;\n  letter-spacing: -0.015em;\n}\n\n:root[data-theme='light'] .page-description {\n  color: var(--reina-muted);\n}\n\n:root[data-theme='light'] .section-title {\n  font-weight: 650;\n}\n\n/* 卡片：16px 圆角；settings-card 是透明容器，保持无边框 */\n:root[data-theme='light'] .card:not(.settings-card) {\n  border-radius: 16px;\n}\n\n/* 主按钮：蓝色实心 + 柔和蓝投影（.btn / .textbox / 分段控件本身已由令牌驱动） */\n:root[data-theme='light'] .btn-accent {\n  box-shadow: 0 2px 8px -2px rgba(22, 112, 200, 0.32);\n}\n\n/* 输入框聚焦：插件式蓝色描边 + 柔和光环；排除搜索框与激活码输入框\n * （它们由外层 .search-field / .activate-field 负责聚焦样式）。 */\n:root[data-theme='light'] .textbox:not(.search-input):not(.activate-input):focus,\n:root[data-theme='light'] .textbox:not(.search-input):not(.activate-input):focus-visible {\n  border-color: #6ca3de;\n  background: #ffffff;\n  box-shadow: 0 0 0 3px rgba(33, 117, 204, 0.12);\n  outline: none;\n}\n\n/* 开关：灰蓝轨道 + 白色圆钮，选中为 Reina 蓝 */\n:root[data-theme='light'] .toggle-track {\n  border-color: #cfdbe8;\n  background: #e4ebf3;\n}\n\n:root[data-theme='light'] .toggle-knob {\n  background: #ffffff;\n  box-shadow: 0 1px 3px rgba(24, 40, 60, 0.28);\n}\n\n:root[data-theme='light'] .toggle input:checked + .toggle-track {\n  border-color: var(--accent);\n  background: var(--accent);\n}\n\n:root[data-theme='light'] .toggle input:checked + .toggle-track .toggle-knob {\n  background: #ffffff;\n  box-shadow: 0 1px 3px rgba(8, 40, 78, 0.3);\n}\n\n/* 复选框 / 单选：避免 10px 的 --radius-sm 把小方框变成圆形 */\n:root[data-theme='light'] .checkbox-box {\n  border-color: #c4d4e4;\n  border-radius: 6px;\n  background: #ffffff;\n}\n\n:root[data-theme='light'] .radio-dot {\n  border-color: #c4d4e4;\n  background: #ffffff;\n}\n\n/* 滑块：白芯 + 蓝环 + 柔光 */\n:root[data-theme='light'] .slider::-webkit-slider-thumb {\n  background: #ffffff;\n  box-shadow: 0 2px 6px rgba(22, 112, 200, 0.28);\n}\n\n/* 进度条：蓝色渐变填充 */\n:root[data-theme='light'] .progress-bar {\n  background: #e6eef7;\n}\n\n:root[data-theme='light'] .progress-value {\n  background: linear-gradient(90deg, #1670c8, #3b93e6);\n}\n\n/* 信息条：12px 圆角 */\n:root[data-theme='light'] .infobar {\n  border-radius: 12px;\n  border-color: var(--reina-line);\n}\n\n/* 分段控件：灰蓝底槽 + 白色选中块 + 蓝字（设置页主题/语言/同步方式共用） */\n:root[data-theme='light'] .segmented {\n  border-color: var(--reina-line);\n  border-radius: 12px;\n  background: #eef3f9;\n}\n\n:root[data-theme='light'] .segmented-item {\n  border-radius: 9px;\n  color: #5a7089;\n  font-weight: 600;\n}\n\n:root[data-theme='light'] .segmented-item:hover {\n  background: rgba(255, 255, 255, 0.65);\n  color: #244a70;\n}\n\n:root[data-theme='light'] .segmented-item[aria-pressed='true'] {\n  background: #ffffff;\n  color: var(--accent);\n  font-weight: 650;\n  box-shadow: 0 1px 4px rgba(29, 60, 101, 0.14),\n    0 0 0 1px rgba(22, 112, 200, 0.14);\n}\n\n/* 弹窗：18px 圆角 + 白底 + 蓝调柔影；确认/成就/分组弹窗的硬编码暗影一并覆盖 */\n:root[data-theme='light'] .dialog {\n  border-radius: 18px;\n}\n\n:root[data-theme='light'] .dialog-confirm {\n  border-color: var(--reina-line);\n  border-radius: 18px;\n  background: var(--flyout-bg);\n  box-shadow: 0 22px 56px -20px rgba(24, 40, 60, 0.3),\n    0 4px 14px rgba(24, 40, 60, 0.08);\n}\n\n:root[data-theme='light'] .dialog-confirm.is-danger .dialog-actions .btn-danger {\n  border-color: #b83a2e;\n  background: #b83a2e;\n  color: #ffffff;\n  box-shadow: 0 8px 20px rgba(184, 58, 46, 0.22);\n}\n\n:root[data-theme='light'] .dialog-confirm.is-danger .dialog-actions .btn-danger:hover {\n  background: #a33328;\n}\n\n/* Toast：白底、14px 圆角、蓝调柔影 */\n:root[data-theme='light'] .toast {\n  border-radius: 14px;\n  background: linear-gradient(\n      105deg,\n      color-mix(in srgb, var(--toast-accent) 6%, transparent),\n      transparent 52%\n    ),\n    var(--flyout-bg);\n  box-shadow: 0 14px 34px -16px rgba(24, 40, 60, 0.28),\n    0 3px 10px rgba(24, 40, 60, 0.08);\n}\n\n/* ==========================================================================\n * 4. 主页（/overview）：英雄卡 + 搜索 + 应用卡片 + 分页\n * ========================================================================== */\n\n/* 英雄区：白卡片、#dfe7ef 边框、淡蓝右上角光晕；弱化点阵与极光 */\n:root[data-theme='light'] .page-hero {\n  border-color: var(--reina-line);\n  border-radius: 18px;\n  box-shadow: var(--card-shadow);\n}\n\n:root[data-theme='light'] body:not(.has-custom-bg) .page-hero {\n  background-color: var(--card-bg);\n  background-image: radial-gradient(\n      120% 170% at 100% 0%,\n      rgba(22, 112, 200, 0.06),\n      transparent 62%\n    ),\n    linear-gradient(150deg, rgba(24, 40, 60, 0.018), transparent 58%);\n}\n\n:root[data-theme='light'] .page-hero::after {\n  opacity: 0.06;\n}\n\n:root[data-theme='light'] .page-hero::before {\n  opacity: 0.1;\n}\n\n/* 英雄区海报：替换硬编码的黑色深投影 */\n:root[data-theme='light'] .hero-preview-cover {\n  border-radius: 14px;\n  box-shadow: inset 0 0 0 1px var(--reina-line),\n    0 10px 24px -16px rgba(34, 78, 132, 0.32),\n    0 2px 8px rgba(34, 78, 132, 0.1);\n}\n\n/* 悬浮预览条：白底、#dfe7ef 边框、柔和蓝影（替换硬编码黑投影） */\n:root[data-theme='light'] .apps-preview-dock {\n  border-color: var(--reina-line);\n  box-shadow: 0 12px 28px -16px rgba(24, 40, 60, 0.24),\n    0 3px 10px rgba(24, 40, 60, 0.06);\n}\n\n/* 搜索框：白底胶囊 + #d5e1ee 描边，聚焦蓝边 + 3px 柔光环 */\n:root[data-theme='light'] .search-field {\n  border-color: var(--control-stroke);\n  background: #ffffff;\n  box-shadow: inset 0 1px 0 #ffffff;\n  backdrop-filter: none;\n  -webkit-backdrop-filter: none;\n}\n\n/* 注意：不覆盖 .search-field 的高度/内边距——首页的 .apps-toolbar-section\n * 把搜索框压到 32px，通用 44px 只用于其它位置，交给原样式按上下文决定。 */\n\n:root[data-theme='light'] .search-field:focus-within {\n  border-color: #6ca3de;\n  background: #ffffff;\n  box-shadow: 0 0 0 3px rgba(33, 117, 204, 0.12);\n}\n\n:root[data-theme='light'] .search-field > .icon {\n  color: #6b87a3;\n}\n\n/* 应用类型色：保留类型区分，但整体换成 Reina 的冷蓝调，去掉紫色 #b57cff */\n:root[data-theme='light'] .app-card[data-kind='game'] {\n  --card-accent: #1670c8;\n}\n\n:root[data-theme='light'] .app-card[data-kind='dlc'] {\n  --card-accent: #4f7fd6;\n}\n\n:root[data-theme='light'] .app-card[data-kind='demo'] {\n  --card-accent: #c98318;\n}\n\n:root[data-theme='light'] .app-card[data-kind='software'] {\n  --card-accent: #1b8a6a;\n}\n\n:root[data-theme='light'] .app-card[data-kind='video'] {\n  --card-accent: #c25a86;\n}\n\n:root[data-theme='light'] .app-card[data-kind='music'] {\n  --card-accent: #1b87aa;\n}\n\n:root[data-theme='light'] .app-card[data-kind='mod'] {\n  --card-accent: #5d7088;\n}\n\n:root[data-theme='light'] .app-card::before {\n  background: linear-gradient(\n    135deg,\n    color-mix(in srgb, var(--card-accent) 92%, transparent),\n    color-mix(in srgb, #4f9be0 70%, transparent) 62%,\n    color-mix(in srgb, #7fb6ec 88%, transparent)\n  );\n}\n\n/* 封面类型角标：与上面的类型色一致 */\n:root[data-theme='light'] .app-type {\n  border-color: rgba(10, 40, 76, 0.16);\n  background: var(--accent);\n  color: #ffffff;\n}\n\n:root[data-theme='light'] .app-type[data-kind='game'] {\n  background: #1670c8;\n}\n\n:root[data-theme='light'] .app-type[data-kind='dlc'] {\n  background: #4f7fd6;\n}\n\n:root[data-theme='light'] .app-type[data-kind='demo'] {\n  background: #c98318;\n}\n\n:root[data-theme='light'] .app-type[data-kind='software'] {\n  background: #1b8a6a;\n}\n\n:root[data-theme='light'] .app-type[data-kind='video'] {\n  background: #c25a86;\n}\n\n:root[data-theme='light'] .app-type[data-kind='music'] {\n  background: #1b87aa;\n}\n\n:root[data-theme='light'] .app-type[data-kind='mod'] {\n  background: #5d7088;\n}\n\n/* 封面 AppID 角标：深海军蓝玻璃 + Reina 蓝悬停/复制态 */\n:root[data-theme='light'] .app-appid {\n  border-color: rgba(255, 255, 255, 0.2);\n  border-radius: 7px;\n  background: rgba(18, 38, 62, 0.72);\n}\n\n:root[data-theme='light'] .app-appid:hover {\n  border-color: rgba(255, 255, 255, 0.28);\n  background: var(--reina-blue);\n}\n\n:root[data-theme='light'] .app-appid.is-copied {\n  border-color: rgba(255, 255, 255, 0.28);\n  background: #14805a;\n  color: #ffffff;\n}\n\n:root[data-theme='light'] .app-appid.is-copy-error {\n  border-color: rgba(255, 255, 255, 0.28);\n  background: #b83a2e;\n  color: #ffffff;\n}\n\n/* 首页/游戏页吸底分页条：替换硬编码黑投影，边框统一到 #dfe7ef */\n:root[data-theme='light'] .page[data-route='/overview'] .pager,\n:root[data-theme='light'] .page[data-route='/games'] .pager {\n  border-color: var(--reina-line);\n  box-shadow: 0 12px 30px -16px rgba(24, 40, 60, 0.22),\n    0 2px 8px rgba(24, 40, 60, 0.06);\n}\n\n/* Steam / SteamDB 图标：Reina 是浅色主题，始终显示深色版图标（补齐 dark 专属规则） */\n:root[data-theme='light'] .app-store-img-light,\n:root[data-theme='light'] .app-steamdb-img-light {\n  display: block;\n}\n\n:root[data-theme='light'] .app-store-img-dark,\n:root[data-theme='light'] .app-steamdb-img-dark {\n  display: none;\n}\n\n/* ==========================================================================\n * 5. 游戏页（/games）：精选条 + 搜索 + 筛选胶囊 + 海报卡\n * ========================================================================== */\n\n:root[data-theme='light'] .games-head-title {\n  font-weight: 650;\n}\n\n/* 精选游戏条：白卡片 + #dfe7ef 边框 + 18px 圆角 */\n:root[data-theme='light'] .games-spot {\n  border-color: var(--reina-line);\n  border-radius: 18px;\n  box-shadow: var(--card-shadow);\n}\n\n:root[data-theme='light'] .games-spot-launch {\n  border-radius: 10px;\n  box-shadow: 0 2px 8px -2px rgba(22, 112, 200, 0.4);\n}\n\n/* 工具栏搜索与刷新：10px 圆角、白底、#d5e1ee 描边 */\n:root[data-theme='light'] .games-toolbar .games-search {\n  border-color: var(--control-stroke);\n  border-radius: 10px;\n  background: #ffffff;\n}\n\n:root[data-theme='light'] .games-toolbar .games-search:focus-within {\n  border-color: #6ca3de;\n  box-shadow: 0 0 0 3px rgba(33, 117, 204, 0.12);\n}\n\n:root[data-theme='light'] .games-toolbar .games-refresh {\n  border-color: var(--control-stroke);\n  border-radius: 10px;\n  background: #ffffff;\n}\n\n/* 筛选胶囊：选中态更接近插件的浅蓝底 + 蓝字 */\n:root[data-theme='light'] .games-filter {\n  border-radius: 999px;\n  color: #5f7489;\n}\n\n:root[data-theme='light'] .games-filter:hover {\n  background: #eef4fb;\n  color: #244a70;\n}\n\n:root[data-theme='light'] .games-filter.is-active {\n  border-color: color-mix(in srgb, var(--accent) 30%, transparent);\n  background: var(--reina-blue-soft);\n  color: var(--reina-blue-deep);\n}\n\n/* 海报卡：18px 圆角由 --radius-lg 提供；类型色/暗色遮罩属于封面画面，\n * 保持与 light/dark 一致，避免破坏封面可读性。 */\n:root[data-theme='light'] .game-card {\n  border-radius: 18px;\n}\n\n/* ==========================================================================\n * 6. 「我的游戏+」页（/game-plus）\n * ----------------------------------------------------------------------------\n * 该页由 game-plus.js 自带完整插件样式（.rm-shell 等），并在注入的样式中用\n * #content.content:has(> .page[data-route='/game-plus'] .rm-shell) 完成满宽、\n * 满高、隐藏页头。本文件刻意不定义任何 .content / .page / .page-body /\n * .page-header 的尺寸或背景规则，因此不会与它的内联优先级冲突。\n * ========================================================================== */\n\n/* ==========================================================================\n * 7. 插件页（/plugins）：插件卡片、权限徽标、开发者文档\n * ========================================================================== */\n\n:root[data-theme='light'] .plugin-card {\n  border-color: var(--reina-line);\n  border-radius: 16px;\n  background: var(--card-bg);\n  box-shadow: var(--card-shadow);\n  transition: border-color 160ms var(--ease-standard),\n    box-shadow 160ms var(--ease-standard);\n}\n\n:root[data-theme='light'] .plugin-card:not(.is-broken):hover {\n  border-color: #c4d9ee;\n  box-shadow: var(--card-shadow-hover);\n}\n\n:root[data-theme='light'] .plugin-card.is-broken {\n  border-color: color-mix(in srgb, var(--critical) 32%, var(--reina-line));\n  background: color-mix(in srgb, var(--critical) 6%, var(--card-bg));\n}\n\n:root[data-theme='light'] .plugin-icon {\n  border-color: #cfe1f5;\n  border-radius: 11px;\n  background: var(--reina-blue-soft);\n  color: var(--accent);\n}\n\n:root[data-theme='light'] .plugin-id {\n  border-radius: 6px;\n}\n\n:root[data-theme='light'] .plugins-toolbar .btn,\n:root[data-theme='light'] .plugin-docs-toolbar .btn {\n  border-radius: 10px;\n}\n\n:root[data-theme='light'] .plugin-remove,\n:root[data-theme='light'] .plugin-export {\n  border-radius: 9px;\n}\n\n/* 插件页开关：与宿主 toggle 相同的灰蓝轨道 + 白色圆钮 */\n:root[data-theme='light'] .plugin-toggle {\n  border-color: #cfdbe8;\n  background: #e4ebf3;\n}\n\n:root[data-theme='light'] .plugin-toggle-thumb {\n  background: #ffffff;\n  box-shadow: 0 1px 3px rgba(24, 40, 60, 0.28);\n}\n\n:root[data-theme='light'] .plugin-toggle.is-on {\n  border-color: var(--accent);\n  background: var(--accent);\n}\n\n:root[data-theme='light'] .plugin-toggle.is-on .plugin-toggle-thumb {\n  background: #ffffff;\n}\n\n/* Python 权限徽标：原硬编码 #d29922 改为 Reina 的琥珀色 */\n:root[data-theme='light'] .plugin-perm.is-python {\n  border-color: color-mix(in srgb, var(--warning) 42%, var(--reina-line));\n  color: color-mix(in srgb, var(--warning) 86%, var(--text-primary));\n}\n\n:root[data-theme='light'] .plugins-empty,\n:root[data-theme='light'] .plugin-disabled {\n  border: 1px dashed var(--reina-line-strong);\n  border-radius: 16px;\n  background: var(--card-bg);\n  box-shadow: var(--card-shadow);\n}\n\n/* 开发者文档：白卡片 + 浅蓝代码块 */\n:root[data-theme='light'] .plugin-docs-body {\n  border-color: var(--reina-line);\n  border-radius: 16px;\n  background: var(--card-bg);\n  box-shadow: var(--card-shadow);\n}\n\n:root[data-theme='light'] .plugin-docs-body pre.doc-code {\n  border-color: #e4ecf4;\n  border-radius: 12px;\n  background: #f4f8fd;\n}\n\n:root[data-theme='light'] .doc-copy {\n  border-radius: 7px;\n  background: #ffffff;\n}\n\n/* ==========================================================================\n * 8. 设置页（/settings）：分组卡片、图标、主题分段控件\n * ========================================================================== */\n\n:root[data-theme='light'] .settings-group {\n  border-color: var(--reina-line);\n  border-radius: 18px;\n}\n\n:root[data-theme='light'] .settings-group-head {\n  padding: 15px 18px 13px;\n  border-bottom-color: var(--reina-line);\n}\n\n:root[data-theme='light'] .settings-group-icon {\n  width: 36px;\n  height: 36px;\n  border-color: #cfe1f5;\n  border-radius: 11px;\n  background: var(--reina-blue-soft);\n  color: var(--accent);\n}\n\n:root[data-theme='light'] .settings-group-title {\n  font-weight: 650;\n}\n\n:root[data-theme='light'] .settings-group-sub {\n  color: var(--reina-muted);\n}\n\n:root[data-theme='light'] .settings-card {\n  gap: 14px;\n  padding: 18px;\n}\n\n:root[data-theme='light'] .settings-field-title {\n  color: var(--reina-ink);\n  font-weight: 600;\n}\n\n:root[data-theme='light'] .settings-field-sub,\n:root[data-theme='light'] .settings-note {\n  color: var(--reina-faint);\n}\n\n:root[data-theme='light'] .settings-slider-value {\n  color: var(--reina-muted);\n  font-variant-numeric: tabular-nums;\n}\n\n/* 主题分段控件（「界面」分组内，id=\"ui-theme\"，4 项：跟随系统/浅色/深色/我的游戏+） */\n:root[data-theme='light'] .settings-theme-switch {\n  gap: 2px;\n  padding: 3px;\n  border-color: var(--reina-line);\n  border-radius: 12px;\n  background: #eef3f9;\n}\n\n:root[data-theme='light'] .settings-theme-switch .segmented-item {\n  min-width: 66px;\n  height: 30px;\n  padding: 0 12px;\n  border-radius: 9px;\n  color: #5a7089;\n  font-size: 12px;\n  font-weight: 600;\n  white-space: nowrap;\n}\n\n:root[data-theme='light'] .settings-theme-switch .segmented-item:hover {\n  background: rgba(255, 255, 255, 0.65);\n  color: #244a70;\n}\n\n:root[data-theme='light'] .settings-theme-switch .segmented-item[aria-pressed='true'] {\n  background: #ffffff;\n  color: var(--accent);\n  font-weight: 650;\n  box-shadow: 0 1px 4px rgba(29, 60, 101, 0.14),\n    0 0 0 1px rgba(22, 112, 200, 0.14);\n}\n\n/* 自定义背景预览框 */\n:root[data-theme='light'] .settings-background-preview {\n  border-color: var(--reina-line);\n  border-radius: 12px;\n  background-color: var(--reina-blue-soft);\n}\n\n/* ==========================================================================\n * 9. 激活页（/activate）：把无边框布局恢复成 Reina 白色卡片\n * ========================================================================== */\n\n:root[data-theme='light'] #activation-card.activate-card {\n  gap: var(--space-4);\n  padding: 22px 24px;\n  border: 1px solid var(--reina-line);\n  border-radius: 18px;\n  background-color: var(--card-bg);\n  background-image: linear-gradient(\n    180deg,\n    rgba(22, 112, 200, 0.045),\n    transparent 200px\n  );\n  box-shadow: var(--card-shadow);\n}\n\n:root[data-theme='light'] #activation-card.activate-card.is-activated {\n  border-color: color-mix(in srgb, var(--success) 26%, var(--reina-line));\n  background-image: linear-gradient(\n      180deg,\n      color-mix(in srgb, var(--success) 6%, transparent),\n      transparent 240px\n    ),\n    linear-gradient(\n      90deg,\n      transparent,\n      color-mix(in srgb, var(--success) 30%, transparent) 30%,\n      color-mix(in srgb, var(--accent) 26%, transparent) 70%,\n      transparent\n    );\n  background-size: auto, 100% 1px;\n  background-position: top left, top left;\n  background-repeat: no-repeat, no-repeat;\n}\n\n:root[data-theme='light'] .activate-faq {\n  padding: 20px 24px;\n  border: 1px solid var(--reina-line);\n  border-radius: 18px;\n  background: var(--card-bg);\n  box-shadow: var(--card-shadow);\n}\n\n:root[data-theme='light'] .activate-faq-head {\n  border-bottom-color: var(--reina-line);\n}\n\n:root[data-theme='light'] .activate-faq-item {\n  border-bottom-color: #edf2f7;\n}\n\n:root[data-theme='light'] .activate-faq-item:hover {\n  border-bottom-color: #e4edf6;\n}\n\n/* 指纹提交按钮：浅色下沿用 Reina 蓝实心 + 柔光，补齐 dark 专属变量之外的手感 */\n:root[data-theme='light'] .activate-submit {\n  --submit-edge: color-mix(in srgb, #1670c8 78%, #0a3a6b);\n  --submit-glow: rgba(22, 112, 200, 0.35);\n  --submit-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.28),\n    0 2px 8px -2px rgba(22, 112, 200, 0.34);\n  border-radius: 12px;\n}\n\n:root[data-theme='light'] .activate-submit:active {\n  box-shadow: inset 0 2px 6px rgba(8, 40, 78, 0.3);\n}\n\n:root[data-theme='light'] .activate-field {\n  border-color: var(--control-stroke);\n  border-radius: 13px;\n}\n\n/* ==========================================================================\n * 10. 切换账号页（/accounts）\n * ========================================================================== */\n\n:root[data-theme='light'] .accounts-top {\n  border-bottom-color: var(--reina-line);\n}\n\n/* 账号选择区恢复为插件式白色卡片（原无边框设计在 Reina 下收进一张白卡） */\n:root[data-theme='light'] .accounts-main {\n  padding: 10px 16px 16px;\n  border: 1px solid var(--reina-line);\n  border-radius: 18px;\n  background: var(--card-bg);\n  box-shadow: var(--card-shadow);\n}\n\n:root[data-theme='light'] .accounts-picker-head {\n  padding: 8px 0 12px;\n}\n\n:root[data-theme='light'] .accounts-search {\n  height: 32px;\n  border-color: var(--reina-line);\n  background: #ffffff;\n}\n\n:root[data-theme='light'] .accounts-search:focus-within {\n  border-color: #6ca3de;\n  background: #ffffff;\n  box-shadow: 0 0 0 3px rgba(33, 117, 204, 0.12);\n}\n\n:root[data-theme='light'] .account-tile {\n  border-radius: 18px;\n}\n\n:root[data-theme='light'] .account-tile:hover {\n  background: #eef4fb;\n}\n\n:root[data-theme='light'] .account-tile.is-selected {\n  border-color: color-mix(in srgb, var(--accent) 32%, transparent);\n  background: var(--reina-blue-soft);\n}\n\n:root[data-theme='light'] .accounts-detail-pane {\n  padding: 16px 0 0;\n  border-top-color: #e8eef5;\n}\n\n:root[data-theme='light'] .accounts-count-badge {\n  border-radius: 999px;\n  background: var(--reina-blue-soft);\n  color: var(--reina-blue-deep);\n}\n\n/* 账号右键菜单 / 子菜单：替换硬编码黑色深投影 */\n:root[data-theme='light'] .account-menu,\n:root[data-theme='light'] .account-submenu {\n  border-color: var(--reina-line-strong);\n  border-radius: 14px;\n  background: var(--flyout-bg);\n  box-shadow: var(--flyout-shadow);\n}\n\n/* 旧版 showcase hero（当前 DOM 已不渲染，但保留覆盖以防回退版本出现紫色/粉色硬编码） */\n:root[data-theme='light'] .accounts-hero {\n  border-color: var(--reina-line);\n}\n\n:root[data-theme='light'] .accounts-hero-title {\n  background: linear-gradient(\n    100deg,\n    var(--text-primary) 10%,\n    color-mix(in srgb, var(--accent) 85%, transparent) 55%,\n    color-mix(in srgb, #4f9be0 82%, var(--text-primary)) 95%\n  );\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n}\n\n:root[data-theme='light'] .accounts-aurora-b {\n  background: radial-gradient(circle, rgba(79, 155, 224, 0.45), transparent 66%);\n}\n\n:root[data-theme='light'] .accounts-aurora-c {\n  background: radial-gradient(circle, rgba(120, 190, 240, 0.38), transparent 66%);\n}\n\n:root[data-theme='light'] .accounts-stack-card {\n  background: linear-gradient(\n    140deg,\n    color-mix(in srgb, var(--accent) 16%, transparent),\n    color-mix(in srgb, #6fb0ea 10%, transparent) 60%,\n    transparent\n  );\n}\n\n:root[data-theme='light'] .accounts-hero-current {\n  background: linear-gradient(\n        color-mix(in srgb, var(--card-bg) 90%, transparent),\n        color-mix(in srgb, var(--card-bg) 78%, transparent)\n      )\n      padding-box,\n    linear-gradient(\n        135deg,\n        color-mix(in srgb, var(--accent) 70%, transparent),\n        rgba(111, 176, 234, 0.6) 55%,\n        rgba(156, 201, 242, 0.52)\n      )\n      border-box;\n}\n\n:root[data-theme='light'] .accounts-portrait-ring {\n  background: conic-gradient(\n    from 0deg,\n    color-mix(in srgb, var(--accent) 90%, transparent),\n    #6fb0ea,\n    #9cc9f2,\n    color-mix(in srgb, var(--accent) 90%, transparent)\n  );\n}\n\n:root[data-theme='light'] .accounts-avatar {\n  background: linear-gradient(\n    145deg,\n    color-mix(in srgb, var(--accent) 24%, transparent),\n    color-mix(in srgb, #6fb0ea 18%, transparent)\n  );\n  box-shadow: inset 0 2px 6px rgba(24, 40, 60, 0.18);\n}\n\n/* ==========================================================================\n * 11. D加密共享页（/denuvo）：双栏白卡片 + 列表项\n * ========================================================================== */\n\n:root[data-theme='light'] .drm-games,\n:root[data-theme='light'] .drm-detail {\n  border-color: var(--reina-line);\n  box-shadow: var(--card-shadow);\n}\n\n:root[data-theme='light'] .drm-games-head,\n:root[data-theme='light'] .drm-detail-head {\n  border-bottom-color: var(--reina-line);\n}\n\n:root[data-theme='light'] .drm-game {\n  border-radius: 11px;\n}\n\n:root[data-theme='light'] .drm-game.is-selected {\n  border-color: color-mix(in srgb, var(--accent) 34%, var(--reina-line));\n  background: #eef5fd;\n}\n\n:root[data-theme='light'] .drm-account {\n  border-color: var(--reina-line);\n  border-radius: 11px;\n  background: var(--card-bg);\n}\n\n:root[data-theme='light'] .drm-account:hover {\n  border-color: var(--reina-line-strong);\n  background: #f2f7fd;\n}\n\n:root[data-theme='light'] .drm-account.is-selected {\n  border-color: color-mix(in srgb, var(--accent) 34%, var(--reina-line));\n  background: #eef5fd;\n}\n\n:root[data-theme='light'] .drm-cover {\n  border-color: var(--reina-line);\n  border-radius: 8px;\n  background: #eef4fb;\n}\n\n:root[data-theme='light'] .drm-detail-cover {\n  border-color: var(--reina-line);\n  border-radius: 10px;\n  background: #eef4fb;\n}\n\n:root[data-theme='light'] .drm-detail-best {\n  border-color: color-mix(in srgb, var(--success) 24%, var(--reina-line));\n  background: color-mix(in srgb, var(--success) 8%, #ffffff);\n}\n\n:root[data-theme='light'] .drm-upload-account {\n  border-radius: 10px;\n}\n\n/* ==========================================================================\n * 12. 成就管理 / 分组弹窗\n * ========================================================================== */\n\n:root[data-theme='light'] .achievement-dialog {\n  border-color: var(--reina-line);\n  border-radius: 20px;\n  background: radial-gradient(\n      140% 120% at 88% -20%,\n      rgba(22, 112, 200, 0.1),\n      transparent 55%\n    ),\n    var(--flyout-bg);\n  box-shadow: 0 28px 70px -24px rgba(24, 40, 60, 0.35),\n    0 6px 18px rgba(24, 40, 60, 0.1);\n}\n\n:root[data-theme='light'] .ach-head {\n  border-bottom-color: var(--reina-line);\n}\n\n:root[data-theme='light'] .ach-item {\n  border-color: var(--reina-line);\n  border-radius: 14px;\n  background: #fafcfe;\n}\n\n:root[data-theme='light'] .ach-item:hover {\n  border-color: var(--reina-line-strong);\n  background: #f2f7fd;\n}\n\n:root[data-theme='light'] .ach-item.is-unlocked {\n  border-color: color-mix(in srgb, var(--success) 26%, var(--reina-line));\n  background: color-mix(in srgb, var(--success) 7%, #ffffff);\n}\n\n:root[data-theme='light'] .ach-item.is-unlocked:hover {\n  background: color-mix(in srgb, var(--success) 11%, #ffffff);\n}\n\n:root[data-theme='light'] .ach-filter {\n  border-radius: 8px;\n}\n\n:root[data-theme='light'] .ach-bulk-group {\n  border-color: var(--reina-line);\n  border-radius: 12px;\n  background: #f4f8fd;\n}\n\n:root[data-theme='light'] .ach-bulk {\n  border-radius: 8px;\n}\n\n:root[data-theme='light'] .ach-group-head {\n  border-bottom-color: #e8eef5;\n}\n\n:root[data-theme='light'] .game-group-dialog {\n  border-color: var(--reina-line);\n  border-radius: 18px;\n  background: var(--flyout-bg);\n  box-shadow: 0 24px 64px -22px rgba(24, 40, 60, 0.32),\n    0 4px 14px rgba(24, 40, 60, 0.08);\n}\n\n:root[data-theme='light'] .game-group-head {\n  border-bottom-color: var(--reina-line);\n}\n\n:root[data-theme='light'] .game-group-head-icon {\n  border-color: #cfe1f5;\n  border-radius: 11px;\n  background: var(--reina-blue-soft);\n  color: var(--accent);\n}\n\n:root[data-theme='light'] .game-group-item {\n  border-radius: 12px;\n}\n\n/* ==========================================================================\n * 13. 拖放 / 导入提示 / 更新弹窗 / 账号上传弹窗\n * ========================================================================== */\n\n/* 全窗口拖放遮罩：深色 #05070b 改为 Reina 深海军蓝半透明 */\n:root[data-theme='light'] .file-drop-overlay {\n  background: rgba(18, 38, 62, 0.42);\n}\n\n:root[data-theme='light'] .file-drop-card {\n  border-color: color-mix(in srgb, var(--accent) 38%, var(--reina-line-strong));\n  border-radius: 18px;\n  box-shadow: 0 24px 60px -24px rgba(24, 40, 60, 0.38),\n    0 4px 14px rgba(24, 40, 60, 0.1);\n}\n\n/* 导入完成提示卡 */\n:root[data-theme='light'] .import-toast {\n  border-radius: 14px;\n  box-shadow: 0 18px 42px -20px rgba(24, 40, 60, 0.3),\n    0 4px 12px rgba(24, 40, 60, 0.08);\n}\n\n/* 强制更新弹窗 */\n:root[data-theme='light'] .dialog-update.is-forced {\n  border-color: var(--reina-line);\n  border-radius: 18px;\n  background: var(--flyout-bg);\n  box-shadow: 0 26px 64px -24px rgba(24, 40, 60, 0.34),\n    0 6px 18px rgba(24, 40, 60, 0.1);\n}\n\n:root[data-theme='light'] .update-app-icon {\n  border-color: var(--reina-line);\n  border-radius: 13px;\n  background: #ffffff;\n  box-shadow: 0 8px 18px -12px rgba(24, 40, 60, 0.28);\n}\n\n/* 上传账号弹窗 */\n:root[data-theme='light'] .drm-account-dialog {\n  border-color: var(--reina-line);\n  border-radius: 18px;\n}\n\n/* ==========================================================================\n * 14. 自定义壁纸模式（与 base.css 的磨砂玻璃体系保持兼容）\n * ========================================================================== */\n\n:root[data-theme='light'] body.has-custom-bg .accounts-main,\n:root[data-theme='light'] body.has-custom-bg #activation-card.activate-card,\n:root[data-theme='light'] body.has-custom-bg .activate-faq,\n:root[data-theme='light'] body.has-custom-bg .plugin-card,\n:root[data-theme='light'] body.has-custom-bg .plugin-docs-body {\n  background: color-mix(in srgb, var(--bg-base) 34%, transparent);\n  backdrop-filter: blur(14px) saturate(145%);\n  -webkit-backdrop-filter: blur(14px) saturate(145%);\n}\n\n:root[data-theme='light'] body.has-custom-bg .titlebar {\n  background: linear-gradient(\n    180deg,\n    color-mix(in srgb, #ffffff 28%, transparent),\n    color-mix(in srgb, #ffffff 12%, transparent)\n  );\n}\n\n/* ==========================================================================\n * 15. 减少动态效果\n * ========================================================================== */\n@media (prefers-reduced-motion: reduce) {\n  :root[data-theme='light'] .plugin-card,\n  :root[data-theme='light'] .theme-toggle .icon {\n    transition: none;\n  }\n}\n";
const REINA_SHELL_CSS = "/*\n * Reina shell (theme plugin): replaces the Fluent NavigationView with the\n * 「我的游戏+」 rail.  The old nav stays in the DOM (hidden) so plugin-host can\n * keep registering plugin pages; those entries appear in the 「软件」 flyout.\n */\n\n.app-body {\n  grid-template-columns: 80px minmax(0, 1fr) !important;\n}\n\n.app-body > .navview {\n  display: none !important;\n}\n\n/* -- Left rail --------------------------------------------------------- */\n.reina-rail {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 0;\n  height: 100%;\n  padding: 12px 7px 10px;\n  background: var(--card-bg);\n  border-right: 1px solid var(--card-stroke);\n  box-sizing: border-box;\n}\n\n.reina-rail-nav {\n  display: flex;\n  flex: 1 1 auto;\n  flex-direction: column;\n  gap: 6px;\n  min-height: 0;\n  padding: 2px 0;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  scrollbar-width: none;\n}\n\n.reina-rail-nav::-webkit-scrollbar {\n  width: 0;\n  height: 0;\n}\n\n.reina-rail-btn {\n  display: flex;\n  flex: none;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 3px;\n  width: 100%;\n  min-width: 0;\n  min-height: 54px;\n  padding: 7px 1px;\n  border: 0;\n  border-radius: 11px;\n  background: transparent;\n  color: var(--text-secondary);\n  font: inherit;\n  font-size: 12px;\n  font-weight: 650;\n  line-height: 1.3;\n  text-align: center;\n  white-space: nowrap;\n  cursor: default;\n  transition:\n    background-color 140ms var(--ease-standard),\n    color 140ms var(--ease-standard),\n    transform 120ms var(--ease-standard);\n}\n\n.reina-rail-btn svg {\n  display: block;\n  width: 21px;\n  height: 21px;\n  flex: none;\n}\n\n.reina-rail-btn:hover {\n  background: var(--subtle-hover);\n  color: var(--text-primary);\n}\n\n.reina-rail-btn:active {\n  transform: scale(0.97);\n}\n\n.reina-rail-btn[aria-current='page'],\n.reina-rail-btn.is-active {\n  background: var(--accent-subtle-bg);\n  color: var(--accent);\n}\n\n.reina-rail-btn:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 2px;\n}\n\n.reina-rail-foot {\n  flex: none;\n  margin-top: 8px;\n  padding-top: 8px;\n  border-top: 1px solid var(--card-stroke);\n}\n\n/* -- 「软件」 flyout ---------------------------------------------------- */\n.reina-menu-backdrop {\n  position: fixed;\n  inset: 0 0 0 80px;\n  z-index: 70;\n  background: transparent;\n}\n\n.reina-menu {\n  position: fixed;\n  left: 88px;\n  bottom: 14px;\n  z-index: 71;\n  width: 244px;\n  max-height: min(72vh, 540px);\n  padding: 8px;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  border: 1px solid var(--card-stroke);\n  border-radius: 16px;\n  background: var(--flyout-bg);\n  box-shadow: var(--flyout-shadow);\n  color: var(--text-primary);\n  box-sizing: border-box;\n  animation: reina-menu-in 150ms var(--ease-decelerate);\n}\n\n.reina-menu[hidden],\n.reina-menu-backdrop[hidden] {\n  display: none !important;\n}\n\n@keyframes reina-menu-in {\n  from {\n    opacity: 0;\n    transform: translateY(6px) scale(0.98);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n\n.reina-menu-section {\n  padding: 6px 10px 4px;\n  color: var(--text-tertiary);\n  font-size: 10.5px;\n  font-weight: 650;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n\n.reina-menu-sep {\n  height: 1px;\n  margin: 6px 8px;\n  background: var(--card-stroke);\n}\n\n.reina-menu-item {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  min-height: 36px;\n  padding: 7px 10px;\n  border: 0;\n  border-radius: 10px;\n  background: transparent;\n  color: var(--text-primary);\n  font: inherit;\n  font-size: 13px;\n  font-weight: 500;\n  text-align: left;\n  cursor: default;\n  transition:\n    background-color 120ms var(--ease-standard),\n    color 120ms var(--ease-standard);\n}\n\n.reina-menu-item svg {\n  flex: none;\n  width: 16px;\n  height: 16px;\n  color: var(--text-secondary);\n}\n\n.reina-menu-item:hover {\n  background: var(--subtle-hover);\n}\n\n.reina-menu-item[aria-current='page'] {\n  background: var(--accent-subtle-bg);\n  color: var(--accent);\n  font-weight: 600;\n}\n\n.reina-menu-item[aria-current='page'] svg {\n  color: var(--accent);\n}\n\n.reina-menu-item:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: -2px;\n}\n\n/* -- Reina palette (light theme) --------------------------------------- */\n:root[data-theme='light'] .reina-rail {\n  background: #ffffff;\n  border-right-color: #dfe7ef;\n}\n\n:root[data-theme='light'] .reina-rail-btn {\n  color: #596879;\n}\n\n:root[data-theme='light'] .reina-rail-btn:hover {\n  background: #eef4fb;\n  color: #1c3a58;\n}\n\n:root[data-theme='light'] .reina-rail-btn[aria-current='page'],\n:root[data-theme='light'] .reina-rail-btn.is-active {\n  background: #e8f1fc;\n  color: #125eb4;\n}\n\n:root[data-theme='light'] .reina-rail-foot {\n  border-top-color: #e7edf4;\n}\n\n:root[data-theme='light'] .reina-menu {\n  border-color: #dfe7ef;\n  background: #ffffff;\n  box-shadow:\n    0 18px 44px -18px rgba(24, 40, 60, 0.24),\n    0 4px 12px rgba(24, 40, 60, 0.08);\n}\n\n:root[data-theme='light'] .reina-menu-item {\n  color: #22364c;\n}\n\n:root[data-theme='light'] .reina-menu-item:hover {\n  background: #eef4fb;\n}\n\n:root[data-theme='light'] .reina-menu-item[aria-current='page'] {\n  background: #e8f1fc;\n  color: #125eb4;\n}\n\n/* -- Hide the plugin page's own rail: the shell rail replaces it ------- */\nbody:has(.reina-rail) .page[data-route='/plugins/game-library-plus-reina/home'] .rm-shell {\n  grid-template-columns: minmax(0, 1fr) !important;\n}\n\nbody:has(.reina-rail) .page[data-route='/plugins/game-library-plus-reina/home'] .rm-rail {\n  display: none !important;\n}\n\n@media (max-width: 940px) {\n  .app-body {\n    grid-template-columns: 72px minmax(0, 1fr) !important;\n  }\n\n  .reina-rail {\n    padding-inline: 4px;\n  }\n\n  .reina-rail-btn {\n    min-height: 50px;\n    font-size: 11px;\n  }\n\n  .reina-rail-btn svg {\n    width: 19px;\n    height: 19px;\n  }\n\n  .reina-menu-backdrop {\n    left: 72px;\n  }\n\n  .reina-menu {\n    left: 80px;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .reina-menu {\n    animation: none;\n  }\n\n  .reina-rail-btn {\n    transition: none;\n  }\n}\n";

/*
 * Reina shell for the 「我的游戏+」 theme plugin.
 *
 * The plugin replaces SteamUnlock's Fluent sidebar with the plugin's own rail
 * (persistent across all routes), hides the old NavigationView, defaults the
 * app to the plugin page, and exposes the original SteamUnlock pages from the
 * 「软件」 flyout.  Everything here uses the plugin context only; no app source
 * changes are required.
 */

const REINA_PLUGIN_ID = 'game-library-plus-reina';
const REINA_PLUGIN_ROUTE = '/plugins/game-library-plus-reina/home';

const RAIL_ITEMS = [
  ['home', '主页', 'M3 10 12 3l9 7v10h-6v-6H9v6H3z'],
  ['library', '游戏仓库', 'M5 3h14v18H5z M8 7h8 M8 11h8 M8 15h5'],
  ['search', '额外搜索', 'M20 20l-4.1-4.1M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0z'],
  ['trainers', '修改器', 'M13 3 4 14h7l-1 7 10-11h-7l1-7Z'],
  ['saves', '存档', 'M5 3h11l3 3v15H5z M8 3v6h8V3 M8 15h8v6H8z'],
  ['import', '导入', 'M12 3v11 M12 14l4.3-4.3 M12 14L7.7 9.7 M4 20h16'],
  ['favorites', '收藏夹', 'm12 2 3.1 6.3 7 .9-5 4.9 1.2 7L12 18l-6.3 3.1 1.2-7-5-4.9 7-.9z'],
  ['stats', '统计', 'M4 21V13h4v8 M10 21V8h4v13 M16 21V3h4v18'],
  ['settings', '设置', 'M4 6h16 M4 12h16 M4 18h16 M8 4v4 M15 10v4 M10 16v4'],
];

const SOFTWARE_ICON = 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z';

const APP_ITEMS = [
  ['/overview', '应用库', '#i-grid', '安装 / 锁定 / 仅 DLC'],
  ['/games', '游戏', '#i-gamepad', '成就 / 分组 / 删除'],
  ['/accounts', '切换账号', '#i-user', ''],
  ['/denuvo', 'D加密共享', '#i-lock', ''],
  ['/activate', '激活', '#i-shield', ''],
  ['/plugins', '插件', '#i-puzzle', ''],
  ['/settings', '软件设置', '#i-sliders', '主题 / 背景 / 云存档 / 语言'],
];

const PLUGIN_KEYS = new Set(RAIL_ITEMS.map(([key]) => key));
const APP_ROUTES = new Set(APP_ITEMS.map(([route]) => route));

function reinaCurrentRoute() {
  try {
    if (window.__app && typeof window.__app.current === 'function') {
      return String(window.__app.current() || '');
    }
  } catch {
    /* fall through */
  }
  return String(window.location.hash || '').replace(/^#/, '');
}

function reinaNavigate(path) {
  try {
    if (window.__app && typeof window.__app.navigate === 'function') {
      return Promise.resolve(window.__app.navigate(path));
    }
  } catch {
    /* fall through */
  }
  window.location.hash = '#' + path;
  return Promise.resolve();
}

function reinaGlyph(doc, path, viewBox = '0 0 24 24') {
  const svg = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', viewBox);
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.8');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  const p = doc.createElementNS('http://www.w3.org/2000/svg', 'path');
  p.setAttribute('d', path);
  svg.append(p);
  return svg;
}

function reinaSprite(doc, id) {
  const svg = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'icon');
  svg.setAttribute('aria-hidden', 'true');
  const use = doc.createElementNS('http://www.w3.org/2000/svg', 'use');
  use.setAttribute('href', id);
  svg.append(use);
  return svg;
}

async function createReinaStore(ctx) {
  const fallback = ctx.storage || {};
  const state = {};
  try {
    if (ctx.backend) {
      const saved = await ctx.backend.call('ui_state_load');
      if (saved && typeof saved.state === 'object' && saved.state) {
        Object.assign(state, saved.state);
      }
      const prefs = await ctx.backend.call('preferences_load');
      if (!Array.isArray(state.favorites) && Array.isArray(prefs?.favorites)) {
        state.favorites = prefs.favorites;
      }
    }
  } catch {
    /* keep going with the plugin's localStorage fallback */
  }
  const write = (key, value) => {
    const k = String(key);
    if (value === null || value === undefined) delete state[k];
    else state[k] = value;
    try {
      if (ctx.backend) {
        ctx.backend.call('ui_state_save', k, value ?? null).catch(() => {});
      }
    } catch {
      /* storage is best-effort */
    }
  };
  return {
    get(key, fallbackValue = null) {
      const k = String(key);
      if (Object.prototype.hasOwnProperty.call(state, k)) return state[k];
      return typeof fallback.get === 'function' ? fallback.get(k, fallbackValue) : fallbackValue;
    },
    set(key, value) {
      try {
        write(key, value);
        return true;
      } catch {
        return false;
      }
    },
    remove(key) {
      try {
        write(key, null);
        return true;
      } catch {
        return false;
      }
    },
  };
}

function prepareReinaTheme() {
  // Follow the host's resolved theme: the Reina skin is scoped to
  // :root[data-theme='light'], while dark mode falls back to the host's native
  // dark tokens plus `reinaDarkCss` for every plugin view. Never change the
  // user's saved theme preference here.
  try {
    if (!document.documentElement.dataset.theme) {
      const dark = typeof window.matchMedia === 'function'
        && window.matchMedia('(prefers-color-scheme: dark)').matches;
      document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    }
  } catch {
    /* ignore */
  }
}

function setupReinaShell(ctx) {
  const doc = document;
  const body = doc.querySelector('.app-body');
  if (!body) return () => {};

  const removeStyle = ctx.ui.injectStyle(
    REINA_THEME_CSS + '\n' + REINA_SHELL_CSS,
    'reina-theme'
  );

  let rail = null;
  let railNav = null;
  let softwareBtn = null;
  let menu = null;
  let backdrop = null;
  let lastGamePlusPage = 'home';
  let activeKey = 'home';
  let menuOpen = false;
  const cleanups = [];

  function setActive(key) {
    activeKey = key;
    if (railNav) {
      for (const button of railNav.querySelectorAll('.reina-rail-btn')) {
        if (button.dataset.reinaKey === key) button.setAttribute('aria-current', 'page');
        else button.removeAttribute('aria-current');
      }
    }
    if (softwareBtn) {
      const appActive = key === 'software';
      softwareBtn.classList.toggle('is-active', appActive);
      if (appActive) softwareBtn.setAttribute('aria-current', 'page');
      else softwareBtn.removeAttribute('aria-current');
    }
    syncMenuActive();
  }

  function syncMenuActive() {
    if (!menu) return;
    const current = reinaCurrentRoute();
    for (const item of menu.querySelectorAll('.reina-menu-item')) {
      const route = item.dataset.route || '';
      let active = false;
      if (item.dataset.pluginPage) {
        const hidden = route
          ? doc.querySelector(`#nav-list .nav-item-plugin[data-route="${route}"]`)
          : null;
        active = Boolean(hidden?.getAttribute('aria-current') === 'page');
      } else if (route) {
        active = current === route;
      }
      if (active) item.setAttribute('aria-current', 'page');
      else item.removeAttribute('aria-current');
    }
  }

  function makeMenuItem({ route = '', label, iconId, hint = '', action = null, plugin = false }) {
    const button = doc.createElement('button');
    button.type = 'button';
    button.className = 'reina-menu-item';
    button.setAttribute('role', 'menuitem');
    if (route) button.dataset.route = route;
    if (plugin) button.dataset.pluginPage = '1';
    if (hint) button.title = hint;
    button.append(reinaSprite(doc, iconId));
    const text = doc.createElement('span');
    text.textContent = label;
    button.append(text);
    if (action) button.addEventListener('click', action);
    return button;
  }

  function rebuildMenu() {
    if (!menu) return;
    menu.replaceChildren();
    const appTitle = doc.createElement('div');
    appTitle.className = 'reina-menu-section';
    appTitle.textContent = 'SteamUnlock';
    menu.append(appTitle);
    for (const [route, label, iconId, hint] of APP_ITEMS) {
      menu.append(
        makeMenuItem({
          route,
          label,
          iconId,
          hint,
          action: () => {
            closeMenu();
            void reinaNavigate(route);
          },
        })
      );
    }
    const restart = doc.getElementById('nav-restart-steam');
    if (restart && !restart.hidden) {
      menu.append(
        makeMenuItem({
          label: '重启 Steam',
          iconId: '#i-refresh',
          hint: '关闭并重新启动 Steam',
          action: () => {
            closeMenu();
            restart.click();
          },
        })
      );
    }
    const pluginButtons = [...doc.querySelectorAll('#nav-list .nav-item-plugin')].filter(
      (source) => source.dataset.plugin !== REINA_PLUGIN_ID
    );
    if (pluginButtons.length) {
      const sep = doc.createElement('div');
      sep.className = 'reina-menu-sep';
      menu.append(sep);
      const pluginTitle = doc.createElement('div');
      pluginTitle.className = 'reina-menu-section';
      pluginTitle.textContent = '插件页面';
      menu.append(pluginTitle);
      for (const source of pluginButtons) {
        const label =
          (source.querySelector('.nav-item-label')?.textContent || '').trim() ||
          source.dataset.plugin ||
          '插件';
        const route = source.dataset.route || '';
        menu.append(
          makeMenuItem({
            route,
            label,
            iconId: '#i-puzzle',
            plugin: true,
            action: () => {
              closeMenu();
              const target = route
                ? doc.querySelector(`#nav-list .nav-item-plugin[data-route="${route}"]`)
                : source;
              target?.click();
            },
          })
        );
      }
    }
    syncMenuActive();
  }

  function closeMenu() {
    if (!menuOpen) return;
    menuOpen = false;
    if (menu) menu.hidden = true;
    if (backdrop) backdrop.hidden = true;
    softwareBtn?.setAttribute('aria-expanded', 'false');
    if (activeKey === 'software') softwareBtn?.classList.add('is-active');
    else softwareBtn?.classList.remove('is-active');
  }

  function openMenu() {
    if (!menu) return;
    rebuildMenu();
    menuOpen = true;
    menu.hidden = false;
    backdrop.hidden = false;
    softwareBtn?.setAttribute('aria-expanded', 'true');
    softwareBtn?.classList.add('is-active');
  }

  function toggleMenu() {
    if (menuOpen) closeMenu();
    else openMenu();
  }

  function syncForRoute(path) {
    if (path === REINA_PLUGIN_ROUTE) setActive(lastGamePlusPage || 'home');
    else setActive('software');
  }

  async function openPluginPage(key) {
    if (!PLUGIN_KEYS.has(key)) return;
    closeMenu();
    if (reinaCurrentRoute() !== REINA_PLUGIN_ROUTE) {
      await reinaNavigate(REINA_PLUGIN_ROUTE);
    }
    const target = doc.querySelector(
      `.page[data-route="${REINA_PLUGIN_ROUTE}"] .rm-rail .rm-nav-btn[data-rm-page="${key}"]`
    );
    target?.click();
    lastGamePlusPage = key;
    setActive(key);
  }

  // -- build rail -------------------------------------------------------
  rail = doc.createElement('nav');
  rail.className = 'reina-rail';
  rail.id = 'reina-rail';
  rail.setAttribute('aria-label', '我的游戏+ 主导航');
  railNav = doc.createElement('div');
  railNav.className = 'reina-rail-nav';
  rail.append(railNav);
  for (const [key, label, path] of RAIL_ITEMS) {
    const button = doc.createElement('button');
    button.type = 'button';
    button.className = 'reina-rail-btn';
    button.dataset.reinaKey = key;
    button.append(reinaGlyph(doc, path));
    const text = doc.createElement('span');
    text.textContent = label;
    button.append(text);
    button.addEventListener('click', () => void openPluginPage(key));
    railNav.append(button);
  }
  const foot = doc.createElement('div');
  foot.className = 'reina-rail-foot';
  softwareBtn = doc.createElement('button');
  softwareBtn.type = 'button';
  softwareBtn.className = 'reina-rail-btn';
  softwareBtn.id = 'reina-software-btn';
  softwareBtn.setAttribute('aria-haspopup', 'menu');
  softwareBtn.setAttribute('aria-expanded', 'false');
  softwareBtn.append(reinaGlyph(doc, SOFTWARE_ICON));
  const swLabel = doc.createElement('span');
  swLabel.textContent = '软件';
  softwareBtn.append(swLabel);
  softwareBtn.addEventListener('click', () => toggleMenu());
  foot.append(softwareBtn);
  rail.append(foot);
  body.prepend(rail);

  // -- build flyout -----------------------------------------------------
  backdrop = doc.createElement('div');
  backdrop.className = 'reina-menu-backdrop';
  backdrop.hidden = true;
  backdrop.addEventListener('click', closeMenu);
  menu = doc.createElement('div');
  menu.className = 'reina-menu';
  menu.id = 'reina-software-menu';
  menu.setAttribute('role', 'menu');
  menu.setAttribute('aria-label', '软件功能');
  menu.hidden = true;
  menu.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
      softwareBtn?.focus();
    }
  });
  doc.body.append(backdrop, menu);

  // -- events -----------------------------------------------------------
  const onGamePlusPage = (event) => {
    const detail = event.detail || {};
    const page = String(detail.page || 'home');
    const from = String(detail.from || 'home');
    const key = page === 'detail' ? from : page;
    lastGamePlusPage = PLUGIN_KEYS.has(key) ? key : 'home';
    if (reinaCurrentRoute() === REINA_PLUGIN_ROUTE) setActive(lastGamePlusPage);
  };
  const onPageReady = (event) => {
    const path = event.detail?.path || '';
    closeMenu();
    syncForRoute(path);
  };
  const onKeyDown = (event) => {
    if (event.key === 'Escape' && menuOpen) {
      closeMenu();
      softwareBtn?.focus();
    }
  };
  doc.addEventListener('steamunlock-gameplus-page', onGamePlusPage);
  doc.addEventListener('steamunlock:page-ready', onPageReady);
  doc.addEventListener('keydown', onKeyDown);
  cleanups.push(
    () => doc.removeEventListener('steamunlock-gameplus-page', onGamePlusPage),
    () => doc.removeEventListener('steamunlock:page-ready', onPageReady),
    () => doc.removeEventListener('keydown', onKeyDown)
  );

  setActive('home');
  syncForRoute(reinaCurrentRoute());

  // -- make the plugin the landing interface ----------------------------
  const targetHash = '#' + REINA_PLUGIN_ROUTE;
  const hash = window.location.hash;
  if (!hash || hash === '#/overview' || hash === '#/plugins') {
    if (window.__appBooted) window.location.hash = targetHash;
    else window.history.replaceState(null, '', targetHash);
  }

  return () => {
    for (const dispose of cleanups.splice(0)) {
      try {
        dispose();
      } catch {
        /* cleanup is best effort */
      }
    }
    try {
      rail?.remove();
      menu?.remove();
      backdrop?.remove();
    } catch {
      /* ignore */
    }
    try {
      removeStyle?.();
    } catch {
      /* ignore */
    }
    window.__reinaShell = null;
  };
}


/*
 * 「我的游戏+」主题插件页面实现。
 *
 * 源码来自第三方插件 wu138di/SteamUnclock-plugin（v3.14.1，插件 id
 * game-library-plus-reina）。主题插件版只做了这些改动：把侧栏做成全局
 * Reina 侧栏（见 shell.js / reina-shell.css）、默认进入本页、把原软件页面
 * 收进「软件」菜单、用后端 ui_state 持久化分类/进度/入库日期，并修正 Lua
 * 导入在本宿主里的 RC4 模块名。其余功能保持原插件行为。
 */
const RM_ID='game-library-plus-reina', RM_PATH='/plugins/game-library-plus-reina/home';
const RM_TITLES={home:'主页',library:'游戏仓库',search:'额外搜索',trainers:'修改器',saves:'存档',import:'导入',favorites:'收藏夹',stats:'统计',settings:'设置'};
const rmId=(x)=>{const s=String(x??'').trim();return /^[1-9]\d{0,9}$/.test(s)&&Number(s)<=4294967295?s:''};
const rmWait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const reinaShellCss=`
#content.content:has(> .page[data-route="${RM_PATH}"] .rm-shell){padding:0;scrollbar-gutter:auto;background:#f5f8fb}
#content .page[data-route="${RM_PATH}"]:has(.rm-shell){max-width:none;margin:0;gap:0;min-width:0}
#content .page[data-route="${RM_PATH}"]:has(.rm-shell) > .page-header{display:none}
#content .page[data-route="${RM_PATH}"] .rm-shell{border:0;border-radius:0;min-height:calc(100vh - 48px)}
#content .page[data-route="${RM_PATH}"] .rm-rail{position:sticky;top:0;align-self:start;min-height:calc(100vh - 48px)}
.rm-shell :where(textarea,input,.rm-details p,.rm-detail p){user-select:text}

.rm-shell{box-sizing:border-box;--rm-blue:#1670c8;--rm-muted:#64778a;--rm-ink:#18283c;--rm-border:#dfe7ef;display:grid;grid-template-columns:80px minmax(0,1fr);background:#f5f8fb;color:var(--rm-ink);min-height:640px;border-radius:17px;overflow:hidden;border:1px solid #dfe7ef;font:14px/1.5 "Segoe UI","Microsoft YaHei UI",sans-serif;width:100%}
.rm-shell *{box-sizing:border-box}.rm-shell button,.rm-shell input,.rm-shell select{font-family:inherit}.rm-shell button{cursor:pointer}.rm-shell button:disabled{cursor:default}.rm-shell :where(button,input,summary,select,a):focus-visible{outline:2px solid #1477dd;outline-offset:3px}.rm-shell [hidden]{display:none!important}
.rm-rail{background:#fff;border-right:1px solid #dfe7ef;padding:12px 7px;display:flex;flex-direction:column;gap:8px;align-items:stretch}
.rm-shell .rm-nav-btn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;width:100%;min-width:0;background:none;color:#596879;border:0;border-radius:11px;padding:9px 1px;font-weight:650;font-size:12px;line-height:1.3;min-height:56px;white-space:nowrap}
.rm-shell .rm-nav-btn:hover,.rm-shell .rm-nav-btn[aria-current=page]{color:#125eb4;background:#e8f1fc}.rm-nav-btn svg{width:21px;height:21px;display:block}
.rm-content{padding:clamp(12px,1.6vw,25px);min-width:0}.rm-content>.rm-cue{margin:0 0 10px;color:#526b83}.rm-shell .rm-control{padding:8px 13px;background:#fff;border:1px solid #d5e1ee;color:#244969;border-radius:10px;min-height:37px;font-weight:650}.rm-shell .rm-control:hover{background:#edf5ff}.rm-shell .rm-control.rm-primary{color:#fff;background:#166dc4;border-color:#166dc4}
.rm-setting-panel,.rm-stats-panel,.rm-empty-page{background:#fff;color:#18283c;border:1px solid #dfe7ef;border-radius:16px;padding:clamp(14px,2vw,24px)}.rm-setting-panel h2,.rm-stats-panel h2,.rm-empty-page h2{margin:0 0 8px;font-size:22px}
.rm-setting-panel p,.rm-stats-panel p,.rm-empty-page p{margin:8px 0;color:#596f84}.rm-form-line,.rm-detail-topline{display:flex;flex-wrap:wrap;align-items:center;gap:9px;margin:12px 0}.rm-form-line input{flex:1 1 290px;border:1px solid #cbd9e8;background:#fff;color:#192b40;border-radius:10px;min-width:0;padding:9px 12px}.rm-stat-list{margin:14px 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:9px}.rm-stat-list>div{border:1px solid #e2e9f0;border-radius:12px;padding:11px}.rm-stat-list strong{display:block;font-size:20px}.rm-detail-topline{justify-content:space-between;margin-top:0}
@media(max-width:720px){.rm-shell{grid-template-columns:58px minmax(0,1fr);border-radius:10px}.rm-rail{padding:8px 3px}.rm-shell .rm-nav-btn{font-size:10px}.rm-content{padding:9px}}
@media(prefers-reduced-motion:reduce){.rm-shell *{scroll-behavior:auto!important;animation:none!important;transition:none!important}}
`;
/*
Windows and Apple marks: Bootstrap Icons 1.13.1
https://icons.getbootstrap.com/icons/windows/ | https://icons.getbootstrap.com/icons/apple/
Steam Deck mark: Simple Icons (CC0 1.0), https://simpleicons.org/?q=steamdeck
Brand names and marks belong to their respective owners.
The MIT License (MIT)

Copyright (c) 2019-2024 The Bootstrap Authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
// OS badges use local SVG paths only. External platform metadata never becomes markup.
const RM_PLATFORMS = {"windows":{"label":"Windows","box":"0 0 16 16","paths":[{"d":"M6.555 1.375 0 2.237v5.45h6.555zM0 13.795l6.555.933V8.313H0zm7.278-5.4.026 6.378L16 16V8.395zM16 0 7.33 1.244v6.414H16z"}]},"mac":{"label":"macOS","box":"0 0 16 16","paths":[{"d":"M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516s1.52.087 2.475-1.258.762-2.391.728-2.43m3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422s1.675-2.789 1.698-2.854-.597-.79-1.254-1.157a3.7 3.7 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56s.625 1.924 1.273 2.796c.576.984 1.34 1.667 1.659 1.899s1.219.386 1.843.067c.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758q.52-1.185.473-1.282"},{"d":"M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516s1.52.087 2.475-1.258.762-2.391.728-2.43m3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422s1.675-2.789 1.698-2.854-.597-.79-1.254-1.157a3.7 3.7 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56s.625 1.924 1.273 2.796c.576.984 1.34 1.667 1.659 1.899s1.219.386 1.843.067c.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758q.52-1.185.473-1.282"}]},"linux":{"label":"SteamDeck","box":"0 0 24 24","paths":[{"d":"M8.999 0v4.309c4.242 0 7.694 3.45 7.694 7.691s-3.452 7.691-7.694 7.691V24c6.617 0 12-5.383 12-12s-5.383-12-12-12Zm0 6.011c-3.313 0-6 2.687-5.998 6a5.999 5.999 0 1 0 5.998-6z"}]}};
const rmPlatformCSS = "/* Platform chips, displayed after the existing card content. */\n.rmp-row.rmp-row{\n --rmp-bg:#e4f2ff;--rmp-fg:#115d99;--rmp-line:#dfe9f4;--rmp-muted:#6a7f95;\n display:flex;flex-wrap:wrap;align-items:center;align-content:center;justify-content:flex-start;\n box-sizing:border-box;width:100%;min-width:0;gap:5px;margin:0;margin-top:auto;\n padding:10px 11px;border-top:1px solid var(--rmp-line);text-align:left;text-shadow:none;\n color:var(--rmp-muted);font:500 12px/1.4 \"Segoe UI\",\"Microsoft YaHei UI\",sans-serif;\n container-type:inline-size;container-name:rmp;letter-spacing:0;white-space:normal;\n}\n.rmp-row.rmp-row[hidden]{display:none}\n.rmp-row.rmp-row>.rmp-tag{\n display:inline-flex;align-items:center;flex:0 0 auto;gap:5px;padding:5px 8px;margin:0;\n border:0;border-radius:5px;box-sizing:border-box;white-space:nowrap;color:var(--rmp-fg);\n background:var(--rmp-bg);font:600 12px/1.35 \"Segoe UI\",\"Microsoft YaHei UI\",sans-serif;\n}\n.rmp-row.rmp-row>.rmp-tag>svg{\n display:block;flex:none;width:14px;height:14px;fill:currentColor;stroke:none;\n margin:0;overflow:visible;opacity:1;transform:none;filter:none;\n}\n.rmp-row.rmp-row>.rmp-tag>svg>path{stroke:none;fill:currentColor}\n.rmp-row .rmp-windows svg{color:#0879cc}\n.rmp-row .rmp-mac svg{color:#293f54}\n.rmp-row .rmp-linux svg{color:#145a96}\n.rmp-row.rmp-inline,.rmp-row.rmp-hero{margin:10px 0 0;padding:0;border-top:none}\n.rmp-row.rmp-mini{margin:0;padding:0;border-top:none}\n.rmp-row.rmp-native{padding:8px;position:relative}\n.rmp-row.rmp-native[data-platforms=pending],.rmp-row.rmp-native[data-platforms=unknown]{min-height:39px}\n:root[data-theme=\"dark\"] .rmp-row.rmp-native,.rmp-row.rmp-hero{\n --rmp-bg:#284960;--rmp-fg:#81d1ff;--rmp-line:#344a5e;--rmp-muted:#b1c9df;\n}\n:root[data-theme=\"dark\"] .rmp-native .rmp-tag svg,.rmp-row.rmp-hero .rmp-tag svg{color:#9ddaff}\n.rmp-row.rmp-hero .rmp-tag{background:rgba(18,48,75,.91);color:#c0e7ff}\n.rmp-row.rmp-row[data-platforms=pending],.rmp-row.rmp-row[data-platforms=unknown]{color:var(--rmp-muted);font-size:11px}\n.rmp-row.rmp-row[data-platforms=pending]:not(.rmp-inline):not(.rmp-mini):not(.rmp-hero){min-height:45px}\n@container rmp (max-width:270px){\n .rmp-row.rmp-row>.rmp-tag{font-size:11px;gap:4px;padding:4px 6px}\n .rmp-row.rmp-row>.rmp-tag>svg{width:12px;height:12px}\n}\n@container rmp (max-width:224px){\n .rmp-row.rmp-row>.rmp-tag{font-size:10.5px;gap:3px;padding:4px 5px}\n .rmp-row.rmp-row>.rmp-tag>svg{width:11px;height:11px}\n}\n@container rmp (max-width:118px){\n .rmp-row.rmp-row>.rmp-tag{font-size:10px;gap:3px;padding:3px 4px}\n .rmp-row.rmp-row>.rmp-tag>svg{width:10px;height:10px}\n}\n";

function rmPlatformCards(ctx,query){
  const d=ctx.ui.document, w=d.defaultView||ctx.ui.window;
  const dropStyle=ctx.ui.injectStyle(rmPlatformCSS,'rm-platforms-v1');
  const available=new Map(), local=new Set(), queued=new Set(), running=new Set(), visible=new Set();
  const tab=Object.keys(RM_PLATFORMS);
  let stopped=false, localTimer=0, reading=false, timer=0, next=0, observer=null, overviewObserver=null;
  const selector='.rmp-row[data-pid]';
  function normalize(source){
    if(!source)return [];
    const aliases={windows:'windows',win:'windows',win32:'windows',mac:'mac',macos:'mac',osx:'mac',linux:'linux',steamos:'linux'};
    const names=Array.isArray(source)?source:typeof source==='string'?source.split(/[,;|/\s]+/):
      Object.keys(source).filter(k=>source[k]===true||source[k]===1||source[k]==='1');
    const mask=new Set(names.map(x=>aliases[String(x).trim().toLowerCase()]));
    return tab.filter(k=>mask.has(k));
  }
  function draw(node,items){
    const key=items.length?items.join(','):'unknown';
    if(node.dataset.platforms===key)return;
    node.dataset.platforms=key;
    node.replaceChildren();
    if(!items.length){
      node.textContent='平台未知';
      node.title='暂时没有可确认的平台信息';
      node.setAttribute('aria-label',node.title);
      return;
    }
    const titles=[];
    for(const code of items){
      const {label,box,paths}=RM_PLATFORMS[code];
      const chip=d.createElement('span');
      chip.className='rmp-tag rmp-'+code;
      chip.title=code==='linux'?'SteamDeck · 有 Linux 版本，不代表通过 Steam Deck 兼容性验证':label;
      chip.setAttribute('aria-label',chip.title);titles.push(chip.title);
      const ns='http://www.w3.org/2000/svg',svg=d.createElementNS(ns,'svg');
      svg.setAttribute('viewBox',box);svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');
      for(const part of paths){
        const path=d.createElementNS(ns,'path');path.setAttribute('d',part.d);
        if(part.rule)path.setAttribute('fill-rule',part.rule);
        svg.append(path);
      }
      chip.append(svg,d.createTextNode(label));node.append(chip);
    }
    node.title=titles.join(' / ');
    node.setAttribute('aria-label','游戏平台：'+titles.join('，'));
  }
  function get(id){
    const item=available.get(id);
    if(item&&item.until>Date.now())return item;
    if(item)available.delete(id);
    return null;
  }
  function seed(value,source,rank=1){
    const id=rmId(value);
    if(stopped||!id)return;
    const keys=normalize(source), old=get(id);
    if((!keys.length&&rank>0)||(old&&old.rank>rank))return;
    if(available.size>=2400&&!old)available.delete(available.keys().next().value);
    available.set(id,{keys,rank,until:Date.now()+(keys.length?21600000:90000)});
    local.delete(id);queued.delete(id);
    if(rank===1&&!visible.size)return;
    for(const el of d.querySelectorAll('.rmp-row[data-pid="'+id+'"]')){
      draw(el,keys);observer?.unobserve(el);visible.delete(el);
    }
  }
  function needed(id){
    let hit=false;
    for(const el of visible){
      if(!el.isConnected){visible.delete(el);observer?.unobserve(el);}
      else if(el.dataset.pid===id)hit=true;
    }
    return hit&&!get(id);
  }
  function pump(){
    if(stopped||timer||running.size>=2||!queued.size)return;
    timer=w.setTimeout(async()=>{
      timer=0;
      if(stopped)return;
      let id;
      while(queued.size){
        const key=queued.values().next().value;queued.delete(key);
        if(!running.has(key)&&needed(key)){id=key;break;}
      }
      if(!id)return;
      running.add(id);next=Date.now()+850;pump();
      try{
        const r=await query('platforms',id,()=>!stopped);
        if(r?.status==='rate_limited'){
          if(timer)w.clearTimeout(timer);
          timer=0;next=Date.now()+60000;
        }
        if(r?.status==='ok')seed(id,r.platforms,3);
      }catch{}finally{
        if(!get(id))seed(id,[],0);
        running.delete(id);pump();
      }
    },Math.max(0,next-Date.now()));
  }
  function request(el){
    if(stopped||!el.isConnected)return;
    const id=el.dataset.pid,known=get(id);
    if(known){draw(el,known.keys);observer?.unobserve(el);return;}
    visible.add(el);
    if(queued.has(id)||running.has(id))return;
    local.add(id);
    if(!localTimer&&!reading)localTimer=w.setTimeout(readLocal,30);
  }
  async function readLocal(){
    localTimer=0;
    reading=true;
    try{
      while(!stopped&&local.size){
        const batch=[];
        for(const id of local){
          local.delete(id);
          if(needed(id)&&!running.has(id)&&!queued.has(id))batch.push(id);
          if(batch.length===200)break;
        }
        if(!batch.length)break;
        let rows;
        try{rows=await ctx.backend.call('library_platforms',batch);}catch{}
        if(stopped)return;
        for(const id of batch){
          if(rows?.[id])seed(id,rows[id],2);
          if(needed(id))queued.add(id);
        }
        pump();
      }
    }finally{
      reading=false;
    }
  }
  if(typeof w.IntersectionObserver==='function'){
    observer=new w.IntersectionObserver(entries=>{
      for(const e of entries){
        if(!e.target.isConnected){observer.unobserve(e.target);visible.delete(e.target);}
        else if(e.isIntersecting)request(e.target);
        else visible.delete(e.target);
      }
    },{rootMargin:'65px 0px'});
  }
  function row(value,style=''){
    const id=rmId(value),el=d.createElement('span');
    el.className='rmp-row'+(style?' rmp-'+style:'');
    if(!id){el.hidden=true;return el;}
    el.setAttribute('role','group');el.dataset.pid=id;
    const known=get(id);
    if(known)draw(el,known.keys);
    else{
      el.textContent='查询平台…';el.dataset.platforms='pending';
      if(observer)observer.observe(el);else w.setTimeout(()=>request(el),0);
    }
    return el;
  }
  function attachHost(card){
    const id=rmId(card.dataset.appid),old=card.querySelector(':scope > .rmp-row');
    if(old&&old.dataset.pid===id)return;
    if(old){observer?.unobserve(old);visible.delete(old);old.remove();}
    if(id)card.append(row(id,'native'));
  }
  function stopOverview(){
    overviewObserver?.disconnect();overviewObserver=null;
  }
  const off=ctx.ui.onPage('/overview',body=>{
    stopOverview();if(!body||stopped)return;
    const grid=body.querySelector('#apps-grid')||body;
    const sel='.app-card[data-appid]';
    for(const card of grid.querySelectorAll(sel))attachHost(card);
    if(typeof w.MutationObserver!=='function')return;
    overviewObserver=new w.MutationObserver(entries=>{
      if(stopped)return;
      for(const e of entries){
        if(e.target.matches?.('.app-card'))attachHost(e.target);
        for(const n of e.addedNodes){
          if(n.nodeType!==1||n.classList.contains('rmp-row'))continue;
          if(n.matches(sel))attachHost(n);
          else for(const card of n.querySelectorAll(sel))attachHost(card);
        }
      }
    });
    overviewObserver.observe(grid,{childList:true,subtree:true,attributes:true,attributeFilter:['data-appid']});
  });
  const leave=ctx.ui.onPageLeave(path=>{if(path==='/overview')stopOverview();});
  return {row,seed,attachHost,dispose(){
    stopped=true;stopOverview();observer?.disconnect();off?.();leave?.();dropStyle?.();
    if(timer)w.clearTimeout(timer);if(localTimer)w.clearTimeout(localTimer);
    for(const el of d.querySelectorAll(selector))el.remove();
    visible.clear();available.clear();local.clear();queued.clear();
  }};
}


function rmGlyph(d,name){
 const paths={home:'M3 10 12 3l9 7v10h-6v-6H9v6H3z',library:'M5 3h14v18H5z M8 7h8 M8 11h8 M8 15h5',search:'M20 20l-4.1-4.1M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0z',trainers:'M13 3 4 14h7l-1 7 10-11h-7l1-7Z',saves:'M5 3h11l3 3v15H5z M8 3v6h8V3 M8 15h8v6H8z',import:'M12 3v11 M12 14l4.3-4.3 M12 14L7.7 9.7 M4 20h16',favorites:'m12 2 3.1 6.3 7 .9-5 4.9 1.2 7L12 18l-6.3 3.1 1.2-7-5-4.9 7-.9z',stats:'M4 21V13h4v8 M10 21V8h4v13 M16 21V3h4v18',settings:'M4 6h16 M4 12h16 M4 18h16 M8 4v4 M15 10v4 M10 16v4'};
 const svg=d.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
 const p=d.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',paths[name]);p.setAttribute('fill','none');p.setAttribute('stroke','currentColor');p.setAttribute('stroke-width','1.8');p.setAttribute('stroke-linejoin','round');p.setAttribute('stroke-linecap','round');svg.append(p);return svg;
}
const RM_EGG_KEY='reina-egg-lua-v1';
function rmEggUnlocked(win){try{return win?.localStorage?.getItem(RM_EGG_KEY)==='1';}catch{return false;}}
function rmEggBump(state,win,field){
  if(state.eggOpen||rmEggUnlocked(win)){state.eggOpen=true;return false;}
  const key=field==='nav'?'eggNavClicks':'eggTitleClicks';
  const n=(Number(state[key])||0)+1;state[key]=n;
  if(n<5)return false;
  state.eggOpen=true;
  try{win?.localStorage?.setItem(RM_EGG_KEY,'1');}catch{}
  return true;
}
export default async function activate(ctx){
 const d=ctx.ui.document,w=ctx.ui.window;
 const reinaStore=await createReinaStore(ctx);
 ctx.storage=reinaStore;
 prepareReinaTheme();
 const el=(tag,text,className)=>{const x=d.createElement(tag);if(text!==undefined)x.textContent=text;if(className)x.className=className;return x};
 const btn=(label,f,className='rm-control')=>{const x=el('button',label,className);x.type='button';x.addEventListener('click',f);return x};
 const check=(r)=>{if(r===false||r?.ok===false)throw new Error(r?.message||'操作未完成');return r};
 const toast=(msg,kind='info')=>ctx.notify(msg,kind);
 const cleanupStyle=ctx.ui.injectStyle([reinaShellCss,reinaHomeCss,reinaLibraryCss,reinaDetailsCss,reinaV32Css,reinaV34Css,reinaV35Css,reinaV37Css,reinaSavesCss,reinaLuaCss,reinaCollectionsCss,reinaDarkCss].join('\n'),RM_ID);
 const libraryState={},favoriteState={},searchState={},savesState={},statsState={range:'30D'};
 const platforms=rmPlatformCards(ctx,query);
 const organize=makeOrganizer(ctx);
 let favorites=new Set((ctx.storage?.get('favorites',[])||[]).map(rmId).filter(Boolean));
 let prefsReady=false, prefsChanged=false, summary={status:'not_requested'}, summaryGeneration=0, activity=[], mounts=new Set(), coverCache=new Map(), coverPending=[], coverActive=0;
 let dashboardChoice={}, currentDispose;
 function canImage(value){return typeof value==='string'&&value.length<=4000000&&/^data:image\/(?:png|jpe?g|gif|webp);base64,[a-z0-9+/=]+$/i.test(value)}
 function drain(){while(coverActive<4&&coverPending.length){
   const task=coverPending.shift();if(!task.img.isConnected){task.resolve('');if(coverCache.get(task.id)===task.promise)coverCache.delete(task.id);continue;}
   coverActive++;Promise.resolve().then(()=>ctx.call('game_cover',task.id)).then(result=>task.resolve(canImage(result)?result:'')).catch(()=>task.resolve('')).finally(()=>{coverActive--;drain()});
 }}
 function makeCover(id){
   const img=el('img');img.alt='';img.draggable=false;img.decoding='async';
   const valid=rmId(id);if(!valid)return img;
   // Run after the caller attaches the image; avoid fetching stale grids during rapid search.
   w.setTimeout(()=>{
     if(!img.isConnected)return;
     if(!coverCache.has(valid)){
       if(coverCache.size>=64)coverCache.delete(coverCache.keys().next().value);
       let resolve;const promise=new Promise(r=>{resolve=r});coverCache.set(valid,promise);
       coverPending.push({id:valid,img,resolve,promise});drain();
     }else{const queued=coverPending.find(task=>task.id===valid&&task.promise===coverCache.get(valid));if(queued)queued.img=img;}
     coverCache.get(valid)?.then(src=>{if(src&&img.isConnected){img.src=src;img.hidden=false;}});
   },0);
   return img;
 }
 async function query(kind,id,isActive=()=>true){
   if(!ctx.backend)return {status:'no_backend'};
   let r=await ctx.backend.call('begin',kind,id);
   for(let i=0;r?.state==='pending'&&i<42&&isActive();i++){
     const ticket=r.ticket;if(!ticket)return {status:'error'};
     await rmWait(300);if(!isActive())return {status:'cancelled'};
     const p=await ctx.backend.call('poll',ticket);r={...p,ticket};
   }
   return r?.data??{status:'error'};
 }
 const isFavorite=id=>favorites.has(String(id));
 async function persist(){
   prefsChanged=true;
   const list=[...favorites];ctx.storage?.remove?.('profile');ctx.storage?.set('favorites',list);
   if(ctx.backend)try{await ctx.backend.call('preferences_save',list)}catch{}
 }
 async function readPrefs(){
   if(prefsReady)return; prefsReady=true;
   if(ctx.backend)try{
     const saved=await ctx.backend.call('preferences_load');
     if(!prefsChanged&&saved?.found){
       if(Array.isArray(saved.favorites))favorites=new Set(saved.favorites.map(rmId).filter(Boolean));
     }
   }catch{}
 }
 function localStatus(result){
   const status=result?.status;
   if(status==='ok'){
     const source=result.accountSource==='active'?'当前登录的 Steam 账号':'本机最近登录的 Steam 账号';
     const time=Number.isFinite(result.updatedAt)?' · 缓存更新时间 '+new Date(result.updatedAt*1000).toLocaleString('zh-CN'):'';
     return source+time+'。未记录的字段显示「—」。';
   }
   return ({loading:'正在读取本机 Steam…',steam_not_found:'未找到 Windows 上的 Steam 客户端。',
     local_account_unknown:'未识别到本机 Steam 账号。请在 Steam 客户端登录后点刷新。',
     local_cache_missing:'这个账号尚未写入本地 Steam 记录。',local_read_error:'暂时读不到本地 Steam 记录，请稍后刷新。',
     no_backend:'插件后端不可用。',busy:'读取排队中，请稍后刷新。'})[status]||'本地 Steam 记录暂不可用。';
 }
 function mount(host){
   currentDispose?.();
   let disposed=false, page='home', detailFrom='library', selected=null, games=[], sequence=0, loading=true, failed=false, listGeneration=0;
   let installSync='idle';
    const luaReceipt={text:'',state:'',pending:false};
    let receiptVersion=0;
    function reportLua(text,state=''){
      luaReceipt.text=text;luaReceipt.state=state;
      const node=view.querySelector?.('.rmd-lua-receipt');
      if(node){node.textContent=text;node.dataset.state=state;}
      const opener=view.querySelector?.('.rm-lua-open');
      if(opener)opener.disabled=luaReceipt.pending;
    }
    function acceptLuaReceipt(result){
      if(disposed)return;
      ++receiptVersion;
      if(result?.cancelled||result?.canceled||(!result?.ok&&/取消/.test(result?.message||''))){
        reportLua('已取消主程序导入。');return;
      }
      if(typeof result?.ok!=='boolean'){
        reportLua('主程序没有返回明确结果，请在游戏仓库核对。');return;
      }
      const {ok,imported}=result;
      const count=Array.isArray(imported)&&imported.length?' · '+imported.length+' 项':'';
      reportLua('最近一次 · '+new Date().toLocaleTimeString('zh-CN',{hour12:false})+
        (ok?' · 主程序报告导入成功'+count:' · 导入失败，请查看主程序提示'),ok?'ok':'error');
      if(ok){
        // 整窗拖放是宿主接手的，这里顺手把「重启才生效」说清楚。
        const names=(Array.isArray(imported)?imported:[])
          .map(x=>x&&x.name).filter(Boolean).slice(0,2).join('、');
        toast('已导入'+(names?'：'+names:'')+'。重启 Steam 后生效','success');
        void reload(page==='trainers',true);
      }
    }
    // Window drops already belong to the host. Never replay them or assign
    // their result to the game currently on screen.
    function onLuaReceipt(event){if(event.detail)acceptLuaReceipt(event.detail);}
    w.addEventListener?.('steamunlock-lua-imported',onLuaReceipt);
    async function openLuaDialog(){
      if(disposed||luaReceipt.pending)return;
      const before=receiptVersion, startPage=sequence;
      luaReceipt.pending=true;reportLua('正在选择并核对本机文件…');
      try{
        // This host does not show a chooser when the path list is omitted.
        // Use the plugin's native dialog, not a browser-supplied fake path.
        const file=await ctx.backend.call('lua_pick',page==='detail'?selected.id:'');
        if(disposed||before!==receiptVersion)return;
        if(file?.cancelled||startPage!==sequence){reportLua('已取消主程序导入。');return;}
        if(file?.error){reportLua(file.error+' 未提交给主程序。','error');return;}
        if(!file?.path||!rmId(file.id)){reportLua('未选到有效的本机文件。','error');return;}
        const confirmed=await ctx.confirm('确认导入游戏目录','文件：'+file.name+'，AppID '+file.id+'。将交给主程序导入，不会替换插件副本。继续？');
        if(disposed||before!==receiptVersion)return;
        if(!confirmed||startPage!==sequence){reportLua('已取消主程序导入。');return;}
        reportLua('正在等待主程序返回导入结果…');
        const result=await ctx.call('import_lua_files',[file.path]);
        if(before===receiptVersion)acceptLuaReceipt(result);
      }catch{
        if(!disposed&&before===receiptVersion)reportLua('主程序未完成导入，请检查插件权限或重启主程序。','error');
      }finally{
        luaReceipt.pending=false;
        if(!disposed)reportLua(luaReceipt.text,luaReceipt.state);
      }
    }
   const trainerPrefs={all:false,query:'',visible:24};
   const shell=el('section',undefined,'rm-shell'), rail=el('nav',undefined,'rm-rail'), view=el('section',undefined,'rm-content');
   rail.setAttribute('aria-label','我的游戏+ 导航');shell.append(rail,view);host.prepend(shell);
   const nav=new Map();
   for(const [key,label] of Object.entries(RM_TITLES)){
     const n=btn('',()=>{if(key==='search'&&rmEggBump(searchState,w,'nav'))toast('彩蛋已解锁：提取已入库游戏LUA','success');go(key);},'rm-nav-btn');n.dataset.rmPage=key;n.append(rmGlyph(d,key),el('span',label));nav.set(key,n);rail.append(n);
   }
   function go(target){
     if(!Object.hasOwn(RM_TITLES,target))return;
     const entering=target==='trainers'&&page!=='detail'&&page!=='trainers';
     page=target;view.scrollTop=0;
     if(entering||target==='trainers'&&installSync==='idle')void reload(true);
     else paint();
   }
   function openGame(game){
     const id=rmId(game?.id??game);if(!id)return;
     selected=games.find(g=>g.id===id)||{id,name:String(game?.name||('AppID '+id)),installed:false};
     detailFrom=['search','favorites','trainers','stats'].includes(page)?page:'library';page='detail';view.scrollTop=0;paint();
   }
   async function launch(game){
     const id=rmId(game?.id??game);if(!id)return false;
     try{
       check(await ctx.call('game_launch',id));
       activity.unshift({id,name:String(game?.name||('AppID '+id)),at:Date.now()});activity=activity.slice(0,40);
       toast('已向 Steam 发出启动请求','success');
       // The active button owns its DOM; refresh the live feed without changing sections.
       if(!disposed&&page==='home'){
         const heroBtn=d.activeElement?.matches?.('button')?d.activeElement.textContent:null;
         paint();
         if(heroBtn){const same=[...view.querySelectorAll('button')].find(x=>x.textContent===heroBtn);same?.focus({preventScroll:true});}
       }return true;
     }catch(e){toast(String(e?.message||e),'error');return false}
   }
   const openExternal=async(kind,id,name)=>{if(!ctx.backend)throw new Error('插件后端不可用');return check(await ctx.backend.call('external',kind,id,name))};
   function toggleFavorite(game){
     const id=rmId(game?.id??game);if(!id)return false;
     if(favorites.has(id))favorites.delete(id);else favorites.add(id);
     void persist();return favorites.has(id);
   }
   async function loadSummary(force=false){
     if(disposed||(!force&&summary.status!=='not_requested'))return;
     const generation=++summaryGeneration;
     summary={status:'loading'};
     try{
       const value=await query('summary','',()=>generation===summaryGeneration&&!disposed);
       if(generation!==summaryGeneration||disposed)return;
       summary=value;
     }catch{if(generation!==summaryGeneration||disposed)return;summary={status:'error'};}
     if(page==='home'||page==='stats'||page==='settings')paint();
   }
   function paint(){
     if(disposed)return;
     const seq=++sequence;
     for(const [key,n] of nav){if(key===page||(page==='detail'&&key===detailFrom))n.setAttribute('aria-current','page');else n.removeAttribute('aria-current');}
     try{w.dispatchEvent(new CustomEvent('steamunlock-gameplus-page',{detail:{page,from:detailFrom}}));}catch{}
     view.replaceChildren();
     const isActive=()=>!disposed&&sequence===seq;
     const api={items:games,activity,summary,dashboardChoice,platforms,makeCover,openGame,launch,go,libraryState,organize,
       readStats:()=>ctx.backend.call('library_stats'),
       refresh:reload, game:selected, query,openExternal,isActive,toast,isFavorite,toggleFavorite,detailFrom,
       openStoreSearch:async term=>check(await ctx.backend.call('external_search',term)),confirm:(title,body)=>ctx.confirm(title,body),
        luaReceipt,openLuaDialog,luaInspect:(id,name,data)=>ctx.backend.call('lua_inspect',id,name,data),
        luaLoad:id=>ctx.backend.call('lua_load',id),luaSave:(id,name,data)=>ctx.backend.call('lua_save',id,name,data),luaRemove:id=>ctx.backend.call('lua_remove',id),
        luaRecipe:(name,data)=>ctx.backend.call('lua_recipe',name,data),
        luaImport:(name,data)=>ctx.backend.call('lua_import',name,data),
        luaSteamState:()=>ctx.backend.call('lua_steam_state'),
        luaReveal:()=>ctx.backend.call('lua_reveal'),
        steamRestart:()=>ctx.backend.call('steam_restart'),
        oScan:()=>ctx.backend.call('o_scan'),oText:id=>ctx.backend.call('o_text',id),
        oExport:()=>ctx.backend.call('o_export'),
        luaCopies:()=>ctx.backend.call('lua_copies'),
        luaImportSaved:id=>ctx.backend.call('lua_import_saved',id),
       hubKeyState:()=>ctx.backend.call('hub_key_state'),hubKeySave:key=>ctx.backend.call('hub_key_save',key),
       hubKeyClear:()=>ctx.backend.call('hub_key_clear'),hubSearch:term=>ctx.backend.call('hub_search',term),
       openGameCollections:(game,done)=>openGameCollections(d,api,game,done),
       openCollections:()=>openCollectionManager(d,api),
       openCollection:id=>{if(!id)return;libraryState.category='col:'+id;libraryState.page=1;page='library';view.scrollTop=0;paint();},
       steamCollections:()=>ctx.backend.call('steam_collections'),
       steamLibrary:term=>query('steam_library',term),
       steamKeyState:()=>ctx.backend.call('steam_key_state'),
       steamKeySave:key=>ctx.backend.call('steam_key_save',key),
       steamKeyClear:()=>ctx.backend.call('steam_key_clear'),
       hubUsage:()=>ctx.backend.call('hub_usage'),hubImage:url=>ctx.backend.call('hub_image',url),
       hubLookup:id=>ctx.backend.call('hub_lookup',id),steamName:id=>ctx.backend.call('steam_name',id),
       trainerCheck:(term,id)=>ctx.backend.call('trainer_check',term,id||''),
       hubLua:(id,part)=>ctx.backend.call('hub_lua',id,part),
       depotStatus:()=>ctx.backend.call('depot_status'),depotUpdate:()=>ctx.backend.call('depot_update'),
       depotLua:(id,part)=>ctx.backend.call('depot_lua',id,part),
       trainerOpen:async(mode,value)=>check(await ctx.backend.call('trainer_open',mode,value)),
       trainerOpenLocal:async()=>check(await ctx.backend.call('trainer_open_local')),
       openSaves:(game,account)=>{Object.assign(savesState,{tab:game?'folder':'settings',game,account,rel:''});go('saves');},
       saveState:(id='')=>ctx.backend.call('save_state',id),
       saveList:(account,id,rel)=>ctx.backend.call('save_list',account,id,rel||''),
       saveCover:id=>ctx.backend.call('save_cover',id),
       saveBackup:(account,id,force)=>ctx.backend.call('save_backup',account,id,!!force),
       saveBackups:()=>ctx.backend.call('save_backups'),saveRestore:name=>ctx.backend.call('save_restore',name),
       saveDelete:name=>ctx.backend.call('save_delete',name),
       saveOpen:(account,id,rel)=>ctx.backend.call('save_open',account,id,rel||''),
       saveShow:name=>ctx.backend.call('save_show',name||''),
       saveRevealRoot:()=>ctx.backend.call('save_reveal_root'),
       saveSettings:(root,dir)=>ctx.backend.call('save_settings',root,dir),
       trainerSave:async(url,stillActive,onDialog)=>{
         let r=check(await ctx.backend.call('trainer_download',url));
         for(let i=0;i<175&&r?.state==='pending'&&stillActive();i++){
           const ticket=r.ticket;await rmWait(400);
           if(!stillActive())return null;
           const next=await ctx.backend.call('poll',ticket);
           r={...next,ticket};
         }
         if(r?.data?.status==='prepared'&&stillActive()){
           onDialog(r.data.extension);
           return check(await ctx.backend.call('trainer_save',r.ticket));
         }
         return r?.data??{status:'error',message:'下载超时，请重试。'};
       }};
     if(page==='home'){
       if(loading||failed){const line=el('p',failed?'游戏库暂时读取失败。':'正在读取 SteamUnlock 游戏库…','rm-cue');if(failed){line.append(' ',btn('重试',()=>void reload()));}view.append(line);}
       renderReinaHome(view,api);return;
     }
     if(page==='library'){renderReinaLibrary(view,api);return;}
     if(page==='trainers'){
       renderRmTrainers(view,{...api,loading,failed,installSync,refresh:()=>reload(true)},trainerPrefs);
       return;
     }
     if(page==='search'){renderRmSearch(view,api,searchState);return;}
     if(page==='saves'){renderReinaSaves(view,api,savesState);return;}
    if(page==='import'){renderRmImport(view,api);return;}
     if(page==='favorites'){
       const list=[...favorites].map(id=>games.find(g=>g.id===id)||{id,name:'AppID '+id,installed:false});
       const head=el('div',undefined,'rm-empty-page');head.append(el('h2','收藏夹'),el('p',list.length?'你收藏的游戏会留在这里。':'从游戏详情点「收藏」，就能在这里快速找到。'));view.append(head);
       if(list.length)renderReinaLibrary(view,{...api,items:list,libraryState:favoriteState,sectionTitle:'我的收藏'});else head.append(btn('去游戏仓库',()=>go('library')));
       return;
     }
     if(page==='detail'&&selected){renderReinaDetails(view,api);return;}
     if(page==='settings'){
       const panel=el('section',undefined,'rm-setting-panel');panel.append(el('h2','设置'),
         el('p','时长只读本机 Steam 客户端的缓存，不连接个人资料，不上传数据。'),
         el('p',localStatus(summary)),btn('重新读取本地记录',()=>{void loadSummary(true);paint();}));
      view.append(panel,renderHubKeyPanel(),renderSteamKeyPanel(),renderDepotPanel());return;
     }
     if(page==='stats'){
       renderStats(view,api,statsState);return;
     }
   }
  // HubcapDB 的 Key 只在设置里维护；保存后输入框收起，页面只显示掩码。
  function renderHubKeyPanel(){
    const panel=el('section',undefined,'rm-setting-panel rm-hub-key');
    panel.append(el('h2','HubcapDB API Key'),
      el('p','「额外搜索」里的 Lua 清单用它下载。Key 只保存在本机插件数据里，保存后输入框会收起、不再回显，页面上只显示首尾各 4 位，也不会写入日志或发送给页面。'),
      el('p','在 hubcapmanifest.com 的账号页创建；每次清单下载会占用你的每日额度。'));
    const line=el('div',undefined,'rm-form-line');
    const input=el('input');input.type='password';input.autocomplete='off';input.spellcheck=false;
    input.placeholder='粘贴 HubcapDB API Key';input.setAttribute('aria-label','HubcapDB API Key');
    const save=btn('保存 Key',()=>void doSave(),'rm-control rm-primary');
    const cancel=btn('取消',()=>{editing=false;input.value='';repaint();});
    const swap=btn('更换 Key',()=>{editing=true;repaint();input.focus();});
    const clear=btn('清除 Key',()=>void doClear());
    line.append(input,save,cancel);
    const actions=el('div',undefined,'rm-form-line');
    actions.append(swap,clear);
    const note=el('p',undefined,'rmd-note');note.setAttribute('role','status');
    panel.append(line,actions,note);
    let state={saved:false,mask:''},editing=false;
    function repaint(quota){
      // 已保存且不在更换时，整行输入框收起，只留掩码说明。
      const typing=!state.saved||editing;
      line.hidden=!typing;
      swap.hidden=!state.saved||editing;
      clear.hidden=!state.saved;
      clear.disabled=!state.saved;
      if(typing){
        note.textContent=state.saved?'当前 '+state.mask+'，输入新的 Key 后保存即替换。':'尚未保存 Key，Lua 清单无法下载。';
      }else{
        note.textContent='已保存 '+state.mask+'。'+(quota||'');
      }
    }
    async function readState(){
      try{
        const r=await ctx.backend.call('hub_key_state');
        state={saved:!!r?.saved,mask:String(r?.mask||'')};
        if(!state.saved){repaint();return;}
        repaint('');
        const u=await ctx.backend.call('hub_usage');
        const quota=u?.status==='ok'?[Number.isFinite(u.used)&&Number.isFinite(u.limit)?'今日已用 '+u.used+' / '+u.limit+' 次':'',
          u.user?'账号 '+u.user:'',u.expires?'有效期至 '+String(u.expires).replace('T',' ').slice(0,16):''].filter(Boolean).join(' · '):'';
        repaint(quota);
      }catch(e){note.textContent=String(e?.message||'读取 Key 状态失败。');}
    }
    async function doSave(){
      const value=input.value.trim();if(!value)return;
      save.disabled=true;
      try{
        const r=await ctx.backend.call('hub_key_save',value);
        state={saved:!!r?.saved,mask:String(r?.mask||'')};
        input.value='';editing=false;repaint('');toast('已保存 HubcapDB API Key','success');
        void readState();
      }catch(e){note.textContent=String(e?.message||'保存失败。');}
      finally{save.disabled=false;}
    }
    async function doClear(){
      const ok=await ctx.confirm('清除 API Key','只清除本机插件里保存的 Key，网站上的 Key 仍然有效。继续？');
      if(!ok)return;
      try{
        const r=await ctx.backend.call('hub_key_clear');
        state={saved:!!r?.saved,mask:String(r?.mask||'')};editing=false;repaint('');
      }catch(e){note.textContent=String(e?.message||'清除失败。');}
    }
    repaint();
    void readState();
    return panel;
  }
  // Steam Web API Key 只用于「额外搜索 → 我的 Steam 库」读取完整拥有游戏；
  // 不保存也能用本机索引。与 HubcapDB Key 相同：只存本机插件数据、只显示掩码。
  function renderSteamKeyPanel(){
    const panel=el('section',undefined,'rm-setting-panel rm-hub-key rm-steam-key');
    panel.append(el('h2','Steam Web API Key'),
      el('p','「额外搜索 → 我的 Steam 库」优先用它读取完整的拥有游戏列表；不保存 Key 时使用本机 Steam 索引和插件游戏库。'),
      el('p','在 steamcommunity.com/dev/apikey 免费申请（域名可填 localhost）。Key 只保存在本机插件数据里，只显示掩码，不写入日志或发送给页面。'));
    const line=el('div',undefined,'rm-form-line');
    const input=el('input');input.type='password';input.autocomplete='off';input.spellcheck=false;
    input.placeholder='粘贴 Steam Web API Key（32 位）';input.setAttribute('aria-label','Steam Web API Key');
    const save=btn('保存 Key',()=>void doSave(),'rm-control rm-primary');
    const cancel=btn('取消',()=>{editing=false;input.value='';repaint();});
    const swap=btn('更换 Key',()=>{editing=true;repaint();input.focus();});
    const clear=btn('清除 Key',()=>void doClear());
    line.append(input,save,cancel);
    const actions=el('div',undefined,'rm-form-line');actions.append(swap,clear);
    const note=el('p',undefined,'rmd-note');note.setAttribute('role','status');
    panel.append(line,actions,note);
    let state={saved:false,mask:'',steamid64:'',account:''},editing=false;
    function repaint(){
      const typing=!state.saved||editing;
      line.hidden=!typing;swap.hidden=!state.saved||editing;clear.hidden=!state.saved;clear.disabled=!state.saved;
      const account=state.steamid64?'当前 Steam 账号 '+state.steamid64+'。':state.account==='steam_not_found'?'未找到本机 Steam 客户端。':state.account==='local_account_unknown'?'未识别到本机 Steam 账号，请登录 Steam。':'';
      if(typing)note.textContent=(state.saved?'当前 '+state.mask+'，输入新的 Key 后保存即替换。':'尚未保存 Key，使用本机 Steam 索引。')+account;
      else note.textContent='已保存 '+state.mask+'。'+account+'「我的 Steam 库」将使用 Steam API 查询。';
    }
    async function readState(){
      try{
        const r=await ctx.backend.call('steam_key_state');
        state={saved:!!r?.saved,mask:String(r?.mask||''),steamid64:String(r?.steamid64||''),account:String(r?.account||'')};
        repaint();
      }catch(e){note.textContent='读取 Steam API Key 状态失败。';}
    }
    async function doSave(){
      const value=input.value.trim();if(!value)return;
      save.disabled=true;
      try{
        const r=await ctx.backend.call('steam_key_save',value);
        state={saved:!!r?.saved,mask:String(r?.mask||''),steamid64:String(r?.steamid64||''),account:String(r?.account||'')};
        input.value='';editing=false;repaint();toast('已保存 Steam Web API Key','success');
      }catch(e){note.textContent=String(e?.message||'保存失败。');}
      finally{save.disabled=false;}
    }
    async function doClear(){
      const ok=await ctx.confirm('清除 Steam Web API Key','只清除本机插件里保存的 Key，Steam 账号上的 Key 仍然有效。继续？');
      if(!ok)return;
      try{
        const r=await ctx.backend.call('steam_key_clear');
        state={saved:!!r?.saved,mask:String(r?.mask||''),steamid64:String(r?.steamid64||''),account:String(r?.account||'')};
        editing=false;repaint();
      }catch(e){note.textContent=String(e?.message||'清除失败。');}
    }
    repaint();
    void readState();
    return panel;
  }

  const DEPOT_TTL=24*60*60*1000;
  const depotState={status:null,busy:false,error:'',checkedAt:0};
  const depotWatchers=new Set();
  let depotTask=null,depotAutoAt=0;
  const depotNeedsUpdate=r=>!!r&&r.status==='ok'&&(!r.ready||!r.tokens||(Number(r.updatedTs)>0&&Date.now()-Number(r.updatedTs)>DEPOT_TTL));
  function setDepot(patch){
    Object.assign(depotState,patch);
    for(const fn of [...depotWatchers]){
      if(fn.panel&&!fn.panel.isConnected){depotWatchers.delete(fn);continue;}
      try{fn();}catch{}
    }
  }
  function runDepotUpdate(){
    if(depotTask)return depotTask;
    depotAutoAt=Date.now();
    depotTask=(async()=>{
      setDepot({busy:true,error:''});
      let r;
      try{r=await ctx.backend.call('depot_update');}
      catch(e){r={status:'error',message:String(e?.message||'更新本地数据库失败。')};}
      if(r?.status==='ok')setDepot({status:r,busy:false,error:'',checkedAt:Date.now()});
      else setDepot({busy:false,error:String(r?.message||'更新本地数据库失败。')});
      return r;
    })().finally(()=>{depotTask=null;});
    return depotTask;
  }
  function depotCheck(force=false){
    if(!ctx.backend)return Promise.resolve(null);
    if(depotTask)return depotTask;
    const now=Date.now();
    if(!force&&depotAutoAt&&now-depotAutoAt<10*60*1000)return Promise.resolve(depotState.status);
    depotAutoAt=now;
    depotTask=(async()=>{
      let r;
      try{r=await ctx.backend.call('depot_status');}
      catch(e){r={status:'error',message:String(e?.message||'读取本地数据库状态失败。')};}
      if(r?.status==='ok'&&!depotNeedsUpdate(r)){
        setDepot({status:r,busy:false,error:'',checkedAt:Date.now()});
        return r;
      }
      if(r?.status!=='ok'){
        setDepot({status:r,busy:false,error:String(r?.message||'读取本地数据库状态失败。'),checkedAt:Date.now()});
        return r;
      }
      setDepot({status:r,busy:true,error:''});
      let u;
      try{u=await ctx.backend.call('depot_update');}
      catch(e){u={status:'error',message:String(e?.message||'更新本地数据库失败。')};}
      if(u?.status==='ok')setDepot({status:u,busy:false,error:'',checkedAt:Date.now()});
      else setDepot({busy:false,error:String(u?.message||'更新本地数据库失败。')});
      return u;
    })().finally(()=>{depotTask=null;});
    return depotTask;
  }
  function renderDepotPanel(){
    const panel=el('section',undefined,'rm-setting-panel rm-hub-key rm-depot-panel');
    panel.append(el('h2','本地密钥数据库'));
    const line=el('div',undefined,'rm-form-line');
    const update=btn('更新本地数据库',()=>void doUpdate(),'rm-control rm-primary rm-depot-update');
    line.append(update);
    const note=el('p',undefined,'rmd-note rm-depot-status');note.setAttribute('role','status');
    panel.append(line,note);
    function paint(){
      const r=depotState.status;
      if(depotState.busy){
        note.textContent='正在更新…';line.hidden=true;update.hidden=true;
        return;
      }
      if(depotState.error){
        note.textContent=depotState.error;line.hidden=false;update.hidden=false;update.disabled=false;update.textContent='更新本地数据库';
        return;
      }
      if(r?.status==='ok'&&r.ready){
        note.textContent='已就绪'+(r.updated?' · 更新于 '+r.updated:'');
        line.hidden=true;update.hidden=true;
        return;
      }
      note.textContent='';line.hidden=true;update.hidden=true;
    }
    async function doUpdate(){
      if(depotState.busy)return;
      const r=await runDepotUpdate();
      if(r?.status==='ok')toast('本地数据库已更新','success');
    }
    const onState=()=>{if(panel.isConnected)paint();};
    onState.panel=panel;
    depotWatchers.add(onState);
    paint();
    void depotCheck(true);
    return panel;
  }

  async function reload(live=false,background=false){
     const gen=++listGeneration;loading=true;failed=false;installSync='idle';
     if(!background)paint();
     try{
       const r=check(await ctx.call('games_list'));if(disposed||gen!==listGeneration)return;
       if(!Array.isArray(r?.items))throw new Error('游戏列表不可用');
       const unique=new Map();
       for(const x of r.items){
         const id=rmId(x?.appid??x?.app_id);
         if(id&&(x.platforms||x.oslist))platforms.seed(id,x.platforms||x.oslist);
         if(id&&!unique.has(id))unique.set(id,{id,name:String(x.name||('AppID '+id)),installed:x.installed===true||x.installed===1});
       }
       const fresh=[...unique.values()];
       if(live){
         installSync='fresh';
         for(let i=0;i<fresh.length;i+=100){
           const rows=fresh.slice(i,i+100);
           try{
             const states=await ctx.call('game_install_states',rows.map(g=>g.id));
             if(disposed||gen!==listGeneration)return;
             if(!states?.ok||!states.items||typeof states.items!=='object')throw new Error('状态不可用');
             for(const g of rows){
               const value=states.items[g.id]?.installed;
               if(typeof value==='boolean'||value===0||value===1)g.installed=value===true||value===1;
               else installSync='snapshot';
             }
           }catch{if(disposed||gen!==listGeneration)return;installSync='snapshot';}
         }
       }
       games=fresh;
       if(!r.remote_error)organize.observe(r.items);
     }catch{if(disposed||gen!==listGeneration)return;failed=true;}
     loading=false;
     // Never discard a pending preview, edit or confirmation when a drop finishes.
     if(!background||['home','library','favorites','trainers'].includes(page))paint();
   }
   const dispose=()=>{
     if(disposed)return;
     disposed=true;sequence++;
     w.removeEventListener?.('steamunlock-lua-imported',onLuaReceipt);
     if(summary.status==='loading'){summaryGeneration++;summary={status:'not_requested'};}
     shell.remove();mounts.delete(dispose);
   };
   mounts.add(dispose);currentDispose=dispose;paint();
   w.setTimeout(()=>{if(disposed||!shell.isConnected)return;void reload();void readPrefs().then(()=>{if(!disposed){if(page!=='settings'&&page!=='detail')paint();void loadSummary();}});},0);
   void depotCheck(false);
   return dispose;
 }
  ctx.registerPage({path:RM_PATH,title:'我的游戏+',render:mount});

// 宿主的「游戏」页也挂同样的图标：整页每个 .game-card[data-appid] 都补一个，
// 卡片是复用的，所以用 MutationObserver 盯着网格，只补还没挂过的。
let hostObserver,hostFrame=0;
// 宿主卡片不在插件页面里，只需要拿到后端查询入口。
const hostApi={trainerCheck:(term,id)=>ctx.backend.call('trainer_check',term,id||'')};
function decorateHostCards(root){
  if(!root)return;
  const hostDoc=root.ownerDocument;if(!hostDoc)return;
  for(const card of root.querySelectorAll('.game-card')){
    platforms.attachHost(card);
    if(!card.dataset.appid||card.querySelector('.rm-host-probe'))continue;
    const id=card.dataset.appid||'';
    const name=(card.querySelector('.game-name')?.textContent||'').trim()||('AppID '+id);
    const probe=trainerProbe(hostDoc,hostApi,name,{as:'button',className:'rm-host-probe',id});
    (card.querySelector('.game-cover')||card).append(probe);
  }
}
function watchHost(body){
  const grid=body.querySelector('#games-grid')||body;
  const hostWin=(body.ownerDocument||{}).defaultView||w;
  decorateHostCards(grid);
  hostObserver?.disconnect();
  if(typeof hostWin.MutationObserver!=='function')return;
  hostObserver=new hostWin.MutationObserver(()=>{
    if(hostFrame)return;
    hostFrame=hostWin.requestAnimationFrame(()=>{hostFrame=0;decorateHostCards(grid);});
  });
  hostObserver.observe(grid,{childList:true,subtree:true,attributes:true,attributeFilter:['data-appid']});
}
const hostGames=ctx.ui.onPage('/games',body=>{
  if(!body)return;
  watchHost(body);
});
const stopHost=()=>{
  hostObserver?.disconnect();hostObserver=undefined;
  if(hostFrame){w.cancelAnimationFrame(hostFrame);hostFrame=0;}
};
const leaveHost=ctx.ui.onPageLeave(path=>{if(path==='/games')stopHost();});
const reinaShellCleanup=setupReinaShell(ctx);
return ()=>{for(const drop of [...mounts])drop();stopHost();platforms.dispose();hostGames?.();leaveHost?.();cleanupStyle?.();reinaShellCleanup?.();};
}

// Home is intentionally self-contained. All visible game data comes from the host.
function renderReinaHome(body, api) {
  const doc = body.ownerDocument;
  const node = (tag, cls, value) => {
    const el = doc.createElement(tag);
    if (cls) el.className = cls;
    if (value !== undefined) el.textContent = value;
    return el;
  };
  const paths = {
    game:'M7 5h10c2 0 3 1.4 3.5 4.5l1.3 7a2.4 2.4 0 0 1-4.2 2L15 15.8H9l-2.6 2.7a2.4 2.4 0 0 1-4.2-2l1.3-7C4 6.4 5 5 7 5ZM8 9v4m-2-2h4m5 1h.2m2-2h.2',
    clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4.5 2.5',
    today:'M6 3v4m12-4v4M3 9h18M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 13h3v3H7Z',
    calendar:'M6 3v4m12-4v4M3 9h18M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 13h.2M12 13h.2M17 13h.2M7 17h.2M12 17h.2M17 17h.2',
    play:'M7 4.3v15.4l12-7.7Z',
    info:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 11v5m0-9v.2',
    history:'M3.4 11a9 9 0 1 1 2.1 7M1 10l2.5 3 3-3M12 7v5l3.5 2',
    dice:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM7 7h.1M17 7h.1M12 12h.1M7 17h.1M17 17h.1',
    refresh:'M20 11a8 8 0 1 0-1.2 5.4M20 5v6h-6',
    library:'M4 4v16M9 4v16m5-15 5 15'
  };
  const icon = (name, size=20) => {
    const svg = doc.createElementNS('http://www.w3.org/2000/svg','svg');
    const path = doc.createElementNS(svg.namespaceURI,'path');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('width', size); svg.setAttribute('height', size);
    path.setAttribute('d',paths[name]);
    path.setAttribute('stroke','currentColor');
    path.setAttribute('fill',name==='play'?'currentColor':'none');
    path.setAttribute('stroke-width',name==='play'?'1':'2.1');
    path.setAttribute('stroke-linecap','round');
    path.setAttribute('stroke-linejoin','round');
    svg.append(path);
    return svg;
  };
  const button = (cls,label,handler,ico,iconOnly=false) => {
    const btn = node('button',cls);
    btn.type = 'button';
    if (ico) btn.append(icon(ico, iconOnly ? 20 : 17));
    if (iconOnly) { btn.title=label;btn.setAttribute('aria-label',label); }
    else btn.append(doc.createTextNode(label));
    btn.addEventListener('click',handler);
    return btn;
  };
  const home = node('section','rm-home');
  home.setAttribute('aria-label','我的游戏首页');
  const items = Array.isArray(api.items) ? api.items : [];
  const choice = api.dashboardChoice || {};
  const byId = new Map(items.map(g=>[String(g.id),g]));
  const title = game => String(game.name||'AppID '+game.id);
  const asDate = value => {
    const n = Number(value);
    return new Date(Number.isFinite(n) && n>0 ? (n<1e11?n*1000:n) : value);
  };
  const stamp = event => +asDate(event.at);
  const recent = events => events.filter(e=>e && e.id && e.at && Number.isFinite(stamp(e)))
    .slice().sort((a,b)=>stamp(b)-stamp(a));
  let activity = recent(api.activity||[]);
  const lastGame = activity.map(a=>byId.get(String(a.id))).find(g=>g && g.installed);
  const primary = lastGame || items.find(g=>g.installed) || items[0];
  const dateStart = span => {
    const d = new Date();
    d.setHours(0,0,0,0);
    if (span==='week') d.setDate(d.getDate()-(d.getDay()+6)%7);
    if (span==='month') d.setDate(1);
    if (span==='yesterday') d.setDate(d.getDate()-1);
    return +d;
  };
  const timeLabel = when => asDate(when).toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit',hour12:false});
  const dayLabel = when => {
    const d = asDate(when);
    if (+d>=dateStart('today')) return '今天';
    if (+d>=dateStart('yesterday')) return '昨天';
    return d.toLocaleDateString('zh-CN',{month:'long',day:'numeric',...(d.getFullYear()===new Date().getFullYear()?{}:{year:'numeric'})});
  };
  const cover = (game, kind) => {
    const art = node('span','rh-art '+kind);
    art.setAttribute('aria-hidden','true');
    // A CSS landscape remains visible until the real Steam art has loaded.
    art.append(node('span','rh-scene'));
    if (game) {
      const img = api.makeCover(game.id);
      img.alt = '';
      img.addEventListener('error',()=>{img.hidden=true;});
      img.addEventListener('load',()=>{img.hidden=false;});
      if (kind==='rh-poster' || kind==='rh-backdrop') img.loading='eager';
      art.append(img);
    }
    return art;
  };
  const toggle = (opts,initial,label,onSelect) => {
    const group = node('div','rh-segments');
    group.setAttribute('role','group'); group.setAttribute('aria-label',label);
    for (const [key,text] of opts) {
      const btn = button('rh-segment',text,()=>{
        for (const child of group.children) child.setAttribute('aria-pressed',String(child===btn));
        onSelect(key);
      });
      btn.setAttribute('aria-pressed',String(key===initial)); group.append(btn);
    }
    return group;
  };

  const stats = node('section','rh-panel rh-stats');
  stats.setAttribute('aria-label','游戏库统计');
  const statistic = (ico,text,value) => {
    const block = node('div','rh-metric'), data = node('div','rh-values');
    const label = node('span','rh-label',text), number = node('strong','rh-number',value);
    data.append(label,number); block.append(icon(ico,22),data); stats.append(block);
    return {block,label,number};
  };
  statistic('game','总游戏数',items.length);
  const summary = api.summary || {};
  const duration = mins => summary.status==='ok' && Number.isFinite(mins) && mins>=0 ?
    (mins<60?mins+' 分钟':(mins/60).toLocaleString('zh-CN',{maximumFractionDigits:1})+' 小时') : '—';
  const total = statistic('clock','本地累计时长',duration(summary.totalMinutes));
  const biweekly = statistic('today','近两周记录',duration(summary.recentMinutes));
  for (const metric of [total,biweekly]) {
    metric.block.title=summary.status==='ok'?'来自本机 Steam 缓存中已有的记录':'本机 Steam 缓存暂无该数据。';
  }
  const period = statistic('calendar','本周启动','—');
  let range=choice.range==='month'?'month':'week';
  let launches=null;
  const dayKey = ts => {
    const d = new Date(ts), pad = n => String(n).padStart(2,'0');
    return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
  };
  function updateStats() {
    period.label.textContent = range==='week'?'本周启动':'本月启动';
    if (!launches) { period.number.textContent='—'; return; }
    const from = dayKey(dateStart(range)), to = dayKey(Date.now());
    let count = 0;
    for (const [day,n] of Object.entries(launches)) {
      if (day>=from && day<=to) count += Number(n)||0;
    }
    period.number.textContent = count+' 次';
  }
  period.block.title = '来自本机 Steam 游戏日志的启动记录。';
  period.block.append(toggle([['week','周'],['month','月']],range,'统计周期',key=>{choice.range=range=key;updateStats();}));
  const main = node('div','rh-main');
  const hero = node('article','rh-hero'), copy = node('div','rh-copy');
  const last = node('p','rh-last'), actions = node('div','rh-actions');
  const status = node('span','rh-status'); status.setAttribute('role','status');
  const launching = new Set();
  const startButton = game => {
    const btn = button('rh-start','启动游戏',async ()=>{
      const key = String(game.id);
      if (launching.has(key)) return;
      launching.add(key);
      const setBusy = busy => {
        for (const b of home.querySelectorAll('.rh-start')) {
          if (b.dataset.appid!==key) continue;
          b.disabled=busy; b.setAttribute('aria-busy',String(busy));
        }
      };
      setBusy(true);
      const before = (api.activity||[]).find(e=>String(e.id)===key);
      const beforeTime = before && stamp(before);
      try {
        const ok = await api.launch(game);
        if (!ok || home.parentNode!==body) return;
        // The host owns persistence; fall back to a local event for this view
        // only if the API did not expose the newly dispatched request.
        const newest = recent(api.activity||[]).find(e=>String(e.id)===key);
        const event = newest && stamp(newest)!==beforeTime ? newest : {id:game.id,name:title(game),at:Date.now()};
        activity=recent([event,...activity]);
        status.textContent='已向 Steam 请求启动 '+title(game);
        refresh();
      } catch (_) {
        status.textContent='未能发送启动请求，请检查 Steam 是否可用。';
      } finally { launching.delete(key); setBusy(false); }
    },'play');
    btn.dataset.appid=String(game.id); btn.disabled=launching.has(String(game.id));
    return btn;
  };
  function detailsButton(game,iconOnly=false) {
    return button(iconOnly?'rh-info':'rh-details',iconOnly?'查看详情：'+title(game):'查看详情',()=>api.openGame(game),'info',iconOnly);
  }
  hero.append(cover(primary,'rh-backdrop'));
  if (primary) {
    const heading=node('h2','rh-title',title(primary)); heading.title=title(primary);
    copy.append(node('span','rh-badge','启动游戏'),heading,last,
      node('p','rh-summary',(primary.installed?'已安装':'未安装')+' · AppID '+primary.id));
    copy.append(api.platforms.row(primary.id,'hero'));
      actions.append(startButton(primary),detailsButton(primary));
    const poster=button('rh-portrait','查看详情：'+title(primary),()=>api.openGame(primary),null,true);
    poster.append(cover(primary,'rh-poster')); hero.append(poster);
  } else {
    copy.append(node('span','rh-badge','我的游戏+'),node('h2','rh-title','游戏库还是空的'),
      node('p','rh-summary','输入游戏名或 AppID 查找游戏。'));
    actions.append(button('rh-start','前往游戏库',()=>api.go('library'),'library'));
  }
  copy.append(actions); hero.append(copy);

  const random = node('section','rh-panel rh-random');
  const randomHead = node('div','rh-head'), randomTitle=node('h3','rh-heading');
  randomTitle.append(icon('dice',21),'随机游戏'); randomHead.append(randomTitle);
  const row=node('div','rh-random-row'); row.setAttribute('aria-live','polite');
  let pick=byId.get(String(choice.randomId)) || primary;
  const change = (select=true) => {
    const others=items.filter(g=>!pick || String(g.id)!==String(pick.id));
    if (select && others.length) pick=others[Math.floor(Math.random()*others.length)];
    if (pick) choice.randomId=pick.id;
    row.replaceChildren();
    if (!pick) { row.append(node('p','rh-note','游戏库中有游戏后，这里会随机推荐一款。'));return; }
    const game=pick;
    const info=button('rh-game-link','查看详情：'+title(game),()=>api.openGame(game),null,true);
    const desc=node('span','rh-description');
    const name=node('strong','rh-game-name',title(game));
    const tags=node('span','rh-tags');
    tags.append(node('span','rh-tag','Steam'),node('span','rh-tag',game.installed?'已安装':'未安装'));
    desc.append(name,node('span','rh-note','AppID '+game.id),tags,api.platforms.row(game.id,'mini'));
    info.append(cover(game,'rh-thumb'),desc);
    row.append(info,detailsButton(game,true),startButton(game));
  };
  if (items.length>1) randomHead.append(button('rh-refresh','换一个',change,'refresh'));
  random.append(randomHead,row); change(!byId.has(String(choice.randomId)));

  const feed=node('aside','rh-panel rh-activity'), feedHead=node('div','rh-head'), feedTitle=node('h3','rh-heading');
  feedTitle.append(icon('history',22),'动态');
  let filter=['today','week'].includes(choice.filter)?choice.filter:'all';
  feedHead.append(feedTitle,toggle([['all','全部'],['today','今天'],['week','本周']],filter,'筛选启动记录',key=>{choice.filter=filter=key;renderFeed();}));
  const timeline=node('div','rh-timeline');
  feed.append(feedHead,timeline);
  function renderFeed() {
    timeline.replaceChildren();
    const entries=activity.filter(e=>filter==='all'||stamp(e)>=dateStart(filter));
    if (!entries.length) {
      const blank=node('div','rh-blank');
      blank.append(icon('history',36),node('strong','',filter==='all'?'暂无动态':'这段时间没有启动记录'));
      if (filter==='all') blank.append(node('p','rh-note','从这里启动游戏后，记录会显示在这里。'));
      timeline.append(blank); return;
    }
    let prev='';
    for (const e of entries) {
      const day=dayLabel(e.at);
      if (day!==prev) {timeline.append(node('h4','rh-day',day));prev=day;}
      const game=byId.get(String(e.id))||{id:e.id,name:e.name};
      const entry=button('rh-event','查看详情：'+title(game),()=>api.openGame(game),null,true);
      const marker=node('span','rh-marker'); marker.append(icon('play',12));
      const text=node('span','rh-event-text'), when=node('time','rh-note',timeLabel(e.at));
      when.dateTime=asDate(e.at).toISOString();
      text.append(node('strong','rh-event-name','请求启动 '+title(game)),when);
      entry.append(marker,cover(game,'rh-event-thumb'),text); timeline.append(entry);
    }
  }
  function refresh() {
    updateStats(); renderFeed();
    if (primary) {
      const e=activity.find(a=>String(a.id)===String(primary.id));
      last.textContent=e?'上次请求启动：'+dayLabel(e.at)+' '+timeLabel(e.at):'还没有启动记录';
    }
  }
  refresh();
  main.append(hero,random,feed);
  home.append(stats,main,status);
  body.append(home);
  if (typeof api.readStats==='function') {
    Promise.resolve().then(()=>api.readStats()).then(r=>{
      if (home.parentNode!==body) return;
      if (r?.status==='ok'&&r.launches&&typeof r.launches==='object') {
        launches = r.launches;
        period.block.title = '来自本机 Steam 游戏日志的启动记录。';
      } else {
        launches = null;
        period.block.title = '本机 Steam 日志暂无启动记录。';
      }
      updateStats();
    }).catch(()=>{});
  }
}

const reinaHomeCss = `
.rm-home{--rh-ink:#1d2937;--rh-muted:#66778d;--rh-line:#e1e6eb;--rh-blue:#1676d2;--rh-gap:16px;--rh-radius:20px;display:block;container:rmHome / inline-size;position:relative;width:100%;min-width:0;color:var(--rh-ink);font-size:14px;line-height:1.5}
.rm-home *{box-sizing:border-box}
.rm-home :is(h2,h3,h4,p){padding:0;margin:0;color:inherit;line-height:inherit}
.rm-home svg{display:block;flex:none}
.rm-home button{display:inline-flex;justify-content:center;align-items:center;gap:8px;text-align:center;appearance:none;border:0;margin:0;padding:0;min-width:0;height:auto;min-height:0;color:inherit;background:none;box-shadow:none;font:inherit;line-height:1.35;cursor:pointer;transition:color .16s,background-color .16s,box-shadow .16s,transform .16s}
.rm-home button:disabled{opacity:.55;cursor:progress}
.rm-home button:focus-visible{outline:3px solid #62b4ff;outline-offset:2px}
.rm-home .rh-panel{min-width:0;border:1px solid var(--rh-line);border-radius:var(--rh-radius);background:#fff}
.rm-home .rh-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));padding:17px 0;min-height:88px;margin-bottom:var(--rh-gap)}
.rm-home .rh-metric{display:flex;align-items:center;gap:clamp(12px,2.2cqw,26px);min-width:0;padding:0 clamp(16px,3cqw,34px);position:relative;border-left:1px solid #edf0f4}
.rm-home .rh-metric:first-child{border-left:none}
.rm-home .rh-values{display:grid;gap:2px}
.rm-home .rh-label{color:var(--rh-muted);font-size:14px;white-space:nowrap}
.rm-home .rh-number{font-size:22px;font-weight:700;line-height:1.3;font-variant-numeric:tabular-nums}
.rm-home .rh-segments{display:inline-flex;flex:none;border:1px solid var(--rh-line);border-radius:99px;overflow:hidden}
.rm-home .rh-segment{color:#667085;font-weight:600;border-radius:0;padding:5px 10px;font-size:12px;white-space:nowrap}
.rm-home .rh-segment+.rh-segment{border-left:1px solid var(--rh-line)}
.rm-home .rh-segment:hover{background:#f4f6fa}
.rm-home .rh-segment[aria-pressed=true]{background:#eceef1;color:#19202a}
.rm-home .rh-segment:focus-visible{outline-offset:-3px}
.rm-home .rh-metric .rh-segments{position:absolute;right:1.5cqw;top:-4px}
.rm-home .rh-metric .rh-segment{padding:5px 7px}
.rm-home .rh-main{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(285px,.9fr);grid-template-rows:auto minmax(150px,auto);gap:var(--rh-gap)}
.rm-home .rh-hero{position:relative;display:flex;align-items:center;isolation:isolate;container:rhHero / size;height:clamp(300px,calc(100vh - 405px),43.5cqw);width:100%;border-radius:var(--rh-radius);background:#212121;overflow:hidden;color:#fff;grid-column:1;grid-row:1}
.rm-home .rh-art{position:relative;isolation:isolate;display:block;overflow:hidden;flex:none;background:#182948}
.rm-home .rh-art img,.rm-home .rh-scene{position:absolute;inset:0;width:100%;height:100%;max-width:none;max-height:none;object-fit:cover;object-position:center;border-radius:inherit;pointer-events:none}
.rm-home .rh-art img[hidden],.rm-home .rh-art img:not([src]),.rm-home .rh-art img[src=""]{display:none!important}
.rm-home .rh-scene{overflow:hidden;background:radial-gradient(circle at 64% 33%,#fff6d4 0 10%,transparent 10.4%),radial-gradient(ellipse at 70% 48%,#ffc089,transparent 48%),linear-gradient(173deg,#283972 0%,#8e88c0 35%,#edb3aa 58%,#7494c4 59%,#102744 100%)}
.rm-home .rh-scene:before,.rm-home .rh-scene:after{content:'';position:absolute;inset:27% 0 0;background:linear-gradient(25deg,#162c52,#617ba7);clip-path:polygon(0 24%,13% 33%,27% 25%,37% 42%,56% 32%,62% 35%,85% 12%,100% 24%,100% 100%,0 100%)}
.rm-home .rh-scene:after{inset:44% 0 0;background:linear-gradient(18deg,#0d1b32 16%,#29486b);clip-path:polygon(0 9%,21% 31%,30% 30%,53% 55%,72% 37%,80% 35%,100% 16%,100% 100%,0 100%)}
.rm-home .rh-backdrop{position:absolute;inset:0;z-index:-2}
.rm-home .rh-hero:before{content:'';position:absolute;inset:0;z-index:-1;background:rgba(24,24,26,.72)}
.rm-home .rh-portrait{position:absolute;right:2.75%;top:50%;transform:translateY(-50%);width:40.15%;width:min(40.15%,61cqh);aspect-ratio:2/3;overflow:hidden;border-radius:12px;box-shadow:0 5px 16px #0003}
.rm-home .rh-portrait:hover{transform:translateY(-50%) scale(1.012);box-shadow:0 10px 25px #0005}
.rm-home .rh-poster{width:100%;height:100%;border-radius:inherit}
.rm-home .rh-copy{padding:20px 0 20px 2.5%;width:56%;line-height:1.5;text-shadow:0 1px 4px #1114}
.rm-home .rh-copy:only-of-type{width:94%}
.rm-home .rh-badge{display:inline-flex;background:#315dc4;color:#fff;font-weight:700;font-size:13px;padding:2px 9px;border-radius:999px}
.rm-home .rh-title{font-size:clamp(26px,3.6cqw,34px);font-weight:800;margin:11px 0 7px;line-height:1.25;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.rm-home .rh-last,.rm-home .rh-summary{color:#d7dce4;font-size:clamp(13px,1.8cqw,16px);margin-top:3px}
.rm-home .rh-actions{margin-top:13px;display:flex;flex-wrap:wrap;gap:9px}
.rm-home .rh-start,.rm-home .rh-details{flex:none;padding:9px 16px;color:#fff;border-radius:999px;font-weight:650;font-size:14px;white-space:nowrap}
.rm-home .rh-start{background:var(--rh-blue)}
.rm-home .rh-start:not(:disabled):hover{background:#0b63bb;box-shadow:0 5px 14px #0d49812b}
.rm-home .rh-details{background:#12182120;box-shadow:inset 0 0 0 1px #ffffff80}
.rm-home .rh-details:hover{background:#ffffff24}
.rm-home .rh-random{grid-column:1;grid-row:2;display:flex;flex-direction:column;justify-content:space-between;gap:10px;padding:13px 15px}
.rm-home .rh-head,.rm-home .rh-heading,.rm-home .rh-random-row{display:flex;align-items:center;gap:8px}
.rm-home .rh-head{justify-content:space-between;min-height:28px}
.rm-home .rh-heading{font-size:18px;font-weight:700;white-space:nowrap}
.rm-home .rh-refresh{font-weight:600;font-size:13px;color:var(--rh-blue);gap:7px;padding:5px;border-radius:10px}
.rm-home .rh-refresh:hover,.rm-home .rh-info:hover,.rm-home .rh-event:hover{background:#eff6ff;color:var(--rh-blue)}
.rm-home .rh-game-link{justify-content:flex-start;flex:1;gap:15px;text-align:left;border-radius:12px;overflow:hidden}
.rm-home .rh-game-link:hover .rh-game-name{color:var(--rh-blue)}
.rm-home .rh-thumb{width:clamp(94px,11cqw,140px);height:84px;border-radius:15px}
.rm-home .rh-description,.rm-home .rh-event-text{min-width:0;display:grid;gap:5px;line-height:1.4}
.rm-home .rh-game-name,.rm-home .rh-event-name,.rm-home .rh-day{font-weight:700;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}
.rm-home .rh-game-name{font-size:18px}
.rm-home .rh-note{color:var(--rh-muted);font-size:13px}
.rm-home .rh-tags{display:flex;align-items:center;gap:5px;flex-wrap:wrap}
.rm-home .rh-tag{display:inline-block;color:#344256;border:1px solid #cfd5dc;border-radius:999px;padding:1px 8px;font-size:12px;white-space:nowrap}
.rm-home .rh-info{flex:none;width:40px;height:40px;border:1px solid var(--rh-line);border-radius:13px;color:#71777c}
.rm-home .rh-activity{grid-column:2;grid-row:1/3;position:relative;display:flex;flex-direction:column;padding:16px;gap:12px;min-height:0}
.rm-home .rh-activity .rh-heading svg,.rm-home .rh-blank svg{color:var(--rh-blue)}
.rm-home .rh-timeline{flex:1 1 0;min-height:0;overflow:auto;scrollbar-width:thin}
.rm-home .rh-day{color:var(--rh-muted);margin:2px 0 8px;font-size:14px}
.rm-home .rh-event+.rh-day{margin-top:14px}
.rm-home .rh-event{display:flex;width:100%;gap:10px;justify-content:flex-start;text-align:left;padding:7px 5px;border-radius:12px;position:relative}
.rm-home .rh-event:focus-visible{outline-offset:-3px}
.rm-home .rh-event:before{content:'';position:absolute;background:#e0e6ef;width:2px;left:13px;top:0;bottom:0}
.rm-home .rh-marker{flex:none;z-index:1;display:grid;place-items:center;width:18px;height:18px;border-radius:50%;background:white;border:1.6px solid currentColor;color:#27834c}
.rm-home .rh-event-thumb{width:48px;height:48px;border-radius:6px}
.rm-home .rh-event-text{gap:2px}
.rm-home .rh-event-name{font-size:14px}
.rm-home .rh-event-text .rh-note{font-size:12px}
.rm-home .rh-blank{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px 14px;gap:6px;margin-top:clamp(20px,6cqw,92px)}
.rm-home .rh-blank svg{margin-bottom:7px;opacity:.68}
.rm-home .rh-status{position:absolute;overflow:hidden;clip-path:inset(50%);width:1px;height:1px;white-space:nowrap}
@container rmHome (max-width:1000px){
 .rm-home .rh-main{gap:12px}
 .rm-home .rh-stats{margin-bottom:12px;min-height:80px;padding:14px 0}
 .rm-home .rh-metric{padding:0 14px;gap:12px}
 .rm-home .rh-number{font-size:20px}
 .rm-home .rh-copy{padding-left:3%}
 .rm-home .rh-start,.rm-home .rh-details{font-size:13px;padding:8px 11px;gap:5px}
 .rm-home .rh-activity,.rm-home .rh-random{padding:12px}
 .rm-home .rh-segment{padding:5px 7px}
 .rm-home .rh-heading,.rm-home .rh-game-name{font-size:16px}
 .rm-home .rh-game-link{gap:10px}
}
@container rmHome (max-width:940px){
 .rm-home .rh-stats{grid-template-columns:repeat(2,1fr);row-gap:14px}
 .rm-home .rh-metric:nth-child(3){border-left:none}
 .rm-home .rh-metric .rh-segments{right:14px;top:0}
}
@container rmHome (max-width:760px){
 .rm-home .rh-main{display:flex;flex-direction:column}
 .rm-home .rh-hero{height:clamp(280px,66cqw,496px)}
 .rm-home .rh-timeline{flex:auto;max-height:300px}
 .rm-home .rh-blank{margin-top:0;padding:14px}
}
@container rmHome (max-width:460px){
 .rm-home .rh-hero{height:280px}
 .rm-home .rh-copy{width:57%;padding-left:14px}
 .rm-home .rh-title{font-size:20px}
 .rm-home .rh-actions{gap:7px}
 .rm-home .rh-number{font-size:17px}
 .rm-home .rh-label,.rm-home .rh-note,.rm-home .rh-summary,.rm-home .rh-last{font-size:12px}
 .rm-home .rh-metric{gap:8px;padding:0 10px}
 .rm-home .rh-metric .rh-segments{right:7px;top:-3px}
 .rm-home .rh-metric .rh-segment{padding:3px 5px}
 .rm-home .rh-random-row .rh-info,.rm-home .rh-tags{display:none}
 .rm-home .rh-thumb{width:60px;height:48px;border-radius:9px}
 .rm-home .rh-random-row .rh-start{font-size:12px;padding:7px 9px}
}
@container rmHome (max-width:340px){
 .rm-home .rh-metric>svg,.rm-home .rh-thumb{display:none}
 .rm-home .rh-portrait{display:none}
 .rm-home .rh-copy{width:94%}
 .rm-home .rh-metric .rh-segment{padding:3px}
 .rm-home .rh-segment{padding:5px}
}
`;

const reinaLibraryCss = `
.rm-library { --rm-lib-blue:#1768bf; --rm-lib-line:#e0e6ef; --rm-lib-quiet:#607188; color:#182740; min-width:0; width:100%; container-type:inline-size; }
.rm-library *, .rm-library *::before, .rm-library *::after { box-sizing:border-box }
.rm-library [hidden] { display:none!important }
.rm-library :is(button,input,select) { margin:0; min-width:0; font:inherit; color:inherit; line-height:1.4; text-transform:none; letter-spacing:normal; }
.rm-library button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:0; background:transparent; padding:0; border-radius:10px; cursor:pointer; box-shadow:none; user-select:none; white-space:nowrap; transition:background .14s,color .14s,box-shadow .15s,border-color .15s,transform .15s }
.rm-library button:not(:disabled):hover { background:#eaf2fc; color:var(--rm-lib-blue) }
.rm-library button:disabled { cursor:default; opacity:.42 }
.rm-library :is(button,select):focus-visible { outline:3px solid #508ade; outline-offset:2px }
.rm-library svg { width:19px; height:19px; flex:none; stroke:currentColor; stroke-width:1.85; fill:none; stroke-linecap:round; stroke-linejoin:round; }
.rm-library .rm-lib-controls,.rm-library .rm-lib-search-row,.rm-library .rm-lib-segments,.rm-library .rm-lib-search,.rm-library .rm-lib-counts,.rm-library .rm-lib-pager,.rm-library .rm-lib-meta,.rm-library .rm-lib-crumb,.rm-library .rm-lib-tools { display:flex; align-items:center }
.rm-library .rm-lib-crumb { gap:9px; color:#607188; font-size:14px }
.rm-library .rm-lib-crumb button { color:#20344b; border-radius:4px }
.rm-library .rm-lib-heading { margin:4px 0 0; font-weight:550; font-size:30px; color:#1d2733; line-height:1.28 }
.rm-library .rm-lib-tools { gap:12px; flex-wrap:wrap; font-size:14px }
.rm-library .rm-lib-controls { justify-content:space-between; gap:18px; flex-wrap:wrap; font-size:14px }
.rm-library .rm-lib-segments { background:#e9eef5; padding:4px; gap:3px; border-radius:14px; color:#52657c }
.rm-library .rm-lib-segments button { padding:8px 13px; font-weight:500; min-height:36px; }
.rm-library .rm-lib-segments button[aria-pressed="true"] { color:var(--rm-lib-blue); background:white; font-weight:600; box-shadow:0 1px 5px #1d3c6517 }
.rm-library .rm-lib-badge { font-size:12px; font-variant-numeric:tabular-nums; opacity:.86 }
.rm-library .rm-lib-search-row { flex:1 1 300px; max-width:500px; min-width:0; gap:10px }
.rm-library .rm-lib-search,.rm-library .rm-lib-refresh { border:1px solid var(--rm-lib-line); background:#fff; height:44px; border-radius:13px; color:#53667f; }
.rm-library .rm-lib-search { flex:1; min-width:0; padding:0 9px 0 15px; gap:9px; border-radius:99px; border-color:#c8d0db }
.rm-library .rm-lib-search:focus-within { border-color:#6ca3de; box-shadow:0 0 0 3px #2175cc16 }
.rm-library .rm-lib-search input { flex:1; height:100%; width:0; padding:0; background:transparent; color:#182740; border:0; box-shadow:none; outline:none }
.rm-library .rm-lib-search input::placeholder { color:#7c8b9f; opacity:1 }
.rm-library .rm-lib-search input::-webkit-search-cancel-button { -webkit-appearance:none }
.rm-library .rm-lib-search button { width:27px; height:27px; flex:none; border-radius:50% }
.rm-library .rm-lib-refresh { padding:0 14px; flex:none }
.rm-library .rm-lua-open { background:#126ac1; border-color:#126ac1; color:#fff }
.rm-library .rm-lua-open:hover { background:#0957a9; color:#fff }
.rm-library .rmd-lua-receipt { font-size:13px; color:var(--rm-lib-quiet); text-align:right; margin-top:9px }
.rm-library .rmd-lua-receipt:empty { display:none }
.rm-library .rm-lib-counts { justify-content:space-between; flex-wrap:wrap; gap:10px; margin:16px 0; min-height:30px; font-size:13px; line-height:1.5; color:var(--rm-lib-quiet); font-variant-numeric:tabular-nums }
.rm-library .rm-lib-counts > span { margin-left:auto }
.rm-library .rm-lib-pager { gap:5px; font-size:13px; color:#576b84; font-variant-numeric:tabular-nums }
.rm-library .rm-lib-pager button { min-width:32px; height:32px; border-radius:9px; padding-inline:6px; }
.rm-library .rm-lib-pager select,.rm-library .rm-lib-sort { border:1px solid var(--rm-lib-line); background:white; border-radius:9px; padding:5px 6px; cursor:pointer }
.rm-library .rm-lib-sort { padding:7px; font-size:13px }
.rm-library .rm-lib-pager button[aria-current="page"] { background:#deedff; color:#1159ad; font-weight:650 }
.rm-library .rm-lib-foot { justify-content:center; padding:23px 0 10px }
.rm-library .rm-lib-grid { display:grid; grid-template-columns:repeat(6,minmax(0,1fr)); gap:17px 15px; }
.rm-library .rm-lib-game { display:flex; flex-direction:column; align-items:stretch; justify-content:flex-start; gap:0; width:100%; min-width:0; height:auto; overflow:hidden; border:1px solid var(--rm-lib-line); border-radius:20px; background:white; text-align:left; box-shadow:0 2px 3px #28446727 }
.rm-library .rm-lib-game:not(:disabled):hover { color:var(--rm-lib-blue); background:white; border-color:#a5c7ed; box-shadow:0 6px 20px #224e8414; transform:translateY(-2px) }
.rm-library .rm-lib-cover { position:relative; display:grid; width:100%; aspect-ratio:3/4; overflow:hidden; place-items:center; background:linear-gradient(135deg,#e1edfb,#c8dbf1); color:#526d90 }
.rm-library .rm-lib-game:nth-child(3n+2) .rm-lib-cover { background:linear-gradient(135deg,#e3e8fb,#d4d9ef); color:#676589 }
.rm-library .rm-lib-game:nth-child(3n) .rm-lib-cover { background:linear-gradient(135deg,#e2f2f1,#cfdfeb); color:#507788 }
.rm-library .rm-lib-cover > svg { width:32px; height:32px; stroke-width:1.5; opacity:.72 }
.rm-library .rm-lib-cover > img { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; opacity:0; transition:opacity .22s,transform .25s; border-radius:0 }
.rm-library .rm-lib-cover > img.rm-lib-ready { opacity:1 }
.rm-library .rm-lib-game:hover img { transform:scale(1.025) }
.rm-library .rm-lib-title { display:block; margin:11px 12px; font-size:15px; line-height:1.5; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-weight:500; text-align:center }
.rm-library .rm-lib-meta { position:absolute; inset:auto 0 0; padding:30px 10px 9px; justify-content:space-between; font-size:11px; line-height:1.5; gap:4px; color:#fff; text-shadow:0 1px 2px #0007; font-variant-numeric:tabular-nums; background:linear-gradient(transparent,rgba(4,17,31,.82)); font-weight:550 }
.rm-library .rm-lib-installed { color:#e1fff2; display:inline-flex; align-items:center; gap:4px }
.rm-library .rm-lib-installed::before { content:""; display:block; width:6px; height:6px; border-radius:50%; background:#72e6b5 }
.rm-library .rm-lib-empty { display:flex; flex-direction:column; align-items:center; justify-content:center; min-height:280px; padding:44px 20px; border:1px solid var(--rm-lib-line); background:#fff; border-radius:18px; gap:10px; text-align:center; white-space:normal }
.rm-library .rm-lib-empty > svg { width:46px; height:46px; color:#477dba; margin-bottom:6px; stroke-width:1.35 }
.rm-library .rm-lib-empty strong { font-size:17px; font-weight:620 }
.rm-library .rm-lib-empty span { color:var(--rm-lib-quiet); font-size:14px; line-height:1.6; overflow-wrap:anywhere }
.rm-library .rm-lib-empty button { background:var(--rm-lib-blue); color:white; padding:10px 17px; font-size:14px; margin-top:9px }
.rm-library .rm-lib-empty button:not(:disabled):hover { background:#125aa6; color:white }
@container (max-width: 1020px) {
  .rm-library .rm-lib-grid { grid-template-columns:repeat(5,minmax(0,1fr)) }
}
@container (max-width: 850px) {
  .rm-library .rm-lib-grid { grid-template-columns:repeat(4,minmax(0,1fr)) }
}
@container (max-width: 760px) {
  .rm-library .rm-lib-controls { gap:12px }
  .rm-library .rm-lib-search-row { max-width:none }
  .rm-library .rm-lib-grid { gap:14px }
  .rm-library .rm-lib-title { margin:10px 12px }
  .rm-library .rm-lib-tools { width:100%; justify-content:space-between }
  .rm-library .rm-lib-counts > span { margin-left:0 }
}
@container (max-width: 670px) {
  .rm-library .rm-lib-grid { grid-template-columns:repeat(3,minmax(0,1fr)) }
}
@container (max-width: 505px) {
  .rm-library .rm-lib-grid { grid-template-columns:repeat(2,minmax(0,1fr)) }
  .rm-library .rm-lib-search-row { flex-basis:100% }
  .rm-library .rm-lib-tools { display:contents }
  .rm-library .rm-lib-segments { width:100%; justify-content:space-around }
}
@container (max-width: 440px) {
  .rm-library .rm-lib-segments { justify-content:space-between; width:100% }
  .rm-library .rm-lib-segments button { flex:1; gap:4px; padding:6px; font-size:13px }
  .rm-library .rm-lib-refresh { width:44px; font-size:0; gap:0; padding:0 }
  .rm-library .rm-lib-counts { flex-wrap:wrap; column-gap:4px }
  .rm-library .rm-lib-pager { gap:2px }
  .rm-library .rm-lib-pager button { min-width:27px; padding-inline:3px }
  .rm-library .rm-lib-grid { gap:12px }
  .rm-library .rm-lib-meta { font-size:10px; padding-inline:7px; gap:3px }
  .rm-library .rm-lib-title { margin-inline:10px; font-size:14px }
}
@container (max-width: 315px) {
  .rm-library .rm-lib-grid { grid-template-columns:1fr }
  .rm-library .rm-lib-badge { display:none }
}
@media (prefers-reduced-motion: reduce) {
  .rm-library button,.rm-library .rm-lib-cover > img { transition:none; transform:none!important }
}
`;

function calendarDay(input=new Date()){
  const date=input instanceof Date?input:new Date(input);
  if(!Number.isFinite(date.getTime()))return '';
  return new Date(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())).toISOString().slice(0,10);
}

function makeOrganizer(ctx){
  const read=key=>{
    const row=ctx.storage?.get(key,{});
    return row&&typeof row==='object'&&!Array.isArray(row)?row:{};
  };
  let marks=read('game_marks_v1'), seen=read('library_seen_v1');
  const genres=new Map();
  const get=id=>marks[id]||{};

  // ------------------------------------------------------------------
  // Steam 式分类（多对多收藏集）：每个游戏可属于多个分类，可新建、
  // 改名、删除、批量勾选、从本机 Steam 客户端导入，并继续兼容旧版
  // game_marks_v1.tags（改动会同步写回，降级旧版仍能看到标签）。
  // ------------------------------------------------------------------
  const cleanName=value=>String(value??'').normalize('NFKC').replace(/\s+/g,' ').trim().slice(0,20);
  const normName=value=>String(value??'').normalize('NFKC').trim().toLocaleLowerCase();
  const idList=value=>[...new Set((value&&typeof value!=='string'&&typeof value[Symbol.iterator]==='function'?[...value]:[]).map(rmId).filter(Boolean))];
  const makeColId=()=>'col-'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
  const cleanColId=value=>{const s=String(value??'').trim();return /^[A-Za-z0-9_-]{3,80}$/.test(s)?s:makeColId();};
  function normalizeCollection(raw){
    if(!raw||typeof raw!=='object')return null;
    const name=cleanName(raw.name);if(!name)return null;
    const ids=idList(raw.ids??raw.added);
    return {id:cleanColId(raw.id),name,ids,createdAt:Number.isFinite(raw.createdAt)?raw.createdAt:Date.now()};
  }
  function loadCollections(){
    const row=ctx.storage?.get('game_collections_v1',null);
    const raw=Array.isArray(row)?row:(row&&typeof row==='object'&&Array.isArray(row.items)?row.items:null);
    if(raw){
      const items=[],names=new Set(),ids=new Set();
      for(const item of raw){
        const col=normalizeCollection(item);if(!col)continue;
        if(ids.has(col.id))col.id=makeColId();
        if(names.has(normName(col.name)))continue;
        ids.add(col.id);names.add(normName(col.name));items.push(col);
        if(items.length>=120)break;
      }
      return items;
    }
    // 首次升级：把旧版每个游戏的「自定义分类」迁移成 Steam 式分类。
    const items=[],byName=new Map();
    for(const [gid,entry] of Object.entries(marks)){
      const id=rmId(gid);if(!id||!entry||typeof entry!=='object')continue;
      for(const rawTag of (Array.isArray(entry.tags)?entry.tags:[])){
        const name=cleanName(rawTag);if(!name)continue;
        const key=normName(name);let col=byName.get(key);
        if(!col){col={id:makeColId(),name,ids:[],createdAt:Date.now()};byName.set(key,col);items.push(col);}
        if(!col.ids.includes(id))col.ids.push(id);
        if(items.length>=120)break;
      }
      if(items.length>=120)break;
    }
    if(items.length){try{ctx.storage?.set?.('game_collections_v1',{version:1,items});}catch{}}
    return items;
  }
  let collections=loadCollections();
  const listeners=new Set();
  function notify(){for(const fn of [...listeners]){try{fn();}catch{}}}
  function subscribe(fn){if(typeof fn!=='function')return()=>{};listeners.add(fn);return()=>listeners.delete(fn);}
  function colNames(id){
    id=String(id);const out=[];
    for(const c of collections)if(c.ids.includes(id))out.push(c.name);
    return out;
  }
  function syncTags(nextItems,prevItems){
    const affected=new Set();
    for(const c of prevItems)for(const id of c.ids)affected.add(id);
    for(const c of nextItems)for(const id of c.ids)affected.add(id);
    const nextMarks={...marks};let changed=false;
    for(const id of affected){
      const names=[];for(const c of nextItems)if(c.ids.includes(id))names.push(c.name);
      const old=nextMarks[id]||{},oldTags=Array.isArray(old.tags)?old.tags:[];
      if(names.length===oldTags.length&&names.every((x,i)=>x===oldTags[i]))continue;
      changed=true;
      const entry={...old};
      if(names.length)entry.tags=names;else delete entry.tags;
      if(Object.keys(entry).length)nextMarks[id]=entry;else delete nextMarks[id];
    }
    if(changed){
      if(!ctx.storage?.set||ctx.storage.set('game_marks_v1',nextMarks)===false)
        throw Error('本机存储空间不足，分类未保存。');
      marks=nextMarks;
    }
  }
  function commit(nextItems){
    const clean=[],seen=new Set();
    for(const c of nextItems){
      const col=normalizeCollection(c);if(!col)continue;
      const key=normName(col.name);
      if(seen.has(key))throw Error('已有同名分类：'+col.name);
      seen.add(key);clean.push(col);
    }
    if(clean.length>120)throw Error('最多保存 120 个分类。');
    const prev=collections;
    if(ctx.storage?.set?.('game_collections_v1',{version:1,items:clean})===false)
      throw Error('本机存储空间不足，分类未保存。');
    syncTags(clean,prev);
    collections=clean;notify();
  }
  const colById=id=>collections.find(c=>c.id===id);
  const colByName=name=>{const key=normName(name);return collections.find(c=>normName(c.name)===key);};
  function listCollections(){return collections.map(c=>({...c,ids:[...c.ids]}));}
  function forGame(id){id=String(id);return collections.filter(c=>c.ids.includes(id)).map(c=>({...c,ids:[...c.ids]}));}
  function createCollection(name,initial=[]){
    const clean=cleanName(name);if(!clean)throw Error('分类名称不能为空，最多 20 个字。');
    const exist=colByName(clean);if(exist)return {...exist,ids:[...exist.ids]};
    if(collections.length>=120)throw Error('最多保存 120 个分类。');
    const col={id:makeColId(),name:clean,ids:idList(initial),createdAt:Date.now()};
    commit([...collections,col]);return col;
  }
  function renameCollection(id,name){
    const col=colById(id);if(!col)throw Error('分类不存在。');
    const clean=cleanName(name);if(!clean)throw Error('分类名称不能为空，最多 20 个字。');
    const dup=colByName(clean);if(dup&&dup.id!==id)throw Error('已有同名分类：'+clean);
    if(col.name===clean)return col;
    commit(collections.map(c=>c.id===id?{...c,name:clean}:c));return colById(id);
  }
  function removeCollection(id){
    if(!colById(id))return false;
    commit(collections.filter(c=>c.id!==id));return true;
  }
  function setGameCollections(gameId,selected){
    const gid=rmId(gameId);if(!gid)throw Error('无效的游戏编号。');
    // selected 是分类 ID（col-...），不是 AppID，不能用只接受数字编号的 idList。
    const values=selected&&typeof selected!=='string'&&typeof selected[Symbol.iterator]==='function'?[...selected]:[];
    const pick=new Set(values.map(x=>String(x??'').trim()).filter(Boolean));
    commit(collections.map(c=>{
      const has=c.ids.includes(gid),want=pick.has(c.id);
      if(has===want)return c;
      return {...c,ids:want?[...c.ids,gid]:c.ids.filter(x=>x!==gid)};
    }));
  }
  function toggleGame(colId,gameId){
    const gid=rmId(gameId),col=colById(colId);if(!col||!gid)return false;
    const has=col.ids.includes(gid);
    commit(collections.map(c=>c.id===colId?{...c,ids:has?c.ids.filter(x=>x!==gid):[...c.ids,gid]}:c));
    return !has;
  }
  function addGame(colId,gameId){
    const gid=rmId(gameId),col=colById(colId);if(!col||!gid||col.ids.includes(gid))return false;
    commit(collections.map(c=>c.id===colId?{...c,ids:[...c.ids,gid]}:c));return true;
  }
  function removeGame(colId,gameId){
    const gid=rmId(gameId),col=colById(colId);if(!col||!gid||!col.ids.includes(gid))return false;
    commit(collections.map(c=>c.id===colId?{...c,ids:c.ids.filter(x=>x!==gid)}:c));return true;
  }
  function setCollectionGames(colId,ids){
    const col=colById(colId);if(!col)throw Error('分类不存在。');
    const next=idList(ids);
    if(next.length===col.ids.length&&next.every((x,i)=>x===col.ids[i]))return false;
    commit(collections.map(c=>c.id===colId?{...c,ids:next}:c));return true;
  }
  function mergeCollections(imported){
    const items=collections.map(c=>({...c,ids:[...c.ids]}));
    let addedCols=0,addedLinks=0,skipped=0;
    for(const raw of (Array.isArray(imported)?imported:[])){
      const name=cleanName(raw?.name);const ids=idList(raw?.ids??raw?.added);
      if(!name){skipped++;continue;}
      let target=items.find(c=>normName(c.name)===normName(name));
      if(!target){
        if(items.length>=120){skipped++;continue;}
        target={id:makeColId(),name,ids:[],createdAt:Date.now()};items.push(target);addedCols++;
      }
      for(const gid of ids)if(!target.ids.includes(gid)){target.ids.push(gid);addedLinks++;}
    }
    if(addedCols||addedLinks)commit(items);
    return {collections:addedCols,links:addedLinks,skipped};
  }

  const labels=id=>[...new Set([...colNames(id),...(genres.get(id)||[])])];
  const added=id=>get(id).added||seen[id]||'';
  async function load(ids){
    const missing=ids.filter(id=>!genres.has(id));
    for(let i=0;i<missing.length;i+=800){
      const batch=missing.slice(i,i+800);
      const result=await ctx.backend.call('library_genres',batch);
      for(const id of batch)genres.set(id,Array.isArray(result?.[id])?result[id]:[]);
    }
    return !!missing.length;
  }
  function observe(items){
    const today=calendarDay(), first=!seen.since, next={...seen};
    let changed=false;
    for(const item of items){
      const id=rmId(item.appid??item.app_id);
      if(!id)continue;
      let raw=item.added_at??item.addedAt??item.imported_at;
      if(/^\d{10,13}$/.test(String(raw)))raw=Number(raw)*(Number(raw)<1e11?1000:1);
      const stamp=raw?calendarDay(raw):'';
      const value=stamp>='2003-01-01'&&stamp<=today?stamp:(seen[id]??(first?'':today));
      if(seen[id]!==value){next[id]=value;changed=true;}
    }
    if(changed){
      next.since=seen.since||today;
      if(ctx.storage?.set('library_seen_v1',next)!==false)seen=next;
    }
  }
  function save(id,entry){
    const nextEntry={...(entry||{}),tags:colNames(id)};
    if(!nextEntry.tags.length)delete nextEntry.tags;
    const next={...marks,[id]:nextEntry};
    if(!ctx.storage?.set||ctx.storage.set('game_marks_v1',next)===false)
      throw Error('本机存储空间不足，分类未保存。');
    marks=next;
  }
  function dates(items){
    const ids=new Set([...items.map(x=>x.id),...Object.keys(marks),...Object.keys(seen).filter(rmId)]);
    return {added:[...ids].map(added).filter(Boolean),done:[...ids].map(id=>get(id).done).filter(Boolean),
            since:seen.since||'',unknown:[...ids].filter(id=>!added(id)).length};
  }
  return {load,observe,get,labels,genres,save,dates,added,
    colNames,subscribe,listCollections,forGame,findByName:colByName,byId:colById,
    create:createCollection,rename:renameCollection,remove:removeCollection,
    setGame:setGameCollections,setCollectionGames,toggleGame,addGame,removeGame,mergeCollections};
}

function rmOpenCollectionModal(doc,title){
  const win=doc.defaultView||globalThis;
  const backdrop=doc.createElement('div');backdrop.className='rm-col-backdrop';
  const dialog=doc.createElement('section');dialog.className='rm-col-dialog';
  dialog.setAttribute('role','dialog');dialog.setAttribute('aria-modal','true');
  dialog.setAttribute('aria-label',title);dialog.tabIndex=-1;
  const head=doc.createElement('div');head.className='rm-col-head';
  const heading=doc.createElement('h3');heading.textContent=title;
  const close=doc.createElement('button');close.type='button';close.className='rm-col-x';
  close.setAttribute('aria-label','关闭');close.textContent='×';
  const content=doc.createElement('div');content.className='rm-col-body';
  head.append(heading,close);dialog.append(head,content);backdrop.append(dialog);doc.body.append(backdrop);
  let closed=false;const previous=doc.activeElement;
  function closeFn(){
    if(closed)return;closed=true;doc.removeEventListener('keydown',onKey,true);backdrop.remove();
    try{previous?.focus?.({preventScroll:true});}catch{}
  }
  function onKey(ev){
    if(closed)return;
    if(ev.key==='Escape'){ev.preventDefault();ev.stopPropagation();closeFn();return;}
    if(ev.key!=='Tab')return;
    const nodes=[...dialog.querySelectorAll('button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex="0"]')]
      .filter(el=>el.offsetParent!==null);
    if(!nodes.length){ev.preventDefault();dialog.focus();return;}
    const first=nodes[0],last=nodes[nodes.length-1];
    if(ev.shiftKey&&(doc.activeElement===first||doc.activeElement===dialog)){ev.preventDefault();last.focus();}
    else if(!ev.shiftKey&&(doc.activeElement===last||doc.activeElement===dialog)){ev.preventDefault();first.focus();}
  }
  close.addEventListener('click',closeFn);
  backdrop.addEventListener('mousedown',ev=>{if(ev.target===backdrop)closeFn();});
  doc.addEventListener('keydown',onKey,true);
  win.setTimeout(()=>{if(!closed)dialog.focus({preventScroll:true});},0);
  return {body:content,dialog,close:closeFn};
}

function rmColButton(doc,label,cls,onClick){
  const btn=doc.createElement('button');btn.type='button';
  btn.className='rm-col-btn'+(cls?' '+cls:'');btn.textContent=label;
  btn.addEventListener('click',onClick);return btn;
}

function rmColInput(doc,value,placeholder,maxLength){
  const input=doc.createElement('input');input.type='text';input.value=value||'';if(value)input.setAttribute('value',value);
  input.placeholder=placeholder||'';input.maxLength=maxLength||20;input.autocomplete='off';input.spellcheck=false;
  input.setAttribute('aria-label',placeholder||'输入');
  return input;
}

// 单个游戏的分类选择器：Steam 商店标签条末尾的「+」和详情页「添加分类」都打开它。
function openGameCollections(doc,api,game,onDone){
  const org=api.organize,id=rmId(game?.id??game);
  if(!id){api.toast?.('无效的游戏编号。','error');return null;}
  const name=String(game?.name||('AppID '+id));
  const modal=rmOpenCollectionModal(doc,'加入分类 · '+name);
  const intro=doc.createElement('p');intro.className='rm-col-hint';
  intro.textContent='每个游戏可以同时属于多个分类。勾选后保存，只修改插件内的分类，不改动 Steam 客户端。';
  const list=doc.createElement('div');list.className='rm-col-pick-list';
  const createForm=doc.createElement('form');createForm.className='rm-col-create';
  const input=rmColInput(doc,'','新建分类名（最多 20 字）',20);
  const add=rmColButton(doc,'新建并勾选','rm-col-primary',()=>{});
  add.type='submit';createForm.append(input,add);
  const footer=doc.createElement('div');footer.className='rm-col-foot';
  const cancel=rmColButton(doc,'取消','',()=>modal.close());
  const save=rmColButton(doc,'保存分类','rm-col-primary',()=>doSave());
  footer.append(cancel,save);
  modal.body.append(intro,list,createForm,footer);
  const pending=[];let pendingSeq=0;
  const selected=new Set(org.forGame(id).map(c=>c.id));
  const norm=v=>String(v??'').normalize('NFKC').trim().toLocaleLowerCase();
  function renderList(){
    list.replaceChildren();
    const cols=org.listCollections();
    if(!cols.length&&!pending.length){
      const empty=doc.createElement('p');empty.className='rm-col-empty';
      empty.textContent='还没有分类，在下面输入名称新建一个。';list.append(empty);
    }
    for(const col of cols){
      const row=doc.createElement('label');row.className='rm-col-option';
      const cb=doc.createElement('input');cb.type='checkbox';cb.checked=selected.has(col.id);
      cb.addEventListener('change',()=>{if(cb.checked)selected.add(col.id);else selected.delete(col.id);});
      const text=doc.createElement('span');text.textContent=col.name;
      const count=doc.createElement('small');count.textContent=col.ids.length+' 款';
      row.append(cb,text,count);list.append(row);
    }
    for(const item of pending){
      const row=doc.createElement('label');row.className='rm-col-option rm-col-new';
      const cb=doc.createElement('input');cb.type='checkbox';cb.checked=selected.has(item.key);
      cb.addEventListener('change',()=>{if(cb.checked)selected.add(item.key);else selected.delete(item.key);});
      const text=doc.createElement('span');text.textContent=item.name;
      const mark=doc.createElement('small');mark.textContent='新建';
      row.append(cb,text,mark);list.append(row);
    }
  }
  function addPending(raw){
    const clean=String(raw??'').normalize('NFKC').replace(/\s+/g,' ').trim().slice(0,20);
    if(!clean){api.toast?.('请输入分类名称。','error');return;}
    const existing=org.findByName(clean);
    if(existing){selected.add(existing.id);input.value='';renderList();return;}
    const dup=pending.find(x=>norm(x.name)===norm(clean));
    if(dup){selected.add(dup.key);input.value='';renderList();return;}
    if(org.listCollections().length+pending.length>=120){api.toast?.('最多保存 120 个分类。','error');return;}
    const key='__new_'+pendingSeq++;
    pending.push({key,name:clean});selected.add(key);input.value='';renderList();
  }
  createForm.addEventListener('submit',ev=>{ev.preventDefault();addPending(input.value);input.focus();});
  function doSave(){
    try{
      const finalIds=new Set([...selected].filter(x=>!String(x).startsWith('__new_')));
      for(const item of pending){
        if(!selected.has(item.key))continue;
        const col=org.findByName(item.name)||org.create(item.name,[]);
        finalIds.add(col.id);
      }
      org.setGame(id,finalIds);
      modal.close();api.toast?.('已保存「'+name+'」的分类。','success');onDone?.();
    }catch(err){api.toast?.(String(err?.message||'保存失败。'),'error');}
  }
  renderList();return modal;
}

// 某个分类的批量游戏勾选：保存时只修改这个分类的成员，保留不属于当前仓库的已有编号。
function openCollectionGames(doc,api,colId,onDone){
  const org=api.organize,initial=org.byId(colId);
  if(!initial){api.toast?.('分类不存在。','error');return null;}
  const items=Array.isArray(api.items)?api.items:[];
  const modal=rmOpenCollectionModal(doc,'管理游戏 · '+initial.name);
  const intro=doc.createElement('p');intro.className='rm-col-hint';
  intro.textContent='勾选要放进「'+initial.name+'」的游戏，可先筛选再批量勾选。';
  const tools=doc.createElement('div');tools.className='rm-col-tools';
  const searchInput=rmColInput(doc,'','按游戏名或 AppID 筛选',80);searchInput.type='search';
  const allBtn=rmColButton(doc,'勾选筛选结果','',()=>setVisible(true));
  const noneBtn=rmColButton(doc,'取消筛选结果','',()=>setVisible(false));
  tools.append(searchInput,allBtn,noneBtn);
  const hint=doc.createElement('p');hint.className='rm-col-hint';hint.setAttribute('role','status');
  const list=doc.createElement('div');list.className='rm-col-games';
  const footer=doc.createElement('div');footer.className='rm-col-foot';
  const cancel=rmColButton(doc,'取消','',()=>modal.close());
  const save=rmColButton(doc,'保存选择','rm-col-primary',()=>doSave());
  footer.append(cancel,save);
  modal.body.append(intro,tools,hint,list,footer);
  const picked=new Set(initial.ids);
  const norm=s=>String(s??'').normalize('NFKC').trim().toLowerCase();
  let visible=[];
  function render(){
    const q=norm(searchInput.value);
    visible=items.filter(g=>{
      const gid=String(g.id);if(!q)return true;
      return gid===q||gid.includes(q)||norm(g.name).includes(q);
    }).slice(0,600);
    hint.textContent=visible.length?('显示 '+visible.length+' 款 · 已勾选 '+picked.size+' 款'):'没有匹配的游戏';
    const frag=doc.createDocumentFragment();
    for(const g of visible){
      const gid=String(g.id),row=doc.createElement('label');row.className='rm-col-game';
      const cb=doc.createElement('input');cb.type='checkbox';cb.checked=picked.has(gid);
      cb.addEventListener('change',()=>{if(cb.checked)picked.add(gid);else picked.delete(gid);hint.textContent='已勾选 '+picked.size+' 款';});
      const nameEl=doc.createElement('span');nameEl.textContent=String(g.name||('AppID '+gid));
      const idEl=doc.createElement('small');idEl.textContent='AppID '+gid+(g.installed?' · 已安装':'');
      row.append(cb,nameEl,idEl);frag.append(row);
    }
    if(!visible.length){const empty=doc.createElement('p');empty.className='rm-col-empty';empty.textContent='没有匹配的游戏。';frag.append(empty);}
    list.replaceChildren(frag);
  }
  function setVisible(check){for(const g of visible){const gid=String(g.id);if(check)picked.add(gid);else picked.delete(gid);}render();}
  searchInput.addEventListener('input',render);
  function doSave(){
    try{
      org.setCollectionGames(colId,[...picked]);
      modal.close();api.toast?.('已更新分类「'+initial.name+'」的 '+picked.size+' 款游戏。','success');onDone?.();
    }catch(err){api.toast?.(String(err?.message||'保存失败。'),'error');}
  }
  render();return modal;
}

// 分类管理：新建、改名、删除、批量管理游戏，以及从本机 Steam 客户端导入分类。
function openCollectionManager(doc,api){
  const org=api.organize;
  const modal=rmOpenCollectionModal(doc,'管理分类');
  let steamNote='',importing=false;
  function render(){
    const body=modal.body;body.replaceChildren();
    const intro=doc.createElement('p');intro.className='rm-col-hint';
    intro.textContent='分类只保存在插件本地存储。可以新建、改名、删除，或为某个分类勾选多款游戏。';
    const createForm=doc.createElement('form');createForm.className='rm-col-create';
    const input=rmColInput(doc,'','新建分类（最多 20 字）',20);
    const add=rmColButton(doc,'新建分类','rm-col-primary',()=>{});add.type='submit';
    createForm.append(input,add);
    createForm.addEventListener('submit',ev=>{
      ev.preventDefault();
      try{org.create(input.value);input.value='';api.toast?.('已新建分类。','success');render();}
      catch(err){api.toast?.(String(err?.message||'新建失败。'),'error');}
    });
    const importRow=doc.createElement('div');importRow.className='rm-col-import';
    const importBtn=rmColButton(doc,importing?'正在读取…':'从 Steam 导入分类','',()=>void doImport());
    importBtn.disabled=importing;
    const importHint=doc.createElement('span');importHint.className='rm-col-hint';
    importHint.textContent=steamNote||'只读取并复制 Steam 客户端里的分类，不会修改 Steam 文件。';
    importRow.append(importBtn,importHint);
    const list=doc.createElement('div');list.className='rm-col-manage-list';
    const cols=org.listCollections();
    if(!cols.length){const empty=doc.createElement('p');empty.className='rm-col-empty';empty.textContent='还没有分类。';list.append(empty);}
    for(const col of cols){
      const row=doc.createElement('div');row.className='rm-col-manage-row';
      const nameInput=rmColInput(doc,col.name,'分类名称',20);
      const count=doc.createElement('span');count.className='rm-col-count';count.textContent=col.ids.length+' 款';
      const actions=doc.createElement('div');actions.className='rm-col-row-actions';
      const renameBtn=rmColButton(doc,'改名','',()=>{
        try{org.rename(col.id,nameInput.value);api.toast?.('已改名。','success');render();}
        catch(err){api.toast?.(String(err?.message||'改名失败。'),'error');}
      });
      const gamesBtn=rmColButton(doc,'管理游戏','',()=>openCollectionGames(doc,api,col.id,()=>render()));
      const delBtn=rmColButton(doc,'删除','rm-col-danger',async()=>{
        if(!(await api.confirm('删除分类「'+col.name+'」','只删除插件里的分类，不会删除游戏或 Steam 数据。继续？')))return;
        try{org.remove(col.id);api.toast?.('已删除分类。','success');render();}
        catch(err){api.toast?.(String(err?.message||'删除失败。'),'error');}
      });
      actions.append(renameBtn,gamesBtn,delBtn);
      row.append(nameInput,count,actions);list.append(row);
    }
    const footer=doc.createElement('div');footer.className='rm-col-foot';
    footer.append(rmColButton(doc,'完成','rm-col-primary',()=>modal.close()));
    body.append(intro,createForm,importRow,list,footer);
  }
  async function doImport(){
    if(importing)return;importing=true;steamNote='正在读取 Steam 本地分类…';render();
    try{
      const r=await api.steamCollections();
      if(!r||r.status!=='ok'){
        steamNote=({steam_not_found:'未找到本机 Steam 客户端。',local_account_unknown:'未识别到本机 Steam 账号，请登录 Steam 后重试。',error:'读取 Steam 分类失败。'})[r?.status]||'读取 Steam 分类失败。';
        api.toast?.(steamNote,'error');
      }else if(!Array.isArray(r.items)||!r.items.length){
        steamNote='Steam 客户端里还没有自定义分类。';api.toast?.(steamNote,'info');
      }else{
        const m=org.mergeCollections(r.items);
        steamNote='已从 Steam 读取 '+r.items.length+' 个分类：新增 '+m.collections+' 个，补充 '+m.links+' 条游戏分类关系。';
        api.toast?.(m.collections||m.links?'已导入 Steam 分类。':'Steam 分类已是最新。','success');
      }
    }catch(err){steamNote='读取 Steam 分类失败：'+String(err?.message||'请稍后重试。');api.toast?.(steamNote,'error');}
    finally{importing=false;render();}
  }
  render();return modal;
}

function renderReinaLibrary(body, api) {
  const doc = body.ownerDocument;
  const state = api.libraryState || (api.libraryState = {});
  const items = Array.isArray(api.items) ? api.items : [];
  const pageSize = 24;
  const filters = [['all','全部'],['installed','已安装'],['uninstalled','未安装']];
  const sorts = [['default','默认排序'],['name','按名称排序'],['id','AppID 升序'],['installed','已安装优先']];
  const byName = new Intl.Collator('zh-CN',{numeric:true,sensitivity:'base'});
  const normalize = s => String(s ?? '').normalize('NFKC').trim().toLowerCase();
  const rows = items.map(game => ({game, id:String(game.id), title:normalize(game.name)}));
  const installedCount = items.filter(game => game.installed).length;
  const totals = [items.length, installedCount, items.length - installedCount];
  state.query = String(state.query ?? '');
  state.filter = filters.some(([key]) => key === state.filter) ? state.filter : 'all';
  state.sort = sorts.some(([key]) => key === state.sort) ? state.sort : 'default';
  state.page = Number.isSafeInteger(state.page) ? Math.max(1, state.page) : 1;

  function appId(text) {
    const raw = text.match(/^(?:appid\s*[:=#]?\s*)?([1-9]\d{0,9})$/i)
      || text.match(/^(?:https?:\/\/)?store\.steampowered\.com\/app\/([1-9]\d{0,9})(?:[/?#].*)?$/i)
      || text.match(/^steam:\/\/(?:run|rungameid)\/([1-9]\d{0,9})\/?$/i);
    return raw && Number(raw[1]) <= 4294967295 ? raw[1] : '';
  }

  function node(tag, cls, label) {
    const el = doc.createElement(tag);
    if (cls) el.className = 'rm-lib-' + cls;
    if (label !== undefined) el.textContent = label;
    return el;
  }
  const paths = {
    search:'M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
    clear:'M6 6l12 12M6 18L18 6',
    refresh:'M20 5v5h-5M4 19v-5h5M20 10a8 8 0 0 0-15-2M4 14a8 8 0 0 0 15 2',
    importLua:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
    prev:'M15 6l-6 6 6 6', next:'M9 6l6 6-6 6',
    game:'M7 6h10c2 0 3 1 4 5l1 6c.4 2-2 3-3.5 1.5L15 15H9l-3.5 3.5C4 20 1.6 19 2 17l1-6c1-4 2-5 4-5zM6 10.5h4M8 8.5v4M15 11h.1M17.5 9h.1'
  };
  function icon(key) {
    const svg = doc.createElementNS('http://www.w3.org/2000/svg','svg');
    const path = doc.createElementNS(svg.namespaceURI,'path');
    path.setAttribute('d',paths[key]);
    svg.setAttribute('viewBox','0 0 24 24');
    svg.setAttribute('aria-hidden','true');
    svg.append(path);
    return svg;
  }
  function button(label, action, cls, glyph) {
    const el = node('button',cls);
    el.type = 'button';
    if (glyph) el.append(icon(glyph));
    if (label) el.append(doc.createTextNode(label));
    el.addEventListener('click', action);
    return el;
  }
  function iconButton(key, label, action) {
    const el = button('', action, '', key);
    el.setAttribute('aria-label', label);
    el.title = label;
    return el;
  }

  const root = node('section');
  root.className = 'rm-library';
  root.setAttribute('aria-label',api.sectionTitle || '游戏仓库');
  const controls = node('div','controls');
  if (!api.sectionTitle) {
    const header = node('div');
    if (typeof api.go === 'function') {
      const crumb = node('div','crumb');
      crumb.append(button('主页',() => api.go('home')),node('span','','/'),node('span','','游戏仓库'));
      header.append(crumb);
    }
    header.append(node('h2','heading','游戏仓库'));
    controls.append(header);
  } else root.style.marginTop = '16px';
  const segments = node('div','segments');
  segments.setAttribute('role','group');
  segments.setAttribute('aria-label','安装状态');
  const tabs = filters.map(([key,label], i) => {
    const tab = button(label, () => {
      if (key === state.filter) return;
      state.filter = key;
      state.page = 1;
      update();
    });
    tab.append(node('span','badge',totals[i].toLocaleString('zh-CN')));
    segments.append(tab);
    return tab;
  });
  const tools = node('div','tools');
  const sort = node('select','sort');
  sort.setAttribute('aria-label','游戏排序');
  for (const [key,label] of sorts) {
    const option = node('option','',label);
    option.value = key;
    option.selected = state.sort === key;
    sort.append(option);
  }
  sort.addEventListener('change',() => {
    state.sort = sort.value;
    state.page = 1;
    update();
  });
  const org=api.organize, category=node('select','sort');
  category.classList.add('rm-lib-category');
  category.setAttribute('aria-label','游戏分类');
  category.addEventListener('change',()=>setCategory(category.value));
  const colBar=node('div','colbar');
  const colChips=node('div','colchips');
  colBar.append(node('span','coltitle','分类'),colChips);
  let colCounts=new Map();
  function computeCounts(){
    const counts=new Map();
    for(const row of rows){
      const cols=org.forGame(row.id),progress=org.get(row.id).status;
      if(!cols.length)counts.set('unclassified',(counts.get('unclassified')||0)+1);
      for(const c of cols)counts.set('col:'+c.id,(counts.get('col:'+c.id)||0)+1);
      if(progress)counts.set('state:'+progress,(counts.get('state:'+progress)||0)+1);
    }
    return counts;
  }
  function paintColChips(){
    const active=state.category||'';
    const make=(label,value,cls,glyph)=>{
      const chip=button('',()=>setCategory(value),'colchip'+(cls?' '+cls:''));
      chip.setAttribute('aria-pressed',String(active===value));
      if(glyph)chip.append(node('span','colplusglyph','+'));
      chip.append(node('span','collabel',label));
      const n=value?colCounts.get(value):rows.length;
      if(n!==undefined)chip.append(node('span','colcount',Number(n).toLocaleString('zh-CN')));
      return chip;
    };
    colChips.replaceChildren(make('全部',''));
    for(const col of org.listCollections())colChips.append(make(col.name,'col:'+col.id));
    colChips.append(make('未分类','unclassified'));
    const add=button('新建分类',()=>api.openCollections?.(),'colchip colaction');
    add.prepend(node('span','colplusglyph','+'));
    add.title='新建或管理分类';
    const manage=button('管理分类',()=>api.openCollections?.(),'colchip colaction');
    colChips.append(add,manage);
  }
  function setCategory(value){
    state.category=value;state.page=1;category.value=value;paintColChips();update();
  }
  function setCategories(finished){
    colCounts=computeCounts();
    const cols=org.listCollections();
    if(state.category&&state.category.startsWith('tag:')){
      const hit=org.findByName(state.category.slice(4));
      state.category=hit?'col:'+hit.id:'';
    }
    if(state.category&&state.category.startsWith('col:')&&!cols.some(c=>'col:'+c.id===state.category))state.category='';
    const opts=[['','全部分类'],...['想玩','在玩','已通关','搁置'].map(s=>['state:'+s,s]),
      ...cols.map(c=>['col:'+c.id,'分类：'+c.name]),
      ['unclassified','未分类']];
    if(finished&&!opts.some(x=>x[0]===(state.category||'')))state.category='';
    category.replaceChildren();
    for(const [key,label] of opts){
      const option=node('option','',label+(key?' ('+(colCounts.get(key)||0)+')':''));
      option.value=key;option.selected=(state.category||'')===key;category.append(option);
    }
    category.value=state.category||'';
    paintColChips();
  }
  setCategories(false);
  tools.append(segments,category,sort);

  const searchRow = node('div','search-row');
  const search = node('div','search');
  const input = node('input');
  input.type = 'search';
  input.placeholder = '搜索游戏名、AppID 或 Steam 商店链接';
  input.setAttribute('aria-label', input.placeholder);
  input.autocomplete = 'off';
  input.spellcheck = false;
  input.value = state.query;
  const clear = iconButton('clear','清空搜索',() => reset(false));
  const refresh = button('刷新', async () => {
    refresh.disabled = true;
    try { await api.refresh(); }
    catch { count.textContent = '刷新失败，请稍后重试'; }
    finally { refresh.disabled = false; }
  },'refresh','refresh');
  refresh.title = '刷新游戏仓库';
  search.append(icon('search'), input, clear);
  searchRow.append(search, refresh);
  controls.append(searchRow);
  if(!api.sectionTitle){
    const open=button('导入 Lua',api.openLuaDialog,'refresh','importLua');
    open.classList.add('rm-lua-open');
    open.title='使用主程序选择并导入 Lua';
    open.setAttribute('aria-label','导入 Lua');
    open.disabled=api.luaReceipt.pending;
    searchRow.append(open);
  }
  const counts = node('div','counts');
  const count = node('span');
  count.setAttribute('role','status');
  count.setAttribute('aria-live','polite');
  const quick = node('nav','pager');
  quick.setAttribute('aria-label','跳转到指定页');
  counts.append(tools, count, quick);
  const grid = node('div','grid');
  const empty = node('div','empty');
  const footer = node('nav','pager');
  footer.classList.add('rm-lib-foot');
  footer.setAttribute('aria-label','游戏列表翻页');
  root.append(controls);
  if(!api.sectionTitle){
    const receipt=node('div','',api.luaReceipt.text);
    receipt.setAttribute('role','status');receipt.className='rmd-lua-receipt';
    receipt.dataset.state=api.luaReceipt.state;
    root.append(receipt);
  }
  root.append(colBar, counts, grid, empty, footer);
  body.append(root);

  let current = [];
  let direct = null;
  function reset(all) {
    state.query = input.value = '';
    state.page = 1;
    if (all) state.filter = 'all';
    update();
    input.focus();
  }
  function showMessage(title, hint, action, fn) {
    empty.replaceChildren(icon('game'), node('strong','',title),node('span','',hint),button(action,fn));
  }
  function card(game) {
    const id = String(game.id);
    const title = String(game.name || ('AppID ' + id));
    const el = button('', () => api.openGame(game), 'game');
    el.dataset.appid = id;
    el.title = title + ' · AppID ' + id;
    el.setAttribute('aria-label',el.title + (game.installed ? '，已安装' : '，未安装'));
    const cover = node('span','cover');
    cover.setAttribute('aria-hidden','true');
    cover.append(icon('game'));
    const image = api.makeCover(id);
    if (image) {
      image.alt = '';
      image.draggable = false;
      const ready = () => image.classList.add('rm-lib-ready');
      image.addEventListener('load', ready);
      image.addEventListener('error', () => image.classList.remove('rm-lib-ready'));
      if (image.complete && image.naturalWidth > 0) ready();
      cover.append(image);
    }
    const meta = node('span','meta');
    meta.append(node('span','','AppID ' + id),node('span',game.installed ? 'installed' : '',game.installed ? '已安装' : '未安装'));
    cover.append(meta);
    el.append(cover,node('span','title',title));
    const labels=org.labels(id), progress=org.get(id).status;
    if(labels.length||progress){
      const chips=node('span','chips');
      chips.title=[progress,...labels].filter(Boolean).join(' · ');
      if(progress)chips.append(node('span','progress',progress));
      for(const t of labels.slice(0,progress?1:2))chips.append(node('span','genre',t));
      el.append(chips);
    }
    el.append(api.platforms.row(id));
    // 全库的卡片都能悬停查修改器，不只是搜索页。
    el.append(trainerProbe(doc,api,title,{className:'rm-lib-probe',id}));
    return el;
  }
  function gotoPage(n, focusTarget) {
    state.page = n;
    update();
    root.scrollIntoView?.({block:'start',behavior:'instant'});
    const target = focusTarget === 'select' ? quick.querySelector('select') : grid.firstElementChild;
    target?.focus({preventScroll:true});
  }
  function paginate(totalPages) {
    quick.replaceChildren();
    footer.replaceChildren();
    quick.hidden = footer.hidden = totalPages < 2;
    if (totalPages < 2) return;
    const here = state.page;
    const arrow = (delta, focus) => {
      const el = iconButton(delta < 0 ? 'prev' : 'next',delta < 0 ? '上一页' : '下一页',() => gotoPage(here + delta,focus));
      el.disabled = here + delta < 1 || here + delta > totalPages;
      return el;
    };
    const jump = node('select');
    jump.setAttribute('aria-label','选择页码');
    for (let i=1; i<=totalPages; i++) {
      const option = node('option','','第 ' + i + ' / ' + totalPages + ' 页');
      option.value = String(i);
      option.selected = i === here;
      jump.append(option);
    }
    jump.addEventListener('change', () => gotoPage(Number(jump.value),'select'));
    quick.append(arrow(-1,'select'),jump,arrow(1,'select'));
    footer.append(arrow(-1));
    const start = Math.max(2,Math.min(here-1,totalPages-3));
    const end = Math.min(totalPages-1,start+2);
    const pageButton = n => {
      const el = button(String(n), () => gotoPage(n));
      el.setAttribute('aria-label','第 ' + n + ' 页');
      if (here === n) el.setAttribute('aria-current','page');
      return el;
    };
    footer.append(pageButton(1));
    if (start > 2) footer.append(node('span','','…'));
    for (let i=start; i<=end; i++) footer.append(pageButton(i));
    if (end < totalPages-1) footer.append(node('span','','…'));
    footer.append(pageButton(totalPages),arrow(1));
  }
  function update() {
    const q = normalize(state.query);
    const id = appId(q);
    const invalidId = !id && /^(?:[+-]?\d+(?:\.\d+)?$|appid\s*[:=#]?\s*\d|(?:https?|steam):\/\/|store\.steampowered\.com\/)/i.test(q);
    const matches = !q ? rows : invalidId ? [] : rows.filter(row => id ? row.id === id : row.title.includes(q));
    const filtered = matches.filter(row => {
      if(state.filter!=='all' && Boolean(row.game.installed)!==(state.filter==='installed'))return false;
      const c=state.category;
      if(!c)return true;
      if(c.startsWith('state:'))return org.get(row.id).status===c.slice(6);
      if(c==='unclassified')return !org.forGame(row.id).length;
      if(c.startsWith('col:')){
        const cid=c.slice(4);
        return org.forGame(row.id).some(col=>col.id===cid);
      }
      if(c.startsWith('tag:')){
        const col=org.findByName(c.slice(4));
        return col?col.ids.includes(row.id):org.labels(row.id).includes(c.slice(5));
      }
      return true;
    });
    if (state.sort === 'name') filtered.sort((a,b) => byName.compare(a.title,b.title));
    if (state.sort === 'id') filtered.sort((a,b) => Number(a.id) - Number(b.id));
    if (state.sort === 'installed') filtered.sort((a,b) => Number(!!b.game.installed) - Number(!!a.game.installed));
    const total = filtered.length;
    const pages = Math.ceil(total/pageSize);
    state.page = Math.max(1, Math.min(state.page,pages));
    const from = (state.page - 1) * pageSize;
    current = filtered.slice(from,from + pageSize);
    direct = id ? matches[0]?.game || {id, name:'AppID ' + id, installed:false, external:true} : null;
    tabs.forEach((tab,i) => tab.setAttribute('aria-pressed',String(filters[i][0] === state.filter)));
    clear.hidden = !state.query;
    count.textContent = (total > pageSize ? (from + 1) + '–' + (from + current.length) + ' / ' : '共 ') + total.toLocaleString('zh-CN') + ' 款游戏';
    paginate(pages);
    grid.hidden = !total;
    empty.hidden = Boolean(total);
    grid.replaceChildren(...current.map(row => card(row.game)));
    if (total) return;
    if (direct) {
      const target = direct;
      if (matches.length) showMessage('此游戏不在当前筛选范围',String(target.name || 'AppID ' + id),'查看游戏详情',() => api.openGame(target));
      else showMessage('仓库中没有 AppID ' + id,'可以直接查询这款游戏的 Steam 商店资料。','查看 Steam 详情',() => api.openGame(target));
    } else if (invalidId) {
      showMessage('无法识别此 AppID 或链接','请输入有效的数字 AppID，或粘贴 Steam 商店的游戏详情链接。','清空搜索',() => reset(false));
    } else if (!items.length && !q) {
      showMessage('游戏仓库还是空的','刷新本地游戏列表，或在上方输入 AppID 查询 Steam 详情。','刷新游戏仓库',() => refresh.click());
    } else if (matches.length && (state.filter !== 'all'||state.category)) {
      showMessage('没有符合当前筛选条件的游戏','切换到全部游戏，保留当前搜索内容。','显示全部',()=>{
        state.category='';state.filter='all';state.page=1;setCategories(false);update();
      });
    } else {
      showMessage('没有找到游戏','试试其他游戏名、完整 AppID 或 Steam 商店链接。','清空搜索',() => reset(false));
    }
  }

  function syncInput() {
    if (input.value === state.query) return;
    state.query = input.value;
    state.page = 1;
    update();
  }
  input.addEventListener('input', e => { if (!e.isComposing) syncInput(); });
  input.addEventListener('compositionend', syncInput);
  input.addEventListener('keydown',e => {
    if (e.isComposing || e.keyCode === 229) return;
    if (e.key === 'Escape' && input.value) { e.preventDefault(); e.stopPropagation(); reset(false); }
    else if (e.key === 'Enter' && input.value.trim()) {
      e.preventDefault();
      syncInput();
      const target = direct || current[0]?.game;
      if (target) api.openGame(target);
    } else if (e.key === 'ArrowDown' && grid.firstElementChild) {
      e.preventDefault();
      grid.firstElementChild.focus();
    }
  });
  grid.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const cards = Array.from(grid.children);
    const i = cards.indexOf(e.target);
    if (i < 0) return;
    const cols = cards.filter(card => card.offsetTop === cards[0].offsetTop).length;
    const next = {ArrowLeft:i-1,ArrowRight:i+1,ArrowUp:i-cols,ArrowDown:i+cols,Home:0,End:cards.length-1}[e.key];
    if (typeof next !== 'number') return;
    e.preventDefault();
    if (next < 0 && e.key === 'ArrowUp') input.focus();
    else cards[next]?.focus();
  });
  update();
  org.load(rows.map(row=>row.id)).catch(()=>false).then(changed=>{
    if(!api.isActive())return;
    const prev=state.category;setCategories(true);
    if(changed||prev!==state.category)update();
  });
  const stopCollections=org.subscribe(()=>{
    if(!root.isConnected){stopCollections?.();return;}
    setCategories(true);update();
  });
  return root;
}

// 本机明细按自然日统计。只用 UTC 运算日历标签，避免跨月、跨年和夏令时偏移。
function playBuckets(history, period) {
  const now = new Date(), day = 86400000;
  const localToday = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const iso = t => new Date(t).toISOString().slice(0,10);
  function parse(text) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(text || '')) return null;
    const t = Date.parse(text + 'T00:00:00Z');
    return Number.isFinite(t) && iso(t)===text && t>=Date.UTC(2000,0,1) ? t : null;
  }
  const today = parse(history?.today) ?? localToday;
  const from = parse(history?.from);
  const known = from !== null && from <= today && history?.seconds && typeof history.seconds === 'object';
  const date = new Date(today), year = date.getUTCFullYear(), month = date.getUTCMonth();
  const firstMonthDay = Date.UTC(year, month, 1);
  const first = period==='custom' ? (parse(history?.start)??today) : period==='1Y' ? Date.UTC(year,month-11,1) :
    period==='ALL' ? (known ? from : today-6*day) :
    period==='M' ? firstMonthDay : today-(period==='30D'?29:6)*day;
  const monthly = period==='1Y' || (period==='ALL' && today-first>=31*day) || (period==='custom' && today-first>=62*day);
  const rows = [];
  for (let t=first; t<=today; t+=day) {
    const key=iso(t), label=monthly ? key.slice(0,7) : key;
    let row=rows[rows.length-1];
    if (row?.label!==label) {
      row={label, tick:monthly ? label : label.slice(5), seconds:null};
      rows.push(row);
    }
    if (!known || t<from) continue;
    // 0 = 可查区间内没有已结束的匹配进程；null = 日志未覆盖，不绘制。
    const seconds=history.seconds[key] ?? 0;
    if (Number.isSafeInteger(seconds) && seconds>=0)
      row.seconds=(row.seconds ?? 0)+seconds;
  }
  return {rows,monthly};
}

function recordedDuration(seconds) {
  if (!Number.isFinite(seconds)) return '—';
  if (seconds===0) return '0 分钟';
  const hours=Math.floor(seconds/3600), mins=Math.floor(seconds/60)%60, sec=seconds%60;
  return [hours && hours+' 小时',mins && mins+' 分钟',sec && sec+' 秒'].filter(Boolean).join(' ');
}

// 单调三次曲线：平段保持水平，短暂的峰值不会把折线拉到零轴以下。
function playCurve(points) {
  if (!points.length) return '';
  const delta = points.slice(1).map((p,i)=>p.y-points[i].y);
  const slope = points.map((_,i)=>{
    const a=delta[i-1], b=delta[i];
    if (i===0) return b || 0;
    if (i===delta.length) return a*(delta[i-2]===0 ? 1.5 : 1);
    return a*b>0 ? 2*a*b/(a+b) : 0;
  });
  let path='M'+points[0].x+' '+points[0].y;
  for(let i=1;i<points.length;i++){
    const a=points[i-1], b=points[i], dx=(b.x-a.x)/3;
    path+=' C'+(a.x+dx)+' '+(a.y+slope[i-1]/3)+' '+(b.x-dx)+' '+(b.y-slope[i]/3)+' '+b.x+' '+b.y;
  }
  return path;
}

function createPlayChart(d, el, active, dashboard=false) {
  const w=d.defaultView, ns='http://www.w3.org/2000/svg';
  function svg(name,attrs,text){
    const n=d.createElementNS(ns,name);
    for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));
    if(text!=null)n.textContent=text;
    return n;
  }
  const root=el('section','rmd-chart'), head=el('div','rmd-chart-head');
  const tools=el('div','rmd-chart-tools'), plot=el('div','rmd-plot'), list=el('div','rmd-series-list');
  const note=el('p','rmd-time-source'), tip=el('div','rmd-plot-tip'), ruler=el('div','rmd-plot-ruler');
  const ranges=el('div','rmd-segment'), modes=el('div','rmd-segment rmd-chart-modes');
  const caption=dashboard?'总游玩时长趋势':'统计图表';
  root.setAttribute('aria-label',caption);
  for (const [group,title] of [[ranges,'统计范围'],[modes,'显示方式']]){
    group.setAttribute('role','group');group.setAttribute('aria-label',title);
  }
  tools.append(ranges,modes);
  head.append(el('h3','',caption));
  if(dashboard)root.append(head,el('div','rm-dash-legend','游玩时长'),plot);
  else {head.append(tools);root.append(head,plot,list);}
  plot.tabIndex=0;
  plot.setAttribute('role','group');
  plot.setAttribute('aria-label','游戏时长折线图，使用左右方向键查看时间点');
  tip.setAttribute('role','status');ruler.setAttribute('aria-hidden','true');
  let period='7D', view='chart', history=null, loading=true, rows=[], monthly=false;
  let coords=[], hover=-1;
  const buttons=[];
  function control(group,key,title,icon){
    const b=el('button','',icon?undefined:key);
    b.type='button';b.title=title;
    b.setAttribute('aria-label',icon?title:key+' · '+title);
    if(icon){
      const symbol=svg('svg',{viewBox:'0 0 24 24','aria-hidden':true});
      symbol.append(svg('path',{d:icon,fill:'currentColor',stroke:'none'}));b.append(symbol);
    }
    b.addEventListener('click',()=>{
      if(group===ranges)period=key;else view=key;
      render();
    });
    group.append(b);buttons.push([b,key]);
  }
  for(const [key,title] of [['7D','最近 7 天'],['30D','最近 30 天'],['M','本月'],['1Y','最近 12 个月'],['ALL','全部本机记录']])
    control(ranges,key,title);
  control(modes,'chart','折线图','M2 8h5v14H2zM10 2h5v20h-5zM18 13h4v9h-4z');
  control(modes,'list','列表','M1 3h3v3H1zm6 .3h16v2.4H7zM1 10.5h3v3H1zm6 .3h16v2.4H7zM1 18h3v3H1zm6 .3h16v2.4H7z');

  function hideTip(){
    hover=-1;tip.hidden=ruler.hidden=true;
  }
  function reveal(index){
    const p=coords[index];
    if(!p || index===hover)return;
    hover=index;
    const entry=rows[index];
    tip.textContent=entry.label+' · '+(entry.seconds===null?'日志未覆盖':recordedDuration(entry.seconds));
    tip.hidden=ruler.hidden=false;
    const width=plot.clientWidth, size=tip.offsetWidth;
    ruler.style.left=p.x+'px';
    tip.style.left=Math.max(0,Math.min(width-size,p.x-size/2))+'px';
    tip.style.top=(p.y>54 ? p.y-46 : p.y+15)+'px';
  }
  plot.addEventListener('pointermove',ev=>{
    if(!coords.length)return;
    const x=ev.clientX-plot.getBoundingClientRect().left;
    const step=coords.length>1 ? coords[1].x-coords[0].x : 1;
    reveal(Math.max(0,Math.min(coords.length-1,Math.round((x-coords[0].x)/step))));
  });
  plot.addEventListener('pointerleave',hideTip);
  plot.addEventListener('blur',hideTip);
  plot.addEventListener('keydown',ev=>{
    if(ev.key==='Escape'){hideTip();return;}
    const last=coords.length-1;
    const dest={ArrowLeft:hover<0?last:hover-1,ArrowRight:hover+1,Home:0,End:last}[ev.key];
    if(!Number.isInteger(dest))return;
    ev.preventDefault();reveal(Math.min(last,Math.max(0,dest)));
  });

  function draw(){
    hideTip();
    const width=Math.round(plot.clientWidth || 840), height=Math.round(plot.clientHeight || 236);
    const left=width<470?48:72, right=width-(monthly?34:width<470?22:32), top=12, base=height-31;
    const space=Math.max(1,right-left), count=rows.length;
    const peak=Math.max(0,...rows.map(r=>r.seconds ?? 0));
    const unit=peak>=7200?3600:60, suffix=unit===60?'min':'h';
    const step=[1,2,5,10,15,20,30,60,100,150,200,250].find(s=>peak<=s*unit*5) || 250;
    const ticks=Math.max(1,Math.ceil(peak/(step*unit)));
    const max=ticks*step*unit;
    const chart=svg('svg',{viewBox:'0 0 '+width+' '+height,role:'img','aria-label':'游戏时长 · '+period});
    const grid=svg('g',{'class':'rmd-grid-lines'}), axes=svg('g',{'class':'rmd-axes'});
    const line=(parent,x1,y1,x2,y2)=>parent.append(svg('line',{x1,y1,x2,y2}));
    const capacity=Math.max(1,Math.floor(space/(monthly?68:49)));
    const stride=Math.max(1,Math.ceil((count-1)/capacity));
    const slots=1+Math.floor((count-1)/stride);
    const show=new Set(Array.from({length:slots},(_,i)=>slots===1?0:Math.round(i*(count-1)/(slots-1))));
    const xAt=i=>left+(count===1 ? space/2 : space*i/(count-1));
    const yAt=v=>base-(base-top)*v/max;
    chart.append(grid,axes);
    for(let i=0;i<=ticks;i++){
      const y=yAt(step*unit*i);
      if(i)line(grid,left,y,right,y);
      line(axes,left-5,y,left,y);
      chart.append(svg('text',{x:left-8,y:y+4,'text-anchor':'end','class':'rmd-y-text'},(i*step)+suffix));
    }
    for(const i of show){
      const x=xAt(i);
      if(!dashboard)line(grid,x,top,x,base);
      line(axes,x,base,x,base+4);
      chart.append(svg('text',{x,y:base+19,'text-anchor':'middle'},rows[i].tick));
    }
    line(axes,left,top,left,base);line(axes,left,base,right,base);
    coords=rows.map((r,i)=>({x:xAt(i),y:yAt(r.seconds || 0)}));
    let segment=[], curve='';
    rows.forEach((r,i)=>{
      if(r.seconds===null){curve+=playCurve(segment);segment=[];}
      else if(dashboard)curve+=(i&&rows[i-1].seconds!==null?'L':'M')+coords[i].x+' '+coords[i].y;
      else segment.push(coords[i]);
    });
    curve+=playCurve(segment);
    if(curve)chart.append(svg('path',{'class':'rmd-trend',d:curve}));
    const dotRadius=Math.min(5,Math.max(1.6,space/Math.max(1,count-1)/4));
    rows.forEach((r,i)=>{
      if(r.seconds===null || (dashboard&&count>1&&(rows[i-1]?.seconds!=null||rows[i+1]?.seconds!=null)) ||
          (count>48&&!show.has(i)&&!r.seconds))return;
      chart.append(svg('circle',{'class':'rmd-point',cx:coords[i].x,cy:coords[i].y,r:dotRadius}));
    });
    plot.replaceChildren(chart,ruler,tip);
    if(!curve)plot.append(el('span','rmd-chart-empty',loading?'正在读取本机游玩记录…':'此范围暂无可核对的本机记录'));
  }
  function showTable(){
    const table=el('table'),head=el('thead'),hdr=el('tr'),body=el('tbody');
    table.setAttribute('aria-label',period+' 游戏时长明细');
    hdr.append(el('th','',monthly?'月份':'日期'),el('th','','游戏时长'));
    head.append(hdr);table.append(head,body);
    for(const row of [...rows].reverse()){
      const tr=el('tr');
      tr.append(el('td','',row.label),el('td','',recordedDuration(row.seconds)));body.append(tr);
    }
    list.replaceChildren(table);list.scrollTop=0;
  }
  function render(){
    ({rows,monthly}=playBuckets(history,period));
    for(const [b,key] of buttons)b.setAttribute('aria-pressed',String(key===view||key===period));
    plot.hidden=view!=='chart';list.hidden=view!=='list';
    if(plot.hidden)showTable();else draw();
  }
  render();
  if(w.ResizeObserver){
    const observer=new w.ResizeObserver(()=>{
      if(!active()){observer.disconnect();return;}
      if(!plot.hidden&&plot.clientWidth)draw();
    });
    observer.observe(plot);
  }
  return {root,note,series(data,range){history=data;period=range;loading=false;render();},update(data){
    history=data||null;loading=false;
    note.textContent=history ? '本机记录始于 '+history.from+'。仅统计已结束的游戏进程，0 表示未记录到游玩，— 表示日志未覆盖。'
      : '本机缺少可匹配的逐日记录。Steam 累计时长与近两周时长单独显示。';
    render();
    return playBuckets(history,'7D').rows[6].seconds;
  }};
}

function statsTotals(data, state, dates){
  const today=data.today||calendarDay(), end=state.range==='custom'?state.end:today;
  const time=Date.parse(end+'T00:00:00Z'), year=new Date(time);
  const dayBefore=n=>new Date(time-n*86400000).toISOString().slice(0,10);
  const start=state.range==='custom'?state.start:state.range==='7D'?dayBefore(6):
    state.range==='1Y'?new Date(Date.UTC(year.getUTCFullYear(),year.getUTCMonth()-11,1)).toISOString().slice(0,10):
    state.range==='ALL'?(data.from||dayBefore(29)):dayBefore(29);
  const included=key=>key>=start&&key<=end;
  const hours=Array(24).fill(0), week=Array(7).fill(0), daily={}, ranking=[];
  let total=0;
  const covered=data.status==='ok'&&!!data.from&&data.from<=end;
  for(const [id,game] of Object.entries(data.games||{})){
    let seconds=0;
    for(const [date,slots] of Object.entries(game.hours)){
      if(!included(date)||date<data.from)continue;
      const weekday=new Date(date+'T00:00:00Z').getUTCDay();
      for(const [hour,sec] of Object.entries(slots)){
        if(!(sec>0&&sec<=3600&&Number(hour)>=0&&Number(hour)<24))continue;
        hours[Number(hour)]+=sec;week[weekday]+=sec;
        daily[date]=(daily[date]||0)+sec;
        seconds+=sec;
      }
    }
    if(seconds){total+=seconds;ranking.push({id,name:game.name,seconds});}
  }
  ranking.sort((a,b)=>b.seconds-a.seconds||Number(a.id)-Number(b.id));
  const played=ranking.length,active=Object.keys(daily).length;
  const count=values=>values.filter(included).length;
  const added=count(dates.added);
  const newGames=added||((dates.since&&start>=dates.since)||(!dates.unknown&&dates.since)?0:null);
  return {start,end,total,active,played,covered,done:count(dates.done),added:newGames,
    average:active?Math.round(total/active):null,hours,week,ranking:ranking.slice(0,10),daily};
}

function renderStats(body,api,state){
  const d=body.ownerDocument;
  const el=(t,c,s)=>{const n=d.createElement(t);if(c)n.className=c;if(s!=null)n.textContent=s;return n;};
  const button=(text,fn,css='')=>{
    const node=el('button',css,text);node.type='button';node.addEventListener('click',fn);return node;
  };
  const root=el('section','rm-dash rm-stats-panel'),header=el('div','rm-dash-head');
  const bar=el('div','rm-dash-tools'),ranges=el('div','rmd-segment');
  const message=el('div','rm-dash-caption','正在读取本机记录…');
  message.setAttribute('role','status');
  const dateRange=el('div','rm-dash-dates');
  const dateInput=(label,value)=>{
    const node=el('input');node.type='date';node.max=calendarDay();node.min='2000-01-01';node.value=value;
    node.setAttribute('aria-label',label);return node;
  };
  const bound=api.today||calendarDay();
  const start=dateInput('开始日期',state.start||new Date(Date.parse(bound+'T00:00:00Z')-29*86400000).toISOString().slice(0,10));
  const end=dateInput('结束日期',state.end||bound);
  start.max=end.max=bound;
  const options=[];
  let data={status:'loading'},generation=0;
  function choose(key){
    if(key==='custom'){
      if(!start.value||!end.value||start.value>end.value||start.value<start.min||end.value>end.max){
        api.toast('请检查日期范围，结束日期不可晚于今天。','error');return;
      }
      state.start=start.value;state.end=end.value;
    }
    state.range=key;paint();
  }
  for(const [key,title,hint] of [['7D','周','最近 7 天'],['30D','月','最近 30 天'],['1Y','年','最近 12 个月'],['ALL','全部','日志覆盖范围'],['custom','自定义','选择日期范围']]){
    const b=button(title,()=>choose(key));b.title=hint;
    ranges.append(b);options.push([key,b]);
  }
  dateRange.append(start,el('span','','至'),end,button('应用',()=>choose('custom'),'rm-control'));
  const refresh=button('刷新统计',()=>void load(),'rm-control');
  bar.append(ranges,dateRange);
  if(!api.standalone)bar.append(refresh);
  header.append(el('h2','','统计'),bar);
  const cards=el('div','rm-dash-cards'), panels=el('div','rm-dash-main');
  const top=el('section','rm-dash-block rm-dash-top'),entries=el('div','rm-dash-entries');
  top.append(el('h3','','游玩时长 Top 10'),entries);
  const trend=createPlayChart(d,el,api.isActive,true);
  trend.root.classList.add('rm-dash-block');
  panels.append(top,trend.root);
  const times=el('section','rm-dash-block rm-dash-time'),hist=el('div');
  times.append(el('h3','','游玩时段分布'),hist);
  const notes=el('div','rm-dash-notes');
  root.append(header,message,cards,panels,times,notes);body.append(root);
  const paths=[
    'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M12 6v6l5 3',
    'M7 5h10q4 0 5 12c0 4-3 4-6 0H8c-3 4-6 4-6 0Q3 5 7 5 M6 11h4M8 9v4M15 12h.1M18 10h.1',
    'M6 3h12v6c0 8-12 8-12 0zM6 5H2v2q0 5 5 5M18 5h4v2q0 5-5 5M12 15v6M7 21h10',
    'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M7 12h10M12 7v10',
    'M4 5h16v16H4zM8 2v6M16 2v6M4 9h16M8 15l3 3 5-6',
    'M4 5h16v16H4zM8 2v6M16 2v6M4 9h16M8 13h1M12 13h1M16 13h.1M8 17h1M12 17h1M16 17h.1'
  ];
  function metric(label,value,index,seconds=null){
    const box=el('div','rm-dash-metric'),circle=el('span','rm-dash-icon'),copy=el('div');
    if(seconds!==null)box.title=label+' · '+recordedDuration(seconds);
    const svg=d.createElementNS('http://www.w3.org/2000/svg','svg'),p=d.createElementNS(svg.namespaceURI,'path');
    svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');p.setAttribute('d',paths[index]);svg.append(p);
    circle.append(svg);copy.append(el('span','',label),el('strong','',value??'—'));
    box.append(circle,copy);cards.append(box);
  }
  function short(value){
    if(value==null)return '—';
    return value>=3600?Math.floor(value/3600)+'小时'+(Math.floor(value/60)%60?Math.floor(value/60)%60+'分钟':''):
           value>=60?Math.floor(value/60)+'分钟'+(value%60?value%60+'秒':''):value?value+'秒':'0分钟';
  }
  const names=new Map(api.items.map(item=>[item.id,item.name]));
  function ranking(report){
    entries.replaceChildren();
    if(!report.ranking.length)entries.append(el('div','rm-dash-blank',report.covered?'这个时段没有已记录的游玩。':'没有可用的时长明细。'));
    report.ranking.forEach((g,i)=>{
      const title=names.get(g.id)||g.name;
      const line=api.standalone?el('div','rm-dash-rank'):button('',()=>api.openGame({id:g.id,name:title}),'rm-dash-rank');
      line.title=title+' · '+recordedDuration(g.seconds);
      const poster=el('span','rm-dash-cover',title.slice(0,1));
      if(api.saveCover)api.saveCover(g.id).then(data=>{
        if(!api.isActive()||!data?.image||!line.isConnected)return;
        const image=el('img');image.alt='';image.src=data.image;poster.replaceChildren(image);
      }).catch(()=>{});
      const track=el('div','rm-dash-track'),fill=el('div'),desc=el('div','rm-dash-rank-data');
      fill.style.width=100*g.seconds/report.ranking[0].seconds+'%';track.append(fill);
      desc.append(el('strong','',title),el('span','',short(g.seconds)),track);
      line.append(el('b','','#'+(i+1)),poster,desc);entries.append(line);
    });
  }
  function distribution(values,vertical){
    const peak=Math.max(...values), pos=values.indexOf(peak);
    const labels=vertical?Array.from({length:24},(_,i)=>String(i)):['日','一','二','三','四','五','六'];
    const label=i=>vertical?String(i).padStart(2,'0')+':00':'周'+labels[i];
    const title=el('div','rm-dash-hist-title');
    title.append(el('span','',vertical?'时段（24h）':'星期分布'),
      el('span','',peak?'高峰 '+label(pos)+' · '+short(peak):'暂无高峰'));
    const graph=el('div','rm-dash-hist '+(vertical?'rm-dash-hours':'rm-dash-week'));
    const unit=peak>=7200?3600:peak>=60?60:1,suffix=unit===3600?'h':unit===60?'min':'s';
    const step=[1,2,5,10,15,20,30,60,100,200,500,1000,2000,5000].find(n=>peak<=n*unit*4)||10000;
    const ticks=Math.max(1,Math.ceil(peak/(step*unit))),max=step*ticks*unit;
    for(let i=0;i<=ticks;i++){
      const rule=el('div','rm-dash-rule');
      rule.style[vertical?'bottom':'left']=(100*i/ticks)+'%';rule.append(el('span','',i*step+suffix));graph.append(rule);
    }
    values.forEach((v,i)=>{
      const cell=el('div','rm-dash-bar'),fill=el('span');
      cell.title=label(i)+' · '+recordedDuration(v);cell.setAttribute('aria-label',cell.title);
      if(v)cell.tabIndex=0;
      fill.style[vertical?'height':'width']=100*v/max+'%';
      cell.append(fill,el('small','',labels[i]));graph.append(cell);
    });
    hist.append(title,graph);
  }
  function paint(){
    if(!api.isActive())return;
    for(const [key,btn] of options)btn.setAttribute('aria-pressed',String(key===state.range));
    dateRange.hidden=state.range!=='custom';
    const dates=api.organize.dates(api.items),report=statsTotals(data,state,dates);
    const {covered,total,active,played,average,added,done}=report;
    const loading=data.status==='loading';
    message.textContent=loading?'正在读取本机记录…':report.start+' 至 '+report.end+
      (data.from?'  ·  本机日志始于 '+data.from:'  ·  没有可匹配的本机游戏日志');
    cards.replaceChildren();
    metric('游玩时长',covered?short(total):null,0,covered?total:null);
    metric('游玩游戏数',covered?played:null,1);
    metric('通关游戏数',dates.unavailable?null:done,2);
    metric('新增游戏数',added,3);
    metric('活跃天数',covered?active:null,4);
    metric('活跃日均时长',short(average),5,average);
    ranking(report);
    trend.series({from:data.from,start:report.start,today:report.end,seconds:report.daily},state.range);
    hist.replaceChildren();
    if(covered){distribution(report.hours,true);distribution(report.week,false);}
    else hist.append(el('p','rm-dash-blank',loading?'正在读取…':'所选时间内没有可用日志。'));
    const summary=api.summary||{};
    notes.replaceChildren(el('p','','只统计当前或最近登录账号已结束的本机游戏进程，排除已识别的非游戏软件。'+
      (dates.unavailable?'这份报告没有历史通关、入库日期，相关指标留空。':'通关按手动标记，新增按入库日或首次新增收录，初始库中日期未知的游戏不计入。')));
    if(summary.status==='ok'){
      const fmt=n=>Number.isFinite(n)?short(n*60):'—';
      notes.append(el('p','','Steam 缓存累计 '+fmt(summary.totalMinutes)+'  ·  近两周 '+fmt(summary.recentMinutes)+
        (api.standalone?'':'  ·  本地库 '+api.items.length+' 款  ·  本次启动请求 '+api.activity.length+' 次')));
    }
  }
  async function load(){
    const seq=++generation;refresh.disabled=true;
    try{
      const result=await api.readStats();
      if(!api.isActive()||seq!==generation)return;
      data=result||{status:'error'};
    }catch{data={status:'error'};}
    refresh.disabled=false;paint();
  }
  paint();void load();
}

/* Dedicated details view. The host owns routing, Steam access and launch history. */
function renderReinaDetails(body, api) {
  const d = body.ownerDocument, w = d.defaultView;
  function el(tag, cls, text) {
    const e = d.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  const root = el('section', 'rm-details');
  body.append(root);
  const active = () => root.parentNode === body && api.isActive();
  const game = api.game, id = String(game.id || '');
  let name = String(game.name || '').trim();
  const paths = {
    back: 'M20 12H4m7-7-7 7 7 7',
    play: 'M6 4L19 12 6 20Z',
    external: 'M14 4h6v6m0-6-10 10M10 5H5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-5',
    copy: 'M9 9h11v12H9zM5 16H3V3h11v2',
    star: 'M12 2 15 8.5 22 9.5 17 14.5 18 21 12 18 6 21 7 14.5 2 9.5 9 8.5Z',
    folder: 'M3 18V5h7l2 2h9v12H3Zm0-8h18',
    download: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
    game: 'M8 5h8c3 0 4 3 5 8l1 5c0 3-3 3-5 1l-2-3H9l-2 3c-2 2-5 2-5-1l1-5c1-5 2-8 5-8ZM8 9v4m-2-2h4m5 1h.1M18 10h.1'
  };
  function icon(type) {
    const svg = d.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    const p = d.createElementNS(svg.namespaceURI, 'path');
    p.setAttribute('d', paths[type]);
    svg.append(p);
    return svg;
  }
  function btn(label, type, fn, cls = '') {
    const b = el('button', 'rmd-btn ' + cls);
    b.type = 'button';
    if (type) b.append(icon(type));
    b.append(el('span', '', label));
    b.addEventListener('click', async () => {
      if (!active() || b.disabled) return;
      let pending = false;
      try {
        const result = fn();
        if (result?.then) {
          pending = b.disabled = true;
          await result;
        }
      } catch {
        if (active()) api.toast('操作未完成，请稍后重试。', 'error');
      } finally {
        if (pending && !b.hasAttribute('data-blocked')) b.disabled = false;
      }
    });
    return b;
  }
  const back = btn(api.detailFrom==='stats'?'返回统计':api.detailFrom==='search'?'返回搜索结果':api.detailFrom==='favorites'?'返回收藏夹':api.detailFrom==='trainers'?'返回修改器列表':'返回游戏仓库', 'back', () => api.go(api.detailFrom||'library'), 'rmd-back');
  if (!/^[1-9]\d{0,9}$/.test(id) || Number(id) > 4294967295) {
    root.append(back, el('p', 'rmd-note', '无效的 Steam AppID。'));
    return;
  }
  const external = (label, kind) => btn(label, 'external', async () => {
    const r = await api.openExternal(kind, id, name);
    if (r === false || r?.ok === false) throw Error();
  }, 'rmd-link');
  async function copy(value, source, label) {
    try {
      await w.navigator.clipboard.writeText(value);
    } catch {
      if (!active()) return;
      if (source.tagName === 'TEXTAREA') {
        source.focus();
        source.select();
      } else {
        const range = d.createRange();
        range.selectNodeContents(source);
        const selection = w.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }
      let copied = false;
      try { copied = d.execCommand?.('copy'); } catch { /* keep text selected */ }
      if (!copied) return api.toast('已选中文本，请按 Ctrl+C 复制。', 'info');
    }
    if (active()) api.toast('已复制' + label, 'success');
  }

  // A compact breadcrumb and actions, followed by the cover and actual Steam data.
  const top = el('div', 'rmd-top'), crumb = el('div', 'rmd-crumb');
  const shortTitle = el('span', 'rmd-ellipsis', name || 'AppID ' + id);
  const title = el('h2', 'rmd-title', name || 'Steam 应用 ' + id);
  const actions = el('div', 'rmd-actions');
  crumb.append(back, el('span', 'rmd-slash', '/'), shortTitle);
  const launch = btn('启动游戏', 'play', () => api.launch({ ...game, id, name }), 'rmd-primary rmd-play');
  launch.title = '通过 Steam 启动游戏';
  actions.append(external('Steam 商店', 'store'), launch);
  top.append(crumb, actions);
  const summary = el('div', 'rmd-summary'), poster = el('div', 'rmd-poster');
  const art = api.makeCover(id);
  art.alt = '';
  art.addEventListener('error', () => { art.hidden = true; });
  poster.append(icon('game'), el('span', '', 'AppID ' + id), art);
  const info = el('div', 'rmd-info'), facts = el('dl', 'rmd-facts');
  function fact(label, value) {
    const field = el('div', 'rmd-fact'), content = el('dd', '', value);
    field.append(el('dt', '', label), content);
    facts.append(field);
    return content;
  }
  fact('数据来源', 'Steam');
  const appid = el('span', 'rmd-id', id);
  const copyId = btn('复制 AppID', 'copy', () => copy(id, appid, ' AppID'), 'rmd-icon');
  copyId.title = '复制 AppID';
  fact('AppID').append(appid, copyId);
  const playtime = fact('游玩时长', '读取中…');
  playtime.setAttribute('aria-live', 'polite');
  fact('本机状态', game.installed === true ? '已安装' : game.installed === false ? '未安装' : '未知');
  const tags = el('div', 'rmd-tags');
  tags.hidden = true;
  const notice = el('div', 'rmd-notice');
  notice.hidden = true;
  info.append(facts, api.platforms.row(id,'inline'), tags, notice);
  summary.append(poster, info);
  root.append(top, title, summary);
  const org=api.organize;
  // Steam 商店式标签条：我的分类（可点击跳到对应分类）+，以及 Steam 热门用户标签。
  const colBox=el('div','rmd-collections');
  const colHead=el('div','rmd-col-head');
  const colTitle=el('strong','','我的分类');
  const addColBtn=btn('添加分类','',()=>{api.openGameCollections?.({id,name});},'rmd-col-add');
  colHead.append(colTitle,addColBtn);
  const colChips=el('div','rmd-col-chips');
  colBox.append(colHead,colChips);
  info.append(colBox);
  const steamBox=el('div','rmd-steam-tags');steamBox.hidden=true;
  info.append(steamBox);
  const editor=el('details','rmd-organizer');
  const toggle=el('summary'),auto=el('span','rmd-genre-summary'),form=el('form','rmd-mark-form');
  toggle.append(el('strong','','进度与入库日期'),auto);
  const field=(label,node)=>{
    const wrap=el('label');node.setAttribute('aria-label',label);
    wrap.append(el('span','',label),node);form.append(wrap);return node;
  };
  const stage=field('游戏进度',el('select'));
  for(const s of ['','想玩','在玩','已通关','搁置']){
    const option=el('option','',s||'未标记');option.value=s;stage.append(option);
  }
  const added=field('入库日期',el('input')), done=field('通关日期',el('input'));
  added.type=done.type='date';added.max=done.max=calendarDay();
  const saveMarks=el('button','rmd-btn rmd-primary','保存进度');saveMarks.type='submit';
  form.append(saveMarks);editor.append(toggle,form);info.append(editor);
  function describe(){
    const mark=org.get(id);
    auto.textContent=[mark.status,...org.colNames(id)].filter(Boolean).join(' · ')||'未分类';
  }
  function renderMyCollections(){
    colChips.replaceChildren();
    const cols=org.forGame(id);
    if(!cols.length){colChips.append(el('span','rmd-col-empty','还没有分类'));}
    for(const col of cols){
      const chip=el('button','rmd-col-chip',col.name);chip.type='button';
      chip.title='查看分类「'+col.name+'」里的游戏';
      chip.addEventListener('click',()=>api.openCollection?.(col.id));
      colChips.append(chip);
    }
    const quick=el('button','rmd-col-chip rmd-col-all','管理');quick.type='button';
    quick.title='添加、移除或新建分类';
    quick.addEventListener('click',()=>api.openGameCollections?.({id,name}));
    colChips.append(quick);
    describe();
  }
  const mark=org.get(id);
  stage.value=mark.status||'';
  done.value=mark.done||'';added.value=org.added(id);
  function syncDone(){
    done.disabled=stage.value!=='已通关';
    if(!done.disabled&&!done.value)done.value=calendarDay();
  }
  syncDone();stage.addEventListener('change',syncDone);
  form.addEventListener('submit',e=>{
    e.preventDefault();
    if(!done.disabled&&!done.value)return api.toast('请选择通关日期。','error');
    try{
      org.save(id,{status:stage.value,added:added.value,done:done.disabled?'':done.value});
      describe();editor.open=false;api.toast('进度与入库日期已保存。','success');
    }catch(error){api.toast(error.message,'error');}
  });
  let steamTags=[];
  function toggleSteamTag(tag){
    try{
      const col=org.findByName(tag);
      if(col&&col.ids.includes(id)){
        org.removeGame(col.id,id);api.toast('已从分类「'+tag+'」移除。','info');
      }else{
        const target=col||org.create(tag,[]);
        org.addGame(target.id,id);api.toast('已加入分类「'+tag+'」。','success');
      }
    }catch(error){api.toast(String(error?.message||'操作失败。'),'error');}
  }
  function renderSteamTags(){
    if(!steamTags.length){steamBox.hidden=true;return;}
    steamBox.hidden=false;steamBox.replaceChildren();
    const label=el('span','rmd-steam-label','Steam 热门标签');
    const chips=el('div','rmd-steam-chips');
    for(const tag of steamTags){
      const col=org.findByName(tag),mine=!!(col&&col.ids.includes(id));
      const chip=el('button','rmd-steam-chip',tag);chip.type='button';
      chip.setAttribute('aria-pressed',String(mine));
      chip.title=mine?'点击从分类「'+tag+'」移除':'点击加入分类「'+tag+'」';
      chip.addEventListener('click',()=>toggleSteamTag(tag));
      chips.append(chip);
    }
    const more=el('button','rmd-steam-chip rmd-steam-plus','+');more.type='button';
    more.setAttribute('aria-label','选择或新建分类');more.title='选择或新建分类';
    more.addEventListener('click',()=>api.openGameCollections?.({id,name}));
    chips.append(more);
    steamBox.append(label,chips);
  }
  function refreshCollectionsUI(){renderMyCollections();renderSteamTags();}
  renderMyCollections();renderSteamTags();
  const stopCols=org.subscribe(()=>{
    if(!root.isConnected){stopCols?.();return;}
    refreshCollectionsUI();
  });
  api.query('tags',id,()=>active()).then(r=>{
    if(!active())return;
    if(r?.status==='ok'&&Array.isArray(r.tags)&&r.tags.length){
      steamTags=r.tags.map(t=>String(t)).filter(Boolean).slice(0,20);renderSteamTags();
    }
  }).catch(()=>{});
  describe();org.load([id]).then(()=>{if(active())describe();}).catch(()=>{});

  // Underlined tabs with keyboard navigation. No remote text is parsed as HTML.
  const bar = el('div', 'rmd-bar'), tabs = el('div', 'rmd-tabs');
  tabs.setAttribute('role', 'tablist');
  tabs.setAttribute('aria-label', '游戏详情');
  bar.append(tabs);
  root.append(bar);
  const sections = [];
  let localLoaded = false;
  function select(index) {
    sections.forEach(({ button, panel }, i) => {
      panel.hidden = i !== index;
      button.tabIndex = i === index ? 0 : -1;
      button.setAttribute('aria-selected', String(i === index));
    });
    if (sections[index]?.panel === localSave && !localLoaded) {
      localLoaded = true;
      loadLocalSave();
    }
  }
  function tab(label) {
    const i = sections.length, prefix = 'rmd-' + id + '-' + i;
    const panel = el('div', 'rmd-panel');
    const button = btn(label, '', () => select(i), 'rmd-tab');
    button.id = prefix + '-tab';
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', prefix);
    button.addEventListener('keydown', (e) => {
      const n = sections.length;
      const dest = {ArrowRight: (i+1)%n, ArrowLeft: (i+n-1)%n, Home: 0, End: n-1}[e.key];
      if (!Number.isInteger(dest)) return;
      e.preventDefault();
      select(dest);
      sections[dest].button.focus();
    });
    panel.id = prefix;
    panel.tabIndex = 0;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', button.id);
    tabs.append(button);
    root.append(panel);
    sections.push({button, panel});
    return panel;
  }
  const intro = tab('游戏简介'), stats = tab('游玩统计'), mods = tab('Mod 资源'), lua = tab('自有 Lua'), localSave = tab('本地存档');
  select(api.detailFrom==='trainers'?2:1);
  // 只在打开标签后检查当前 AppID，不拖慢原有详情页。
  function loadLocalSave() {
    const note = el('p', 'rmd-description', '正在读取本机存档…');
    note.setAttribute('aria-live', 'polite');
    const rows = el('div', 'rmd-saves');
    localSave.append(note, rows);
    const fmt = (v) => !Number.isFinite(v) ? '—' : v < 1024 ? v + ' B' : v < 1048576 ? (v / 1024).toFixed(1) + ' KB' : v < 1073741824 ? (v / 1048576).toFixed(1) + ' MB' : (v / 1073741824).toFixed(2) + ' GB';
    api.saveState(id).then((result) => {
      if (!active()) return;
      const card = result && result.status === 'ok' ? (result.games || []).find((g) => g.id === id) : null;
      if (!card) {
        note.textContent = result?.message || '在本机没有找到这款游戏可解析的存档文件。';
        rows.append(btn('存档设置', 'folder', () => api.openSaves('', ''), 'rmd-link'));
        return;
      }
      const roots = Array.isArray(card.roots) ? card.roots : [];
      note.textContent = '按 remotecache.vdf 的 root 类型解析出 ' + roots.length + ' 个存档位置，本机共 ' + card.files + ' 个文件，合计 ' + fmt(card.bytes) + '。备份不会改动原件。';
      if (roots.length) {
        const rootLine = el('div', 'rm-sv-chips');
        rootLine.title = '存档位置：' + roots.join('、');
        for (const label of roots) rootLine.append(el('span', 'rm-sv-chip rm-sv-chip-root', label));
        rows.append(rootLine);
      }
      for (const account of card.accounts || []) {
        const row = el('div', 'rmd-save-row');
        const label = account.label || ('SteamID ' + account.id);
        const ids = Array.isArray(account.rootIds) ? account.rootIds : [];
        row.append(el('strong', '', label),
          el('span', '', (label.includes(account.id) ? '' : 'SteamID ' + account.id + ' · ') +
            account.files + ' 个文件 · ' + fmt(account.bytes) + (ids.length ? ' · root ' + ids.join('/') : '')));
        row.append(btn('查看存档', 'folder', () => api.openSaves(id, account.id), 'rmd-link'));
        row.append(btn('打开目录', 'external', () => api.saveOpen(account.id, id, ''), 'rmd-link'));
        row.append(btn('备份', 'download', () => backupLocalSave(api, account.id, id, fmt), 'rmd-link'));
        rows.append(row);
      }
    }).catch(() => { if (active()) note.textContent = '读取本机存档失败，可以稍后再看。'; });
  }
  if (api.isFavorite && api.toggleFavorite) {
    const favorite = btn('加入收藏', 'star', async () => {
      await api.toggleFavorite({ ...game, id, name });
      if (active()) updateFavorite();
    }, 'rmd-favorite');
    function updateFavorite() {
      const on = !!api.isFavorite(id);
      favorite.setAttribute('aria-pressed', String(on));
      favorite.querySelector('span').textContent = on ? '已收藏' : '加入收藏';
      favorite.title = on ? '取消收藏' : '加入收藏';
    }
    bar.append(favorite);
    updateFavorite();
  }
  const synopsis = el('p', 'rmd-description', '正在读取 Steam 商店简介…');
  synopsis.setAttribute('aria-live', 'polite');
  const retry = btn('重新读取', '', loadStore, 'rmd-link');
  retry.hidden = true;
  intro.append(synopsis, retry);
  const metrics=el('div','rmd-time-metrics');
  const metric=(label)=>{
    const cell=el('div','rmd-time-cell'), value=el('strong','','—');
    cell.append(el('span','',label),value);metrics.append(cell);return value;
  };
  const metricToday=metric('今日时长'), metricRecent=metric('近两周时长'),metricTotal=metric('累计游玩'),metricLast=metric('最近游玩');
  const chart=createPlayChart(d,el,active);
  function timeLabel(n){return Number.isSafeInteger(n)&&n>=0?(n<60?n+' 分钟':(n/60).toLocaleString('zh-CN',{maximumFractionDigits:1})+' 小时'):'—';}
  const updateTimes=btn('刷新记录','',loadPlaytime,'rmd-link');
  const chartFooter=el('div','rmd-chart-footer');
  chartFooter.append(chart.note,updateTimes);
  chart.root.append(chartFooter);
  stats.append(metrics,chart.root);

  const links = el('div', 'rmd-actions');
  links.append(external('Steam 创意工坊', 'workshop'), external('GitHub 查找 Mod', 'github'));
  mods.append(links, el('p', 'rmd-note', '在浏览器中查看或下载 Mod。部分游戏不支持创意工坊，下载前请核对项目来源与适用版本。'));

  const trainer=el('section','rmd-trainer');
  trainer.append(el('h3','','风灵月影修改器'),el('p','rmd-note','仅供离线单人模式。只显示同名结果；插件识别实际格式，再由你选择位置保存作者发布的 EXE 或 ZIP，不解压、不运行。'));
  const trainerForm=el('form','rmd-actions'), trainerInput=el('input','rmd-trainer-input');
  trainerInput.type='search';trainerInput.maxLength=100;trainerInput.placeholder='游戏英文名（可修改）';
  trainerInput.setAttribute('aria-label','风灵月影搜索词');
  trainerInput.value=name.slice(0,100);
  const trainerSubmit=el('button','rmd-btn rmd-primary','匹配官网结果');trainerSubmit.type='submit';
  const trainerList=el('ul','rmd-trainer-list'), trainerStatus=el('p','rmd-note','默认用当前游戏名，简体中文名会尝试转换为 Steam 英文名。');
  trainerStatus.setAttribute('role','status');
  const trainerLocal=btn('选择并打开本机修改器','folder',async()=>{
    const confirmed=await api.confirm('打开本机修改器','仅在离线单人模式使用。请只选择你已核对来源并扫描过的 EXE。继续后由你选文件，不会运行官网搜索得到的文件。');
    if(confirmed && active()) await api.trainerOpenLocal();
  },'rmd-link');
  let naturalTitle=true;
  trainerInput.addEventListener('input',()=>{naturalTitle=false;});
  trainerForm.append(trainerInput,trainerSubmit,trainerLocal);
  trainer.append(trainerForm,trainerStatus,trainerList);
  mods.append(trainer);
  trainerForm.addEventListener('submit',async e=>{
    e.preventDefault();if(trainerSubmit.disabled)return;
    let term=trainerInput.value.trim();
    if(!term)return;
    trainerSubmit.disabled=true;trainerList.replaceChildren();trainerStatus.textContent='正在查找官网结果…';
    try{
      if(naturalTitle&&/[^\x00-\x7f]/.test(term)){
        const english=await api.query('trainer_name',id,active);
        if(!active())return;
        if(naturalTitle&&english?.name){term=english.name.slice(0,100);trainerInput.value=term;}
        else if(!naturalTitle)term=trainerInput.value.trim();
      }
      if(!term)return;
      const result=await api.query('trainer',term,active);if(!active())return;
      const rows=result?.status==='ok'&&Array.isArray(result.items)?result.items:[];
      for(const item of rows){
        const row=el('li','rmd-trainer-item'), art=el('div','rmd-trainer-card-art'), content=el('div','rmd-trainer-card-copy');
        const image=typeof item.cover==='string'&&/^data:image\/(?:jpeg|png|webp);base64,[a-z0-9+/=]+$/i.test(item.cover)?el('img'):null;
        if(image){image.src=item.cover;image.alt=item.name+' 封面';art.append(image);}
        else{
          const placeholder=api.makeCover(id);placeholder.alt=item.name+' 的 Steam 封面（如可用）';art.append(placeholder);
        }
        content.append(el('span','rmd-trainer-match','同名匹配 · FLiNG'),el('strong','',item.name));
        const packages=Array.isArray(item.packages)?item.packages:[];
        const coordinator=el('div','rmd-trainer-versions'), status=el('p','rmd-note','');status.setAttribute('role','status');
        for(const entry of packages){
          const line=el('div','rmd-trainer-version'), title=el('span','',entry.name);
          if(entry.date)title.append(el('small','',entry.date));
          const saveZip=btn('下载到本机','download',async()=>{
            status.textContent='正在下载并检查文件格式…';
            try{
              const result=await api.trainerSave(entry.url,active,ext=>{status.textContent='请选择 '+ext.toUpperCase()+' 的保存位置…';});
              if(!active())return;
              if(result?.status==='ok')status.textContent='已保存 '+result.name+'。未解压、未运行。';
              else if(result?.status==='cancelled')status.textContent='已取消保存。';
              else status.textContent=result?.message||'未能保存修改器，未打开网页。';
            }catch(e){if(active())status.textContent=String(e?.message||'下载失败。');}
          },'rmd-primary');
          line.append(title,saveZip);coordinator.append(line);
        }
        if(!packages.length)coordinator.append(el('p','rmd-note','该条目没有可用的直存版本。'));
        content.append(coordinator,status);row.append(art,content);trainerList.append(row);
      }
      trainerStatus.textContent=rows.length?'已匹配原作者条目。请选择和你游戏版本一致的修改器。':
        result?.status==='ok'||result?.status==='missing'?'没找到同名修改器，不显示其他游戏。可核对并修改游戏英文名。':'暂时无法查询修改器，可重试。';
    }catch{if(active())trainerStatus.textContent='官网查询暂时不可用。';}
    finally{if(active())trainerSubmit.disabled=false;}
  });

  // Native drop receipts are window-wide. A local copy is always game-specific.
  const toolBox=el('div','rmd-lua-tool');
  const receipt=el('span','rmd-lua-receipt',api.luaReceipt.text);
  receipt.setAttribute('role','status');receipt.dataset.state=api.luaReceipt.state;
  const nativeOpen=btn('主程序导入…','download',api.openLuaDialog,'rmd-primary rm-lua-open');
  nativeOpen.disabled=api.luaReceipt.pending;
  toolBox.append(nativeOpen,receipt);
  const localTitle=el('div','rmd-lua-title');
  localTitle.append(el('strong','','插件副本'),el('span','','AppID '+id));
  const picker=el('input');
  picker.type='file';picker.accept='.lua';picker.hidden=true;
  picker.setAttribute('aria-label','选择自己的 Lua 文件');
  const fileStatus=el('p','rmd-note rmd-lua-status','只做识别与预览，不写 Steam。');
  fileStatus.setAttribute('aria-live','polite');
  function status(message,state=''){
    fileStatus.textContent=message;
    fileStatus.dataset.state=state;
  }
  const preview=el('textarea','rmd-preview');preview.readOnly=true;preview.spellcheck=false;preview.hidden=true;
  preview.setAttribute('aria-label','Lua 文本预览');
  let selected=null, saved=null, revision=0, saving=false, loadedLocal=false, checking=false;
  const choose=btn('选择 Lua 文件','folder',()=>picker.click(),'rmd-link');
  const copyLua=btn('复制当前 Lua','copy',()=>selected&&copy(selected.text,preview,' Lua'),'rmd-link');
  const exportLua=btn('导出副本','download',()=>{
    if(!selected)return;
    const url=w.URL.createObjectURL(new w.Blob([selected.bytes],{type:'text/plain;charset=utf-8'}));
    const a=el('a');a.href=url;a.download=selected.name;lua.append(a);
    try{a.click()}finally{a.remove();w.setTimeout(()=>w.URL.revokeObjectURL(url),30000);}
  },'rmd-link');
  function encode(bytes){
    let binary='';
    for(let i=0;i<bytes.length;i+=16384)binary+=String.fromCharCode(...bytes.subarray(i,i+16384));
    return w.btoa(binary);
  }
  function fromBytes(name,bytes){
    const text=new TextDecoder('utf-8',{fatal:true}).decode(bytes);
    if(bytes.length>1024*1024||text.includes('\0')||text.charCodeAt(0)===27)throw Error('不是 UTF-8 Lua 纯文本');
    return {name,bytes,text};
  }
  const persist=btn('保存插件副本','folder',async()=>{
    if(!selected||selected===saved||saving||checking||!loadedLocal)return;
    const chosen=selected, at=revision;
    saving=true;updateFileButtons();
    try{
      if(saved&&!(await api.confirm('替换本地 Lua','此游戏已有 '+saved.name+'。是否用当前文件替换？'))){
        if(active())status('已取消，原副本没有改动。');
        return;
      }
      if(!active()||revision!==at)return;
      const result=await api.luaSave(id,chosen.name,encode(chosen.bytes));
      if(!active())return;
      if(result?.ok!==true)throw Error('保存未完成，请重试。');
      saved=chosen;
      status('已存副本 '+chosen.name,'ok');
    }catch(e){if(active())status(String(e?.message||'本地保存失败。'),'error');}
    finally{saving=false;if(active())updateFileButtons();}
  },'rmd-link');
  const reset=btn('查看原副本','',()=>{++revision;showSaved();},'rmd-link');
  const remove=btn('移除此游戏的副本','',async()=>{
    if(!saved||saving||checking)return;
    saving=true;updateFileButtons();
    const item=saved;
    try{
      if(!(await api.confirm('移除本地副本','只移除插件保存的副本，不删除原文件。继续？'))||!active())return;
      const result=await api.luaRemove(id);
      if(!active())return;
      if(result?.ok!==true)throw Error('移除未完成，请重试。');
      saved=null;
      if(selected===item)show(null);
      status('已移除插件里的副本，原文件未修改。');
    }catch(e){if(active())status(String(e?.message||'移除失败。'),'error');}
    finally{saving=false;if(active())updateFileButtons();}
  },'rmd-link');
  function block(button,disabled){
    button.disabled=disabled;
    if(disabled)button.setAttribute('data-blocked','');
    else button.removeAttribute('data-blocked');
  }
  function updateFileButtons(){
    choose.disabled=saving;
    copyLua.disabled=exportLua.disabled=!selected;
    block(persist,!selected||selected===saved||checking||saving||!loadedLocal);
    block(hubImport,checking||saving||!loadedLocal);
    reset.hidden=!saved||selected===saved;reset.disabled=checking||saving;
    remove.hidden=!saved;block(remove,saving||checking);
  }
  function show(file){
    selected=file;
    preview.hidden=!file;preview.value=file?.text||'';
    updateFileButtons();
  }
  function showSaved(){
    show(saved);
    if(saved.warning)status('原副本 · '+saved.warning+' 原副本已保留。','error');
    else status('已读入插件副本 · '+saved.name);
  }
  function storedCopy(result){
    const bytes=Uint8Array.from(w.atob(result.encoded),x=>x.charCodeAt(0));
    return {...fromBytes(result.name,bytes),warning:result.warning};
  }
  async function inspectFiles(files){
    if(!active()||saving)return;
    const version=++revision;
    checking=true;show(null);
    status('正在核对文件名、内容编号和当前游戏…');
    try{
      if(files.length!==1){status('请一次选择一个 Lua 文件。','error');return;}
      const file=files[0];
      if(!/\.lua$/i.test(file.name)||file.size>1024*1024){status('请选择不超过 1 MiB 的 .lua 文本。','error');return;}
      const bytes=new Uint8Array(await file.arrayBuffer());
      if(!active()||version!==revision)return;
      const result=await api.luaRecipe(file.name,encode(bytes));
      if(!active()||version!==revision)return;
      if(result?.status!=='ok'){status((result?.message||'识别失败。')+' 未保存。','error');return;}
      show(fromBytes(file.name,bytes));
      status(file.name+' · '+file.size.toLocaleString()+' 字节 · 识别为 AppID '+result.id+
        '（'+result.depots+' 个 Depot）。'+(result.note?result.note+' ':'')+'要写进 Steam 请用左侧「导入」页。');
    }catch{
      if(active()&&version===revision)status('读取或核对失败。请确认文件为 UTF-8 文本，并重启主程序加载新版插件。','error');
    }finally{
      if(active()&&version===revision){checking=false;updateFileButtons();}
    }
  }
  picker.addEventListener('change',()=>{
    const files=Array.from(picker.files||[]);picker.value='';
    if(files.length)void inspectFiles(files);
  });
  // A regular div would lose drops to the host's window-level capture handler.
  // Keep the preview target in a script-free document. No file enters the frame
  // as markup, and an unavailable frame leaves the file picker usable.
  const drop=el('iframe','rmd-lua-drop');
  drop.title='拖入一个 Lua 文件，识别并预览内容';drop.hidden=true;
  drop.setAttribute('sandbox','allow-same-origin');
  drop.addEventListener('load',()=>{
    const doc=drop.contentDocument;
    if(!doc?.body||!active())return;
    const area=doc.body;
    const paintLuaDropTheme=()=>{
      const dark=document.documentElement.dataset.theme==='dark';
      area.style.cssText='margin:0;height:100vh;display:grid;place-items:center;text-align:center;color:'+(dark?'#8cc4ff':'#26629b')+';font:600 14px "Microsoft YaHei UI",sans-serif;cursor:pointer';
    };
    paintLuaDropTheme();
    const luaDropThemeObs=new MutationObserver(()=>{if(!drop.isConnected){luaDropThemeObs.disconnect();return;}paintLuaDropTheme();});
    luaDropThemeObs.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
    area.textContent='拖入 .lua 文件，或点击选择 · 只做识别与预览';
    area.addEventListener('click',()=>{if(!saving)picker.click();});
    doc.addEventListener('dragover',event=>{
      event.preventDefault();
      if(event.dataTransfer)event.dataTransfer.dropEffect=saving?'none':'copy';
      drop.classList.add('is-over');
    });
    doc.addEventListener('dragleave',()=>drop.classList.remove('is-over'));
    doc.addEventListener('drop',event=>{
      event.preventDefault();drop.classList.remove('is-over');
      void inspectFiles(Array.from(event.dataTransfer?.files||[]));
    });
    drop.hidden=false;
  });
  drop.srcdoc='<!doctype html><html lang="zh-CN"><body></body></html>';
  const fileActions=el('div','rmd-actions');
  fileActions.append(choose,persist,reset,copyLua,exportLua,remove);
  lua.append(toolBox,el('p','rmd-note rmd-lua-help','要写进 Steam 用左侧「导入」页。'),
    localTitle,picker,drop,fileActions,fileStatus,preview);
  const depBox=el('section','rmd-hub-lua rmd-local-lua');
  depBox.append(el('h3','','从本地密钥库生成'));
  const depLine=el('div','rmd-actions');
  const depPart=el('select','rmd-local-part');depPart.setAttribute('aria-label','本地生成清单类型');
  for(const [value,text] of [['full','完整清单'],['basegame','仅基础游戏'],['dlc','仅 DLC']]){
    const option=el('option','',text);option.value=value;depPart.append(option);
  }
  const depNote=el('p','rmd-note rmd-local-note','不消耗 HubcapDB 每日额度；缺少关键密钥时会自动回退 HubcapDB。');
  depNote.setAttribute('role','status');
  const depSummary=result=>{
    const bits=[];
    const fallback=result?.source==='hub'||result?.fallback===true;
    if(fallback){
      bits.push(result?.warning?String(result.warning).replace(/[。.]+$/,''):'已回退 HubcapDB 获取');
    }else{
      if(result?.stats){
        const st=result.stats;
        bits.push('本地生成：'+Number(st.mainDepots||0)+' 个主体清单'+(st.sharedDepots?' + '+st.sharedDepots+' 个共享清单':'')+
          (Number(st.dlcsWith||0)+Number(st.dlcsWithout||0)?'，DLC '+Number(st.dlcsWith||0)+' 个带清单 / '+Number(st.dlcsWithout||0)+' 个仅声明':''));
      }
      if(result?.warning)bits.push(String(result.warning).replace(/[。.]+$/,''));
      else if(Number(result?.optionalCount)>0)bits.push('缺少 '+result.optionalCount+' 个非关键密钥');
    }
    return bits.filter(Boolean).join('。');
  };
  const depSave=btn('本地生成到插件','download',async()=>{
    if(saving||checking||!loadedLocal)return;
    saving=true;updateFileButtons();
    try{
      const current=await api.luaLoad(id);
      if(!active())return;
      if(current?.found&&!(await api.confirm('替换本地 Lua','此游戏已有 '+current.name+'。是否用本地生成的清单替换？')))
        {depNote.textContent='已取消，本地副本没有改动。';return;}
      if(!active())return;
      depNote.textContent='正在本地生成 Lua 清单…';
      const result=await api.depotLua(id,depPart.value);
      if(!active())return;
      if(result?.status!=='ok'){depNote.textContent=String(result?.message||'本地生成失败。');return;}
      const again=await api.luaLoad(id);
      if(!active())return;
      if(!again?.found){depNote.textContent='未读到插件副本，请重新打开详情核对。';return;}
      saved=storedCopy(again);showSaved();
      const extra=depSummary(result);
      depNote.textContent='已存副本 '+result.name+'（'+(result.bytes/1024).toFixed(1)+' KiB）。'+(extra?extra.replace(/[。.]+$/,'')+'。':'')+(result.note||'');
    }catch(e){if(active())depNote.textContent=String(e?.message||'生成或保存失败。');}
    finally{saving=false;if(active())updateFileButtons();}
  },'rmd-primary');
  const depDirect=btn('本地生成并导入','download',async()=>{
    if(saving||checking||!loadedLocal)return;
    saving=true;updateFileButtons();
    try{
      const current=await api.luaLoad(id);
      if(!active())return;
      if(current?.found&&!(await api.confirm('替换本地 Lua','此游戏已有 '+current.name+'。是否用本地生成的清单替换？')))
        {depNote.textContent='已取消，本地副本没有改动。';return;}
      if(!active())return;
      depNote.textContent='正在本地生成并写入 Steam…';
      const result=await api.depotLua(id,depPart.value);
      if(!active())return;
      if(result?.status!=='ok'){depNote.textContent=String(result?.message||'本地生成失败。');return;}
      const copy=await api.luaLoad(id);
      if(!active())return;
      if(!copy?.found){depNote.textContent='生成成功但没读到副本，请重试。';return;}
      const bytes=Uint8Array.from(w.atob(copy.encoded),x=>x.charCodeAt(0));
      const written=await api.luaImport(copy.name,encode(bytes));
      if(!active())return;
      if(!written||written.status==='error'){depNote.textContent=String(written?.message||'写入 Steam 失败。');return;}
      saved=storedCopy(copy);showSaved();
      const fallback=result?.source==='hub'||result?.fallback===true;
      const extra=fallback?'（已回退 HubcapDB）':(result.warning?' '+result.warning:'');
      depNote.textContent='导入 '+name+' 成功，重启 Steam 生效。'+extra+(written.note?' '+written.note:'');
      rmNotifyLibrary(d);
    }catch(e){if(active())depNote.textContent=String(e?.message||'生成或导入失败。');}
    finally{saving=false;if(active())updateFileButtons();}
  },'rmd-primary');
  depLine.append(depPart,depDirect,depSave);
  depBox.append(depLine,depNote);
  lua.append(depBox);
  Promise.resolve().then(()=>api.depotStatus()).then(r=>{
    if(!active()||saving||!r)return;
    if(r.ready)depNote.textContent='本地密钥库已就绪（'+Number(r.count||0).toLocaleString('zh-CN')+' 个密钥）；缺少关键密钥时会自动回退 HubcapDB。';
    else depNote.textContent='本地密钥库尚未下载，首次生成会自动获取（约 18 MB），也可在「设置」里更新。';
  }).catch(()=>{});
  // HubcapDB 只是另一个来源：下载后仍走同一套校验与插件内的单份存储。
  const hubBox=el('section','rmd-hub-lua');
  hubBox.append(el('h3','','从 HubcapDB 保存副本'));
  const hubLine=el('div','rmd-actions');
  const hubPart=el('select','rmd-hub-part');hubPart.setAttribute('aria-label','HubcapDB 清单类型');
  for(const [value,text] of [['full','完整清单'],['basegame','仅基础游戏'],['dlc','仅 DLC']]){
    const option=el('option','',text);option.value=value;hubPart.append(option);
  }
  const hubNote=el('p','rmd-note','下载会计入 HubcapDB 的每日用量。替换已有副本前会先确认。');
  hubNote.setAttribute('role','status');
  const hubImport=btn('下载到插件','download',async()=>{
    if(saving||checking||!loadedLocal)return;
    saving=true;updateFileButtons();
    try{
      const current=await api.luaLoad(id);
      if(!active())return;
      if(current?.found&&!(await api.confirm('替换本地 Lua','此游戏已有 '+current.name+'。是否用 HubcapDB 的清单替换？')))
        {hubNote.textContent='已取消，本地副本没有改动。';return;}
      if(!active())return;
      hubNote.textContent='正在从 HubcapDB 下载 Lua 清单…';
      const result=await api.hubLua(id,hubPart.value);
      if(!active())return;
      if(result?.status!=='ok'){hubNote.textContent=String(result?.message||'下载失败。');return;}
      const again=await api.luaLoad(id);
      if(!active())return;
      if(!again?.found){hubNote.textContent='未读到插件副本，请重新打开详情核对。';return;}
      saved=storedCopy(again);showSaved();
      hubNote.textContent='已存副本 '+result.name+'（'+(result.bytes/1024).toFixed(1)+' KiB）。'+(result.note||'');
    }catch(e){if(active())hubNote.textContent=String(e?.message||'保存副本失败。');}
    finally{saving=false;if(active())updateFileButtons();}
  },'rmd-primary');
  updateFileButtons();
  const hubDirect=btn('下载并导入','download',async()=>{
    if(saving||checking||!loadedLocal)return;
    saving=true;updateFileButtons();
    try{
      const current=await api.luaLoad(id);
      if(!active())return;
      if(current?.found&&!(await api.confirm('替换本地 Lua','此游戏已有 '+current.name+'。是否用 HubcapDB 的清单替换？')))
        {hubNote.textContent='已取消，本地副本没有改动。';return;}
      if(!active())return;
      hubNote.textContent='正在下载并写入 Steam…';
      const result=await api.hubLua(id,hubPart.value);
      if(!active())return;
      if(result?.status!=='ok'){hubNote.textContent=String(result?.message||'下载失败。');return;}
      const copy=await api.luaLoad(id);
      if(!active())return;
      if(!copy?.found){hubNote.textContent='下载成功但没读到副本，请重试。';return;}
      const bytes=Uint8Array.from(w.atob(copy.encoded),x=>x.charCodeAt(0));
      const written=await api.luaImport(copy.name,encode(bytes));
      if(!active())return;
      if(!written||written.status==='error'){hubNote.textContent=String(written?.message||'写入 Steam 失败。');return;}
      saved=storedCopy(copy);showSaved();
      hubNote.textContent='导入 '+name+' 成功，重启 Steam 生效。'+(written.note?' '+written.note:'');
      rmNotifyLibrary(d);
    }catch(e){if(active())hubNote.textContent=String(e?.message||'下载或导入失败。');}
    finally{saving=false;if(active())updateFileButtons();}
  },'rmd-primary');
  hubLine.append(hubPart,hubDirect,hubImport);
  hubBox.append(hubLine,hubNote);
  lua.append(hubBox);
  Promise.resolve().then(()=>api.hubKeyState()).then(r=>{
    if(active()&&!saving&&!r?.saved)hubNote.textContent='还没有保存 HubcapDB API Key，去「设置」添加后再回来。';
  }).catch(()=>{});
  Promise.resolve().then(()=>api.luaLoad(id)).then(result=>{
    if(!active())return;
    if(typeof result?.found!=='boolean')throw Error('读不到插件副本');
    if(result.found){
      saved=storedCopy(result);
      if(revision===0)showSaved();
    }
    loadedLocal=true;updateFileButtons();
  }).catch(()=>{if(active())status('读取原副本失败，已暂停写入。仍可选择文件核对、复制或导出。','error');});

  async function query(kind) {
    try {
      return (await api.query(kind, id, active)) || {status:'error'};
    } catch { return {status:'error'}; }
  }
  async function loadStore() {
    retry.hidden = true;
    synopsis.textContent = '正在读取 Steam 商店简介…';
    const data = await query('store');
    if (!active()) return;
    if (data.status !== 'ok') {
      const errors = {missing:'Steam 商店未返回此条目。', no_backend:'未启用插件后端，无法读取商店简介。', busy:'Steam 查询排队中，请稍后再试。'};
      synopsis.textContent = errors[data.status] || '暂时无法读取简介，可打开 Steam 商店查看。';
      retry.hidden = false;
      return;
    }
    if (typeof data.name === 'string' && data.name.trim()) {
      name = data.name.trim();
      title.textContent = shortTitle.textContent = name;
      if(naturalTitle&&!trainerSubmit.disabled)trainerInput.value=name.slice(0,100);
    }
    api.platforms.seed(id,data.platforms,4);
    synopsis.textContent = data.description || 'Steam 商店未提供这款游戏的简介。';
    // Optional store metadata. Older hosts supply only name and description.
    const values = value => (Array.isArray(value) ? value : [value]).filter(x => typeof x === 'string' && x.trim());
    for (const [label, value] of [['开发商', data.developers], ['发行商', data.publishers], ['发行日期', data.release_date]]) {
      const entries = values(value);
      if (entries.length) fact(label, entries.join('、'));
    }
    const genres = [...new Set(values(data.genres))];
    if (genres.length) {
      tags.hidden = false;
      tags.append(el('strong', '', '游戏类型'));
      for (const genre of genres) tags.append(el('span', '', genre));
    }
  }
  async function loadPlaytime() {
    updateTimes.disabled=true;
    const data = await query('playtime');
    if (!active()) return;
    updateTimes.disabled=false;
    notice.hidden=true;notice.replaceChildren();
    const todaySeconds=chart.update(data.history);
    metricToday.textContent=recordedDuration(todaySeconds);
    metricToday.title='本机今天已结束的游戏进程时长';
    metricRecent.textContent=metricTotal.textContent=metricLast.textContent='—';
    const minutes = Number.isSafeInteger(data.minutes) && data.minutes >= 0 ? data.minutes : null;
    if (data.status === 'ok') {
      metricRecent.textContent=timeLabel(data.recentMinutes);
      metricTotal.textContent=timeLabel(minutes);
      if(Number.isFinite(data.lastPlayed)&&data.lastPlayed>0)metricLast.textContent=new Date(data.lastPlayed*1000).toLocaleDateString('zh-CN');
      playtime.textContent=timeLabel(minutes);
      return;
    }
    const errors = {
      steam_not_found: '未找到 Windows 上的 Steam 客户端。',
      local_account_unknown: '未识别到本地 Steam 账号，请登录 Steam 客户端。',
      local_cache_missing: '该 Steam 账号还没有本地缓存记录。',
      local_no_record: 'Steam 缓存暂无这款游戏的累计时长。',
      local_read_error: '暂时无法读取本地 Steam 记录。',
      no_backend: '未启用插件后端，无法读取时长。',
      busy: '本地读取排队中，请稍后再试。'
    };
    playtime.textContent = '—';
    notice.hidden = false;
    notice.append(el('span', '', errors[data.status] || '未能读取本机的 Steam 时长。'));
    notice.append(btn('重新读取', '', loadPlaytime, 'rmd-link'));

  }
  loadStore();
  if(api.detailFrom==='trainers')trainerForm.requestSubmit(trainerSubmit);
  loadPlaytime();
}

const reinaDetailsCss = `
.rm-details{container:rm-detail / inline-size;min-width:0;color:var(--rm-ink,#1d2937);font-size:14px;line-height:1.6;overflow-wrap:anywhere;--rd-blue:var(--rm-blue,#096cca);--rd-muted:var(--rm-muted,#54677d);--rd-line:var(--rm-line,#d9e1eb)}
.rm-details *{box-sizing:border-box}
.rm-details [hidden]{display:none!important}
.rm-details :is(h2,dl,dd,dt,p){margin:0}
.rm-details svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;flex-shrink:0}
.rm-details .rmd-top,.rm-details .rmd-bar,.rm-details .rmd-actions,.rm-details .rmd-crumb,.rm-details .rmd-tags,.rm-details .rmd-tabs{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.rm-details .rmd-top,.rm-details .rmd-bar{justify-content:space-between}
.rm-details .rmd-crumb{flex:1 1 225px;min-width:0;flex-wrap:nowrap;color:var(--rd-muted)}
.rm-details .rmd-slash{margin:0 2px;opacity:.65}
.rm-details .rmd-ellipsis{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
.rm-details .rmd-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:7px 11px;margin:0;border-radius:7px;border:0;background:transparent;cursor:pointer;white-space:nowrap;font:inherit;line-height:1.4;font-weight:550;color:var(--rd-blue);text-decoration:none;box-shadow:none;transition:background-color .15s ease}
.rm-details .rmd-btn:hover:not(:disabled){background:#1371da10}
.rm-details .rmd-btn:disabled{cursor:default;opacity:.5}
.rm-details .rmd-btn:focus-visible,.rm-details .rmd-panel:focus-visible{outline:2px solid var(--rd-blue);outline-offset:2px}
.rm-details .rmd-back{padding-inline:0;color:inherit;font-weight:500}
.rm-details .rmd-back:hover{color:var(--rd-blue)}
.rm-details .rmd-primary{color:white;background:var(--rd-blue);padding:9px 17px}
.rm-details .rmd-primary:hover:not(:disabled){background:#0756aa}
.rm-details .rmd-play svg,.rm-details .rmd-favorite[aria-pressed=true] svg{fill:currentColor}
.rm-details .rmd-primary svg{width:16px}
.rm-details .rmd-icon{padding:4px}
.rm-details .rmd-icon span{position:absolute;overflow:hidden;width:1px;height:1px;clip-path:inset(100%)}
.rm-details .rmd-icon svg{width:15px;height:15px}
.rm-details .rmd-title{margin:4px 0 20px;font-size:clamp(24px,3.1cqi,35px);line-height:1.25;font-weight:600;letter-spacing:-.02em}
.rm-details .rmd-summary{display:grid;grid-template-columns:clamp(150px,18%,216px) minmax(0,1fr);align-items:start;gap:clamp(20px,2.5cqi,34px);padding:3px 2px 0}
.rm-details .rmd-poster{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;aspect-ratio:2/3;background:linear-gradient(145deg,#395d84,#152b46);border-radius:10px;box-shadow:0 6px 15px #142e4926;overflow:hidden;color:#e8f1ff;font-size:13px}
.rm-details .rmd-poster>svg{width:31%;height:auto;stroke-width:1.25}
.rm-details .rmd-poster img{position:absolute;inset:0;width:100%;height:100%;display:block;object-fit:cover}
.rm-details .rmd-poster img:not([src]){display:none}
.rm-details .rmd-info{min-width:0}
.rm-details .rmd-facts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px 16px}
.rm-details .rmd-fact dt,.rm-details .rmd-tags strong{font-size:13px;line-height:1.6;font-weight:650}
.rm-details .rmd-fact dd{display:flex;align-items:center;gap:3px;min-height:26px;line-height:1.55;font-size:15px;font-variant-numeric:tabular-nums}
.rm-details .rmd-id,.rm-details .rmd-description,.rm-details .rmd-preview{user-select:text}
.rm-details .rmd-tags{margin-top:21px;gap:6px}
.rm-details .rmd-tags strong{flex-basis:100%}
.rm-details .rmd-tags span{padding:2px 10px;border:1px solid #b5c2d1;border-radius:999px;font-size:13px;line-height:1.5}
.rm-details .rmd-notice,.rm-details .rmd-note{font-size:13px;color:var(--rd-muted);line-height:1.7;margin-top:12px}
.rm-details .rmd-bar{border-bottom:1px solid var(--rd-line);margin-top:25px;gap:0}
.rm-details .rmd-tabs{gap:0}
.rm-details .rmd-tab{padding:13px 20px;color:var(--rd-muted);border-radius:5px 5px 0 0;border-bottom:2px solid transparent;margin-bottom:-1px}
.rm-details .rmd-tab[aria-selected=true]{color:var(--rd-blue);border-bottom-color:currentColor}
.rm-details .rmd-favorite[aria-pressed=true] svg{color:#d88a11}
.rm-details .rmd-panel{padding:20px 2px;min-width:0}
.rm-details .rmd-description{font-size:15px;line-height:1.9;white-space:pre-line}
.rm-details .rmd-lua-tool,.rm-details .rmd-lua-title{display:flex;align-items:center;gap:9px;flex-wrap:wrap;font-size:15px}
.rm-details .rmd-lua-title{margin:16px 0 10px;padding-top:16px;border-top:1px solid var(--rd-line)}
.rm-details .rmd-lua-title span,.rm-details .rmd-lua-receipt{font-size:13px;font-weight:500;color:var(--rd-muted);font-variant-numeric:tabular-nums}
.rm-details .rmd-lua-help{margin-top:5px}
.rm-details .rmd-lua-drop{display:block;width:100%;height:76px;border:1.5px dashed #82b4e6;border-radius:10px;background:#f1f7fe;margin-bottom:13px}
.rm-details .rmd-lua-drop:hover,.rm-details .rmd-lua-drop.is-over{background:#e0efff;border-color:#1670c8}
.rm-details .rmd-lua-status{overflow-wrap:anywhere}
.rm-shell :is(.rmd-lua-status,.rmd-lua-receipt)[data-state=error]{color:#b52c20;font-weight:600}
.rm-shell :is(.rmd-lua-status,.rmd-lua-receipt)[data-state=ok]{color:#087454}
.rm-details .rmd-preview{display:block;width:100%;height:clamp(165px,29vh,380px);padding:14px;margin-top:14px;resize:vertical;border:1px solid var(--rd-line);border-radius:8px;background:var(--rm-surface,#fff);color:inherit;font:13px/1.65 Consolas,monospace;tab-size:2;white-space:pre;overflow:auto}
@container rm-detail (max-width:780px){
  .rm-details .rmd-facts{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
  .rm-details .rmd-tab{padding:12px}
  .rm-details .rmd-title{margin-top:10px}
}
@container rm-detail (max-width:540px){
  .rm-details .rmd-crumb{flex-basis:100%}
  .rm-details .rmd-top .rmd-actions{flex:1;justify-content:space-between}
  .rm-details .rmd-top .rmd-link{padding-inline:0}
  .rm-details .rmd-summary{grid-template-columns:105px minmax(0,1fr);gap:14px;padding:0}
  .rm-details .rmd-fact dd{font-size:13px}
  .rm-details .rmd-bar{margin-top:13px}
  .rm-details .rmd-tabs{order:1;flex-basis:100%;justify-content:space-between}
  .rm-details .rmd-tab{font-size:13px;padding:12px 5px}
  .rm-details .rmd-favorite{margin-left:auto}
  .rm-details .rmd-actions{gap:3px}
  .rm-details .rmd-panel{padding-block:14px}
}
@container rm-detail (max-width:350px){
  .rm-details .rmd-summary{grid-template-columns:1fr}
  .rm-details .rmd-poster{width:110px}
  .rm-details .rmd-tab{font-size:12px;padding-inline:2px}
}
`;

/* 修改器探测按钮：悬停满 5 秒才查一次，点一下立即查。 */
function trainerBolt(doc){
  const svg=doc.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
  const p=doc.createElementNS(svg.namespaceURI,'path');
  p.setAttribute('d','M13 3 4 14h7l-1 7 10-11h-7l1-7Z');
  p.setAttribute('fill','none');p.setAttribute('stroke','currentColor');
  p.setAttribute('stroke-width','1.9');p.setAttribute('stroke-linejoin','round');p.setAttribute('stroke-linecap','round');
  svg.append(p);return svg;
}
const RM_PROBE_LABEL={idle:'悬停 5 秒查修改器',pending:'等待满 5 秒…',busy:'正在查询风灵月影…',
  yes:'风灵月影有修改器',no:'风灵月影暂无匹配',error:'查询失败'};
function trainerProbe(doc,api,name,opts={}){
  // 仓库和修改器页的卡片本身就是 button，里面不能再套 button，所以默认用 span + role。
  const tag=opts.as==='button'?'button':'span';
  // 基础类和位置类必须同时挂上，否则 .rm-probe 的尺寸/颜色/状态都不生效。
  const btn=doc.createElement(tag);
  btn.className='rm-probe'+(opts.className?' '+opts.className:'');
  if(tag==='button')btn.type='button';
  else{btn.setAttribute('role','button');btn.tabIndex=0;}
  btn.append(trainerBolt(doc));
  // 用文档所属窗口的计时器，避免依赖模块作用域里的全局。
  const win=doc.defaultView||globalThis;
  let timer=0,busy=false,done=false,detail='';
  function paint(state,extra){
    if(extra!==undefined)detail=extra;
    btn.dataset.state=state;
    const base=RM_PROBE_LABEL[state]||'查修改器';
    const text=detail?base+'：'+detail:base;
    btn.title=text;
    btn.setAttribute('aria-label',name+'，'+text);
    opts.onState?.(state,text,detail);
  }
  const stop=()=>{if(timer){win.clearTimeout(timer);timer=0;}};
  async function run(){
    if(busy||done)return;
    stop();busy=true;paint('busy');
    try{
      const r=await api.trainerCheck(name,opts.id||'');
      if(r?.found){done=true;paint('yes',String(r.items?.[0]?.name||''));}
      else paint('no');
    }catch(e){paint('error',String(e?.message||''));}
    finally{busy=false;}
  }
  const arm=()=>{
    if(done||busy)return;
    stop();paint('pending');
    timer=win.setTimeout(()=>{timer=0;void run();},5000);
  };
  btn.addEventListener('mouseenter',arm);
  btn.addEventListener('focus',arm);
  const disarm=()=>{if(timer){stop();paint('idle');}};
  btn.addEventListener('mouseleave',disarm);
  btn.addEventListener('blur',disarm);
  // 宿主卡片整块可点开详情，这里必须拦住冒泡。
  btn.addEventListener('click',ev=>{ev.preventDefault();ev.stopPropagation();void run();});
  if(tag!=='button')btn.addEventListener('keydown',ev=>{
    if(ev.key!=='Enter'&&ev.key!==' ')return;
    ev.preventDefault();ev.stopPropagation();void run();
  });
  paint('idle');
  return btn;
}

/* 额外搜索：Steam 商店目录与 HubcapDB 合并成一个入口，结果都是带封面的卡片。 */
function renderRmSearch(body,api,state){
  const d=body.ownerDocument;
  const el=(t,s,c)=>{const n=d.createElement(t);if(s!==undefined)n.textContent=s;if(c)n.className=c;return n;};
  const b=(s,f,primary=false)=>{const n=el('button',s,'rm-control'+(primary?' rm-primary':''));n.type='button';n.addEventListener('click',f);return n;};
  const section=el('section',undefined,'rm-catalog rm-setting-panel rm-hub');body.append(section);
  const titleRow=el('div');
  titleRow.style.cssText='display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:0 0 8px';
  const title=el('h2','额外搜索');
  title.style.cssText='margin:0;user-select:none;-webkit-user-select:none';
  const eggBtn=el('button','提取已入库游戏LUA','rm-control rm-hub-egg');
  eggBtn.type='button';
  eggBtn.style.cssText='min-height:32px;padding:5px 12px;font-size:13px';
  const eggNote=el('p',undefined,'rmd-note rm-hub-eggnote');
  eggNote.setAttribute('role','status');
  eggNote.hidden=true;
  const eggWin=body.ownerDocument.defaultView;
  let eggOpen=!!state.eggOpen||rmEggUnlocked(eggWin);
  if(eggOpen)state.eggOpen=true;
  eggBtn.hidden=!eggOpen;
  title.addEventListener('click',()=>{
    if(eggOpen)return;
    try{title.animate([{transform:'scale(.92)'},{transform:'scale(1)'}],{duration:170,easing:'ease-out'});}catch{}
    const opened=rmEggBump(state,eggWin,'title');
    if(!opened)return;
    eggOpen=true;eggBtn.hidden=false;
    api.toast('彩蛋已解锁：提取已入库游戏LUA','success');
  });
  let eggBusy=false;
  eggBtn.addEventListener('click',async()=>{
    if(eggBusy)return;
    eggBusy=true;eggBtn.disabled=true;eggBtn.textContent='正在提取…';
    eggNote.hidden=false;delete eggNote.dataset.state;
    eggNote.textContent='正在把已入库游戏的 .o 还原成 .lua…';
    try{
      const r=await api.oExport();
      if(!r||r.status==='error')throw new Error(r?.message||'提取失败。');
      const msg=String(r.message||('已提取 '+(r.written||0)+' 份 Lua。'))+(r.failed?(' 有 '+r.failed+' 个没导出。'):'');
      eggNote.textContent=msg;eggNote.dataset.state='ok';
      api.toast('已提取 '+(r.written||0)+' 份 Lua','success');
    }catch(e){
      const msg=String(e?.message||e||'提取失败。');
      eggNote.hidden=false;eggNote.textContent=msg;eggNote.dataset.state='error';
      api.toast(msg,'error');
    }finally{eggBusy=false;eggBtn.disabled=false;eggBtn.textContent='提取已入库游戏LUA';}
  });
  titleRow.append(title,eggBtn);
  section.append(titleRow,eggNote);
  const scope=el('select');scope.setAttribute('aria-label','搜索来源');
  for(const [value,text] of [['all','Steam 商店 + HubcapDB'],['library','我的 Steam 库']]){
    const option=el('option',text);option.value=value;scope.append(option);
  }
  if(!['all','library'].includes(state.scope))state.scope='all';
  scope.value=state.scope;
  const source=el('select',undefined,'rm-hub-source');source.setAttribute('aria-label','Lua 清单来源');
  for(const [value,text] of [['local','本地生成'],['hub','HubcapDB']]){
    const option=el('option',text);option.value=value;source.append(option);
  }
  if(!['local','hub'].includes(state.source))state.source='local';
  source.value=state.source;
  source.addEventListener('change',()=>{state.source=source.value;});
  const keyBar=el('div',undefined,'rm-hub-keybar');
  const usage=el('p',undefined,'rmd-note rm-hub-usage');usage.setAttribute('role','status');
  const scopeHint=el('p',undefined,'rmd-note rm-hub-scopehint');scopeHint.setAttribute('role','status');
  const form=el('form',undefined,'rm-form-line'), input=el('input'), submit=el('button','搜索','rm-control rm-primary');
  input.type='search';input.maxLength=100;input.value=state.term||'';
  input.placeholder='游戏名称、AppID 或 Steam 商店链接';input.setAttribute('aria-label','搜索游戏');
  submit.type='submit';
  form.append(input,scope,source,submit);
  const note=el('p',undefined,'rmd-note');note.setAttribute('role','status');
  const grid=el('div',undefined,'rm-hub-grid');
  section.append(keyBar,usage,form,scopeHint,note,grid);

  let hubKey={saved:false,mask:''};
  function paintKeyBar(){
    keyBar.replaceChildren(b(hubKey.saved?'管理 Key':'去设置添加',()=>api.go('settings')));
  }
  async function readUsage(){
    if(!hubKey.saved){usage.textContent='';return;}
    try{
      const r=await api.hubUsage();
      if(r?.status!=='ok')return;
      usage.textContent=[Number.isFinite(r.used)&&Number.isFinite(r.limit)?'今日已用 '+r.used+' / '+r.limit+' 次':'',
        r.user?'账号 '+r.user:'',r.expires?'Key 有效期至 '+String(r.expires).replace('T',' ').slice(0,16):''].filter(Boolean).join(' · ')
        +(r.allowed===false?' · 当前不可请求':'');
    }catch(e){usage.textContent=String(e?.message||'');}
  }
  let libraryHintSeq=0;
  function applyScope(){
    const library=scope.value==='library';
    source.hidden=library;keyBar.hidden=library;usage.hidden=library;scopeHint.hidden=!library;
    input.placeholder=library?'搜索我的 Steam 库（游戏名或 AppID）':'游戏名称、AppID 或 Steam 商店链接';
    input.setAttribute('aria-label',library?'搜索我的 Steam 库':'搜索游戏');
    scopeHint.replaceChildren();
    if(library){
      scopeHint.textContent='未配置 Steam API Key 时使用本机索引。';
      const link=b('Steam API 设置',()=>api.go('settings'));link.classList.add('rm-hub-scopelink');
      scopeHint.append(' ',link);
      const my=++libraryHintSeq;
      Promise.resolve().then(()=>api.steamKeyState?.()).then(r=>{
        if(my!==libraryHintSeq||scope.value!=='library'||!r)return;
        const tag=r.saved?'Steam API Key 已保存':'未保存 Steam API Key，使用本机索引';
        scopeHint.replaceChildren(d.createTextNode(tag+'。 '));
        const link2=b('Steam API 设置',()=>api.go('settings'));link2.classList.add('rm-hub-scopelink');
        scopeHint.append(link2);
      }).catch(()=>{});
    }else libraryHintSeq++;
  }
  scope.addEventListener('change',()=>{
    state.scope=scope.value;applyScope();
    const term=input.value.trim();
    if(term)void search(term);
    else if(!Array.isArray(state.items)||!state.items.length)
      note.textContent=state.scope==='library'?'输入游戏名或 AppID，查找我的 Steam 库。':'输入游戏名、AppID 或商店链接开始搜索。';
  });
  paintKeyBar();
  applyScope();
  Promise.resolve().then(()=>api.hubKeyState()).then(r=>{
    if(r?.status==='ok'){hubKey={saved:!!r.saved,mask:String(r.mask||'')};paintKeyBar();if(hubKey.saved)void readUsage();}
  }).catch(()=>{});

  // 封面统一由后端取回并转 data URI；HubcapDB 没图就用宿主缓存里的 Steam 封面。
  const artCache=new Map(),artQueue=[];let artActive=0;
  function drainArt(){
    while(artActive<3&&artQueue.length){
      const task=artQueue.shift();artActive++;
      api.hubImage(task.url).then(r=>{if(r?.image)artCache.set(task.url,r.image);task.done(r?.image||'');})
        .catch(()=>task.done('')).finally(()=>{artActive--;drainArt();});
    }
  }
  function cardArt(id,url){
    const wrap=el('span',undefined,'rm-hub-art'), img=el('img');
    img.alt='';img.decoding='async';img.loading='lazy';
    wrap.append(img);
    const fallback=()=>{
      if(!wrap.isConnected)return;
      img.remove();
      const cover=api.makeCover?api.makeCover(id):null;
      if(cover){cover.alt='';wrap.append(cover);}
    };
    img.addEventListener('error',fallback);
    if(!url){fallback();return wrap;}
    const cached=artCache.get(url);
    if(cached){img.src=cached;return wrap;}
    artQueue.push({url,done:src=>{if(src){if(wrap.isConnected)img.src=src;}else fallback();}});
    drainArt();
    return wrap;
  }
  const sizeText=bytes=>Number.isFinite(bytes)?(bytes<1024?bytes+' 字节':(bytes/1024).toFixed(1)+' KiB'):'—';
  let seq=0;

  function card(row){
    const id=rmId(row.id);if(!id)return null;
    const name=String(row.name||('AppID '+id));
    const node=el('article',undefined,'rm-hub-card');
    const art=cardArt(id,row.image);
    const badge=el('span','修改器未查','rm-hub-badge');badge.dataset.kind='';
    const probe=trainerProbe(d,api,name,{
      className:'rm-hub-trainer',id,
      onState:state=>{
        badge.dataset.kind=state;
        badge.textContent=state==='yes'?'有修改器':state==='no'?'无修改器':
          state==='busy'?'查询中…':state==='pending'?'悬停 5 秒…':state==='error'?'查询失败':'修改器未查';
      }
    });
    art.append(probe);
    if(row.ready===false)art.append(el('span','站内无清单','rm-hub-flag'));
    const info=el('div',undefined,'rm-hub-body');
    const title=el('strong',name,'rm-hub-name');title.title=name;
    const meta=el('div',undefined,'rm-hub-meta');
    meta.append(el('span','AppID '+id+(row.date?' · '+row.date:''),'rm-catalog-id'),badge);
    if(row.owned||row.source==='library'||state.scope==='library')meta.append(el('span','库内','rm-hub-owned'));
    if(row.installed)meta.append(el('span','已安装','rm-hub-installed'));
    if(Number.isFinite(row.minutes)&&row.minutes>0)
      meta.append(el('span','已玩 '+(Math.round(row.minutes/6)/10).toLocaleString('zh-CN')+' 小时','rm-hub-playtime'));
    info.append(title,meta);
    const myCols=api.organize?.forGame?api.organize.forGame(id):[];
    if(myCols.length){
      const colLine=el('div',undefined,'rm-hub-cols');
      for(const col of myCols.slice(0,6))colLine.append(el('span',col.name,'rm-hub-colchip'));
      if(myCols.length>6)colLine.append(el('span','+'+(myCols.length-6),'rm-hub-colchip'));
      info.append(colLine);
    }
    const actions=el('div',undefined,'rm-hub-actions');
    // manifest_available=false 只是提示；站点仍可能回 404，届时后端会给出明确提示。
    actions.append(b('加入分类',()=>api.openGameCollections?.({id,name})),
      b('查看详情',()=>api.openGame(api.items.find(x=>String(x.id)===id)||{id,name,installed:row.installed===true})),
      b('下载并导入',()=>void importLua(id,name,row,true),true),
      b('下载到插件',()=>void importLua(id,name,row)));
    node.append(art,info,actions,api.platforms.row(id));
    return node;
  }
  function paintRows(list,text){
    grid.replaceChildren();
    for(const row of list){const node=card(row);if(node)grid.append(node);}
    note.textContent=text;
    if(!list.length){
      if(state.scope==='library'){
        note.append(' ',b('去设置 Steam API Key',()=>api.go('settings')),' ',
          b('改搜 Steam 商店',()=>{scope.value='all';state.scope='all';applyScope();const term=input.value.trim();if(term)void search(term);}));
      }else{
        note.append(' ',b('在 Steam 商店搜索',async()=>{
          try{await api.openStoreSearch(state.term);}catch(e){api.toast(String(e?.message||'暂时无法打开 Steam 商店'),'error');}
        }));
      }
    }
    state.items=list;state.note=text;
  }
  async function importLua(id,name,row,toSteam){
    const origin=source.value==='hub'?'hub':'local';
    if(origin==='hub'&&row&&row.ready===false&&!(await api.confirm('站内没有清单','HubcapDB 标记这个 AppID 暂时没有可下载的清单，仍要尝试？')))return;
    try{
      const existing=await api.luaLoad(id);
      if(existing?.found&&!(await api.confirm('替换本地 Lua','AppID '+id+' 已有 '+existing.name+'。是否用'+(origin==='hub'?' HubcapDB 的':'本地生成的')+'清单替换？')))
        {note.textContent='已取消，本地副本没有改动。';return;}
      note.textContent=origin==='hub'?'正在从 HubcapDB 下载 '+name+' 的 Lua…':'正在本地生成 '+name+' 的 Lua 清单…';
      const result=origin==='hub'?await api.hubLua(id,'full'):await api.depotLua(id,'full');
      if(!result||result.status!=='ok'){note.textContent=String(result?.message||(origin==='hub'?'下载失败。':'本地生成失败。'));return;}
      const fallback=result.source==='hub'||result.fallback===true;
      const via=fallback?'（已回退 HubcapDB）':'';
      const warn=result.warning?(' '+String(result.warning)):'';
      if(!toSteam){
        note.textContent='已存副本 '+name+'（'+sizeText(result.bytes)+'）。'+via+(fallback?'':warn)+(result.note||'');
        api.toast('已保存副本','success');
        if(fallback||origin==='hub')void readUsage();
        return;
      }
      const copy=await api.luaLoad(id);
      if(!copy?.found){note.textContent='生成成功但没读到副本，请重试。';return;}
      const win=body.ownerDocument.defaultView||globalThis;
      const bytes=Uint8Array.from(win.atob(copy.encoded),x=>x.charCodeAt(0));
      const written=await api.luaImport(copy.name,rmB64(bytes));
      if(!written||written.status==='error'){note.textContent=String(written?.message||'写入 Steam 失败。');return;}
      note.textContent='导入 '+name+' 成功，重启 Steam 生效。'+via+(fallback?'':warn)+(written.note?' '+written.note:'');
      api.toast('导入 '+name+' 成功','success');
      rmNotifyLibrary(body.ownerDocument);
      if(fallback||origin==='hub')void readUsage();
    }catch(e){note.textContent=String(e?.message||(origin==='hub'?'下载或导入失败。':'生成或导入失败。'));}
  }
  // AppID 一律走精确查询，拿回真实游戏名和封面，不再用「AppID 数字」当标题。
  function appIdInTerm(term){
    return rmId(term)||rmId(term.match(/^appid\s*[:： ]?\s*(\d+)$/i)?.[1])
      ||rmId(term.match(/^https:\/\/store\.steampowered\.com\/app\/(\d+)(?:[/?#].*)?$/i)?.[1]);
  }
  async function fromAppId(id){
    const local=(api.items||[]).find(g=>String(g.id)===id);
    let row={id,name:local?.name||'AppID '+id,ready:null,image:'',date:'',
      owned:!!local,installed:local?.installed===true};
    try{
      const hit=await api.hubLookup(id);
      if(hit?.found)row={...row,name:hit.name||row.name,ready:hit.ready,image:hit.image||'',date:hit.date||''};
    }catch{}
    if(!row.name||row.name==='AppID '+id){
      try{
        const alt=await api.steamName(id);
        if(alt?.status==='ok'&&alt.name)row.name=alt.name;
      }catch{}
    }
    return row;
  }
  // 我的 Steam 库：优先官方 Web API（GetOwnedGames），无 Key 或失败时用本机索引；
  // 再与插件仓库里的游戏合并（仓库里有名字、已安装状态，可直接补全本机索引缺的名字）。
  async function runLibrarySearch(term,op){
    grid.replaceChildren();note.textContent='正在查找我的 Steam 库…';
    const res=await api.query('steam_library',term,()=>op===seq).catch(()=>({status:'error'}));
    if(op!==seq||!section.isConnected)return;
    const id=appIdInTerm(term);
    const raw=String(term).normalize('NFKC').trim().toLowerCase();
    const localRows=[],localMap=new Map();
    for(const g of (Array.isArray(api.items)?api.items:[])){
      const gid=rmId(g.id);if(!gid)continue;
      const name=String(g.name||('AppID '+gid));
      if(id){if(gid!==id)continue;}
      else if(!name.toLowerCase().includes(raw)&&!gid.includes(raw))continue;
      const row={id:gid,name,installed:g.installed===true,owned:true,source:'library',minutes:0};
      localRows.push(row);localMap.set(gid,row);
    }
    const backendRows=res?.status==='ok'&&Array.isArray(res.items)?res.items:[];
    const merged=[],seen=new Set();
    for(const row of backendRows){
      const gid=rmId(row.id);if(!gid||seen.has(gid))continue;seen.add(gid);
      const local=localMap.get(gid);
      let name=String(row.name||('AppID '+gid));
      if(local&&name==='AppID '+gid)name=local.name;
      merged.push({id:gid,name,ready:null,image:'',date:'',owned:true,source:'library',
        installed:row.installed===true||local?.installed===true,minutes:Number(row.minutes)||0,fromApi:res.source==='api'});
    }
    for(const row of localRows)if(!seen.has(row.id)){seen.add(row.id);merged.push({...row,ready:null,image:'',date:''});}
    state.status=merged.length?'ok':'fail';
    let text='';
    if(res?.status==='ok'){
      const src=res.source==='api'?'Steam Web API':res.source==='local'?'本机 Steam 索引':String(res.source||'Steam');
      const parts=[src+'：已载入 '+Number(res.total||0).toLocaleString('zh-CN')+' 款拥有的游戏'];
      if(res.source!=='api'&&(res.api==='no_key'||res.api==='invalid_key'))
        parts.push('（在设置保存 Steam Web API Key 可查询完整库）');
      if(res.message)parts.push('；'+res.message);
      parts.push(' · 匹配 '+merged.length+' 项');
      if(res.truncated)parts.push('（仅显示前 80 项）');
      text=parts.join('');
    }else if(res?.status==='steam_not_found'||res?.status==='local_account_unknown'){
      text=(res.message||'未识别到本机 Steam 账号。')+'当前只搜索插件游戏库。';
    }else if(res?.status==='busy'){text='Steam 库查询排队中，请稍后重试。';}
    else{text=res?.message||'读取 Steam 库失败，当前只显示插件游戏库中的匹配项。';}
    paintRows(merged,merged.length?text+'。':text);
    // 只有 AppID 的精确结果再补一次真实名称，不阻塞主结果。
    const unknown=merged.filter(r=>r.name==='AppID '+r.id).slice(0,3);
    if(unknown.length){
      Promise.all(unknown.map(async r=>{
        try{const alt=await api.steamName(r.id);if(alt?.status==='ok'&&alt.name&&r.name==='AppID '+r.id)r.name=alt.name;}catch{}
      })).then(()=>{if(op===seq&&section.isConnected&&Array.isArray(state.items))paintRows(state.items,state.note||text);});
    }
  }
  async function search(term){
    const op=++seq;
    state.term=term;state.status='loading';submit.disabled=true;
    const mode=scope.value;
    grid.replaceChildren();
    note.textContent=mode==='library'?'正在查找我的 Steam 库…':'正在搜索 HubcapDB 和 Steam 目录…';
    try{
      if(mode==='library'){await runLibrarySearch(term,op);return;}
      const id=appIdInTerm(term);
      if(id){
        const row=await fromAppId(id);
        if(op!==seq)return;
        state.status='ok';
        paintRows([row],'直接使用 AppID '+id+'。');
        return;
      }
      const [hub,steam]=await Promise.all([
        api.hubSearch(term).catch(()=>null),
        api.query('catalog',term,()=>op===seq).catch(()=>null),
      ]);
      if(op!==seq)return;
      const hubRows=hub?.status==='ok'&&Array.isArray(hub.items)?hub.items:[];
      const total=Number(hub?.total)||hubRows.length;
      const steamRows=steam?.status==='ok'&&Array.isArray(steam.items)?steam.items:[];
      const merged=[...hubRows];
      const seen=new Set(hubRows.map(r=>String(r.id)));
      for(const row of steamRows){
        const rid=rmId(row.id);
        // Steam 目录里的条目清单状态未知，标记成 null 让按钮仍可尝试。
        if(rid&&!seen.has(rid)){seen.add(rid);merged.push({id:rid,name:String(row.name||('AppID '+rid)),ready:null,image:'',date:''});}
      }
      const ownedIds=new Set((api.items||[]).map(g=>String(g.id)));
      const installedIds=new Set((api.items||[]).filter(g=>g.installed===true).map(g=>String(g.id)));
      for(const row of merged){row.owned=ownedIds.has(String(row.id));row.installed=installedIds.has(String(row.id));}
      state.status=merged.length?'ok':'fail';
      const withList=hubRows.filter(r=>r.ready!==false).length;
      const extra=merged.length-hubRows.length;
      paintRows(merged,merged.length
        ?'HubcapDB '+hubRows.length+' 项（'+(total>hubRows.length?'共 '+total+' 项，':'')+withList+' 项有清单）'
          +(extra?'；Steam 目录补充 '+extra+' 项。':'。')
        :'HubcapDB 与 Steam 目录都没有匹配项。');
    }catch(err){
      if(op!==seq)return;
      state.status='fail';paintRows([],String(err?.message||'搜索失败。'));
    }finally{if(op===seq)submit.disabled=false;}
  }
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const term=input.value.trim();
    if(term)void search(term);
  });
  if(state.term&&Array.isArray(state.items)&&state.items.length){
    // 回到本页时恢复上一次结果，不重复请求。
    paintRows(state.items,state.note||'上一次的搜索结果。');
  }else{
    paintRows([],state.scope==='library'?'输入游戏名或 AppID，查找我的 Steam 库。':'输入游戏名、AppID 或商店链接开始搜索。');
  }
  const stopSearchCols=api.organize?.subscribe?.(()=>{
    if(!section.isConnected){stopSearchCols?.();return;}
    if(Array.isArray(state.items)&&state.items.length)paintRows(state.items,state.note||'');
    else if(typeof state.note==='string'&&state.note)note.textContent=state.note;
  });
}

const reinaV32Css=`
#content.content:has(> .page[data-route="${RM_PATH}"] .rm-shell){overflow:hidden;grid-template-rows:minmax(0,1fr);align-content:stretch}
#content .page[data-route="${RM_PATH}"]:has(.rm-shell){min-height:0;min-width:0}
#content .page[data-route="${RM_PATH}"] > .page-body:has(.rm-shell){flex:1;min-height:0}
#content .page[data-route="${RM_PATH}"] .rm-shell{min-height:0;height:calc(100vh - 48px);height:calc(100dvh - 48px);grid-template-rows:minmax(0,1fr)}
#content .page[data-route="${RM_PATH}"] .rm-rail{position:relative;top:auto;align-self:stretch;min-height:0;height:100%;overflow-y:auto;overscroll-behavior:contain}
#content .page[data-route="${RM_PATH}"] .rm-content{min-height:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;scrollbar-gutter:stable}
.rm-catalog-results{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:8px}
.rm-catalog .rm-catalog-item{display:grid;width:100%;grid-template-columns:minmax(0,1fr) auto auto;gap:12px;align-items:center;text-align:left;padding:13px}
.rm-catalog-name{white-space:normal;overflow-wrap:anywhere}.rm-catalog-id{font-size:12px;color:#526a82}
 .rm-details .rmd-trainer{margin-top:22px;padding:17px 19px;border:1px solid #dce6f0;border-radius:15px;background:#fff}
.rm-details .rmd-trainer h3{margin:0;font-size:18px}.rm-details .rmd-trainer-input{min-width:0;flex:1 1 220px;padding:8px 11px;border-radius:8px;border:1px solid #c4d6e8;background:#fff;color:#213852}
.rm-details .rmd-trainer form{margin-top:11px}.rm-details .rmd-trainer-list{list-style:none;margin:10px 0 0;padding:0}
.rm-details .rmd-trainer-item{display:flex;gap:9px;align-items:center;justify-content:space-between;border-top:1px solid #e6edf6;padding:7px 0}
.rm-details .rmd-time-metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;padding:15px 0 22px}
.rm-details .rmd-time-cell{padding:10px 13px;border-left:2px solid #cfe1f5;min-width:0}
.rm-details .rmd-time-cell span,.rm-details .rmd-time-cell strong{display:block;overflow-wrap:anywhere}
.rm-details .rmd-time-cell span{font-size:13px;color:#405f7e}.rm-details .rmd-time-cell strong{font-size:21px;margin-top:4px}
.rm-library .rm-lib-category{max-width:195px}
.rm-library .rm-lib-chips{display:flex;align-self:center;gap:5px;max-width:100%;padding:0 9px 11px;margin-top:-3px}
.rm-library .rm-lib-chips>span{font-size:11px;padding:2px 7px;background:#ecf4fe;color:#225d99;border-radius:6px;overflow:hidden;text-overflow:ellipsis}
.rm-library .rm-lib-chips .rm-lib-progress{background:#e4f6ef;color:#176e58}
.rm-details .rmd-organizer{margin-top:14px}
.rm-details .rmd-organizer summary{cursor:pointer;line-height:1.9;color:var(--rd-blue);font-size:13px}
.rm-details .rmd-genre-summary{margin-left:12px;color:#58718b}
.rm-details .rmd-mark-form{display:flex;gap:10px;flex-wrap:wrap;align-items:end;padding:12px;margin-top:7px;background:#fff;border:1px solid #dfe7ef;border-radius:12px}
.rm-details .rmd-mark-form label{display:grid;gap:5px;font-size:12px;min-width:0;max-width:100%;color:#455773}
.rm-details .rmd-mark-form label:first-child{flex:1 1 170px}
.rm-details .rmd-mark-form input,.rm-details .rmd-mark-form select{min-width:0;width:100%;padding:6px 7px;height:35px;border:1px solid #d5e1ee;border-radius:8px;background:white;color:#213951;font-family:inherit;font-size:13px}
.rm-details .rmd-mark-form input:disabled{opacity:.55;background:#f3f5f7}
.rmd-chart{--plot-color:#1279e3;min-width:0}
.rm-details .rmd-chart{margin-top:12px;padding:0}
.rmd-chart-head,.rmd-chart-tools,.rmd-chart-footer,.rm-dash-head,.rm-dash-tools,.rm-dash-dates,.rm-dash-hist-title{display:flex;align-items:center;flex-wrap:wrap;gap:10px}
.rmd-chart-head,.rmd-chart-footer,.rm-dash-head,.rm-dash-hist-title{justify-content:space-between}
.rm-details .rmd-chart-head{margin-bottom:24px}
.rm-details .rmd-chart-head h3,.rm-dash h3{font-size:20px;font-weight:680;line-height:1.4;margin:0;color:#1c2837}
.rmd-chart-tools{gap:8px;max-width:100%}
.rmd-segment{display:inline-flex;align-items:stretch;border:1px solid #d7e0e9;border-radius:99px;overflow:hidden;background:transparent}
.rmd-segment button{display:inline-flex;align-items:center;justify-content:center;cursor:pointer;height:36px;min-width:30px;border:none;border-radius:0;box-shadow:none;padding:0 8px;margin:0;background:transparent;color:#697687;font:600 13px/1 "Segoe UI","Microsoft YaHei UI",sans-serif}
.rmd-segment button+button{border-left:1px solid #d7e0e9}
.rmd-segment button:hover{background:#eaf1f9;color:#1963ac}
.rmd-segment button:focus-visible{outline:2px solid #1670c8;outline-offset:-3px}
.rmd-segment button[aria-pressed=true]{color:#1a2636;background:#e5e9ee}
.rmd-chart-modes button{padding:0 9px}
.rm-details .rmd-chart-modes svg{width:16px;height:16px}
.rmd-plot{position:relative;min-width:0;width:100%;height:clamp(212px,18cqi,336px);font-variant-numeric:tabular-nums;user-select:none}
.rmd-plot>svg,.rm-details .rmd-plot>svg{display:block;width:100%;height:100%;fill:none;stroke:none;stroke-width:1;stroke-linecap:butt;overflow:visible}
.rmd-plot text{font:12px "Segoe UI","Microsoft YaHei UI",sans-serif;fill:#223146;stroke:none}
.rmd-plot text.rmd-y-text{font-weight:600}
.rmd-grid-lines{stroke:#d8e0e9;stroke-width:1}
.rmd-axes{stroke:#263441;stroke-width:1.15}
.rmd-trend{fill:none;stroke:var(--plot-color);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.rmd-point{fill:white;stroke:var(--plot-color);stroke-width:2}
.rmd-plot-tip{position:absolute;pointer-events:none;max-width:100%;padding:7px 10px;border-radius:8px;font-size:12px;color:white;background:#1c3048;box-shadow:0 3px 10px #26384b22;z-index:2}
.rmd-plot-ruler{position:absolute;pointer-events:none;top:12px;bottom:31px;border-left:1px dashed #87abd6}
.rmd-chart-empty{position:absolute;inset:42% 0 auto 44px;text-align:center;font-size:13px;color:#64778a}
.rmd-chart-footer{margin-top:10px;gap:4px 12px}
.rm-details .rmd-time-source{color:#64778a;font-size:12px}
.rm-details .rmd-chart-footer .rmd-btn{padding:4px 0;font-size:13px}
.rmd-series-list{overflow:auto;max-height:360px;border:1px solid #dce5ee;border-radius:12px;background:white}
.rmd-series-list table{width:100%;border-collapse:collapse;text-align:left;font-variant-numeric:tabular-nums}
.rmd-series-list :is(th,td){padding:9px 16px;border-bottom:1px solid #edf2f7}
.rmd-series-list tr:last-child td{border-bottom:0}
.rmd-series-list :is(th,td):last-child{text-align:right}
.rmd-series-list th{position:sticky;top:0;background:#eef4fb;color:#36516d}
@container rm-detail (max-width:480px){
 .rm-details .rmd-chart-head{margin-bottom:14px}.rm-details .rmd-segment button{height:32px;padding:0 6px;font-size:12px}
 .rm-details .rmd-time-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}
}

/* Game activity overview */
.rm-dash.rm-stats-panel{--dash-muted:#64748b;--dash-blue:#1377d9;--dash-edge:#dce5ee;--dash-warm:#f5a008;container:dashboard / inline-size;border:0;border-radius:0;padding:0;min-width:0;background:none;font-variant-numeric:tabular-nums}
.rm-dash .rm-dash-head h2{margin:0;font-size:25px}
.rm-dash .rmd-segment button{padding-inline:16px}
.rm-dash .rm-dash-dates input{padding:6px 8px;border:1px solid var(--dash-edge);border-radius:8px;color:#293d54;background:#fff;font:inherit;min-width:0}
.rm-dash-caption{margin:9px 0 16px;color:var(--dash-muted);font-size:13px}
.rm-dash-cards{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px;margin-bottom:16px}
.rm-dash-metric,.rm-dash-block{min-width:0;background:#fff;border:1px solid var(--dash-edge);border-radius:19px;padding:16px}
.rm-dash-metric{display:flex;align-items:center;gap:11px;min-height:84px}
.rm-dash-icon{display:grid;place-items:center;flex:none;width:40px;height:40px;border-radius:50%;background:#f3f5f8;color:var(--dash-blue)}
.rm-dash-icon svg{width:22px;height:22px;stroke:currentColor;fill:none;stroke-width:2;stroke-linejoin:round;stroke-linecap:round}
.rm-dash-metric>div>span{display:block;font-size:14px;color:var(--dash-muted)}
.rm-dash-metric strong{display:block;font-size:clamp(18px,1.5cqi,24px);color:#1d2937;line-height:1.35;overflow-wrap:anywhere;margin-top:3px}
.rm-dash-main{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:12px;margin-bottom:16px}
.rm-dash-block{padding:clamp(13px,1.3cqi,20px)}
.rm-dash-block h3{font-size:19px}
.rm-dash .rmd-chart{--plot-color:#424cff;display:flex;flex-direction:column}
.rm-dash .rmd-plot{height:clamp(265px,26cqi,435px);flex:1 0 auto}
.rm-dash .rmd-plot text.rmd-y-text{font-weight:400}
.rm-dash-legend{display:flex;align-items:center;justify-content:center;gap:7px;font-size:12px;margin:12px 0}
.rm-dash-legend:before{content:"";background:var(--plot-color);width:17px;height:4px;border-radius:1px}
.rm-dash-entries{margin-top:11px;display:grid;gap:4px;max-height:clamp(305px,29cqi,475px);overflow:auto;scrollbar-width:thin}
.rm-dash-rank{display:grid;grid-template-columns:30px 38px minmax(0,1fr);padding:8px 6px;width:100%;gap:9px;align-items:center;color:#1c2c40;border:0;border-radius:9px;background:none;box-shadow:none;text-align:left;font:inherit}
button.rm-dash-rank:hover{background:#f0f6fd}
.rm-dash-rank b{color:var(--dash-blue);text-align:center}
.rm-dash-cover{display:grid;place-items:center;width:38px;height:53px;overflow:hidden;border-radius:5px;background:#e5f0fc;color:#2b679e;font-weight:600}
.rm-dash-cover img{width:100%;height:100%;object-fit:cover}
.rm-dash-rank-data{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:baseline;gap:7px 4px}
.rm-dash-rank-data strong{display:block;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px}
.rm-dash-rank-data span{color:var(--dash-muted);font-size:12px}
.rm-dash-track{height:6px;background:#edf3f9;grid-column:1/-1;border-radius:4px}
.rm-dash-track>div{height:100%;background:#1678d6;border-radius:4px;min-width:2px}
.rm-dash-blank{color:var(--dash-muted);padding:34px 12px;text-align:center;line-height:1.8}
.rm-dash-hist-title{font-size:14px;color:var(--dash-muted);margin:18px 0 20px}
.rm-dash-hist-title:not(:first-child){margin-top:42px}
.rm-dash-hist{display:grid;position:relative;border-left:1px solid #273542;border-bottom:1px solid #273542;margin:0 16px 30px 62px;font-size:12px;color:#3b4a5f}
.rm-dash-hist:last-child{margin-bottom:24px}
.rm-dash-rule{position:absolute;pointer-events:none;color:#435166}
.rm-dash-rule span,.rm-dash-bar small{position:absolute;white-space:nowrap;font-size:12px;font-weight:400}
.rm-dash-hours{grid-template-columns:repeat(24,minmax(0,1fr));height:clamp(150px,11cqi,215px)}
.rm-dash-hours .rm-dash-rule{width:100%;border-top:1px solid #dce4ed}
.rm-dash-hours .rm-dash-rule span{right:calc(100% + 8px);top:0;transform:translateY(-50%)}
.rm-dash-bar{position:relative;display:flex;align-items:flex-end;justify-content:center;outline-offset:1px}
.rm-dash-bar span{background:var(--dash-warm);display:block}
.rm-dash-bar:hover span,.rm-dash-bar:focus span{background:#dd8300}
.rm-dash-hours .rm-dash-bar span{width:76%}
.rm-dash-hours small{top:calc(100% + 6px)}
.rm-dash-week{grid-template-rows:repeat(7,1fr);height:204px}
.rm-dash-week .rm-dash-rule{height:100%;border-left:1px solid #dce4ed}
.rm-dash-week .rm-dash-rule span{top:calc(100% + 5px);transform:translateX(-50%)}
.rm-dash-week .rm-dash-bar{justify-content:start;align-items:center}
.rm-dash-week small{right:calc(100% + 10px)}
.rm-dash-week .rm-dash-bar span{height:70%}
.rm-dash .rm-dash-notes p{color:var(--dash-muted);font-size:12px;line-height:1.7}
@container dashboard (max-width:1160px){
 .rm-dash-cards{grid-template-columns:repeat(3,minmax(0,1fr))}
 .rm-dash-main{grid-template-columns:minmax(280px,1fr) minmax(0,1.8fr)}
}
@container dashboard (max-width:745px){
 .rm-dash-main{grid-template-columns:minmax(0,1fr)}
 .rm-dash-metric{padding:12px;gap:8px}
 .rm-dash-icon{width:32px;height:32px}
 .rm-dash-entries{max-height:248px}
 .rm-dash-metric>div>span{font-size:13px}
}
@container dashboard (max-width:560px){
 .rm-dash-cards{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
 .rm-dash .rmd-segment button{padding-inline:9px}
 .rm-dash-hours .rm-dash-bar:nth-last-child(odd) small{display:none}
 .rm-dash-hist{margin-left:48px}
 .rm-dash-bar small,.rm-dash-rule span{font-size:11px}
}
@container dashboard (max-width:340px){.rm-dash-icon{display:none}.rm-dash-metric{padding:9px}}
/* End game activity overview */
@media(max-width:780px){.rm-details .rmd-time-metrics{grid-template-columns:repeat(2,1fr)}.rm-catalog .rm-catalog-item{grid-template-columns:minmax(0,1fr) auto}.rm-catalog-item>span:last-child{display:none}}
`;

const reinaV34Css=`
.rm-details .rmd-trainer-item{display:grid;grid-template-columns:minmax(130px,24%) minmax(0,1fr);gap:16px;align-items:start;padding:15px 0}
.rm-details .rmd-trainer-card-art{overflow:hidden;border-radius:10px;background:#e9f2fa;aspect-ratio:460/215}
.rm-details .rmd-trainer-card-art img{display:block;width:100%;height:100%;object-fit:cover}
.rm-details .rmd-trainer-card-copy{min-width:0}.rm-details .rmd-trainer-card-copy>strong{display:block;font-size:18px;margin:4px 0;overflow-wrap:anywhere}
.rm-details .rmd-trainer-match{color:#185fa6;background:#e7f2ff;border-radius:100px;padding:3px 9px;font-size:11px}
.rm-details .rmd-trainer-version{display:flex;gap:8px;align-items:center;justify-content:space-between;border-bottom:1px solid #e4ebf3;padding:7px 0}
.rm-details .rmd-trainer-version>span{overflow-wrap:anywhere;min-width:0}.rm-details .rmd-trainer-version small{display:block;color:#60768d}
@media(max-width:750px){.rm-details .rmd-trainer-item{grid-template-columns:1fr}.rm-details .rmd-trainer-card-art{max-width:390px}}
`;

function renderRmTrainers(body,api,prefs){
  const d=body.ownerDocument;
  const el=(tag,label,cls)=>{const n=d.createElement(tag);if(label)n.textContent=label;if(cls)n.className=cls;return n};
  const button=(label,action,cls='rm-control')=>{const n=el('button',label,cls);n.type='button';n.addEventListener('click',action);return n};
  const root=el('section','','rm-empty-page rm-trainers');
  root.append(el('h2','风灵月影修改器'),
    el('p','按本机 Steam 安装状态排序。点游戏卡片匹配作者发布的修改器，选版本后可直接保存 EXE 或 ZIP。仅供离线单人使用。'));
  const controls=el('div','','rm-form-line');
  const input=el('input');input.type='search';input.placeholder='筛选本地游戏名或 AppID';input.setAttribute('aria-label',input.placeholder);input.value=prefs.query;
  const filter=button('显示未安装游戏',()=>{prefs.all=!prefs.all;prefs.visible=24;draw();});
  const sync=button('刷新安装状态',()=>void api.refresh());sync.disabled=api.loading;
  const live=el('p');live.setAttribute('role','status');
  const cards=el('div','','rm-trainer-grid');
  const more=button('显示更多',()=>{prefs.visible+=24;draw();cards.children[prefs.visible-24]?.focus();});
  root.append(controls,live,cards,more);controls.append(input,filter,sync);body.append(root);
  const ranked=[...api.items].sort((a,b)=>Number(b.installed)-Number(a.installed));
  const installed=ranked.filter(g=>g.installed).length;
  function draw(){
    const term=prefs.query.trim().toLocaleLowerCase();
    const id=rmId(term.match(/^(?:appid\s*[:：]?\s*)?([1-9]\d*)$/i)?.[1]);
    const rows=ranked.filter(g=>(prefs.all||g.installed)&&(!term||(id?g.id===id:g.name.toLocaleLowerCase().includes(term))));
    filter.textContent=prefs.all?'仅看已安装':'显示未安装游戏';
    filter.setAttribute('aria-pressed',String(prefs.all));
    cards.replaceChildren();more.hidden=true;
    if(api.loading||api.failed){
      live.textContent=api.loading?'正在读取本机安装状态…':'无法读取 SteamUnlock 游戏库，请刷新重试。';
      return;
    }
    live.textContent='本机已安装 '+installed+' 款 · 当前显示 '+rows.length+' 款'+
      (api.installSync==='snapshot'?'（部分状态未能刷新，沿用游戏库快照）':'')+
      (rows.length?'':'。'+(term?'没有符合筛选条件的游戏。':prefs.all?'SteamUnlock 库里暂无游戏。':'暂未检测到已安装游戏，可切换查看未安装游戏。'));
    for(const g of rows.slice(0,prefs.visible)){
      const card=button('',()=>api.openGame(g),'rm-trainer-game');
      card.dataset.appid=g.id;card.dataset.installed=String(g.installed);
      const poster=el('div','','rm-trainer-game-art');const cover=api.makeCover(g.id);poster.append(cover);
      card.append(poster,el('strong',g.name),el('small',(g.installed?'已安装':'未安装')+' · AppID '+g.id),el('span','查找修改器'));
      card.append(trainerProbe(d,api,String(g.name||('AppID '+g.id)),{className:'rm-trainer-probe',id:String(g.id)}));
      card.append(api.platforms.row(g.id));
    cards.append(card);
    }
    more.hidden=rows.length<=prefs.visible;
  }
  input.addEventListener('input',()=>{prefs.query=input.value;prefs.visible=24;draw();});
  draw();
}
const reinaV35Css=`
.rm-trainer-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(180px,100%),1fr));gap:12px;margin:14px 0}
.rm-trainers .rm-trainer-game{display:grid;align-content:start;gap:5px;text-align:left;min-width:0;color:#183954;background:#fff;border:1px solid #d5e1ee;border-radius:12px;overflow:hidden;padding:0 0 10px}
.rm-trainers .rm-trainer-game:hover{background:#eff7ff;border-color:#8abcec}
.rm-trainer-game-art{aspect-ratio:460/215;background:#e9f1f9;overflow:hidden}
.rm-trainer-game-art img{display:block;width:100%;height:100%;object-fit:cover}
.rm-trainer-game :where(strong,small,span){margin:0 11px;overflow-wrap:anywhere}
.rm-trainer-game span{color:#175aa1;font-weight:700}
.rm-trainer-game small{color:#556b81}.rm-trainer-game[data-installed=true] small{color:#18674b}
`;
const reinaV37Css=`
.rm-hub{margin-top:16px}
.rm-hub .rmd-note{margin:8px 0 0;font-size:13px;line-height:1.7;color:#526b83}
.rm-hub .rm-hub-usage{color:#245a92}
.rm-hub-flag{position:absolute;left:8px;top:8px;padding:2px 8px;border-radius:999px;background:rgba(255,252,242,.94);color:#8a5a10;font-size:11px;font-weight:650;white-space:nowrap}
.rm-hub select{min-height:37px;border:1px solid #cbd9e8;border-radius:10px;background:#fff;padding:6px 10px;color:#192b40;font-weight:600}
.rm-hub-keybar{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:10px 0 0}
.rm-hub-keytext{flex:1 1 260px;min-width:0;font-size:13px;line-height:1.6;color:#4a6482;overflow-wrap:anywhere}
.rm-hub-keybar .rm-control{min-height:33px;padding:5px 12px;font-size:13px;flex:none}
.rm-hub-key{display:grid;gap:2px}
.rm-hub-key .rm-form-line{margin:10px 0 0;flex-wrap:wrap}
.rm-hub-key .rm-form-line input{flex:1 1 300px}
.rm-hub-key .rmd-note{color:#4a6482;margin-top:10px}
.rm-hub-key .rm-hub-keyhint{font-size:13px;color:#526b83}
.rm-hub-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(235px,100%),1fr));gap:13px;margin-top:13px}
.rm-hub-card{display:flex;flex-direction:column;min-width:0;overflow:hidden;border:1px solid #dfe7ef;border-radius:15px;background:#fff;box-shadow:0 2px 4px #28446718}
/* 封面整幅铺满卡片宽度，和仓库卡片一致 */
.rm-hub-art{position:relative;display:block;width:100%;aspect-ratio:460/215;overflow:hidden;background:linear-gradient(135deg,#e1edfb,#c8dbf1)}
.rm-hub-art img{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover}
.rm-hub-body{display:grid;gap:4px;padding:10px 12px 0;min-width:0}
.rm-hub-name{font-size:14px;line-height:1.45;font-weight:650;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.rm-hub-meta{display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-width:0}
.rm-hub-badge{padding:1px 7px;border-radius:999px;background:#f0f3f7;color:#66798f;font-size:11px;line-height:1.5;white-space:nowrap}
.rm-hub-badge[data-kind=hint]{background:#eef4fb;color:#4a6f96}
.rm-hub-badge[data-kind=wait]{background:#e6f0fc;color:#1a5da8}
.rm-hub-badge[data-kind=yes]{background:#e2f6ec;color:#0f6b45;font-weight:650}
.rm-hub-badge[data-kind=no]{background:#f2f4f7;color:#77879a}
.rm-hub-badge[data-kind=err]{background:#fdecec;color:#a33a3a}
.rm-hub-actions{display:flex;flex-wrap:wrap;gap:6px;padding:10px 12px 12px;margin-top:auto}
.rm-hub-actions .rm-control{min-height:32px;padding:5px 11px;font-size:13px}
.rm-details .rmd-hub-lua{margin-top:18px;padding:14px 16px;border:1px dashed #cfdded;border-radius:14px;background:#fbfdff}
.rm-details .rmd-hub-lua h3{margin:0 0 7px;font-size:16px}
.rm-details .rmd-hub-lua select{min-height:33px;border:1px solid #c4d6e8;border-radius:8px;background:#fff;color:#213852;padding:4px 9px}
@media(max-width:720px){.rm-hub-actions{justify-content:flex-start}}
.rm-details .rmd-hub-lua.rmd-local-lua{border-style:solid;border-color:#bcd8f2;background:#f6fbff}
.rm-depot-panel .rm-depot-detail{margin-top:4px;font-size:12.5px;line-height:1.6;color:#60758d;overflow-wrap:anywhere}
.rm-hub .rm-hub-source{min-width:118px}
/* 修改器探测图标：仓库、修改器列表、搜索卡片、宿主游戏页共用一个状态模型 */
.rm-probe{display:inline-grid;place-items:center;width:26px;height:26px;padding:0;border:0;border-radius:50%;
  background:rgba(10,24,40,.55);color:rgba(255,255,255,.78);cursor:pointer;z-index:4;
  -webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);transition:background .15s,color .15s,transform .15s}
.rm-probe svg{width:14px;height:14px;display:block}
.rm-probe:hover,.rm-probe:focus-visible{background:rgba(10,24,40,.86);color:#fff;transform:scale(1.06);outline:none}
.rm-probe:focus-visible{box-shadow:0 0 0 2px #6cb6ff}
.rm-probe[data-state=pending]{color:#ffd479;animation:rm-probe-pulse 1.1s ease-in-out infinite}
.rm-probe[data-state=busy]{color:#8cc4ff;animation:rm-probe-pulse .7s linear infinite}
.rm-probe[data-state=yes]{color:#5ee39c;background:rgba(6,46,30,.78)}
.rm-probe[data-state=no]{color:rgba(255,255,255,.4)}
.rm-probe[data-state=error]{color:#ff9a9a;background:rgba(58,14,14,.75)}
@keyframes rm-probe-pulse{0%,100%{opacity:1}50%{opacity:.42}}
.rm-lib-probe{position:absolute;top:7px;right:7px;width:24px;height:24px}
.rm-lib-game{position:relative}
.rm-trainer-probe{position:absolute;top:7px;right:7px;width:24px;height:24px}
.rm-trainers .rm-trainer-game{position:relative}
.rm-hub-trainer{position:absolute;top:8px;right:8px;width:30px;height:30px}
.rm-hub-trainer svg{width:16px;height:16px}
/* 宿主游戏页卡片：右上角那一列依次是删除/分组/成就，图标放在它们左侧的空位，
   平时隐藏，悬停在卡片上才出现，查完结果后常显。 */
.game-cover .rm-host-probe{position:absolute;top:5px;right:31px;width:22px;height:22px;z-index:5;
  border:1px solid rgba(255,255,255,.22);background:rgba(16,20,26,.55);
  opacity:0;pointer-events:none;transform:scale(.9);
  transition:opacity .16s,transform .16s,background .16s,color .16s}
.game-cover .rm-host-probe svg{width:12px;height:12px}
.game-card:hover .game-cover .rm-host-probe,
.game-card:focus-within .game-cover .rm-host-probe,
.game-cover .rm-host-probe:focus-visible{opacity:1;pointer-events:auto;transform:none}
.game-cover .rm-host-probe[data-state=pending],
.game-cover .rm-host-probe[data-state=busy],
.game-cover .rm-host-probe[data-state=yes],
.game-cover .rm-host-probe[data-state=no],
.game-cover .rm-host-probe[data-state=error]{opacity:1;pointer-events:auto;transform:none}
@media (prefers-reduced-motion:reduce){.rm-probe{animation:none!important}}
`;

const reinaCollectionsCss=`
/* Steam 式分类：仓库置顶分类条 */
.rm-library .rm-lib-colbar{position:sticky;top:0;z-index:7;display:flex;align-items:flex-start;gap:9px;margin:0 -6px 2px;padding:9px 6px 10px;background:linear-gradient(#f5f8fb 84%,rgba(245,248,251,0));border-bottom:1px solid #e3ebf4}
.rm-library .rm-lib-coltitle{flex:none;padding-top:6px;font-size:12px;font-weight:650;color:#60758d;letter-spacing:.04em}
.rm-library .rm-lib-colchips{display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-width:0}
.rm-library .rm-lib-colchip{display:inline-flex;align-items:center;gap:5px;min-height:30px;padding:4px 11px;border:1px solid #d3e2f2;border-radius:999px;background:#eef5fd;color:#1c5c99;font-size:12.5px;font-weight:600;line-height:1.35;white-space:nowrap}
.rm-library .rm-lib-colchip:hover{background:#e0efff;border-color:#9bc2ea;color:#10539a}
.rm-library .rm-lib-colchip[aria-pressed="true"]{background:#1768bf;border-color:#1768bf;color:#fff;box-shadow:0 2px 7px #1768bf33}
.rm-library .rm-lib-colcount{font-size:11px;font-weight:500;opacity:.78;font-variant-numeric:tabular-nums}
.rm-library .rm-lib-colplusglyph{font-size:14px;font-weight:600;line-height:1}
.rm-library .rm-lib-colaction{border-style:dashed;background:#fff;color:#48698c}
.rm-library .rm-lib-colaction:hover{background:#eef6ff;color:#125eb4}
@media (max-width:640px){.rm-library .rm-lib-coltitle{display:none}.rm-library .rm-lib-colbar{padding-top:8px}}
/* 详情页：我的分类标签条 + Steam 热门用户标签 */
.rm-details .rmd-collections{margin-top:18px;min-width:0}
.rm-details .rmd-col-head{display:flex;align-items:center;flex-wrap:wrap;gap:8px 12px;margin-bottom:7px}
.rm-details .rmd-col-head strong{font-size:13px;font-weight:650;line-height:1.6}
.rm-details .rmd-col-add{border:1px dashed #b9cfe5;border-radius:999px;padding:3px 11px;font-size:12.5px;background:#f5f9fe;color:#1768bf}
.rm-details .rmd-col-add:hover{background:#e7f2ff}
.rm-details .rmd-col-chips{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.rm-details .rmd-col-chip{border:1px solid #c6dcf2;background:#e8f2fd;color:#185a97;border-radius:7px;padding:4px 11px;font-size:13px;font-weight:600;line-height:1.45;cursor:pointer;transition:background .14s,color .14s,border-color .14s}
.rm-details .rmd-col-chip:hover{background:#1768bf;border-color:#1768bf;color:#fff}
.rm-details .rmd-col-chip.rmd-col-all{border-style:dashed;background:#fff;color:#55708c;font-weight:500}
.rm-details .rmd-col-chip.rmd-col-all:hover{background:#eaf3fd;color:#135ca8;border-color:#9bc2ea}
.rm-details .rmd-col-empty{font-size:13px;color:#6b7f95}
.rm-details .rmd-steam-tags{margin-top:15px;min-width:0}
.rm-details .rmd-steam-label{display:block;font-size:12.5px;color:#687b90;margin-bottom:7px}
.rm-details .rmd-steam-chips{display:flex;flex-wrap:wrap;gap:6px}
.rm-details .rmd-steam-chip{border:1px solid #d6e1ed;background:#f1f5fa;color:#3f5a75;border-radius:5px;padding:4px 11px;font-size:13px;line-height:1.45;cursor:pointer;transition:background .14s,color .14s,border-color .14s}
.rm-details .rmd-steam-chip:hover{background:#e4f0fd;border-color:#a8c9ea;color:#135ca8}
.rm-details .rmd-steam-chip[aria-pressed="true"]{background:#dcecfb;border-color:#6da7de;color:#0f579c;font-weight:650}
.rm-details .rmd-steam-chip[aria-pressed="true"]:before{content:"✓ ";font-size:11px}
.rm-details .rmd-steam-plus{min-width:34px;font-size:16px;font-weight:600;padding:2px 10px;line-height:1.25}
/* 搜索页：库内标记与分类标签 */
.rm-hub [hidden],.rm-depot-panel [hidden]{display:none!important}
.rm-hub .rm-hub-scopehint{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;color:#516b85}
.rm-hub .rm-hub-scopelink{min-height:28px;padding:2px 9px;font-size:12px;border-radius:8px}
.rm-hub .rm-hub-owned{padding:1px 7px;border-radius:999px;background:#e8f2fd;color:#175a97;font-size:11px;line-height:1.5;font-weight:600;white-space:nowrap}
.rm-hub .rm-hub-installed{padding:1px 7px;border-radius:999px;background:#e2f6ec;color:#0f6b45;font-size:11px;line-height:1.5;white-space:nowrap}
.rm-hub .rm-hub-playtime{padding:1px 7px;border-radius:999px;background:#eef4fb;color:#496b8c;font-size:11px;line-height:1.5;white-space:nowrap}
.rm-hub .rm-hub-cols{display:flex;flex-wrap:wrap;gap:4px;min-width:0}
.rm-hub .rm-hub-colchip{padding:1px 7px;border-radius:5px;background:#edf5fe;color:#1b5f9f;font-size:11px;line-height:1.55;font-weight:600;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
/* 分类选择、管理与 Steam 导入弹窗（挂在 body 上，独立于 shell 样式） */
.rm-col-backdrop{position:fixed;inset:0;z-index:10050;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(9,22,38,.46);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);font:14px/1.5 "Segoe UI","Microsoft YaHei UI",sans-serif;color:#18283c;box-sizing:border-box}
.rm-col-backdrop *{box-sizing:border-box}
.rm-col-dialog{display:flex;flex-direction:column;width:min(580px,100%);max-height:min(86vh,780px);overflow:hidden;border:1px solid #d8e3ef;border-radius:19px;background:#fff;box-shadow:0 24px 70px rgba(9,26,46,.32);outline:none}
.rm-col-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:15px 18px 12px;border-bottom:1px solid #e6edf5;background:#fbfdff}
.rm-col-head h3{margin:0;font-size:17px;font-weight:680;line-height:1.45;color:#182b42;overflow-wrap:anywhere}
.rm-col-x{flex:none;width:32px;height:32px;border:0;border-radius:50%;background:#edf3fa;color:#4c6784;font-size:20px;line-height:1;cursor:pointer}
.rm-col-x:hover{background:#dfeaf8;color:#124f92}
.rm-col-body{display:flex;flex-direction:column;gap:11px;padding:14px 18px 16px;overflow:auto;min-height:0}
.rm-col-hint{margin:0;color:#587089;font-size:12.5px;line-height:1.65;overflow-wrap:anywhere}
.rm-col-pick-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(170px,100%),1fr));gap:7px;max-height:min(38vh,320px);overflow:auto;padding:2px}
.rm-col-option{display:flex;align-items:center;gap:8px;min-width:0;padding:8px 10px;border:1px solid #dbe5f0;border-radius:10px;background:#fbfdff;cursor:pointer}
.rm-col-option:hover{border-color:#a7c8e9;background:#f1f8ff}
.rm-col-option input{flex:none;width:16px;height:16px;accent-color:#1768bf;margin:0}
.rm-col-option span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600;color:#23405e}
.rm-col-option small{flex:none;color:#71859a;font-size:11px}
.rm-col-option.rm-col-new{border-style:dashed;border-color:#a8c9e9;background:#f6fbff}
.rm-col-create{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.rm-col-create input,.rm-col-tools input,.rm-col-manage-row input{flex:1 1 210px;min-width:0;height:36px;padding:6px 10px;border:1px solid #cbd9e8;border-radius:9px;background:#fff;color:#1b3048;font:inherit;font-size:13px}
.rm-col-create input:focus,.rm-col-tools input:focus,.rm-col-manage-row input:focus{outline:2px solid #4c8fd8;outline-offset:1px;border-color:#6ba4de}
.rm-col-btn{display:inline-flex;align-items:center;justify-content:center;min-height:34px;padding:6px 12px;border:1px solid #d2deeb;border-radius:9px;background:#fff;color:#31506f;font:inherit;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap}
.rm-col-btn:hover:not(:disabled){background:#edf5ff;border-color:#a9c8e8;color:#135ca8}
.rm-col-btn:disabled{opacity:.55;cursor:default}
.rm-col-btn.rm-col-primary{background:#1768bf;border-color:#1768bf;color:#fff}
.rm-col-btn.rm-col-primary:hover:not(:disabled){background:#0f57a4;border-color:#0f57a4;color:#fff}
.rm-col-btn.rm-col-danger{color:#a33a3a;border-color:#ecd0d0}
.rm-col-btn.rm-col-danger:hover:not(:disabled){background:#fdf0f0;border-color:#e0b1b1;color:#8f2626}
.rm-col-foot{display:flex;justify-content:flex-end;gap:8px;padding-top:4px}
.rm-col-empty{margin:0;padding:16px 10px;text-align:center;color:#73869a;font-size:13px}
.rm-col-import{display:flex;flex-wrap:wrap;align-items:center;gap:7px 10px;padding:9px 11px;border:1px dashed #c8dbee;border-radius:11px;background:#f8fbff}
.rm-col-import .rm-col-hint{flex:1 1 220px}
.rm-col-manage-list{display:flex;flex-direction:column;gap:6px;max-height:min(40vh,360px);overflow:auto;padding-right:2px}
.rm-col-manage-row{display:flex;flex-wrap:wrap;align-items:center;gap:7px;padding:8px 9px;border:1px solid #dfe8f1;border-radius:11px;background:#fbfdff}
.rm-col-manage-row input{flex:1 1 130px;height:33px;font-weight:600}
.rm-col-count{flex:none;min-width:44px;text-align:right;color:#5a728b;font-size:12px;font-variant-numeric:tabular-nums}
.rm-col-row-actions{display:flex;gap:5px;flex:none;flex-wrap:wrap}
.rm-col-row-actions .rm-col-btn{min-height:31px;padding:4px 9px;font-size:12px}
.rm-col-tools{display:flex;flex-wrap:wrap;gap:7px;align-items:center}
.rm-col-games{display:flex;flex-direction:column;gap:4px;max-height:min(36vh,320px);overflow:auto;padding:2px;border:1px solid #e1e9f2;border-radius:11px;background:#fbfdff}
.rm-col-game{display:flex;align-items:center;gap:8px;min-width:0;padding:6px 9px;border-radius:8px;cursor:pointer}
.rm-col-game:hover{background:#eef6ff}
.rm-col-game input{flex:none;width:15px;height:15px;accent-color:#1768bf;margin:0}
.rm-col-game span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#203b58;font-size:13px}
.rm-col-game small{flex:none;color:#73869a;font-size:11px}
/* 设置页 Steam Key 面板间距 */
.rm-steam-key{margin-top:14px}
@media (max-width:560px){
 .rm-col-backdrop{padding:10px}
 .rm-col-dialog{max-height:92vh;border-radius:16px}
 .rm-col-head{padding:12px 14px 10px}
 .rm-col-body{padding:12px 14px 14px}
 .rm-col-row-actions{width:100%;justify-content:flex-end}
}
`;

const reinaDarkCss=`
/* ==========================================================================
 * Dark palette overrides (generated from the light blocks above).
 * Keys off the host's resolved theme: <html data-theme="dark">.
 * Uses the host dark tokens: #17181d base, #212329 card, #57c7ff accent.
 * ========================================================================== */
/* reinaShellCss */
:root[data-theme='dark'] #content.content:has(> .page[data-route="${RM_PATH}"] .rm-shell){padding:0;scrollbar-gutter:auto;background:#17181d}
:root[data-theme='dark'] #content .page[data-route="${RM_PATH}"]:has(.rm-shell){max-width:none;margin:0;gap:0;min-width:0}
:root[data-theme='dark'] #content .page[data-route="${RM_PATH}"]:has(.rm-shell) > .page-header{display:none}
:root[data-theme='dark'] #content .page[data-route="${RM_PATH}"] .rm-shell{border:0;border-radius:0;min-height:calc(100vh - 48px)}
:root[data-theme='dark'] #content .page[data-route="${RM_PATH}"] .rm-rail{position:sticky;top:0;align-self:start;min-height:calc(100vh - 48px)}
:root[data-theme='dark'] .rm-shell :where(textarea,input,.rm-details p,.rm-detail p){user-select:text}
:root[data-theme='dark'] .rm-shell{box-sizing:border-box;--rm-blue:#57c7ff;--rm-muted:rgba(236,240,246,.66);--rm-ink:#f2f4f7;--rm-border:rgba(255,255,255,.10);display:grid;grid-template-columns:80px minmax(0,1fr);background:#17181d;color:var(--rm-ink);min-height:640px;border-radius:17px;overflow:hidden;border:1px solid rgba(255,255,255,.10);font:14px/1.5 "Segoe UI","Microsoft YaHei UI",sans-serif;width:100%}
:root[data-theme='dark'] .rm-shell *{box-sizing:border-box}
:root[data-theme='dark'] .rm-shell button, :root[data-theme='dark'] .rm-shell input, :root[data-theme='dark'] .rm-shell select{font-family:inherit}
:root[data-theme='dark'] .rm-shell button{cursor:pointer}
:root[data-theme='dark'] .rm-shell button:disabled{cursor:default}
:root[data-theme='dark'] .rm-shell :where(button,input,summary,select,a):focus-visible{outline:2px solid rgba(87,199,255,.35);outline-offset:3px}
:root[data-theme='dark'] .rm-shell [hidden]{display:none!important}
:root[data-theme='dark'] .rm-rail{background:#212329;border-right:1px solid rgba(255,255,255,.10);padding:12px 7px;display:flex;flex-direction:column;gap:8px;align-items:stretch}
:root[data-theme='dark'] .rm-shell .rm-nav-btn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;width:100%;min-width:0;background:none;color:rgba(236,240,246,.66);border:0;border-radius:11px;padding:9px 1px;font-weight:650;font-size:12px;line-height:1.3;min-height:56px;white-space:nowrap}
:root[data-theme='dark'] .rm-shell .rm-nav-btn:hover, :root[data-theme='dark'] .rm-shell .rm-nav-btn[aria-current=page]{color:#57c7ff;background:rgba(87,199,255,.12)}
:root[data-theme='dark'] .rm-nav-btn svg{width:21px;height:21px;display:block}
:root[data-theme='dark'] .rm-content{padding:clamp(12px,1.6vw,25px);min-width:0}
:root[data-theme='dark'] .rm-content>.rm-cue{margin:0 0 10px;color:rgba(236,240,246,.66)}
:root[data-theme='dark'] .rm-shell .rm-control{padding:8px 13px;background:#212329;border:1px solid rgba(255,255,255,.10);color:#dbe6f2;border-radius:10px;min-height:37px;font-weight:650}
:root[data-theme='dark'] .rm-shell .rm-control:hover{background:rgba(87,199,255,.12)}
:root[data-theme='dark'] .rm-shell .rm-control.rm-primary{color:#05131c;background:#57c7ff;border-color:rgba(87,199,255,.35)}
:root[data-theme='dark'] .rm-setting-panel, :root[data-theme='dark'] .rm-stats-panel, :root[data-theme='dark'] .rm-empty-page{background:#212329;color:#f2f4f7;border:1px solid rgba(255,255,255,.10);border-radius:16px;padding:clamp(14px,2vw,24px)}
:root[data-theme='dark'] .rm-setting-panel h2, :root[data-theme='dark'] .rm-stats-panel h2, :root[data-theme='dark'] .rm-empty-page h2{margin:0 0 8px;font-size:22px}
:root[data-theme='dark'] .rm-setting-panel p, :root[data-theme='dark'] .rm-stats-panel p, :root[data-theme='dark'] .rm-empty-page p{margin:8px 0;color:rgba(236,240,246,.66)}
:root[data-theme='dark'] .rm-form-line, :root[data-theme='dark'] .rm-detail-topline{display:flex;flex-wrap:wrap;align-items:center;gap:9px;margin:12px 0}
:root[data-theme='dark'] .rm-form-line input{flex:1 1 290px;border:1px solid rgba(255,255,255,.10);background:#1b1d23;color:#f2f4f7;border-radius:10px;min-width:0;padding:9px 12px}
:root[data-theme='dark'] .rm-stat-list{margin:14px 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:9px}
:root[data-theme='dark'] .rm-stat-list>div{border:1px solid #2c313b;border-radius:12px;padding:11px}
:root[data-theme='dark'] .rm-stat-list strong{display:block;font-size:20px}
:root[data-theme='dark'] .rm-detail-topline{justify-content:space-between;margin-top:0}
@media(max-width:720px){
:root[data-theme='dark'] .rm-shell{grid-template-columns:58px minmax(0,1fr);border-radius:10px}
:root[data-theme='dark'] .rm-rail{padding:8px 3px}
:root[data-theme='dark'] .rm-shell .rm-nav-btn{font-size:10px}
:root[data-theme='dark'] .rm-content{padding:9px}
}
@media(prefers-reduced-motion:reduce){
:root[data-theme='dark'] .rm-shell *{scroll-behavior:auto!important;animation:none!important;transition:none!important}
}
/* reinaHomeCss */
:root[data-theme='dark'] .rm-home{--rh-ink:#f2f4f7;--rh-muted:rgba(236,240,246,.66);--rh-line:rgba(255,255,255,.10);--rh-blue:#57c7ff;--rh-gap:16px;--rh-radius:20px;display:block;container:rmHome / inline-size;position:relative;width:100%;min-width:0;color:var(--rh-ink);font-size:14px;line-height:1.5}
:root[data-theme='dark'] .rm-home *{box-sizing:border-box}
:root[data-theme='dark'] .rm-home :is(h2,h3,h4,p){padding:0;margin:0;color:inherit;line-height:inherit}
:root[data-theme='dark'] .rm-home svg{display:block;flex:none}
:root[data-theme='dark'] .rm-home button{display:inline-flex;justify-content:center;align-items:center;gap:8px;text-align:center;appearance:none;border:0;margin:0;padding:0;min-width:0;height:auto;min-height:0;color:inherit;background:none;box-shadow:none;font:inherit;line-height:1.35;cursor:pointer;transition:color .16s,background-color .16s,box-shadow .16s,transform .16s}
:root[data-theme='dark'] .rm-home button:disabled{opacity:.55;cursor:progress}
:root[data-theme='dark'] .rm-home button:focus-visible{outline:3px solid rgba(87,199,255,.35);outline-offset:2px}
:root[data-theme='dark'] .rm-home .rh-panel{min-width:0;border:1px solid var(--rh-line);border-radius:var(--rh-radius);background:#212329}
:root[data-theme='dark'] .rm-home .rh-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));padding:17px 0;min-height:88px;margin-bottom:var(--rh-gap)}
:root[data-theme='dark'] .rm-home .rh-metric{display:flex;align-items:center;gap:clamp(12px,2.2cqw,26px);min-width:0;padding:0 clamp(16px,3cqw,34px);position:relative;border-left:1px solid rgba(255,255,255,.10)}
:root[data-theme='dark'] .rm-home .rh-metric:first-child{border-left:none}
:root[data-theme='dark'] .rm-home .rh-values{display:grid;gap:2px}
:root[data-theme='dark'] .rm-home .rh-label{color:var(--rh-muted);font-size:14px;white-space:nowrap}
:root[data-theme='dark'] .rm-home .rh-number{font-size:22px;font-weight:700;line-height:1.3;font-variant-numeric:tabular-nums}
:root[data-theme='dark'] .rm-home .rh-segments{display:inline-flex;flex:none;border:1px solid var(--rh-line);border-radius:99px;overflow:hidden}
:root[data-theme='dark'] .rm-home .rh-segment{color:rgba(236,240,246,.66);font-weight:600;border-radius:0;padding:5px 10px;font-size:12px;white-space:nowrap}
:root[data-theme='dark'] .rm-home .rh-segment+.rh-segment{border-left:1px solid var(--rh-line)}
:root[data-theme='dark'] .rm-home .rh-segment:hover{background:#262a32}
:root[data-theme='dark'] .rm-home .rh-segment[aria-pressed=true]{background:#2c313b;color:#f2f4f7}
:root[data-theme='dark'] .rm-home .rh-segment:focus-visible{outline-offset:-3px}
:root[data-theme='dark'] .rm-home .rh-metric .rh-segments{position:absolute;right:1.5cqw;top:-4px}
:root[data-theme='dark'] .rm-home .rh-metric .rh-segment{padding:5px 7px}
:root[data-theme='dark'] .rm-home .rh-main{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(285px,.9fr);grid-template-rows:auto minmax(150px,auto);gap:var(--rh-gap)}
:root[data-theme='dark'] .rm-home .rh-hero{position:relative;display:flex;align-items:center;isolation:isolate;container:rhHero / size;height:clamp(300px,calc(100vh - 405px),43.5cqw);width:100%;border-radius:var(--rh-radius);background:#101216;overflow:hidden;color:#f2f4f7;grid-column:1;grid-row:1}
:root[data-theme='dark'] .rm-home .rh-art{position:relative;isolation:isolate;display:block;overflow:hidden;flex:none;background:#151a24}
:root[data-theme='dark'] .rm-home .rh-art img, :root[data-theme='dark'] .rm-home .rh-scene{position:absolute;inset:0;width:100%;height:100%;max-width:none;max-height:none;object-fit:cover;object-position:center;border-radius:inherit;pointer-events:none}
:root[data-theme='dark'] .rm-home .rh-art img[hidden], :root[data-theme='dark'] .rm-home .rh-art img:not([src]), :root[data-theme='dark'] .rm-home .rh-art img[src=""]{display:none!important}
:root[data-theme='dark'] .rm-home .rh-scene{overflow:hidden;background:radial-gradient(circle at 64% 33%,rgba(240,193,75,.16) 0 10%,transparent 10.4%),radial-gradient(ellipse at 70% 48%,rgba(240,193,75,.16),transparent 48%),linear-gradient(173deg,#151a24 0%,#b9b3e6 35%,rgba(255,122,133,.16) 58%,#262a32 59%,#151a24 100%)}
:root[data-theme='dark'] .rm-home .rh-scene:before, :root[data-theme='dark'] .rm-home .rh-scene:after{content:'';position:absolute;inset:27% 0 0;background:linear-gradient(25deg,#151a24,#262a32);clip-path:polygon(0 24%,13% 33%,27% 25%,37% 42%,56% 32%,62% 35%,85% 12%,100% 24%,100% 100%,0 100%)}
:root[data-theme='dark'] .rm-home .rh-scene:after{inset:44% 0 0;background:linear-gradient(18deg,#151a24 16%,rgba(87,199,255,.12));clip-path:polygon(0 9%,21% 31%,30% 30%,53% 55%,72% 37%,80% 35%,100% 16%,100% 100%,0 100%)}
:root[data-theme='dark'] .rm-home .rh-backdrop{position:absolute;inset:0;z-index:-2}
:root[data-theme='dark'] .rm-home .rh-hero:before{content:'';position:absolute;inset:0;z-index:-1;background:rgba(12,12,14,0.72)}
:root[data-theme='dark'] .rm-home .rh-portrait{position:absolute;right:2.75%;top:50%;transform:translateY(-50%);width:40.15%;width:min(40.15%,61cqh);aspect-ratio:2/3;overflow:hidden;border-radius:12px;box-shadow:0 5px 16px rgba(0,0,0,0.30)}
:root[data-theme='dark'] .rm-home .rh-portrait:hover{transform:translateY(-50%) scale(1.012);box-shadow:0 10px 25px rgba(0,0,0,0.33)}
:root[data-theme='dark'] .rm-home .rh-poster{width:100%;height:100%;border-radius:inherit}
:root[data-theme='dark'] .rm-home .rh-copy{padding:20px 0 20px 2.5%;width:56%;line-height:1.5;text-shadow:0 1px 4px rgba(0,0,0,0.30)}
:root[data-theme='dark'] .rm-home .rh-copy:only-of-type{width:94%}
:root[data-theme='dark'] .rm-home .rh-badge{display:inline-flex;background:#57c7ff;color:#05131c;font-weight:700;font-size:13px;padding:2px 9px;border-radius:999px}
:root[data-theme='dark'] .rm-home .rh-title{font-size:clamp(26px,3.6cqw,34px);font-weight:800;margin:11px 0 7px;line-height:1.25;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
:root[data-theme='dark'] .rm-home .rh-last, :root[data-theme='dark'] .rm-home .rh-summary{color:rgba(236,240,246,.66);font-size:clamp(13px,1.8cqw,16px);margin-top:3px}
:root[data-theme='dark'] .rm-home .rh-actions{margin-top:13px;display:flex;flex-wrap:wrap;gap:9px}
:root[data-theme='dark'] .rm-home .rh-start, :root[data-theme='dark'] .rm-home .rh-details{flex:none;padding:9px 16px;color:#f2f4f7;border-radius:999px;font-weight:650;font-size:14px;white-space:nowrap}
:root[data-theme='dark'] .rm-home .rh-start{background:var(--rh-blue)}
:root[data-theme='dark'] .rm-home .rh-start:not(:disabled):hover{background:#57c7ff;box-shadow:0 5px 14px rgba(0,0,0,0.30)}
:root[data-theme='dark'] .rm-home .rh-details{background:rgba(9,12,16,0.13);box-shadow:inset 0 0 0 1px rgba(0,0,0,0.40)}
:root[data-theme='dark'] .rm-home .rh-details:hover{background:rgba(255,255,255,0.14)}
:root[data-theme='dark'] .rm-home .rh-random{grid-column:1;grid-row:2;display:flex;flex-direction:column;justify-content:space-between;gap:10px;padding:13px 15px}
:root[data-theme='dark'] .rm-home .rh-head, :root[data-theme='dark'] .rm-home .rh-heading, :root[data-theme='dark'] .rm-home .rh-random-row{display:flex;align-items:center;gap:8px}
:root[data-theme='dark'] .rm-home .rh-head{justify-content:space-between;min-height:28px}
:root[data-theme='dark'] .rm-home .rh-heading{font-size:18px;font-weight:700;white-space:nowrap}
:root[data-theme='dark'] .rm-home .rh-refresh{font-weight:600;font-size:13px;color:var(--rh-blue);gap:7px;padding:5px;border-radius:10px}
:root[data-theme='dark'] .rm-home .rh-refresh:hover, :root[data-theme='dark'] .rm-home .rh-info:hover, :root[data-theme='dark'] .rm-home .rh-event:hover{background:rgba(87,199,255,.12);color:var(--rh-blue)}
:root[data-theme='dark'] .rm-home .rh-game-link{justify-content:flex-start;flex:1;gap:15px;text-align:left;border-radius:12px;overflow:hidden}
:root[data-theme='dark'] .rm-home .rh-game-link:hover .rh-game-name{color:var(--rh-blue)}
:root[data-theme='dark'] .rm-home .rh-thumb{width:clamp(94px,11cqw,140px);height:84px;border-radius:15px}
:root[data-theme='dark'] .rm-home .rh-description, :root[data-theme='dark'] .rm-home .rh-event-text{min-width:0;display:grid;gap:5px;line-height:1.4}
:root[data-theme='dark'] .rm-home .rh-game-name, :root[data-theme='dark'] .rm-home .rh-event-name, :root[data-theme='dark'] .rm-home .rh-day{font-weight:700;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}
:root[data-theme='dark'] .rm-home .rh-game-name{font-size:18px}
:root[data-theme='dark'] .rm-home .rh-note{color:var(--rh-muted);font-size:13px}
:root[data-theme='dark'] .rm-home .rh-tags{display:flex;align-items:center;gap:5px;flex-wrap:wrap}
:root[data-theme='dark'] .rm-home .rh-tag{display:inline-block;color:#dce8f5;border:1px solid rgba(255,255,255,.10);border-radius:999px;padding:1px 8px;font-size:12px;white-space:nowrap}
:root[data-theme='dark'] .rm-home .rh-info{flex:none;width:40px;height:40px;border:1px solid var(--rh-line);border-radius:13px;color:rgba(236,240,246,.66)}
:root[data-theme='dark'] .rm-home .rh-activity{grid-column:2;grid-row:1/3;position:relative;display:flex;flex-direction:column;padding:16px;gap:12px;min-height:0}
:root[data-theme='dark'] .rm-home .rh-activity .rh-heading svg, :root[data-theme='dark'] .rm-home .rh-blank svg{color:var(--rh-blue)}
:root[data-theme='dark'] .rm-home .rh-timeline{flex:1 1 0;min-height:0;overflow:auto;scrollbar-width:thin}
:root[data-theme='dark'] .rm-home .rh-day{color:var(--rh-muted);margin:2px 0 8px;font-size:14px}
:root[data-theme='dark'] .rm-home .rh-event+.rh-day{margin-top:14px}
:root[data-theme='dark'] .rm-home .rh-event{display:flex;width:100%;gap:10px;justify-content:flex-start;text-align:left;padding:7px 5px;border-radius:12px;position:relative}
:root[data-theme='dark'] .rm-home .rh-event:focus-visible{outline-offset:-3px}
:root[data-theme='dark'] .rm-home .rh-event:before{content:'';position:absolute;background:rgba(255,255,255,.10);width:2px;left:13px;top:0;bottom:0}
:root[data-theme='dark'] .rm-home .rh-marker{flex:none;z-index:1;display:grid;place-items:center;width:18px;height:18px;border-radius:50%;background:#212329;border:1.6px solid currentColor;color:#63dc8a}
:root[data-theme='dark'] .rm-home .rh-event-thumb{width:48px;height:48px;border-radius:6px}
:root[data-theme='dark'] .rm-home .rh-event-text{gap:2px}
:root[data-theme='dark'] .rm-home .rh-event-name{font-size:14px}
:root[data-theme='dark'] .rm-home .rh-event-text .rh-note{font-size:12px}
:root[data-theme='dark'] .rm-home .rh-blank{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px 14px;gap:6px;margin-top:clamp(20px,6cqw,92px)}
:root[data-theme='dark'] .rm-home .rh-blank svg{margin-bottom:7px;opacity:.68}
:root[data-theme='dark'] .rm-home .rh-status{position:absolute;overflow:hidden;clip-path:inset(50%);width:1px;height:1px;white-space:nowrap}
@container rmHome (max-width:1000px){
:root[data-theme='dark'] .rm-home .rh-main{gap:12px}
:root[data-theme='dark'] .rm-home .rh-stats{margin-bottom:12px;min-height:80px;padding:14px 0}
:root[data-theme='dark'] .rm-home .rh-metric{padding:0 14px;gap:12px}
:root[data-theme='dark'] .rm-home .rh-number{font-size:20px}
:root[data-theme='dark'] .rm-home .rh-copy{padding-left:3%}
:root[data-theme='dark'] .rm-home .rh-start, :root[data-theme='dark'] .rm-home .rh-details{font-size:13px;padding:8px 11px;gap:5px}
:root[data-theme='dark'] .rm-home .rh-activity, :root[data-theme='dark'] .rm-home .rh-random{padding:12px}
:root[data-theme='dark'] .rm-home .rh-segment{padding:5px 7px}
:root[data-theme='dark'] .rm-home .rh-heading, :root[data-theme='dark'] .rm-home .rh-game-name{font-size:16px}
:root[data-theme='dark'] .rm-home .rh-game-link{gap:10px}
}
@container rmHome (max-width:940px){
:root[data-theme='dark'] .rm-home .rh-stats{grid-template-columns:repeat(2,1fr);row-gap:14px}
:root[data-theme='dark'] .rm-home .rh-metric:nth-child(3){border-left:none}
:root[data-theme='dark'] .rm-home .rh-metric .rh-segments{right:14px;top:0}
}
@container rmHome (max-width:760px){
:root[data-theme='dark'] .rm-home .rh-main{display:flex;flex-direction:column}
:root[data-theme='dark'] .rm-home .rh-hero{height:clamp(280px,66cqw,496px)}
:root[data-theme='dark'] .rm-home .rh-timeline{flex:auto;max-height:300px}
:root[data-theme='dark'] .rm-home .rh-blank{margin-top:0;padding:14px}
}
@container rmHome (max-width:460px){
:root[data-theme='dark'] .rm-home .rh-hero{height:280px}
:root[data-theme='dark'] .rm-home .rh-copy{width:57%;padding-left:14px}
:root[data-theme='dark'] .rm-home .rh-title{font-size:20px}
:root[data-theme='dark'] .rm-home .rh-actions{gap:7px}
:root[data-theme='dark'] .rm-home .rh-number{font-size:17px}
:root[data-theme='dark'] .rm-home .rh-label, :root[data-theme='dark'] .rm-home .rh-note, :root[data-theme='dark'] .rm-home .rh-summary, :root[data-theme='dark'] .rm-home .rh-last{font-size:12px}
:root[data-theme='dark'] .rm-home .rh-metric{gap:8px;padding:0 10px}
:root[data-theme='dark'] .rm-home .rh-metric .rh-segments{right:7px;top:-3px}
:root[data-theme='dark'] .rm-home .rh-metric .rh-segment{padding:3px 5px}
:root[data-theme='dark'] .rm-home .rh-random-row .rh-info, :root[data-theme='dark'] .rm-home .rh-tags{display:none}
:root[data-theme='dark'] .rm-home .rh-thumb{width:60px;height:48px;border-radius:9px}
:root[data-theme='dark'] .rm-home .rh-random-row .rh-start{font-size:12px;padding:7px 9px}
}
@container rmHome (max-width:340px){
:root[data-theme='dark'] .rm-home .rh-metric>svg, :root[data-theme='dark'] .rm-home .rh-thumb{display:none}
:root[data-theme='dark'] .rm-home .rh-portrait{display:none}
:root[data-theme='dark'] .rm-home .rh-copy{width:94%}
:root[data-theme='dark'] .rm-home .rh-metric .rh-segment{padding:3px}
:root[data-theme='dark'] .rm-home .rh-segment{padding:5px}
}
/* reinaLibraryCss */
:root[data-theme='dark'] .rm-library{--rm-lib-blue:#57c7ff;--rm-lib-line:rgba(255,255,255,.10);--rm-lib-quiet:rgba(236,240,246,.66);color:#f2f4f7;min-width:0;width:100%;container-type:inline-size}
:root[data-theme='dark'] .rm-library *, :root[data-theme='dark'] .rm-library *::before, :root[data-theme='dark'] .rm-library *::after{box-sizing:border-box}
:root[data-theme='dark'] .rm-library [hidden]{display:none!important}
:root[data-theme='dark'] .rm-library :is(button,input,select){margin:0;min-width:0;font:inherit;color:inherit;line-height:1.4;text-transform:none;letter-spacing:normal}
:root[data-theme='dark'] .rm-library button{display:inline-flex;align-items:center;justify-content:center;gap:7px;border:0;background:transparent;padding:0;border-radius:10px;cursor:pointer;box-shadow:none;user-select:none;white-space:nowrap;transition:background .14s,color .14s,box-shadow .15s,border-color .15s,transform .15s}
:root[data-theme='dark'] .rm-library button:not(:disabled):hover{background:rgba(87,199,255,.12);color:var(--rm-lib-blue)}
:root[data-theme='dark'] .rm-library button:disabled{cursor:default;opacity:.42}
:root[data-theme='dark'] .rm-library :is(button,select):focus-visible{outline:3px solid rgba(87,199,255,.35);outline-offset:2px}
:root[data-theme='dark'] .rm-library svg{width:19px;height:19px;flex:none;stroke:currentColor;stroke-width:1.85;fill:none;stroke-linecap:round;stroke-linejoin:round}
:root[data-theme='dark'] .rm-library .rm-lib-controls, :root[data-theme='dark'] .rm-library .rm-lib-search-row, :root[data-theme='dark'] .rm-library .rm-lib-segments, :root[data-theme='dark'] .rm-library .rm-lib-search, :root[data-theme='dark'] .rm-library .rm-lib-counts, :root[data-theme='dark'] .rm-library .rm-lib-pager, :root[data-theme='dark'] .rm-library .rm-lib-meta, :root[data-theme='dark'] .rm-library .rm-lib-crumb, :root[data-theme='dark'] .rm-library .rm-lib-tools{display:flex;align-items:center}
:root[data-theme='dark'] .rm-library .rm-lib-crumb{gap:9px;color:rgba(236,240,246,.66);font-size:14px}
:root[data-theme='dark'] .rm-library .rm-lib-crumb button{color:#f2f4f7;border-radius:4px}
:root[data-theme='dark'] .rm-library .rm-lib-heading{margin:4px 0 0;font-weight:550;font-size:30px;color:#f2f4f7;line-height:1.28}
:root[data-theme='dark'] .rm-library .rm-lib-tools{gap:12px;flex-wrap:wrap;font-size:14px}
:root[data-theme='dark'] .rm-library .rm-lib-controls{justify-content:space-between;gap:18px;flex-wrap:wrap;font-size:14px}
:root[data-theme='dark'] .rm-library .rm-lib-segments{background:#1b1d23;padding:4px;gap:3px;border-radius:14px;color:rgba(236,240,246,.66)}
:root[data-theme='dark'] .rm-library .rm-lib-segments button{padding:8px 13px;font-weight:500;min-height:36px}
:root[data-theme='dark'] .rm-library .rm-lib-segments button[aria-pressed="true"]{color:var(--rm-lib-blue);background:#212329;font-weight:600;box-shadow:0 1px 5px rgba(0,0,0,0.30)}
:root[data-theme='dark'] .rm-library .rm-lib-badge{font-size:12px;font-variant-numeric:tabular-nums;opacity:.86}
:root[data-theme='dark'] .rm-library .rm-lib-search-row{flex:1 1 300px;max-width:500px;min-width:0;gap:10px}
:root[data-theme='dark'] .rm-library .rm-lib-search, :root[data-theme='dark'] .rm-library .rm-lib-refresh{border:1px solid var(--rm-lib-line);background:#212329;height:44px;border-radius:13px;color:rgba(236,240,246,.66)}
:root[data-theme='dark'] .rm-library .rm-lib-search{flex:1;min-width:0;padding:0 9px 0 15px;gap:9px;border-radius:99px;border-color:rgba(255,255,255,.10)}
:root[data-theme='dark'] .rm-library .rm-lib-search:focus-within{border-color:rgba(87,199,255,.35);box-shadow:0 0 0 3px rgba(0,0,0,.35)}
:root[data-theme='dark'] .rm-library .rm-lib-search input{flex:1;height:100%;width:0;padding:0;background:transparent;color:#f2f4f7;border:0;box-shadow:none;outline:none}
:root[data-theme='dark'] .rm-library .rm-lib-search input::placeholder{color:rgba(236,240,246,.66);opacity:1}
:root[data-theme='dark'] .rm-library .rm-lib-search input::-webkit-search-cancel-button{-webkit-appearance:none}
:root[data-theme='dark'] .rm-library .rm-lib-search button{width:27px;height:27px;flex:none;border-radius:50%}
:root[data-theme='dark'] .rm-library .rm-lib-refresh{padding:0 14px;flex:none}
:root[data-theme='dark'] .rm-library .rm-lua-open{background:#57c7ff;border-color:rgba(87,199,255,.35);color:#05131c}
:root[data-theme='dark'] .rm-library .rm-lua-open:hover{background:rgba(87,199,255,.12);color:#05131c}
:root[data-theme='dark'] .rm-library .rmd-lua-receipt{font-size:13px;color:var(--rm-lib-quiet);text-align:right;margin-top:9px}
:root[data-theme='dark'] .rm-library .rmd-lua-receipt:empty{display:none}
:root[data-theme='dark'] .rm-library .rm-lib-counts{justify-content:space-between;flex-wrap:wrap;gap:10px;margin:16px 0;min-height:30px;font-size:13px;line-height:1.5;color:var(--rm-lib-quiet);font-variant-numeric:tabular-nums}
:root[data-theme='dark'] .rm-library .rm-lib-counts > span{margin-left:auto}
:root[data-theme='dark'] .rm-library .rm-lib-pager{gap:5px;font-size:13px;color:rgba(236,240,246,.66);font-variant-numeric:tabular-nums}
:root[data-theme='dark'] .rm-library .rm-lib-pager button{min-width:32px;height:32px;border-radius:9px;padding-inline:6px}
:root[data-theme='dark'] .rm-library .rm-lib-pager select, :root[data-theme='dark'] .rm-library .rm-lib-sort{border:1px solid var(--rm-lib-line);background:#1b1d23;border-radius:9px;padding:5px 6px;cursor:pointer}
:root[data-theme='dark'] .rm-library .rm-lib-sort{padding:7px;font-size:13px}
:root[data-theme='dark'] .rm-library .rm-lib-pager button[aria-current="page"]{background:rgba(87,199,255,.12);color:#57c7ff;font-weight:650}
:root[data-theme='dark'] .rm-library .rm-lib-foot{justify-content:center;padding:23px 0 10px}
:root[data-theme='dark'] .rm-library .rm-lib-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:17px 15px}
:root[data-theme='dark'] .rm-library .rm-lib-game{display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;gap:0;width:100%;min-width:0;height:auto;overflow:hidden;border:1px solid var(--rm-lib-line);border-radius:20px;background:#212329;text-align:left;box-shadow:0 2px 3px rgba(0,0,0,0.30)}
:root[data-theme='dark'] .rm-library .rm-lib-game:not(:disabled):hover{color:var(--rm-lib-blue);background:#212329;border-color:rgba(87,199,255,.35);box-shadow:0 6px 20px rgba(0,0,0,.35);transform:translateY(-2px)}
:root[data-theme='dark'] .rm-library .rm-lib-cover{position:relative;display:grid;width:100%;aspect-ratio:3/4;overflow:hidden;place-items:center;background:linear-gradient(135deg,#24323f,#1a232d);color:rgba(236,240,246,.66)}
:root[data-theme='dark'] .rm-library .rm-lib-game:nth-child(3n+2) .rm-lib-cover{background:linear-gradient(135deg,rgba(139,147,255,.16),rgba(139,147,255,.28));color:#b9b3e6}
:root[data-theme='dark'] .rm-library .rm-lib-game:nth-child(3n) .rm-lib-cover{background:linear-gradient(135deg,rgba(85,214,123,.12),rgba(255,255,255,.10));color:rgba(236,240,246,.66)}
:root[data-theme='dark'] .rm-library .rm-lib-cover > svg{width:32px;height:32px;stroke-width:1.5;opacity:.72}
:root[data-theme='dark'] .rm-library .rm-lib-cover > img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .22s,transform .25s;border-radius:0}
:root[data-theme='dark'] .rm-library .rm-lib-cover > img.rm-lib-ready{opacity:1}
:root[data-theme='dark'] .rm-library .rm-lib-game:hover img{transform:scale(1.025)}
:root[data-theme='dark'] .rm-library .rm-lib-title{display:block;margin:11px 12px;font-size:15px;line-height:1.5;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500;text-align:center}
:root[data-theme='dark'] .rm-library .rm-lib-meta{position:absolute;inset:auto 0 0;padding:30px 10px 9px;justify-content:space-between;font-size:11px;line-height:1.5;gap:4px;color:#f2f4f7;text-shadow:0 1px 2px rgba(0,0,0,0.47);font-variant-numeric:tabular-nums;background:linear-gradient(transparent,rgba(8,10,15,0.82));font-weight:550}
:root[data-theme='dark'] .rm-library .rm-lib-installed{color:rgba(85,214,123,.14);display:inline-flex;align-items:center;gap:4px}
:root[data-theme='dark'] .rm-library .rm-lib-installed::before{content:"";display:block;width:6px;height:6px;border-radius:50%;background:rgba(85,214,123,.16)}
:root[data-theme='dark'] .rm-library .rm-lib-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:280px;padding:44px 20px;border:1px solid var(--rm-lib-line);background:#212329;border-radius:18px;gap:10px;text-align:center;white-space:normal}
:root[data-theme='dark'] .rm-library .rm-lib-empty > svg{width:46px;height:46px;color:#57c7ff;margin-bottom:6px;stroke-width:1.35}
:root[data-theme='dark'] .rm-library .rm-lib-empty strong{font-size:17px;font-weight:620}
:root[data-theme='dark'] .rm-library .rm-lib-empty span{color:var(--rm-lib-quiet);font-size:14px;line-height:1.6;overflow-wrap:anywhere}
:root[data-theme='dark'] .rm-library .rm-lib-empty button{background:var(--rm-lib-blue);color:#05131c;padding:10px 17px;font-size:14px;margin-top:9px}
:root[data-theme='dark'] .rm-library .rm-lib-empty button:not(:disabled):hover{background:#57c7ff;color:#05131c}
@container (max-width: 1020px){
:root[data-theme='dark'] .rm-library .rm-lib-grid{grid-template-columns:repeat(5,minmax(0,1fr))}
}
@container (max-width: 850px){
:root[data-theme='dark'] .rm-library .rm-lib-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
}
@container (max-width: 760px){
:root[data-theme='dark'] .rm-library .rm-lib-controls{gap:12px}
:root[data-theme='dark'] .rm-library .rm-lib-search-row{max-width:none}
:root[data-theme='dark'] .rm-library .rm-lib-grid{gap:14px}
:root[data-theme='dark'] .rm-library .rm-lib-title{margin:10px 12px}
:root[data-theme='dark'] .rm-library .rm-lib-tools{width:100%;justify-content:space-between}
:root[data-theme='dark'] .rm-library .rm-lib-counts > span{margin-left:0}
}
@container (max-width: 670px){
:root[data-theme='dark'] .rm-library .rm-lib-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
}
@container (max-width: 505px){
:root[data-theme='dark'] .rm-library .rm-lib-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
:root[data-theme='dark'] .rm-library .rm-lib-search-row{flex-basis:100%}
:root[data-theme='dark'] .rm-library .rm-lib-tools{display:contents}
:root[data-theme='dark'] .rm-library .rm-lib-segments{width:100%;justify-content:space-around}
}
@container (max-width: 440px){
:root[data-theme='dark'] .rm-library .rm-lib-segments{justify-content:space-between;width:100%}
:root[data-theme='dark'] .rm-library .rm-lib-segments button{flex:1;gap:4px;padding:6px;font-size:13px}
:root[data-theme='dark'] .rm-library .rm-lib-refresh{width:44px;font-size:0;gap:0;padding:0}
:root[data-theme='dark'] .rm-library .rm-lib-counts{flex-wrap:wrap;column-gap:4px}
:root[data-theme='dark'] .rm-library .rm-lib-pager{gap:2px}
:root[data-theme='dark'] .rm-library .rm-lib-pager button{min-width:27px;padding-inline:3px}
:root[data-theme='dark'] .rm-library .rm-lib-grid{gap:12px}
:root[data-theme='dark'] .rm-library .rm-lib-meta{font-size:10px;padding-inline:7px;gap:3px}
:root[data-theme='dark'] .rm-library .rm-lib-title{margin-inline:10px;font-size:14px}
}
@container (max-width: 315px){
:root[data-theme='dark'] .rm-library .rm-lib-grid{grid-template-columns:1fr}
:root[data-theme='dark'] .rm-library .rm-lib-badge{display:none}
}
@media (prefers-reduced-motion: reduce){
:root[data-theme='dark'] .rm-library button, :root[data-theme='dark'] .rm-library .rm-lib-cover > img{transition:none;transform:none!important}
}
/* reinaDetailsCss */
:root[data-theme='dark'] .rm-details{container:rm-detail / inline-size;min-width:0;color:var(--rm-ink,#f2f4f7);font-size:14px;line-height:1.6;overflow-wrap:anywhere;--rd-blue:var(--rm-blue,#57c7ff);--rd-muted:var(--rm-muted,rgba(236,240,246,.66));--rd-line:var(--rm-line,rgba(255,255,255,.10))}
:root[data-theme='dark'] .rm-details *{box-sizing:border-box}
:root[data-theme='dark'] .rm-details [hidden]{display:none!important}
:root[data-theme='dark'] .rm-details :is(h2,dl,dd,dt,p){margin:0}
:root[data-theme='dark'] .rm-details svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;flex-shrink:0}
:root[data-theme='dark'] .rm-details .rmd-top, :root[data-theme='dark'] .rm-details .rmd-bar, :root[data-theme='dark'] .rm-details .rmd-actions, :root[data-theme='dark'] .rm-details .rmd-crumb, :root[data-theme='dark'] .rm-details .rmd-tags, :root[data-theme='dark'] .rm-details .rmd-tabs{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
:root[data-theme='dark'] .rm-details .rmd-top, :root[data-theme='dark'] .rm-details .rmd-bar{justify-content:space-between}
:root[data-theme='dark'] .rm-details .rmd-crumb{flex:1 1 225px;min-width:0;flex-wrap:nowrap;color:var(--rd-muted)}
:root[data-theme='dark'] .rm-details .rmd-slash{margin:0 2px;opacity:.65}
:root[data-theme='dark'] .rm-details .rmd-ellipsis{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
:root[data-theme='dark'] .rm-details .rmd-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:7px 11px;margin:0;border-radius:7px;border:0;background:transparent;cursor:pointer;white-space:nowrap;font:inherit;line-height:1.4;font-weight:550;color:var(--rd-blue);text-decoration:none;box-shadow:none;transition:background-color .15s ease}
:root[data-theme='dark'] .rm-details .rmd-btn:hover:not(:disabled){background:rgba(87,199,255,0.12)}
:root[data-theme='dark'] .rm-details .rmd-btn:disabled{cursor:default;opacity:.5}
:root[data-theme='dark'] .rm-details .rmd-btn:focus-visible, :root[data-theme='dark'] .rm-details .rmd-panel:focus-visible{outline:2px solid var(--rd-blue);outline-offset:2px}
:root[data-theme='dark'] .rm-details .rmd-back{padding-inline:0;color:inherit;font-weight:500}
:root[data-theme='dark'] .rm-details .rmd-back:hover{color:var(--rd-blue)}
:root[data-theme='dark'] .rm-details .rmd-primary{color:#05131c;background:var(--rd-blue);padding:9px 17px}
:root[data-theme='dark'] .rm-details .rmd-primary:hover:not(:disabled){background:rgba(87,199,255,.12)}
:root[data-theme='dark'] .rm-details .rmd-play svg, :root[data-theme='dark'] .rm-details .rmd-favorite[aria-pressed=true] svg{fill:currentColor}
:root[data-theme='dark'] .rm-details .rmd-primary svg{width:16px}
:root[data-theme='dark'] .rm-details .rmd-icon{padding:4px}
:root[data-theme='dark'] .rm-details .rmd-icon span{position:absolute;overflow:hidden;width:1px;height:1px;clip-path:inset(100%)}
:root[data-theme='dark'] .rm-details .rmd-icon svg{width:15px;height:15px}
:root[data-theme='dark'] .rm-details .rmd-title{margin:4px 0 20px;font-size:clamp(24px,3.1cqi,35px);line-height:1.25;font-weight:600;letter-spacing:-.02em}
:root[data-theme='dark'] .rm-details .rmd-summary{display:grid;grid-template-columns:clamp(150px,18%,216px) minmax(0,1fr);align-items:start;gap:clamp(20px,2.5cqi,34px);padding:3px 2px 0}
:root[data-theme='dark'] .rm-details .rmd-poster{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;aspect-ratio:2/3;background:linear-gradient(145deg,rgba(87,199,255,.12),#151a24);border-radius:10px;box-shadow:0 6px 15px rgba(0,0,0,0.30);overflow:hidden;color:#7cd3ff;font-size:13px}
:root[data-theme='dark'] .rm-details .rmd-poster>svg{width:31%;height:auto;stroke-width:1.25}
:root[data-theme='dark'] .rm-details .rmd-poster img{position:absolute;inset:0;width:100%;height:100%;display:block;object-fit:cover}
:root[data-theme='dark'] .rm-details .rmd-poster img:not([src]){display:none}
:root[data-theme='dark'] .rm-details .rmd-info{min-width:0}
:root[data-theme='dark'] .rm-details .rmd-facts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px 16px}
:root[data-theme='dark'] .rm-details .rmd-fact dt, :root[data-theme='dark'] .rm-details .rmd-tags strong{font-size:13px;line-height:1.6;font-weight:650}
:root[data-theme='dark'] .rm-details .rmd-fact dd{display:flex;align-items:center;gap:3px;min-height:26px;line-height:1.55;font-size:15px;font-variant-numeric:tabular-nums}
:root[data-theme='dark'] .rm-details .rmd-id, :root[data-theme='dark'] .rm-details .rmd-description, :root[data-theme='dark'] .rm-details .rmd-preview{user-select:text}
:root[data-theme='dark'] .rm-details .rmd-tags{margin-top:21px;gap:6px}
:root[data-theme='dark'] .rm-details .rmd-tags strong{flex-basis:100%}
:root[data-theme='dark'] .rm-details .rmd-tags span{padding:2px 10px;border:1px solid rgba(255,255,255,.10);border-radius:999px;font-size:13px;line-height:1.5}
:root[data-theme='dark'] .rm-details .rmd-notice, :root[data-theme='dark'] .rm-details .rmd-note{font-size:13px;color:var(--rd-muted);line-height:1.7;margin-top:12px}
:root[data-theme='dark'] .rm-details .rmd-bar{border-bottom:1px solid var(--rd-line);margin-top:25px;gap:0}
:root[data-theme='dark'] .rm-details .rmd-tabs{gap:0}
:root[data-theme='dark'] .rm-details .rmd-tab{padding:13px 20px;color:var(--rd-muted);border-radius:5px 5px 0 0;border-bottom:2px solid transparent;margin-bottom:-1px}
:root[data-theme='dark'] .rm-details .rmd-tab[aria-selected=true]{color:var(--rd-blue);border-bottom-color:currentColor}
:root[data-theme='dark'] .rm-details .rmd-favorite[aria-pressed=true] svg{color:#f0c14b}
:root[data-theme='dark'] .rm-details .rmd-panel{padding:20px 2px;min-width:0}
:root[data-theme='dark'] .rm-details .rmd-description{font-size:15px;line-height:1.9;white-space:pre-line}
:root[data-theme='dark'] .rm-details .rmd-lua-tool, :root[data-theme='dark'] .rm-details .rmd-lua-title{display:flex;align-items:center;gap:9px;flex-wrap:wrap;font-size:15px}
:root[data-theme='dark'] .rm-details .rmd-lua-title{margin:16px 0 10px;padding-top:16px;border-top:1px solid var(--rd-line)}
:root[data-theme='dark'] .rm-details .rmd-lua-title span, :root[data-theme='dark'] .rm-details .rmd-lua-receipt{font-size:13px;font-weight:500;color:var(--rd-muted);font-variant-numeric:tabular-nums}
:root[data-theme='dark'] .rm-details .rmd-lua-help{margin-top:5px}
:root[data-theme='dark'] .rm-details .rmd-lua-drop{display:block;width:100%;height:76px;border:1.5px dashed rgba(87,199,255,.35);border-radius:10px;background:#1c1e24;margin-bottom:13px}
:root[data-theme='dark'] .rm-details .rmd-lua-drop:hover, :root[data-theme='dark'] .rm-details .rmd-lua-drop.is-over{background:rgba(87,199,255,.12);border-color:rgba(87,199,255,.35)}
:root[data-theme='dark'] .rm-details .rmd-lua-status{overflow-wrap:anywhere}
:root[data-theme='dark'] .rm-shell :is(.rmd-lua-status,.rmd-lua-receipt)[data-state=error]{color:#ff8a94;font-weight:600}
:root[data-theme='dark'] .rm-shell :is(.rmd-lua-status,.rmd-lua-receipt)[data-state=ok]{color:#63dc8a}
:root[data-theme='dark'] .rm-details .rmd-preview{display:block;width:100%;height:clamp(165px,29vh,380px);padding:14px;margin-top:14px;resize:vertical;border:1px solid var(--rd-line);border-radius:8px;background:var(--rm-surface,#212329);color:inherit;font:13px/1.65 Consolas,monospace;tab-size:2;white-space:pre;overflow:auto}
@container rm-detail (max-width:780px){
:root[data-theme='dark'] .rm-details .rmd-facts{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
:root[data-theme='dark'] .rm-details .rmd-tab{padding:12px}
:root[data-theme='dark'] .rm-details .rmd-title{margin-top:10px}
}
@container rm-detail (max-width:540px){
:root[data-theme='dark'] .rm-details .rmd-crumb{flex-basis:100%}
:root[data-theme='dark'] .rm-details .rmd-top .rmd-actions{flex:1;justify-content:space-between}
:root[data-theme='dark'] .rm-details .rmd-top .rmd-link{padding-inline:0}
:root[data-theme='dark'] .rm-details .rmd-summary{grid-template-columns:105px minmax(0,1fr);gap:14px;padding:0}
:root[data-theme='dark'] .rm-details .rmd-fact dd{font-size:13px}
:root[data-theme='dark'] .rm-details .rmd-bar{margin-top:13px}
:root[data-theme='dark'] .rm-details .rmd-tabs{order:1;flex-basis:100%;justify-content:space-between}
:root[data-theme='dark'] .rm-details .rmd-tab{font-size:13px;padding:12px 5px}
:root[data-theme='dark'] .rm-details .rmd-favorite{margin-left:auto}
:root[data-theme='dark'] .rm-details .rmd-actions{gap:3px}
:root[data-theme='dark'] .rm-details .rmd-panel{padding-block:14px}
}
@container rm-detail (max-width:350px){
:root[data-theme='dark'] .rm-details .rmd-summary{grid-template-columns:1fr}
:root[data-theme='dark'] .rm-details .rmd-poster{width:110px}
:root[data-theme='dark'] .rm-details .rmd-tab{font-size:12px;padding-inline:2px}
}
/* reinaV32Css */
:root[data-theme='dark'] #content.content:has(> .page[data-route="${RM_PATH}"] .rm-shell){overflow:hidden;grid-template-rows:minmax(0,1fr);align-content:stretch}
:root[data-theme='dark'] #content .page[data-route="${RM_PATH}"]:has(.rm-shell){min-height:0;min-width:0}
:root[data-theme='dark'] #content .page[data-route="${RM_PATH}"] > .page-body:has(.rm-shell){flex:1;min-height:0}
:root[data-theme='dark'] #content .page[data-route="${RM_PATH}"] .rm-shell{min-height:0;height:calc(100vh - 48px);height:calc(100dvh - 48px);grid-template-rows:minmax(0,1fr)}
:root[data-theme='dark'] #content .page[data-route="${RM_PATH}"] .rm-rail{position:relative;top:auto;align-self:stretch;min-height:0;height:100%;overflow-y:auto;overscroll-behavior:contain}
:root[data-theme='dark'] #content .page[data-route="${RM_PATH}"] .rm-content{min-height:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;scrollbar-gutter:stable}
:root[data-theme='dark'] .rm-catalog-results{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:8px}
:root[data-theme='dark'] .rm-catalog .rm-catalog-item{display:grid;width:100%;grid-template-columns:minmax(0,1fr) auto auto;gap:12px;align-items:center;text-align:left;padding:13px}
:root[data-theme='dark'] .rm-catalog-name{white-space:normal;overflow-wrap:anywhere}
:root[data-theme='dark'] .rm-catalog-id{font-size:12px;color:rgba(236,240,246,.66)}
:root[data-theme='dark'] .rm-details .rmd-trainer{margin-top:22px;padding:17px 19px;border:1px solid rgba(255,255,255,.10);border-radius:15px;background:#212329}
:root[data-theme='dark'] .rm-details .rmd-trainer h3{margin:0;font-size:18px}
:root[data-theme='dark'] .rm-details .rmd-trainer-input{min-width:0;flex:1 1 220px;padding:8px 11px;border-radius:8px;border:1px solid rgba(255,255,255,.10);background:#1b1d23;color:#f2f4f7}
:root[data-theme='dark'] .rm-details .rmd-trainer form{margin-top:11px}
:root[data-theme='dark'] .rm-details .rmd-trainer-list{list-style:none;margin:10px 0 0;padding:0}
:root[data-theme='dark'] .rm-details .rmd-trainer-item{display:flex;gap:9px;align-items:center;justify-content:space-between;border-top:1px solid rgba(255,255,255,.10);padding:7px 0}
:root[data-theme='dark'] .rm-details .rmd-time-metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;padding:15px 0 22px}
:root[data-theme='dark'] .rm-details .rmd-time-cell{padding:10px 13px;border-left:2px solid rgba(87,199,255,.16);min-width:0}
:root[data-theme='dark'] .rm-details .rmd-time-cell span, :root[data-theme='dark'] .rm-details .rmd-time-cell strong{display:block;overflow-wrap:anywhere}
:root[data-theme='dark'] .rm-details .rmd-time-cell span{font-size:13px;color:rgba(236,240,246,.66)}
:root[data-theme='dark'] .rm-details .rmd-time-cell strong{font-size:21px;margin-top:4px}
:root[data-theme='dark'] .rm-library .rm-lib-category{max-width:195px}
:root[data-theme='dark'] .rm-library .rm-lib-chips{display:flex;align-self:center;gap:5px;max-width:100%;padding:0 9px 11px;margin-top:-3px}
:root[data-theme='dark'] .rm-library .rm-lib-chips>span{font-size:11px;padding:2px 7px;background:rgba(87,199,255,.12);color:#8fd2ff;border-radius:6px;overflow:hidden;text-overflow:ellipsis}
:root[data-theme='dark'] .rm-library .rm-lib-chips .rm-lib-progress{background:rgba(85,214,123,.14);color:#63dc8a}
:root[data-theme='dark'] .rm-details .rmd-organizer{margin-top:14px}
:root[data-theme='dark'] .rm-details .rmd-organizer summary{cursor:pointer;line-height:1.9;color:var(--rd-blue);font-size:13px}
:root[data-theme='dark'] .rm-details .rmd-genre-summary{margin-left:12px;color:rgba(236,240,246,.66)}
:root[data-theme='dark'] .rm-details .rmd-mark-form{display:flex;gap:10px;flex-wrap:wrap;align-items:end;padding:12px;margin-top:7px;background:#212329;border:1px solid rgba(255,255,255,.10);border-radius:12px}
:root[data-theme='dark'] .rm-details .rmd-mark-form label{display:grid;gap:5px;font-size:12px;min-width:0;max-width:100%;color:rgba(236,240,246,.66)}
:root[data-theme='dark'] .rm-details .rmd-mark-form label:first-child{flex:1 1 170px}
:root[data-theme='dark'] .rm-details .rmd-mark-form input, :root[data-theme='dark'] .rm-details .rmd-mark-form select{min-width:0;width:100%;padding:6px 7px;height:35px;border:1px solid rgba(255,255,255,.10);border-radius:8px;background:#1b1d23;color:rgba(236,240,246,.66);font-family:inherit;font-size:13px}
:root[data-theme='dark'] .rm-details .rmd-mark-form input:disabled{opacity:.55;background:#262a32}
:root[data-theme='dark'] .rmd-chart{--plot-color:#7cd3ff;min-width:0}
:root[data-theme='dark'] .rm-details .rmd-chart{margin-top:12px;padding:0}
:root[data-theme='dark'] .rmd-chart-head, :root[data-theme='dark'] .rmd-chart-tools, :root[data-theme='dark'] .rmd-chart-footer, :root[data-theme='dark'] .rm-dash-head, :root[data-theme='dark'] .rm-dash-tools, :root[data-theme='dark'] .rm-dash-dates, :root[data-theme='dark'] .rm-dash-hist-title{display:flex;align-items:center;flex-wrap:wrap;gap:10px}
:root[data-theme='dark'] .rmd-chart-head, :root[data-theme='dark'] .rmd-chart-footer, :root[data-theme='dark'] .rm-dash-head, :root[data-theme='dark'] .rm-dash-hist-title{justify-content:space-between}
:root[data-theme='dark'] .rm-details .rmd-chart-head{margin-bottom:24px}
:root[data-theme='dark'] .rm-details .rmd-chart-head h3, :root[data-theme='dark'] .rm-dash h3{font-size:20px;font-weight:680;line-height:1.4;margin:0;color:#f2f4f7}
:root[data-theme='dark'] .rmd-chart-tools{gap:8px;max-width:100%}
:root[data-theme='dark'] .rmd-segment{display:inline-flex;align-items:stretch;border:1px solid rgba(255,255,255,.10);border-radius:99px;overflow:hidden;background:transparent}
:root[data-theme='dark'] .rmd-segment button{display:inline-flex;align-items:center;justify-content:center;cursor:pointer;height:36px;min-width:30px;border:none;border-radius:0;box-shadow:none;padding:0 8px;margin:0;background:transparent;color:rgba(236,240,246,.66);font:600 13px/1 "Segoe UI","Microsoft YaHei UI",sans-serif}
:root[data-theme='dark'] .rmd-segment button+button{border-left:1px solid rgba(255,255,255,.10)}
:root[data-theme='dark'] .rmd-segment button:hover{background:rgba(87,199,255,.12);color:#8fd2ff}
:root[data-theme='dark'] .rmd-segment button:focus-visible{outline:2px solid rgba(87,199,255,.35);outline-offset:-3px}
:root[data-theme='dark'] .rmd-segment button[aria-pressed=true]{color:#f2f4f7;background:rgba(255,255,255,.10)}
:root[data-theme='dark'] .rmd-chart-modes button{padding:0 9px}
:root[data-theme='dark'] .rm-details .rmd-chart-modes svg{width:16px;height:16px}
:root[data-theme='dark'] .rmd-plot{position:relative;min-width:0;width:100%;height:clamp(212px,18cqi,336px);font-variant-numeric:tabular-nums;user-select:none}
:root[data-theme='dark'] .rmd-plot>svg, :root[data-theme='dark'] .rm-details .rmd-plot>svg{display:block;width:100%;height:100%;fill:none;stroke:none;stroke-width:1;stroke-linecap:butt;overflow:visible}
:root[data-theme='dark'] .rmd-plot text{font:12px "Segoe UI","Microsoft YaHei UI",sans-serif;fill:#f2f4f7;stroke:none}
:root[data-theme='dark'] .rmd-plot text.rmd-y-text{font-weight:600}
:root[data-theme='dark'] .rmd-grid-lines{stroke:rgba(255,255,255,.10);stroke-width:1}
:root[data-theme='dark'] .rmd-axes{stroke:rgba(255,255,255,.16);stroke-width:1.15}
:root[data-theme='dark'] .rmd-trend{fill:none;stroke:var(--plot-color);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
:root[data-theme='dark'] .rmd-point{fill:#f2f4f7;stroke:var(--plot-color);stroke-width:2}
:root[data-theme='dark'] .rmd-plot-tip{position:absolute;pointer-events:none;max-width:100%;padding:7px 10px;border-radius:8px;font-size:12px;color:#f2f4f7;background:#151a24;box-shadow:0 3px 10px rgba(0,0,0,0.30);z-index:2}
:root[data-theme='dark'] .rmd-plot-ruler{position:absolute;pointer-events:none;top:12px;bottom:31px;border-left:1px dashed rgba(87,199,255,.35)}
:root[data-theme='dark'] .rmd-chart-empty{position:absolute;inset:42% 0 auto 44px;text-align:center;font-size:13px;color:rgba(236,240,246,.66)}
:root[data-theme='dark'] .rmd-chart-footer{margin-top:10px;gap:4px 12px}
:root[data-theme='dark'] .rm-details .rmd-time-source{color:rgba(236,240,246,.66);font-size:12px}
:root[data-theme='dark'] .rm-details .rmd-chart-footer .rmd-btn{padding:4px 0;font-size:13px}
:root[data-theme='dark'] .rmd-series-list{overflow:auto;max-height:360px;border:1px solid rgba(255,255,255,.10);border-radius:12px;background:#212329}
:root[data-theme='dark'] .rmd-series-list table{width:100%;border-collapse:collapse;text-align:left;font-variant-numeric:tabular-nums}
:root[data-theme='dark'] .rmd-series-list :is(th,td){padding:9px 16px;border-bottom:1px solid rgba(255,255,255,.10)}
:root[data-theme='dark'] .rmd-series-list tr:last-child td{border-bottom:0}
:root[data-theme='dark'] .rmd-series-list :is(th,td):last-child{text-align:right}
:root[data-theme='dark'] .rmd-series-list th{position:sticky;top:0;background:rgba(87,199,255,.12);color:#dce8f5}
@container rm-detail (max-width:480px){
:root[data-theme='dark'] .rm-details .rmd-chart-head{margin-bottom:14px}
:root[data-theme='dark'] .rm-details .rmd-segment button{height:32px;padding:0 6px;font-size:12px}
:root[data-theme='dark'] .rm-details .rmd-time-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}
}
:root[data-theme='dark'] .rm-dash.rm-stats-panel{--dash-muted:rgba(236,240,246,.66);--dash-blue:#57c7ff;--dash-edge:rgba(255,255,255,.10);--dash-warm:#f0c14b;container:dashboard / inline-size;border:0;border-radius:0;padding:0;min-width:0;background:none;font-variant-numeric:tabular-nums}
:root[data-theme='dark'] .rm-dash .rm-dash-head h2{margin:0;font-size:25px}
:root[data-theme='dark'] .rm-dash .rmd-segment button{padding-inline:16px}
:root[data-theme='dark'] .rm-dash .rm-dash-dates input{padding:6px 8px;border:1px solid var(--dash-edge);border-radius:8px;color:#dce8f5;background:#1b1d23;font:inherit;min-width:0}
:root[data-theme='dark'] .rm-dash-caption{margin:9px 0 16px;color:var(--dash-muted);font-size:13px}
:root[data-theme='dark'] .rm-dash-cards{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px;margin-bottom:16px}
:root[data-theme='dark'] .rm-dash-metric, :root[data-theme='dark'] .rm-dash-block{min-width:0;background:#212329;border:1px solid var(--dash-edge);border-radius:19px;padding:16px}
:root[data-theme='dark'] .rm-dash-metric{display:flex;align-items:center;gap:11px;min-height:84px}
:root[data-theme='dark'] .rm-dash-icon{display:grid;place-items:center;flex:none;width:40px;height:40px;border-radius:50%;background:#262a32;color:var(--dash-blue)}
:root[data-theme='dark'] .rm-dash-icon svg{width:22px;height:22px;stroke:currentColor;fill:none;stroke-width:2;stroke-linejoin:round;stroke-linecap:round}
:root[data-theme='dark'] .rm-dash-metric>div>span{display:block;font-size:14px;color:var(--dash-muted)}
:root[data-theme='dark'] .rm-dash-metric strong{display:block;font-size:clamp(18px,1.5cqi,24px);color:#f2f4f7;line-height:1.35;overflow-wrap:anywhere;margin-top:3px}
:root[data-theme='dark'] .rm-dash-main{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:12px;margin-bottom:16px}
:root[data-theme='dark'] .rm-dash-block{padding:clamp(13px,1.3cqi,20px)}
:root[data-theme='dark'] .rm-dash-block h3{font-size:19px}
:root[data-theme='dark'] .rm-dash .rmd-chart{--plot-color:#7cd3ff;display:flex;flex-direction:column}
:root[data-theme='dark'] .rm-dash .rmd-plot{height:clamp(265px,26cqi,435px);flex:1 0 auto}
:root[data-theme='dark'] .rm-dash .rmd-plot text.rmd-y-text{font-weight:400}
:root[data-theme='dark'] .rm-dash-legend{display:flex;align-items:center;justify-content:center;gap:7px;font-size:12px;margin:12px 0}
:root[data-theme='dark'] .rm-dash-legend:before{content:"";background:var(--plot-color);width:17px;height:4px;border-radius:1px}
:root[data-theme='dark'] .rm-dash-entries{margin-top:11px;display:grid;gap:4px;max-height:clamp(305px,29cqi,475px);overflow:auto;scrollbar-width:thin}
:root[data-theme='dark'] .rm-dash-rank{display:grid;grid-template-columns:30px 38px minmax(0,1fr);padding:8px 6px;width:100%;gap:9px;align-items:center;color:#f2f4f7;border:0;border-radius:9px;background:none;box-shadow:none;text-align:left;font:inherit}
:root[data-theme='dark'] button.rm-dash-rank:hover{background:rgba(87,199,255,.12)}
:root[data-theme='dark'] .rm-dash-rank b{color:var(--dash-blue);text-align:center}
:root[data-theme='dark'] .rm-dash-cover{display:grid;place-items:center;width:38px;height:53px;overflow:hidden;border-radius:5px;background:rgba(87,199,255,.12);color:#8fd2ff;font-weight:600}
:root[data-theme='dark'] .rm-dash-cover img{width:100%;height:100%;object-fit:cover}
:root[data-theme='dark'] .rm-dash-rank-data{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:baseline;gap:7px 4px}
:root[data-theme='dark'] .rm-dash-rank-data strong{display:block;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px}
:root[data-theme='dark'] .rm-dash-rank-data span{color:var(--dash-muted);font-size:12px}
:root[data-theme='dark'] .rm-dash-track{height:6px;background:#262a32;grid-column:1/-1;border-radius:4px}
:root[data-theme='dark'] .rm-dash-track>div{height:100%;background:#57c7ff;border-radius:4px;min-width:2px}
:root[data-theme='dark'] .rm-dash-blank{color:var(--dash-muted);padding:34px 12px;text-align:center;line-height:1.8}
:root[data-theme='dark'] .rm-dash-hist-title{font-size:14px;color:var(--dash-muted);margin:18px 0 20px}
:root[data-theme='dark'] .rm-dash-hist-title:not(:first-child){margin-top:42px}
:root[data-theme='dark'] .rm-dash-hist{display:grid;position:relative;border-left:1px solid rgba(255,255,255,.16);border-bottom:1px solid rgba(255,255,255,.16);margin:0 16px 30px 62px;font-size:12px;color:rgba(236,240,246,.66)}
:root[data-theme='dark'] .rm-dash-hist:last-child{margin-bottom:24px}
:root[data-theme='dark'] .rm-dash-rule{position:absolute;pointer-events:none;color:rgba(236,240,246,.66)}
:root[data-theme='dark'] .rm-dash-rule span, :root[data-theme='dark'] .rm-dash-bar small{position:absolute;white-space:nowrap;font-size:12px;font-weight:400}
:root[data-theme='dark'] .rm-dash-hours{grid-template-columns:repeat(24,minmax(0,1fr));height:clamp(150px,11cqi,215px)}
:root[data-theme='dark'] .rm-dash-hours .rm-dash-rule{width:100%;border-top:1px solid rgba(255,255,255,.10)}
:root[data-theme='dark'] .rm-dash-hours .rm-dash-rule span{right:calc(100% + 8px);top:0;transform:translateY(-50%)}
:root[data-theme='dark'] .rm-dash-bar{position:relative;display:flex;align-items:flex-end;justify-content:center;outline-offset:1px}
:root[data-theme='dark'] .rm-dash-bar span{background:var(--dash-warm);display:block}
:root[data-theme='dark'] .rm-dash-bar:hover span, :root[data-theme='dark'] .rm-dash-bar:focus span{background:#f0c14b}
:root[data-theme='dark'] .rm-dash-hours .rm-dash-bar span{width:76%}
:root[data-theme='dark'] .rm-dash-hours small{top:calc(100% + 6px)}
:root[data-theme='dark'] .rm-dash-week{grid-template-rows:repeat(7,1fr);height:204px}
:root[data-theme='dark'] .rm-dash-week .rm-dash-rule{height:100%;border-left:1px solid rgba(255,255,255,.10)}
:root[data-theme='dark'] .rm-dash-week .rm-dash-rule span{top:calc(100% + 5px);transform:translateX(-50%)}
:root[data-theme='dark'] .rm-dash-week .rm-dash-bar{justify-content:start;align-items:center}
:root[data-theme='dark'] .rm-dash-week small{right:calc(100% + 10px)}
:root[data-theme='dark'] .rm-dash-week .rm-dash-bar span{height:70%}
:root[data-theme='dark'] .rm-dash .rm-dash-notes p{color:var(--dash-muted);font-size:12px;line-height:1.7}
@container dashboard (max-width:1160px){
:root[data-theme='dark'] .rm-dash-cards{grid-template-columns:repeat(3,minmax(0,1fr))}
:root[data-theme='dark'] .rm-dash-main{grid-template-columns:minmax(280px,1fr) minmax(0,1.8fr)}
}
@container dashboard (max-width:745px){
:root[data-theme='dark'] .rm-dash-main{grid-template-columns:minmax(0,1fr)}
:root[data-theme='dark'] .rm-dash-metric{padding:12px;gap:8px}
:root[data-theme='dark'] .rm-dash-icon{width:32px;height:32px}
:root[data-theme='dark'] .rm-dash-entries{max-height:248px}
:root[data-theme='dark'] .rm-dash-metric>div>span{font-size:13px}
}
@container dashboard (max-width:560px){
:root[data-theme='dark'] .rm-dash-cards{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
:root[data-theme='dark'] .rm-dash .rmd-segment button{padding-inline:9px}
:root[data-theme='dark'] .rm-dash-hours .rm-dash-bar:nth-last-child(odd) small{display:none}
:root[data-theme='dark'] .rm-dash-hist{margin-left:48px}
:root[data-theme='dark'] .rm-dash-bar small, :root[data-theme='dark'] .rm-dash-rule span{font-size:11px}
}
@container dashboard (max-width:340px){
:root[data-theme='dark'] .rm-dash-icon{display:none}
:root[data-theme='dark'] .rm-dash-metric{padding:9px}
}
@media(max-width:780px){
:root[data-theme='dark'] .rm-details .rmd-time-metrics{grid-template-columns:repeat(2,1fr)}
:root[data-theme='dark'] .rm-catalog .rm-catalog-item{grid-template-columns:minmax(0,1fr) auto}
:root[data-theme='dark'] .rm-catalog-item>span:last-child{display:none}
}
/* reinaV34Css */
:root[data-theme='dark'] .rm-details .rmd-trainer-item{display:grid;grid-template-columns:minmax(130px,24%) minmax(0,1fr);gap:16px;align-items:start;padding:15px 0}
:root[data-theme='dark'] .rm-details .rmd-trainer-card-art{overflow:hidden;border-radius:10px;background:rgba(87,199,255,.12);aspect-ratio:460/215}
:root[data-theme='dark'] .rm-details .rmd-trainer-card-art img{display:block;width:100%;height:100%;object-fit:cover}
:root[data-theme='dark'] .rm-details .rmd-trainer-card-copy{min-width:0}
:root[data-theme='dark'] .rm-details .rmd-trainer-card-copy>strong{display:block;font-size:18px;margin:4px 0;overflow-wrap:anywhere}
:root[data-theme='dark'] .rm-details .rmd-trainer-match{color:#57c7ff;background:rgba(87,199,255,.12);border-radius:100px;padding:3px 9px;font-size:11px}
:root[data-theme='dark'] .rm-details .rmd-trainer-version{display:flex;gap:8px;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(255,255,255,.10);padding:7px 0}
:root[data-theme='dark'] .rm-details .rmd-trainer-version>span{overflow-wrap:anywhere;min-width:0}
:root[data-theme='dark'] .rm-details .rmd-trainer-version small{display:block;color:rgba(236,240,246,.66)}
@media(max-width:750px){
:root[data-theme='dark'] .rm-details .rmd-trainer-item{grid-template-columns:1fr}
:root[data-theme='dark'] .rm-details .rmd-trainer-card-art{max-width:390px}
}
/* reinaV35Css */
:root[data-theme='dark'] .rm-trainer-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(180px,100%),1fr));gap:12px;margin:14px 0}
:root[data-theme='dark'] .rm-trainers .rm-trainer-game{display:grid;align-content:start;gap:5px;text-align:left;min-width:0;color:#dce8f5;background:#212329;border:1px solid rgba(255,255,255,.10);border-radius:12px;overflow:hidden;padding:0 0 10px}
:root[data-theme='dark'] .rm-trainers .rm-trainer-game:hover{background:#1c1e24;border-color:rgba(87,199,255,.35)}
:root[data-theme='dark'] .rm-trainer-game-art{aspect-ratio:460/215;background:rgba(87,199,255,.12);overflow:hidden}
:root[data-theme='dark'] .rm-trainer-game-art img{display:block;width:100%;height:100%;object-fit:cover}
:root[data-theme='dark'] .rm-trainer-game :where(strong,small,span){margin:0 11px;overflow-wrap:anywhere}
:root[data-theme='dark'] .rm-trainer-game span{color:#57c7ff;font-weight:700}
:root[data-theme='dark'] .rm-trainer-game small{color:rgba(236,240,246,.66)}
:root[data-theme='dark'] .rm-trainer-game[data-installed=true] small{color:#63dc8a}
/* reinaV37Css */
:root[data-theme='dark'] .rm-hub{margin-top:16px}
:root[data-theme='dark'] .rm-hub .rmd-note{margin:8px 0 0;font-size:13px;line-height:1.7;color:rgba(236,240,246,.66)}
:root[data-theme='dark'] .rm-hub .rm-hub-usage{color:#8fd2ff}
:root[data-theme='dark'] .rm-hub-flag{position:absolute;left:8px;top:8px;padding:2px 8px;border-radius:999px;background:rgba(255,252,242,.94);color:#f0c14b;font-size:11px;font-weight:650;white-space:nowrap}
:root[data-theme='dark'] .rm-hub select{min-height:37px;border:1px solid rgba(255,255,255,.10);border-radius:10px;background:#1b1d23;padding:6px 10px;color:#f2f4f7;font-weight:600}
:root[data-theme='dark'] .rm-hub-keybar{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:10px 0 0}
:root[data-theme='dark'] .rm-hub-keytext{flex:1 1 260px;min-width:0;font-size:13px;line-height:1.6;color:rgba(236,240,246,.66);overflow-wrap:anywhere}
:root[data-theme='dark'] .rm-hub-keybar .rm-control{min-height:33px;padding:5px 12px;font-size:13px;flex:none}
:root[data-theme='dark'] .rm-hub-key{display:grid;gap:2px}
:root[data-theme='dark'] .rm-hub-key .rm-form-line{margin:10px 0 0;flex-wrap:wrap}
:root[data-theme='dark'] .rm-hub-key .rm-form-line input{flex:1 1 300px}
:root[data-theme='dark'] .rm-hub-key .rmd-note{color:rgba(236,240,246,.66);margin-top:10px}
:root[data-theme='dark'] .rm-hub-key .rm-hub-keyhint{font-size:13px;color:rgba(236,240,246,.66)}
:root[data-theme='dark'] .rm-hub-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(235px,100%),1fr));gap:13px;margin-top:13px}
:root[data-theme='dark'] .rm-hub-card{display:flex;flex-direction:column;min-width:0;overflow:hidden;border:1px solid rgba(255,255,255,.10);border-radius:15px;background:#212329;box-shadow:0 2px 4px rgba(0,0,0,0.30)}
:root[data-theme='dark'] .rm-hub-art{position:relative;display:block;width:100%;aspect-ratio:460/215;overflow:hidden;background:linear-gradient(135deg,#24323f,#1a232d)}
:root[data-theme='dark'] .rm-hub-art img{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover}
:root[data-theme='dark'] .rm-hub-body{display:grid;gap:4px;padding:10px 12px 0;min-width:0}
:root[data-theme='dark'] .rm-hub-name{font-size:14px;line-height:1.45;font-weight:650;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
:root[data-theme='dark'] .rm-hub-meta{display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-width:0}
:root[data-theme='dark'] .rm-hub-badge{padding:1px 7px;border-radius:999px;background:#262a32;color:rgba(236,240,246,.66);font-size:11px;line-height:1.5;white-space:nowrap}
:root[data-theme='dark'] .rm-hub-badge[data-kind=hint]{background:rgba(87,199,255,.12);color:rgba(236,240,246,.66)}
:root[data-theme='dark'] .rm-hub-badge[data-kind=wait]{background:rgba(87,199,255,.12);color:#57c7ff}
:root[data-theme='dark'] .rm-hub-badge[data-kind=yes]{background:rgba(85,214,123,.14);color:#63dc8a;font-weight:650}
:root[data-theme='dark'] .rm-hub-badge[data-kind=no]{background:#262a32;color:rgba(236,240,246,.66)}
:root[data-theme='dark'] .rm-hub-badge[data-kind=err]{background:rgba(255,122,133,.14);color:#ff8a94}
:root[data-theme='dark'] .rm-hub-actions{display:flex;flex-wrap:wrap;gap:6px;padding:10px 12px 12px;margin-top:auto}
:root[data-theme='dark'] .rm-hub-actions .rm-control{min-height:32px;padding:5px 11px;font-size:13px}
:root[data-theme='dark'] .rm-details .rmd-hub-lua{margin-top:18px;padding:14px 16px;border:1px dashed rgba(255,255,255,.10);border-radius:14px;background:#1c1e24}
:root[data-theme='dark'] .rm-details .rmd-hub-lua h3{margin:0 0 7px;font-size:16px}
:root[data-theme='dark'] .rm-details .rmd-hub-lua select{min-height:33px;border:1px solid rgba(255,255,255,.10);border-radius:8px;background:#1b1d23;color:#f2f4f7;padding:4px 9px}
@media(max-width:720px){
:root[data-theme='dark'] .rm-hub-actions{justify-content:flex-start}
}
:root[data-theme='dark'] .rm-details .rmd-hub-lua.rmd-local-lua{border-style:solid;border-color:rgba(87,199,255,.35);background:#1c1e24}
:root[data-theme='dark'] .rm-depot-panel .rm-depot-detail{margin-top:4px;font-size:12.5px;line-height:1.6;color:rgba(236,240,246,.66);overflow-wrap:anywhere}
:root[data-theme='dark'] .rm-hub .rm-hub-source{min-width:118px}
:root[data-theme='dark'] .rm-probe{display:inline-grid;place-items:center;width:26px;height:26px;padding:0;border:0;border-radius:50%;background:rgba(8,12,20,0.55);color:rgba(242,244,247,0.78);cursor:pointer;z-index:4;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);transition:background .15s,color .15s,transform .15s}
:root[data-theme='dark'] .rm-probe svg{width:14px;height:14px;display:block}
:root[data-theme='dark'] .rm-probe:hover, :root[data-theme='dark'] .rm-probe:focus-visible{background:rgba(8,12,20,0.86);color:#f2f4f7;transform:scale(1.06);outline:none}
:root[data-theme='dark'] .rm-probe:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.35)}
:root[data-theme='dark'] .rm-probe[data-state=pending]{color:#f0c14b;animation:rm-probe-pulse 1.1s ease-in-out infinite}
:root[data-theme='dark'] .rm-probe[data-state=busy]{color:#7cd3ff;animation:rm-probe-pulse .7s linear infinite}
:root[data-theme='dark'] .rm-probe[data-state=yes]{color:#63dc8a;background:rgba(8,23,15,0.78)}
:root[data-theme='dark'] .rm-probe[data-state=no]{color:rgba(242,244,247,0.40)}
:root[data-theme='dark'] .rm-probe[data-state=error]{color:#ff8a94;background:rgba(29,10,14,0.75)}
:root[data-theme='dark'] .rm-lib-probe{position:absolute;top:7px;right:7px;width:24px;height:24px}
:root[data-theme='dark'] .rm-lib-game{position:relative}
:root[data-theme='dark'] .rm-trainer-probe{position:absolute;top:7px;right:7px;width:24px;height:24px}
:root[data-theme='dark'] .rm-trainers .rm-trainer-game{position:relative}
:root[data-theme='dark'] .rm-hub-trainer{position:absolute;top:8px;right:8px;width:30px;height:30px}
:root[data-theme='dark'] .rm-hub-trainer svg{width:16px;height:16px}
:root[data-theme='dark'] .game-cover .rm-host-probe{position:absolute;top:5px;right:31px;width:22px;height:22px;z-index:5;border:1px solid rgba(255,255,255,0.18);background:rgba(8,10,14,0.55);opacity:0;pointer-events:none;transform:scale(.9);transition:opacity .16s,transform .16s,background .16s,color .16s}
:root[data-theme='dark'] .game-cover .rm-host-probe svg{width:12px;height:12px}
:root[data-theme='dark'] .game-card:hover .game-cover .rm-host-probe, :root[data-theme='dark'] .game-card:focus-within .game-cover .rm-host-probe, :root[data-theme='dark'] .game-cover .rm-host-probe:focus-visible{opacity:1;pointer-events:auto;transform:none}
:root[data-theme='dark'] .game-cover .rm-host-probe[data-state=pending], :root[data-theme='dark'] .game-cover .rm-host-probe[data-state=busy], :root[data-theme='dark'] .game-cover .rm-host-probe[data-state=yes], :root[data-theme='dark'] .game-cover .rm-host-probe[data-state=no], :root[data-theme='dark'] .game-cover .rm-host-probe[data-state=error]{opacity:1;pointer-events:auto;transform:none}
@media (prefers-reduced-motion:reduce){
:root[data-theme='dark'] .rm-probe{animation:none!important}
}
/* reinaSavesCss */
:root[data-theme='dark'] .rm-saves{--sv-line:rgba(255,255,255,.10);--sv-blue:#57c7ff;--sv-quiet:rgba(236,240,246,.66);color:#f2f4f7;min-width:0;width:100%;container-type:inline-size}
:root[data-theme='dark'] .rm-saves>h2{margin:0 0 6px;font-size:23px}
:root[data-theme='dark'] .rm-sv-lead{margin:0 0 15px;color:var(--sv-quiet);line-height:1.75;max-width:80ch}
:root[data-theme='dark'] .rm-sv-tabs{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 16px}
:root[data-theme='dark'] .rm-sv-tab{border:1px solid var(--sv-line);background:#212329;color:#dce8f5;border-radius:999px;padding:7px 16px;font-weight:650;font-size:13.5px;min-height:34px}
:root[data-theme='dark'] .rm-sv-tab:hover{border-color:rgba(87,199,255,.35);color:#57c7ff}
:root[data-theme='dark'] .rm-sv-tab[aria-selected=true]{background:var(--sv-blue);border-color:var(--sv-blue);color:#05131c}
:root[data-theme='dark'] .rm-sv-tools{display:flex;flex-wrap:wrap;gap:9px;align-items:center;margin:0 0 13px}
:root[data-theme='dark'] .rm-sv-search{position:relative;flex:1 1 250px;min-width:0;display:flex;align-items:center}
:root[data-theme='dark'] .rm-sv-search>svg{position:absolute;left:11px;width:17px;height:17px;color:rgba(236,240,246,.45);pointer-events:none;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round}
:root[data-theme='dark'] .rm-sv-search input{width:100%;border:1px solid var(--sv-line);border-radius:10px;padding:9px 12px 9px 34px;background:#1b1d23;color:inherit;font:inherit}
:root[data-theme='dark'] .rm-sv-search input:focus{border-color:rgba(87,199,255,.35);outline:none}
:root[data-theme='dark'] .rm-sv-count{color:var(--sv-quiet);font-size:13px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
:root[data-theme='dark'] .rm-sv-spacer{flex:1 1 auto}
:root[data-theme='dark'] .rm-sv-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(146px,1fr));gap:16px 14px}
:root[data-theme='dark'] .rm-sv-card{display:flex;flex-direction:column;align-items:stretch;min-width:0;border:1px solid var(--sv-line);border-radius:14px;background:#212329;overflow:hidden;box-shadow:0 1px 2px rgba(0,0,0,0.30);transition:transform .18s,box-shadow .18s,border-color .18s}
:root[data-theme='dark'] .rm-sv-card:hover{border-color:rgba(87,199,255,.35);box-shadow:0 7px 18px rgba(0,0,0,.35);transform:translateY(-2px)}
:root[data-theme='dark'] .rm-sv-open{display:block;width:100%;border:0;background:none;padding:0;text-align:left;color:inherit;font:inherit}
:root[data-theme='dark'] .rm-sv-art{position:relative;display:grid;place-items:center;aspect-ratio:3/4;overflow:hidden;background:linear-gradient(135deg,#24323f,#1a232d)}
:root[data-theme='dark'] .rm-sv-art>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .24s}
:root[data-theme='dark'] .rm-sv-art>img.rm-sv-ready{opacity:1}
:root[data-theme='dark'] .rm-sv-art>img.rm-sv-wide{object-fit:contain;background:#24323f}
:root[data-theme='dark'] .rm-sv-art>svg{width:30px;height:30px;color:rgba(236,240,246,.66);opacity:.72;fill:none;stroke:currentColor;stroke-width:1.5}
:root[data-theme='dark'] .rm-sv-size{position:absolute;right:6px;bottom:6px;padding:2px 7px;border-radius:7px;background:rgba(8,10,17,0.72);color:#f2f4f7;font-size:11px;font-variant-numeric:tabular-nums}
:root[data-theme='dark'] .rm-sv-meta{display:grid;grid-template-columns:minmax(0,1fr);gap:3px;padding:9px 10px 10px;min-width:0}
:root[data-theme='dark'] .rm-sv-name{font-size:13.5px;font-weight:640;line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}
:root[data-theme='dark'] .rm-sv-sub{font-size:11.5px;color:var(--sv-quiet);font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
:root[data-theme='dark'] .rm-sv-chips{display:flex;flex-wrap:wrap;gap:4px}
:root[data-theme='dark'] .rm-sv-chip{padding:1px 6px;border-radius:6px;background:rgba(87,199,255,.12);border:1px solid rgba(87,199,255,.16);color:#8fd2ff;font-size:10.5px;line-height:1.6;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
:root[data-theme='dark'] .rm-sv-chip-root{background:#23272f;border-color:rgba(85,214,123,.30);color:#63dc8a}
:root[data-theme='dark'] .rm-sv-acts{display:flex;border-top:1px solid rgba(255,255,255,.10);margin-top:auto}
:root[data-theme='dark'] .rm-sv-acts button{flex:1;border:0;background:none;padding:7px 4px;font-size:12px;color:#dbe6f2;font-weight:600;font-family:inherit;cursor:pointer}
:root[data-theme='dark'] .rm-sv-acts button:hover{background:rgba(87,199,255,.12);color:#57c7ff}
:root[data-theme='dark'] .rm-sv-acts button+button{border-left:1px solid rgba(255,255,255,.10)}
:root[data-theme='dark'] .rm-sv-pager{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:7px;margin:16px 0 0;color:var(--sv-quiet);font-size:13px}
:root[data-theme='dark'] .rm-sv-pager button{min-height:32px;padding:4px 12px;font-size:13px}
:root[data-theme='dark'] .rm-sv-pager button:disabled{opacity:.45}
:root[data-theme='dark'] .rm-sv-panel{border:1px solid var(--sv-line);border-radius:14px;background:#212329;overflow:hidden}
:root[data-theme='dark'] .rm-sv-panel>.rm-sv-hint, :root[data-theme='dark'] .rm-sv-panel>.rm-sv-sub{padding:8px 14px;overflow-wrap:anywhere;user-select:text;white-space:normal}
:root[data-theme='dark'] .rm-sv-body>.rm-sv-hint{margin:0 0 12px}
:root[data-theme='dark'] .rm-sv-empty .rm-sv-line{justify-content:center}
:root[data-theme='dark'] .rm-sv-head{display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:12px 14px;background:#262a32;border-bottom:1px solid rgba(255,255,255,.10)}
:root[data-theme='dark'] .rm-sv-head>strong{font-size:15px;min-width:0;overflow-wrap:anywhere}
:root[data-theme='dark'] .rm-sv-head select{border:1px solid rgba(255,255,255,.10);border-radius:9px;padding:6px 9px;background:#1b1d23;color:#dbe6f2;font:inherit;font-size:13px;max-width:100%}
:root[data-theme='dark'] .rm-sv-crumbs{display:flex;flex-wrap:wrap;align-items:center;gap:2px;padding:9px 14px;border-bottom:1px solid rgba(255,255,255,.10);font-size:12.5px;color:rgba(236,240,246,.45)}
:root[data-theme='dark'] .rm-sv-crumb{border:0;background:none;padding:2px 5px;border-radius:6px;color:var(--sv-blue);max-width:250px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:inherit;cursor:pointer}
:root[data-theme='dark'] .rm-sv-crumb:hover{background:rgba(87,199,255,.12)}
:root[data-theme='dark'] .rm-sv-crumb[aria-current=true]{color:#f2f4f7;font-weight:650;pointer-events:none}
:root[data-theme='dark'] .rm-sv-row{display:grid;grid-template-columns:minmax(0,1fr) 160px 120px;gap:10px;align-items:center;padding:9px 14px;border-top:1px solid rgba(255,255,255,.10);font-size:13.5px}
:root[data-theme='dark'] .rm-sv-row.head{border-top:0;background:#1c1e24;color:rgba(236,240,246,.66);font-size:11.5px;font-weight:650}
:root[data-theme='dark'] .rm-sv-row>button{display:flex;align-items:center;gap:8px;min-width:0;border:0;background:none;padding:0;color:inherit;font:inherit;text-align:left;cursor:pointer}
:root[data-theme='dark'] .rm-sv-row>button:hover{color:var(--sv-blue)}
:root[data-theme='dark'] .rm-sv-row svg{width:16px;height:16px;flex:none;color:rgba(236,240,246,.45);fill:none;stroke:currentColor;stroke-width:1.7}
:root[data-theme='dark'] .rm-sv-row .rm-sv-col{text-align:right;color:var(--sv-quiet);font-variant-numeric:tabular-nums;font-size:12.5px;overflow-wrap:anywhere}
:root[data-theme='dark'] .rm-sv-row .rm-sv-file{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
:root[data-theme='dark'] .rm-sv-bk{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;align-items:center;padding:11px 14px;border-top:1px solid rgba(255,255,255,.10)}
:root[data-theme='dark'] .rm-sv-bk:first-child{border-top:0}
:root[data-theme='dark'] .rm-sv-bk-name{font-size:13.5px;font-weight:620;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
:root[data-theme='dark'] .rm-sv-bk-sub{display:flex;flex-wrap:wrap;gap:8px;font-size:11.5px;color:var(--sv-quiet);font-variant-numeric:tabular-nums;margin-top:2px}
:root[data-theme='dark'] .rm-sv-bk-acts{display:flex;flex-wrap:wrap;gap:6px}
:root[data-theme='dark'] .rm-sv-bk-acts button{min-height:30px;padding:4px 11px;font-size:12.5px}
:root[data-theme='dark'] .rm-details .rmd-saves{display:grid;gap:8px;margin:12px 0 0}
:root[data-theme='dark'] .rm-details .rmd-save-row{display:flex;flex-wrap:wrap;align-items:center;gap:10px;border:1px solid #2c313b;border-radius:12px;padding:10px 12px;background:#1c1e24}
:root[data-theme='dark'] .rm-details .rmd-save-row strong{font-size:14px;overflow-wrap:anywhere}
:root[data-theme='dark'] .rm-details .rmd-save-row>span{color:rgba(236,240,246,.66);font-size:12.5px;font-variant-numeric:tabular-nums;margin-right:auto}
:root[data-theme='dark'] .rm-sv-grid>.rm-sv-empty{grid-column:1/-1}
:root[data-theme='dark'] .rm-sv-empty{border:1px dashed rgba(255,255,255,.10);border-radius:14px;background:#1c1e24;padding:32px 20px;text-align:center;color:var(--sv-quiet);line-height:1.8}
:root[data-theme='dark'] .rm-sv-empty strong{display:block;color:#f2f4f7;font-size:15px;margin-bottom:4px}
:root[data-theme='dark'] .rm-sv-empty .rm-control{margin-top:12px}
:root[data-theme='dark'] .rm-sv-form{display:grid;gap:15px;padding:16px;border:1px solid var(--sv-line);border-radius:14px;background:#212329}
:root[data-theme='dark'] .rm-sv-field{display:grid;gap:5px;min-width:0}
:root[data-theme='dark'] .rm-sv-field label{font-size:12.5px;font-weight:650;color:#dbe6f2}
:root[data-theme='dark'] .rm-sv-field input{width:100%;border:1px solid rgba(255,255,255,.10);border-radius:9px;padding:8px 11px;background:#1b1d23;color:inherit;font:inherit}
:root[data-theme='dark'] .rm-sv-field small{color:var(--sv-quiet);font-size:11.5px;line-height:1.65;overflow-wrap:anywhere}
:root[data-theme='dark'] .rm-sv-hint{margin:0;color:var(--sv-quiet);font-size:12.5px;line-height:1.75}
:root[data-theme='dark'] .rm-sv-line{display:flex;flex-wrap:wrap;gap:9px;align-items:center}
:root[data-theme='dark'] .rm-sv-stat{display:flex;flex-wrap:wrap;gap:8px}
:root[data-theme='dark'] .rm-sv-stat>div{border:1px solid #2c313b;border-radius:11px;padding:9px 13px;min-width:104px}
:root[data-theme='dark'] .rm-sv-stat strong{display:block;font-size:16px;font-variant-numeric:tabular-nums}
:root[data-theme='dark'] .rm-sv-stat span{font-size:11.5px;color:var(--sv-quiet)}
@container (max-width:620px){
:root[data-theme='dark'] .rm-sv-row{grid-template-columns:minmax(0,1fr) minmax(84px,37%)}
:root[data-theme='dark'] .rm-sv-row .rm-sv-col.when{display:none}
}
@container (max-width:520px){
:root[data-theme='dark'] .rm-sv-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
:root[data-theme='dark'] .rm-sv-bk{grid-template-columns:minmax(0,1fr)}
}
@media (prefers-reduced-motion:reduce){
:root[data-theme='dark'] .rm-sv-card{transition:none;transform:none!important}
}
/* reinaLuaCss */
:root[data-theme='dark'] .rm-import h2{margin:0 0 8px}
:root[data-theme='dark'] .rm-imp-lead{margin:0 0 14px;color:rgba(236,240,246,.66);line-height:1.7}
:root[data-theme='dark'] .rm-imp-stage{border:1px solid rgba(255,255,255,.10);border-radius:14px;background:#1c1e24;padding:10px;margin:0 0 10px}
:root[data-theme='dark'] .rm-imp-drop{display:block;width:100%;height:132px;border:0;border-radius:10px;background:#212329}
:root[data-theme='dark'] .rm-imp-actions{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 10px}
:root[data-theme='dark'] .rm-imp-state{margin:9px 0 0;color:rgba(236,240,246,.66);font-size:12.5px;line-height:1.7}
:root[data-theme='dark'] .rm-imp-state[data-state=ok]{color:#63dc8a}
:root[data-theme='dark'] .rm-imp-state[data-state=error]{color:#ff8a94}
:root[data-theme='dark'] .rm-imp-meta{margin:8px 0 0;color:rgba(236,240,246,.45);font-size:12px;line-height:1.65;overflow-wrap:anywhere}
:root[data-theme='dark'] .rm-imp-card{margin:12px 0 0;padding:14px;border:1px solid rgba(255,255,255,.10);border-radius:12px;background:#212329}
:root[data-theme='dark'] .rm-imp-head{display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:8px}
:root[data-theme='dark'] .rm-imp-head strong{font-size:16px;line-height:1.4;overflow-wrap:anywhere}
:root[data-theme='dark'] .rm-imp-sub{display:block;margin-top:3px;color:rgba(236,240,246,.66);font-size:12.5px;font-variant-numeric:tabular-nums}
:root[data-theme='dark'] .rm-imp-badge{padding:3px 9px;border-radius:999px;background:rgba(87,199,255,.12);border:1px solid #223447;color:#8fd2ff;font-size:12px;font-weight:650;white-space:nowrap}
:root[data-theme='dark'] .rm-imp-badge.rm-ok{background:rgba(85,214,123,.14);border-color:rgba(85,214,123,.30);color:#63dc8a}
:root[data-theme='dark'] .rm-imp-badge.rm-warn{background:rgba(240,193,75,.14);border-color:rgba(240,193,75,.30);color:#f0c14b}
:root[data-theme='dark'] .rm-imp-effect{margin:12px 0 0;padding:10px 12px;border-radius:10px;background:rgba(87,199,255,.12);border:1px solid #223447;color:#8fd2ff;font-size:13px;line-height:1.7}
:root[data-theme='dark'] .rm-imp-effect strong{display:block;margin:0 0 2px;font-size:14px}
:root[data-theme='dark'] .rm-imp-effect span{display:block;color:rgba(236,240,246,.66);font-size:12.5px}
:root[data-theme='dark'] .rm-imp-warn{margin:9px 0 0;padding:7px 10px;border-radius:9px;background:rgba(240,193,75,.12);border:1px solid rgba(240,193,75,.30);color:#f0c14b;font-size:12.5px;line-height:1.65}
:root[data-theme='dark'] .rm-imp-btns{display:flex;flex-wrap:wrap;gap:8px;margin:11px 0 0}
:root[data-theme='dark'] .rm-imp-btns button{min-height:34px;padding:6px 14px;font-size:13px}
:root[data-theme='dark'] .rm-o-box{margin:22px 0 0;padding:14px;border:1px solid rgba(255,255,255,.10);border-radius:12px;background:#1c1e24}
:root[data-theme='dark'] .rm-o-box h3{margin:0 0 6px;font-size:15px}
:root[data-theme='dark'] .rm-o-lead{margin:0 0 6px;color:rgba(236,240,246,.66);font-size:12.5px;line-height:1.7}
:root[data-theme='dark'] .rm-o-list{margin:12px 0 0;max-height:320px;overflow:auto;border:1px solid rgba(255,255,255,.10);border-radius:10px;background:#212329}
:root[data-theme='dark'] .rm-o-row{display:flex;gap:10px;align-items:baseline;width:100%;padding:7px 10px;border:0;border-bottom:1px solid rgba(255,255,255,.10);background:none;text-align:left;font:inherit;color:rgba(236,240,246,.66);cursor:pointer}
:root[data-theme='dark'] .rm-o-row:hover{background:#1c1e24}
:root[data-theme='dark'] .rm-o-row[aria-current=true]{background:rgba(87,199,255,.12)}
:root[data-theme='dark'] .rm-o-id{font-variant-numeric:tabular-nums;font-weight:650;min-width:78px}
:root[data-theme='dark'] .rm-o-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:rgba(236,240,246,.66);font-size:12.5px}
:root[data-theme='dark'] .rm-o-tag{white-space:nowrap;color:rgba(236,240,246,.45);font-size:12px}
:root[data-theme='dark'] .rm-o-bad{color:#ff8a94}
:root[data-theme='dark'] .rm-o-text{margin:10px 0 0;padding:10px;border:1px solid rgba(255,255,255,.10);border-radius:10px;background:#151a24;color:rgba(236,240,246,.66);font:12px/1.6 ui-monospace,Consolas,monospace;white-space:pre-wrap;word-break:break-all;max-height:260px;overflow:auto}
@media(max-width:520px){
:root[data-theme='dark'] .rm-imp-drop{height:112px}
:root[data-theme='dark'] .rm-imp-btns button{flex:1 1 auto}
}
/* reinaCollectionsCss */
:root[data-theme='dark'] .rm-library .rm-lib-colbar{position:sticky;top:0;z-index:7;display:flex;align-items:flex-start;gap:9px;margin:0 -6px 2px;padding:9px 6px 10px;background:linear-gradient(#17181d 84%,rgba(245,248,251,0));border-bottom:1px solid rgba(255,255,255,.10)}
:root[data-theme='dark'] .rm-library .rm-lib-coltitle{flex:none;padding-top:6px;font-size:12px;font-weight:650;color:rgba(236,240,246,.66);letter-spacing:.04em}
:root[data-theme='dark'] .rm-library .rm-lib-colchips{display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-width:0}
:root[data-theme='dark'] .rm-library .rm-lib-colchip{display:inline-flex;align-items:center;gap:5px;min-height:30px;padding:4px 11px;border:1px solid rgba(255,255,255,.10);border-radius:999px;background:rgba(87,199,255,.12);color:#8fd2ff;font-size:12.5px;font-weight:600;line-height:1.35;white-space:nowrap}
:root[data-theme='dark'] .rm-library .rm-lib-colchip:hover{background:rgba(87,199,255,.12);border-color:rgba(87,199,255,.35);color:#57c7ff}
:root[data-theme='dark'] .rm-library .rm-lib-colchip[aria-pressed="true"]{background:#57c7ff;border-color:rgba(87,199,255,.35);color:#05131c;box-shadow:0 2px 7px rgba(0,0,0,.35)}
:root[data-theme='dark'] .rm-library .rm-lib-colcount{font-size:11px;font-weight:500;opacity:.78;font-variant-numeric:tabular-nums}
:root[data-theme='dark'] .rm-library .rm-lib-colplusglyph{font-size:14px;font-weight:600;line-height:1}
:root[data-theme='dark'] .rm-library .rm-lib-colaction{border-style:dashed;background:#212329;color:rgba(236,240,246,.66)}
:root[data-theme='dark'] .rm-library .rm-lib-colaction:hover{background:rgba(87,199,255,.12);color:#57c7ff}
@media (max-width:640px){
:root[data-theme='dark'] .rm-library .rm-lib-coltitle{display:none}
:root[data-theme='dark'] .rm-library .rm-lib-colbar{padding-top:8px}
}
:root[data-theme='dark'] .rm-details .rmd-collections{margin-top:18px;min-width:0}
:root[data-theme='dark'] .rm-details .rmd-col-head{display:flex;align-items:center;flex-wrap:wrap;gap:8px 12px;margin-bottom:7px}
:root[data-theme='dark'] .rm-details .rmd-col-head strong{font-size:13px;font-weight:650;line-height:1.6}
:root[data-theme='dark'] .rm-details .rmd-col-add{border:1px dashed rgba(87,199,255,.35);border-radius:999px;padding:3px 11px;font-size:12.5px;background:#1c1e24;color:#57c7ff}
:root[data-theme='dark'] .rm-details .rmd-col-add:hover{background:rgba(87,199,255,.12)}
:root[data-theme='dark'] .rm-details .rmd-col-chips{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
:root[data-theme='dark'] .rm-details .rmd-col-chip{border:1px solid rgba(87,199,255,.35);background:rgba(87,199,255,.12);color:#8fd2ff;border-radius:7px;padding:4px 11px;font-size:13px;font-weight:600;line-height:1.45;cursor:pointer;transition:background .14s,color .14s,border-color .14s}
:root[data-theme='dark'] .rm-details .rmd-col-chip:hover{background:#57c7ff;border-color:rgba(87,199,255,.35);color:#05131c}
:root[data-theme='dark'] .rm-details .rmd-col-chip.rmd-col-all{border-style:dashed;background:#212329;color:rgba(236,240,246,.66);font-weight:500}
:root[data-theme='dark'] .rm-details .rmd-col-chip.rmd-col-all:hover{background:rgba(87,199,255,.12);color:#57c7ff;border-color:rgba(87,199,255,.35)}
:root[data-theme='dark'] .rm-details .rmd-col-empty{font-size:13px;color:rgba(236,240,246,.66)}
:root[data-theme='dark'] .rm-details .rmd-steam-tags{margin-top:15px;min-width:0}
:root[data-theme='dark'] .rm-details .rmd-steam-label{display:block;font-size:12.5px;color:rgba(236,240,246,.66);margin-bottom:7px}
:root[data-theme='dark'] .rm-details .rmd-steam-chips{display:flex;flex-wrap:wrap;gap:6px}
:root[data-theme='dark'] .rm-details .rmd-steam-chip{border:1px solid rgba(255,255,255,.10);background:#262a32;color:rgba(236,240,246,.66);border-radius:5px;padding:4px 11px;font-size:13px;line-height:1.45;cursor:pointer;transition:background .14s,color .14s,border-color .14s}
:root[data-theme='dark'] .rm-details .rmd-steam-chip:hover{background:rgba(87,199,255,.12);border-color:rgba(87,199,255,.35);color:#57c7ff}
:root[data-theme='dark'] .rm-details .rmd-steam-chip[aria-pressed="true"]{background:rgba(87,199,255,.12);border-color:rgba(87,199,255,.35);color:#57c7ff;font-weight:650}
:root[data-theme='dark'] .rm-details .rmd-steam-chip[aria-pressed="true"]:before{content:"✓ ";font-size:11px}
:root[data-theme='dark'] .rm-details .rmd-steam-plus{min-width:34px;font-size:16px;font-weight:600;padding:2px 10px;line-height:1.25}
:root[data-theme='dark'] .rm-hub [hidden], :root[data-theme='dark'] .rm-depot-panel [hidden]{display:none!important}
:root[data-theme='dark'] .rm-hub .rm-hub-scopehint{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;color:rgba(236,240,246,.66)}
:root[data-theme='dark'] .rm-hub .rm-hub-scopelink{min-height:28px;padding:2px 9px;font-size:12px;border-radius:8px}
:root[data-theme='dark'] .rm-hub .rm-hub-owned{padding:1px 7px;border-radius:999px;background:rgba(87,199,255,.12);color:#8fd2ff;font-size:11px;line-height:1.5;font-weight:600;white-space:nowrap}
:root[data-theme='dark'] .rm-hub .rm-hub-installed{padding:1px 7px;border-radius:999px;background:rgba(85,214,123,.14);color:#63dc8a;font-size:11px;line-height:1.5;white-space:nowrap}
:root[data-theme='dark'] .rm-hub .rm-hub-playtime{padding:1px 7px;border-radius:999px;background:rgba(87,199,255,.12);color:rgba(236,240,246,.66);font-size:11px;line-height:1.5;white-space:nowrap}
:root[data-theme='dark'] .rm-hub .rm-hub-cols{display:flex;flex-wrap:wrap;gap:4px;min-width:0}
:root[data-theme='dark'] .rm-hub .rm-hub-colchip{padding:1px 7px;border-radius:5px;background:#1c1e24;color:#8fd2ff;font-size:11px;line-height:1.55;font-weight:600;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
:root[data-theme='dark'] .rm-col-backdrop{position:fixed;inset:0;z-index:10050;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(8,11,19,0.46);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);font:14px/1.5 "Segoe UI","Microsoft YaHei UI",sans-serif;color:#f2f4f7;box-sizing:border-box}
:root[data-theme='dark'] .rm-col-backdrop *{box-sizing:border-box}
:root[data-theme='dark'] .rm-col-dialog{display:flex;flex-direction:column;width:min(580px,100%);max-height:min(86vh,780px);overflow:hidden;border:1px solid rgba(255,255,255,.10);border-radius:19px;background:#212329;box-shadow:0 24px 70px rgba(0,0,0,0.32);outline:none}
:root[data-theme='dark'] .rm-col-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:15px 18px 12px;border-bottom:1px solid rgba(255,255,255,.10);background:#1c1e24}
:root[data-theme='dark'] .rm-col-head h3{margin:0;font-size:17px;font-weight:680;line-height:1.45;color:rgba(236,240,246,.66);overflow-wrap:anywhere}
:root[data-theme='dark'] .rm-col-x{flex:none;width:32px;height:32px;border:0;border-radius:50%;background:rgba(87,199,255,.12);color:rgba(236,240,246,.66);font-size:20px;line-height:1;cursor:pointer}
:root[data-theme='dark'] .rm-col-x:hover{background:rgba(87,199,255,.12);color:#57c7ff}
:root[data-theme='dark'] .rm-col-body{display:flex;flex-direction:column;gap:11px;padding:14px 18px 16px;overflow:auto;min-height:0}
:root[data-theme='dark'] .rm-col-hint{margin:0;color:rgba(236,240,246,.66);font-size:12.5px;line-height:1.65;overflow-wrap:anywhere}
:root[data-theme='dark'] .rm-col-pick-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(170px,100%),1fr));gap:7px;max-height:min(38vh,320px);overflow:auto;padding:2px}
:root[data-theme='dark'] .rm-col-option{display:flex;align-items:center;gap:8px;min-width:0;padding:8px 10px;border:1px solid rgba(255,255,255,.10);border-radius:10px;background:#1c1e24;cursor:pointer}
:root[data-theme='dark'] .rm-col-option:hover{border-color:rgba(87,199,255,.35);background:#1c1e24}
:root[data-theme='dark'] .rm-col-option input{flex:none;width:16px;height:16px;accent-color:#57c7ff;margin:0}
:root[data-theme='dark'] .rm-col-option span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600;color:rgba(236,240,246,.66)}
:root[data-theme='dark'] .rm-col-option small{flex:none;color:rgba(236,240,246,.66);font-size:11px}
:root[data-theme='dark'] .rm-col-option.rm-col-new{border-style:dashed;border-color:rgba(87,199,255,.35);background:#1c1e24}
:root[data-theme='dark'] .rm-col-create{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
:root[data-theme='dark'] .rm-col-create input, :root[data-theme='dark'] .rm-col-tools input, :root[data-theme='dark'] .rm-col-manage-row input{flex:1 1 210px;min-width:0;height:36px;padding:6px 10px;border:1px solid rgba(255,255,255,.10);border-radius:9px;background:#1b1d23;color:rgba(236,240,246,.66);font:inherit;font-size:13px}
:root[data-theme='dark'] .rm-col-create input:focus, :root[data-theme='dark'] .rm-col-tools input:focus, :root[data-theme='dark'] .rm-col-manage-row input:focus{outline:2px solid rgba(87,199,255,.35);outline-offset:1px;border-color:rgba(87,199,255,.35)}
:root[data-theme='dark'] .rm-col-btn{display:inline-flex;align-items:center;justify-content:center;min-height:34px;padding:6px 12px;border:1px solid rgba(255,255,255,.10);border-radius:9px;background:#212329;color:rgba(236,240,246,.66);font:inherit;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap}
:root[data-theme='dark'] .rm-col-btn:hover:not(:disabled){background:rgba(87,199,255,.12);border-color:rgba(87,199,255,.35);color:#57c7ff}
:root[data-theme='dark'] .rm-col-btn:disabled{opacity:.55;cursor:default}
:root[data-theme='dark'] .rm-col-btn.rm-col-primary{background:#57c7ff;border-color:rgba(87,199,255,.35);color:#05131c}
:root[data-theme='dark'] .rm-col-btn.rm-col-primary:hover:not(:disabled){background:rgba(87,199,255,.12);border-color:rgba(87,199,255,.35);color:#05131c}
:root[data-theme='dark'] .rm-col-btn.rm-col-danger{color:#ff8a94;border-color:rgba(255,122,133,.35)}
:root[data-theme='dark'] .rm-col-btn.rm-col-danger:hover:not(:disabled){background:rgba(255,122,133,.14);border-color:rgba(255,122,133,.35);color:#ff8a94}
:root[data-theme='dark'] .rm-col-foot{display:flex;justify-content:flex-end;gap:8px;padding-top:4px}
:root[data-theme='dark'] .rm-col-empty{margin:0;padding:16px 10px;text-align:center;color:rgba(236,240,246,.66);font-size:13px}
:root[data-theme='dark'] .rm-col-import{display:flex;flex-wrap:wrap;align-items:center;gap:7px 10px;padding:9px 11px;border:1px dashed rgba(255,255,255,.10);border-radius:11px;background:#1c1e24}
:root[data-theme='dark'] .rm-col-import .rm-col-hint{flex:1 1 220px}
:root[data-theme='dark'] .rm-col-manage-list{display:flex;flex-direction:column;gap:6px;max-height:min(40vh,360px);overflow:auto;padding-right:2px}
:root[data-theme='dark'] .rm-col-manage-row{display:flex;flex-wrap:wrap;align-items:center;gap:7px;padding:8px 9px;border:1px solid rgba(255,255,255,.10);border-radius:11px;background:#1c1e24}
:root[data-theme='dark'] .rm-col-manage-row input{flex:1 1 130px;height:33px;font-weight:600}
:root[data-theme='dark'] .rm-col-count{flex:none;min-width:44px;text-align:right;color:rgba(236,240,246,.66);font-size:12px;font-variant-numeric:tabular-nums}
:root[data-theme='dark'] .rm-col-row-actions{display:flex;gap:5px;flex:none;flex-wrap:wrap}
:root[data-theme='dark'] .rm-col-row-actions .rm-col-btn{min-height:31px;padding:4px 9px;font-size:12px}
:root[data-theme='dark'] .rm-col-tools{display:flex;flex-wrap:wrap;gap:7px;align-items:center}
:root[data-theme='dark'] .rm-col-games{display:flex;flex-direction:column;gap:4px;max-height:min(36vh,320px);overflow:auto;padding:2px;border:1px solid rgba(255,255,255,.10);border-radius:11px;background:#1c1e24}
:root[data-theme='dark'] .rm-col-game{display:flex;align-items:center;gap:8px;min-width:0;padding:6px 9px;border-radius:8px;cursor:pointer}
:root[data-theme='dark'] .rm-col-game:hover{background:rgba(87,199,255,.12)}
:root[data-theme='dark'] .rm-col-game input{flex:none;width:15px;height:15px;accent-color:#57c7ff;margin:0}
:root[data-theme='dark'] .rm-col-game span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:rgba(236,240,246,.66);font-size:13px}
:root[data-theme='dark'] .rm-col-game small{flex:none;color:rgba(236,240,246,.66);font-size:11px}
:root[data-theme='dark'] .rm-steam-key{margin-top:14px}
@media (max-width:560px){
:root[data-theme='dark'] .rm-col-backdrop{padding:10px}
:root[data-theme='dark'] .rm-col-dialog{max-height:92vh;border-radius:16px}
:root[data-theme='dark'] .rm-col-head{padding:12px 14px 10px}
:root[data-theme='dark'] .rm-col-body{padding:12px 14px 14px}
:root[data-theme='dark'] .rm-col-row-actions{width:100%;justify-content:flex-end}
}
/* rmPlatformCSS */
:root[data-theme='dark'] .rmp-row.rmp-row:not(.rmp-native):not(.rmp-hero){--rmp-bg:rgba(87,199,255,.12);--rmp-fg:#7cd3ff;--rmp-line:rgba(255,255,255,.10);--rmp-muted:rgba(236,240,246,.66);display:flex;flex-wrap:wrap;align-items:center;align-content:center;justify-content:flex-start;box-sizing:border-box;width:100%;min-width:0;gap:5px;margin:0;margin-top:auto;padding:10px 11px;border-top:1px solid var(--rmp-line);text-align:left;text-shadow:none;color:var(--rmp-muted);font:500 12px/1.4 "Segoe UI","Microsoft YaHei UI",sans-serif;container-type:inline-size;container-name:rmp;letter-spacing:0;white-space:normal}
:root[data-theme='dark'] .rmp-row.rmp-row[hidden]{display:none}
:root[data-theme='dark'] .rmp-row.rmp-row>.rmp-tag{display:inline-flex;align-items:center;flex:0 0 auto;gap:5px;padding:5px 8px;margin:0;border:0;border-radius:5px;box-sizing:border-box;white-space:nowrap;color:var(--rmp-fg);background:var(--rmp-bg);font:600 12px/1.35 "Segoe UI","Microsoft YaHei UI",sans-serif}
:root[data-theme='dark'] .rmp-row.rmp-row>.rmp-tag>svg{display:block;flex:none;width:14px;height:14px;fill:currentColor;stroke:none;margin:0;overflow:visible;opacity:1;transform:none;filter:none}
:root[data-theme='dark'] .rmp-row.rmp-row>.rmp-tag>svg>path{stroke:none;fill:currentColor}
:root[data-theme='dark'] .rmp-row .rmp-windows svg{color:#57c7ff}
:root[data-theme='dark'] .rmp-row .rmp-mac svg{color:#dce8f5}
:root[data-theme='dark'] .rmp-row .rmp-linux svg{color:#57c7ff}
:root[data-theme='dark'] .rmp-row.rmp-inline, :root[data-theme='dark'] .rmp-row.rmp-hero{margin:10px 0 0;padding:0;border-top:none}
:root[data-theme='dark'] .rmp-row.rmp-mini{margin:0;padding:0;border-top:none}
:root[data-theme='dark'] .rmp-row.rmp-native{padding:8px;position:relative}
:root[data-theme='dark'] .rmp-row.rmp-native[data-platforms=pending], :root[data-theme='dark'] .rmp-row.rmp-native[data-platforms=unknown]{min-height:39px}
:root[data-theme='dark'] .rmp-row.rmp-hero .rmp-tag{background:rgba(9,24,37,0.91);color:#7cd3ff}
:root[data-theme='dark'] .rmp-row.rmp-row[data-platforms=pending], :root[data-theme='dark'] .rmp-row.rmp-row[data-platforms=unknown]{color:var(--rmp-muted);font-size:11px}
:root[data-theme='dark'] .rmp-row.rmp-row[data-platforms=pending]:not(.rmp-inline):not(.rmp-mini):not(.rmp-hero){min-height:45px}
@container rmp (max-width:270px){
:root[data-theme='dark'] .rmp-row.rmp-row>.rmp-tag{font-size:11px;gap:4px;padding:4px 6px}
:root[data-theme='dark'] .rmp-row.rmp-row>.rmp-tag>svg{width:12px;height:12px}
}
@container rmp (max-width:224px){
:root[data-theme='dark'] .rmp-row.rmp-row>.rmp-tag{font-size:10.5px;gap:3px;padding:4px 5px}
:root[data-theme='dark'] .rmp-row.rmp-row>.rmp-tag>svg{width:11px;height:11px}
}
@container rmp (max-width:118px){
:root[data-theme='dark'] .rmp-row.rmp-row>.rmp-tag{font-size:10px;gap:3px;padding:3px 4px}
:root[data-theme='dark'] .rmp-row.rmp-row>.rmp-tag>svg{width:10px;height:10px}
}
`;
const reinaSavesCss=`
.rm-saves{--sv-line:#e0e6ef;--sv-blue:#1768bf;--sv-quiet:#607188;color:#182740;min-width:0;width:100%;container-type:inline-size}
.rm-saves>h2{margin:0 0 6px;font-size:23px}
.rm-sv-lead{margin:0 0 15px;color:var(--sv-quiet);line-height:1.75;max-width:80ch}
.rm-sv-tabs{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 16px}
.rm-sv-tab{border:1px solid var(--sv-line);background:#fff;color:#3d5670;border-radius:999px;padding:7px 16px;font-weight:650;font-size:13.5px;min-height:34px}
.rm-sv-tab:hover{border-color:#a9c8e8;color:#125eb4}
.rm-sv-tab[aria-selected=true]{background:var(--sv-blue);border-color:var(--sv-blue);color:#fff}
.rm-sv-tools{display:flex;flex-wrap:wrap;gap:9px;align-items:center;margin:0 0 13px}
.rm-sv-search{position:relative;flex:1 1 250px;min-width:0;display:flex;align-items:center}
.rm-sv-search>svg{position:absolute;left:11px;width:17px;height:17px;color:#7b8ea3;pointer-events:none;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round}
.rm-sv-search input{width:100%;border:1px solid var(--sv-line);border-radius:10px;padding:9px 12px 9px 34px;background:#fff;color:inherit;font:inherit}
.rm-sv-search input:focus{border-color:#8fb8e4;outline:none}
.rm-sv-count{color:var(--sv-quiet);font-size:13px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.rm-sv-spacer{flex:1 1 auto}
.rm-sv-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(146px,1fr));gap:16px 14px}
.rm-sv-card{display:flex;flex-direction:column;align-items:stretch;min-width:0;border:1px solid var(--sv-line);border-radius:14px;background:#fff;overflow:hidden;box-shadow:0 1px 2px #28446722;transition:transform .18s,box-shadow .18s,border-color .18s}
.rm-sv-card:hover{border-color:#a5c7ed;box-shadow:0 7px 18px #224e8414;transform:translateY(-2px)}
.rm-sv-open{display:block;width:100%;border:0;background:none;padding:0;text-align:left;color:inherit;font:inherit}
.rm-sv-art{position:relative;display:grid;place-items:center;aspect-ratio:3/4;overflow:hidden;background:linear-gradient(135deg,#e1edfb,#c8dbf1)}
.rm-sv-art>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .24s}
.rm-sv-art>img.rm-sv-ready{opacity:1}
.rm-sv-art>img.rm-sv-wide{object-fit:contain;background:#e1edfb}
.rm-sv-art>svg{width:30px;height:30px;color:#5b779b;opacity:.72;fill:none;stroke:currentColor;stroke-width:1.5}
.rm-sv-size{position:absolute;right:6px;bottom:6px;padding:2px 7px;border-radius:7px;background:rgba(8,20,34,.72);color:#fff;font-size:11px;font-variant-numeric:tabular-nums}
.rm-sv-meta{display:grid;grid-template-columns:minmax(0,1fr);gap:3px;padding:9px 10px 10px;min-width:0}
.rm-sv-name{font-size:13.5px;font-weight:640;line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}
.rm-sv-sub{font-size:11.5px;color:var(--sv-quiet);font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rm-sv-chips{display:flex;flex-wrap:wrap;gap:4px}
.rm-sv-chip{padding:1px 6px;border-radius:6px;background:#eef4fc;border:1px solid #dbe8f6;color:#2b5d92;font-size:10.5px;line-height:1.6;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rm-sv-chip-root{background:#eef6f0;border-color:#d3e7da;color:#2b6448}
.rm-sv-acts{display:flex;border-top:1px solid #eef2f7;margin-top:auto}
.rm-sv-acts button{flex:1;border:0;background:none;padding:7px 4px;font-size:12px;color:#33587f;font-weight:600;font-family:inherit;cursor:pointer}
.rm-sv-acts button:hover{background:#eff6ff;color:#125eb4}
.rm-sv-acts button+button{border-left:1px solid #eef2f7}
.rm-sv-pager{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:7px;margin:16px 0 0;color:var(--sv-quiet);font-size:13px}
.rm-sv-pager button{min-height:32px;padding:4px 12px;font-size:13px}
.rm-sv-pager button:disabled{opacity:.45}
.rm-sv-panel{border:1px solid var(--sv-line);border-radius:14px;background:#fff;overflow:hidden}
.rm-sv-panel>.rm-sv-hint,.rm-sv-panel>.rm-sv-sub{padding:8px 14px;overflow-wrap:anywhere;user-select:text;white-space:normal}
.rm-sv-body>.rm-sv-hint{margin:0 0 12px}
.rm-sv-empty .rm-sv-line{justify-content:center}
.rm-sv-head{display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:12px 14px;background:#f7fafd;border-bottom:1px solid #eef2f7}
.rm-sv-head>strong{font-size:15px;min-width:0;overflow-wrap:anywhere}
.rm-sv-head select{border:1px solid #d5e1ee;border-radius:9px;padding:6px 9px;background:#fff;color:#244969;font:inherit;font-size:13px;max-width:100%}
.rm-sv-crumbs{display:flex;flex-wrap:wrap;align-items:center;gap:2px;padding:9px 14px;border-bottom:1px solid #eef2f7;font-size:12.5px;color:#8ea0b4}
.rm-sv-crumb{border:0;background:none;padding:2px 5px;border-radius:6px;color:var(--sv-blue);max-width:250px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:inherit;cursor:pointer}
.rm-sv-crumb:hover{background:#eaf3ff}
.rm-sv-crumb[aria-current=true]{color:#182740;font-weight:650;pointer-events:none}
.rm-sv-row{display:grid;grid-template-columns:minmax(0,1fr) 160px 120px;gap:10px;align-items:center;padding:9px 14px;border-top:1px solid #f2f5f9;font-size:13.5px}
.rm-sv-row.head{border-top:0;background:#fbfdff;color:#5a7089;font-size:11.5px;font-weight:650}
.rm-sv-row>button{display:flex;align-items:center;gap:8px;min-width:0;border:0;background:none;padding:0;color:inherit;font:inherit;text-align:left;cursor:pointer}
.rm-sv-row>button:hover{color:var(--sv-blue)}
.rm-sv-row svg{width:16px;height:16px;flex:none;color:#7b96b4;fill:none;stroke:currentColor;stroke-width:1.7}
.rm-sv-row .rm-sv-col{text-align:right;color:var(--sv-quiet);font-variant-numeric:tabular-nums;font-size:12.5px;overflow-wrap:anywhere}
.rm-sv-row .rm-sv-file{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rm-sv-bk{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;align-items:center;padding:11px 14px;border-top:1px solid #f2f5f9}
.rm-sv-bk:first-child{border-top:0}
.rm-sv-bk-name{font-size:13.5px;font-weight:620;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rm-sv-bk-sub{display:flex;flex-wrap:wrap;gap:8px;font-size:11.5px;color:var(--sv-quiet);font-variant-numeric:tabular-nums;margin-top:2px}
.rm-sv-bk-acts{display:flex;flex-wrap:wrap;gap:6px}
.rm-sv-bk-acts button{min-height:30px;padding:4px 11px;font-size:12.5px}
.rm-details .rmd-saves{display:grid;gap:8px;margin:12px 0 0}
.rm-details .rmd-save-row{display:flex;flex-wrap:wrap;align-items:center;gap:10px;border:1px solid #e2e9f0;border-radius:12px;padding:10px 12px;background:#fbfdff}
.rm-details .rmd-save-row strong{font-size:14px;overflow-wrap:anywhere}
.rm-details .rmd-save-row>span{color:#5b7189;font-size:12.5px;font-variant-numeric:tabular-nums;margin-right:auto}
.rm-sv-grid>.rm-sv-empty{grid-column:1/-1}
.rm-sv-empty{border:1px dashed #cbd9e8;border-radius:14px;background:#fbfdff;padding:32px 20px;text-align:center;color:var(--sv-quiet);line-height:1.8}
.rm-sv-empty strong{display:block;color:#182740;font-size:15px;margin-bottom:4px}
.rm-sv-empty .rm-control{margin-top:12px}
.rm-sv-form{display:grid;gap:15px;padding:16px;border:1px solid var(--sv-line);border-radius:14px;background:#fff}
.rm-sv-field{display:grid;gap:5px;min-width:0}
.rm-sv-field label{font-size:12.5px;font-weight:650;color:#38536f}
.rm-sv-field input{width:100%;border:1px solid #cbd9e8;border-radius:9px;padding:8px 11px;background:#fff;color:inherit;font:inherit}
.rm-sv-field small{color:var(--sv-quiet);font-size:11.5px;line-height:1.65;overflow-wrap:anywhere}
.rm-sv-hint{margin:0;color:var(--sv-quiet);font-size:12.5px;line-height:1.75}
.rm-sv-line{display:flex;flex-wrap:wrap;gap:9px;align-items:center}
.rm-sv-stat{display:flex;flex-wrap:wrap;gap:8px}
.rm-sv-stat>div{border:1px solid #e2e9f0;border-radius:11px;padding:9px 13px;min-width:104px}
.rm-sv-stat strong{display:block;font-size:16px;font-variant-numeric:tabular-nums}
.rm-sv-stat span{font-size:11.5px;color:var(--sv-quiet)}
@container (max-width:620px){.rm-sv-row{grid-template-columns:minmax(0,1fr) minmax(84px,37%)}.rm-sv-row .rm-sv-col.when{display:none}}
@container (max-width:520px){.rm-sv-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.rm-sv-bk{grid-template-columns:minmax(0,1fr)}}
@media (prefers-reduced-motion:reduce){.rm-sv-card{transition:none;transform:none!important}}
`;

async function backupLocalSave(api,account,id,fmt){
  try{
    let r=await api.saveBackup(account,id,false);
    if(r?.status==='too_large'){
      if(!await api.confirm('存档比较大',r.message+'继续备份？'))return;
      r=await api.saveBackup(account,id,true);
    }
    if(r?.status!=='ok')throw Error(r?.message||'备份失败。');
    api.toast('已备份 '+r.files+' 个文件 · '+fmt(r.bytes),'success');
  }catch(e){api.toast(String(e?.message||e),'error');}
}

function renderReinaSaves(body,api,state){
  const d=body.ownerDocument;
  const el=(t,s,c)=>{const n=d.createElement(t);if(s!==undefined)n.textContent=s;if(c)n.className=c;return n};
  const act=(label,fn,cls)=>{const n=el('button',label,'rm-control'+(cls?' '+cls:''));n.type='button';n.addEventListener('click',fn);return n};
  const icon=(path,cls)=>{
    const s=d.createElementNS('http://www.w3.org/2000/svg','svg');
    s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');
    if(cls)s.setAttribute('class',cls);
    const p=d.createElementNS(s.namespaceURI,'path');p.setAttribute('d',path);s.append(p);return s;
  };
  const P={search:'M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
    folder:'M3 18V5h7l2 2h9v12H3Zm0-8h18',file:'M6 3h8l4 4v14H6zM14 3v4h4',
    save:'M5 3h11l3 3v15H5zM8 3v6h8V3M8 15h8v6H8z'};
  const size=v=>{
    if(!Number.isFinite(v)||v<0)return '—';
    if(v<1024)return v+' B';
    if(v<1048576)return (v/1024).toFixed(v<10240?1:0)+' KB';
    if(v<1073741824)return (v/1048576).toFixed(1)+' MB';
    return (v/1073741824).toFixed(2)+' GB';
  };
  const when=t=>{
    if(!t)return '—';
    const at=new Date(t*1000).getTime(),diff=(Date.now()-at)/1000;
    if(!Number.isFinite(at))return '—';
    if(diff<90)return '刚刚';
    if(diff<3600)return Math.max(1,Math.round(diff/60))+' 分钟前';
    if(diff<86400)return Math.round(diff/3600)+' 小时前';
    if(diff<86400*30)return Math.round(diff/86400)+' 天前';
    return new Date(at).toLocaleDateString('zh-CN');
  };
  const PER_PAGE=36;
  state.tab=Object.hasOwn({games:1,folder:1,backup:1,settings:1},state.tab||'')?state.tab:'games';
  state.q=String(state.q||'');
  state.sort=state.sort||'recent';
  state.page=Number.isSafeInteger(state.page)?Math.max(1,state.page):1;

  const root=el('section',undefined,'rm-saves');
  root.append(el('h2','存档'),
    el('p','查看和备份本机 Steam 游戏存档。每个账号的存档位置由 userdata 里的 remotecache.vdf 及 root 类型解析（游戏安装目录、我的文档、AppData 等），只有确认恢复时才会写回原目录。','rm-sv-lead'));
  const tabs=el('nav',undefined,'rm-sv-tabs');
  tabs.setAttribute('role','tablist');tabs.setAttribute('aria-label','存档分类');
  const box=el('div',undefined,'rm-sv-body');
  root.append(tabs,box);body.append(root);
  const TAB_LIST=[['games','我的游戏'],['folder','存档目录'],['backup','备份'],['settings','设置']];
  const tabBtns=new Map();
  for(const [key,label] of TAB_LIST){
    const t=el('button',label,'rm-sv-tab');t.type='button';t.setAttribute('role','tab');
    t.addEventListener('click',()=>{if(state.tab===key)return;state.tab=key;paint();});
    t.addEventListener('keydown',e=>{
      const at=TAB_LIST.findIndex(x=>x[0]===key);
      const dest=e.key==='ArrowRight'?at+1:e.key==='ArrowLeft'?at-1:e.key==='Home'?0:e.key==='End'?TAB_LIST.length-1:-1;
      if(dest<0||dest>=TAB_LIST.length)return;
      e.preventDefault();state.tab=TAB_LIST[dest][0];paint();tabBtns.get(state.tab)?.focus();
    });
    tabBtns.set(key,t);tabs.append(t);
  }

  let loadingState=false, token=0;
  const alive=()=>api.isActive()&&root.isConnected!==false;
  async function load(){
    if(loadingState)return;
    loadingState=true;
    state.data=null;state.error='';state.prefs={};
    paint();
    try{
      const r=await api.saveState();
      if(!alive())return;
      state.prefs=r||{};
      if(r?.status==='ok'){
        state.data=r;
        const names=new Map(api.items.map(g=>[g.id,g.name]));
        for(const game of r.games||[]){
          if(game.name==='AppID '+game.id&&names.get(game.id))game.name=names.get(game.id);
        }
      }else state.error=String(r?.message||'存档读取失败。');
    }catch(e){if(!alive())return;state.data=null;state.error=String(e?.message||e);}
    loadingState=false;
    paint();
  }
  function loadingBox(text){
    const line=el('p',text||'正在读取本机存档…','rm-sv-lead');
    line.setAttribute('role','status');
    return line;
  }
  function emptyBox(title,hint,button){
    const box=el('div',undefined,'rm-sv-empty');
    box.append(el('strong',title),el('span',hint));
    if(button)box.append(button);
    return box;
  }

  // 封面走本机 librarycache，后端缩到卡片尺寸再转 data URI；只取当前页，避免一次拉上百张。
  const covers=new Map(),queue=[];let running=0;
  function drainCovers(){
    while(running<3&&queue.length){
      const task=queue.shift();
      if(!alive()||task.art.isConnected===false)continue;
      running++;
      Promise.resolve().then(()=>api.saveCover(task.id)).then(r=>{
        if(!r?.image||!alive()||task.art.isConnected===false)return;
        if(covers.size>=80)covers.delete(covers.keys().next().value);
        covers.set(task.id,r.image);
        task.img.src=r.image;
      }).catch(()=>{}).finally(()=>{running--;drainCovers();});
    }
  }
  function paintCover(id,img,art){
    img.addEventListener('load',()=>{img.className='rm-sv-ready'+(img.naturalWidth>img.naturalHeight?' rm-sv-wide':'');});
    const hit=covers.get(id);
    if(hit){img.src=hit;return;}
    queue.push({id,img,art});
  }

  function paint(){
    if(!alive())return;
    token++;queue.length=0;
    for(const [key,btn] of tabBtns){
      btn.setAttribute('aria-selected',String(key===state.tab));
      btn.tabIndex=key===state.tab?0:-1;
    }
    box.replaceChildren();
    if(loadingState){box.append(loadingBox());return;}
    if(!state.data&&state.tab!=='settings'&&state.tab!=='backup'){
      const actions=el('div',undefined,'rm-sv-line');
      actions.append(act('重试',()=>void load()),act('存档设置',()=>{state.tab='settings';paint();},'rm-primary'));
      box.append(emptyBox('未读取到存档目录',state.error,actions));
      return;
    }
    if(state.tab==='games')paintGames();
    else if(state.tab==='folder')void paintFolder();
    else if(state.tab==='backup')void paintBackup();
    else paintSettings();
  }

  function openGame(id,account){
    state.game=id;state.account=account||'';state.rel='';state.rootLabels={};state.tab='folder';paint();
  }

  function paintGames(){
    const data=state.data;
    const tools=el('div',undefined,'rm-sv-tools');
    const search=el('div',undefined,'rm-sv-search');
    search.append(icon(P.search));
    const input=el('input');input.type='search';input.value=state.q;
    input.placeholder='搜索游戏名或 AppID';input.setAttribute('aria-label','搜索存档');
    input.addEventListener('input',()=>{state.q=input.value;state.page=1;draw();});
    search.append(input);
    const sort=el('select');sort.className='rm-control';sort.setAttribute('aria-label','排序');
    for(const [value,label] of [['recent','按最近更新'],['size','按体积'],['name','按名称'],['id','按 AppID']]){
      const option=el('option',label);option.value=value;option.selected=state.sort===value;sort.append(option);
    }
    sort.addEventListener('change',()=>{state.sort=sort.value;state.page=1;draw();});
    const count=el('span','','rm-sv-count');count.setAttribute('role','status');
    tools.append(search,sort,act('刷新',()=>void load()),count);
    box.append(tools);
    queue.length=0;
    const grid=el('div',undefined,'rm-sv-grid');
    const pager=el('nav',undefined,'rm-sv-pager');
    box.append(grid,pager);

    const norm=s=>String(s??'').normalize('NFKC').trim().toLowerCase();
    let rows=[];
    function collect(){
      const key=norm(state.q);
      rows=(data.games||[]).filter(g=>!key||norm(g.name).includes(key)||String(g.id).includes(key));
      if(state.sort==='size')rows.sort((a,b)=>b.bytes-a.bytes);
      else if(state.sort==='name')rows.sort((a,b)=>String(a.name).localeCompare(String(b.name),'zh-CN',{numeric:true}));
      else if(state.sort==='id')rows.sort((a,b)=>Number(a.id)-Number(b.id));
      else rows.sort((a,b)=>b.updated-a.updated);
    }
    function card(g){
      const node=el('article',undefined,'rm-sv-card');
      const open=el('button',undefined,'rm-sv-open');open.type='button';
      open.title=g.name+' · AppID '+g.id;
      open.setAttribute('aria-label','查看 '+g.name+' 的存档目录');
      open.addEventListener('click',()=>openGame(g.id,(g.accounts?.[0]||{}).id));
      const art=el('div',undefined,'rm-sv-art');
      art.append(icon(P.folder));
      const img=el('img');img.alt='';img.decoding='async';
      art.append(img);paintCover(g.id,img,art);
      art.append(el('span',size(g.bytes),'rm-sv-size'));
      open.append(art);
      const meta=el('div',undefined,'rm-sv-meta');
      meta.append(el('strong',g.name,'rm-sv-name'),
        el('span','AppID '+g.id+' · '+g.files+' 个文件 · '+when(g.updated),'rm-sv-sub'));
      const chips=el('div',undefined,'rm-sv-chips');
      for(const a of (g.accounts||[]).slice(0,3))chips.append(el('span',a.label||('SteamID '+a.id),'rm-sv-chip'));
      meta.append(chips);
      const roots=Array.isArray(g.roots)?g.roots:[];
      if(roots.length){
        const rootChips=el('div',undefined,'rm-sv-chips');
        rootChips.title='存档位置：'+roots.join('、');
        for(const label of roots.slice(0,3))rootChips.append(el('span',label,'rm-sv-chip rm-sv-chip-root'));
        if(roots.length>3)rootChips.append(el('span','+'+(roots.length-3)+' 个位置','rm-sv-chip rm-sv-chip-root'));
        meta.append(rootChips);
      }
      meta.append(api.platforms.row(g.id,'mini'));
    open.append(meta);
      const acts=el('div',undefined,'rm-sv-acts');
      const view=el('button','查看','');view.type='button';
      view.addEventListener('click',()=>openGame(g.id,(g.accounts?.[0]||{}).id));
      const multiple=g.accounts.length>1, account=g.accounts[0]?.id;
      const backup=el('button',multiple?'选账号备份':'备份','');backup.type='button';
      backup.addEventListener('click',()=>multiple?openGame(g.id,account):void backupOne(g,account));
      acts.append(view,backup);
      node.append(open,acts);
      return node;
    }
    function draw(){
      collect();
      const pages=Math.max(1,Math.ceil(rows.length/PER_PAGE));
      state.page=Math.min(state.page,pages);
      const from=(state.page-1)*PER_PAGE, slice=rows.slice(from,from+PER_PAGE);
      queue.length=0;grid.replaceChildren();
      for(const g of slice)grid.append(card(g));
      drainCovers();
      if(!rows.length){
        grid.append(emptyBox(state.q?'没有匹配的游戏':'还没有任何存档',
          state.q?'换个关键词，或者清空搜索。':'这里显示能从 userdata 与 remotecache.vdf 解析出存档文件的游戏。'));
      }
      count.textContent=rows.length===data.games.length
        ? data.games.length+' 个游戏 · '+data.files+' 个文件 · '+size(data.bytes)
        : rows.length+' / '+data.games.length+' 个游戏';
      pager.replaceChildren();
      pager.hidden=pages<2;
      if(pages<2)return;
      const prev=act('上一页',()=>{state.page=Math.max(1,state.page-1);draw();});
      const next=act('下一页',()=>{state.page=Math.min(pages,state.page+1);draw();});
      prev.disabled=state.page<=1;next.disabled=state.page>=pages;
      pager.append(prev,el('span','第 '+state.page+' / '+pages+' 页'),next);
    }
    draw();
  }

  async function paintFolder(){
    const data=state.data;
    const game=(data.games||[]).find(g=>g.id===state.game);
    if(!game){
      box.append(emptyBox('先选一个游戏','「我的游戏」里每张卡片都对应一个 AppID，点进去可以按 root 位置逐层查看存档文件。',
        act('去我的游戏',()=>{state.tab='games';paint();})));
      return;
    }
    const accounts=game.accounts||[];
    if(!accounts.some(a=>a.id===state.account)){state.account=accounts[0]?.id;state.rel='';}
    const panel=el('div',undefined,'rm-sv-panel');
    const head=el('div',undefined,'rm-sv-head');
    head.append(el('strong',game.name));
    if(accounts.length>1){
      const select=el('select');select.setAttribute('aria-label','选择 Steam 账号');
      for(const a of accounts){
        const option=el('option',(!a.label||a.label.includes(a.id)?a.label||a.id:a.label+' · '+a.id)+' · '+size(a.bytes));
        option.value=a.id;option.selected=a.id===state.account;select.append(option);
      }
      select.addEventListener('change',()=>{state.account=select.value;state.rel='';paint();});
      head.append(select);
    }else if(accounts.length===1){
      const a=accounts[0];
      head.append(el('span',(a.label&&!a.label.includes(a.id)?a.label+' · ':'')+'SteamID '+a.id,'rm-sv-count'));
    }
    head.append(el('div',undefined,'rm-sv-spacer'));
    head.append(
      act('打开文件夹',()=>void reveal(state.rel)),
      act(accounts.length>1?'备份当前账号':'备份此游戏',()=>void backupOne(game,state.account),'rm-primary'),
      act('刷新',paint));
    panel.append(head);

    const crumbs=el('div',undefined,'rm-sv-crumbs');
    const crumb=(label,rel,current)=>{
      const b=el('button',label,'rm-sv-crumb');b.type='button';
      if(current)b.setAttribute('aria-current','true');
      else b.addEventListener('click',()=>{state.rel=rel;paint();});
      return b;
    };
    function fillCrumbs(){
      const labels=state.rootLabels||{};
      crumbs.replaceChildren();
      crumbs.append(crumb(game?game.name:('AppID '+state.game),'',!state.rel));
      const parts=String(state.rel||'').split('/').filter(Boolean);
      parts.forEach((part,i)=>{
        const isRoot=i===0&&/^r[0-9]{1,2}$/.test(part);
        const label=isRoot?(labels[part]?labels[part]+' · root '+part.slice(1):'root '+part.slice(1)):part;
        crumbs.append(el('span','›'),crumb(label,parts.slice(0,i+1).join('/'),i===parts.length-1));
      });
      crumbs.append(el('div',undefined,'rm-sv-spacer'));
      if(parts.length)crumbs.append(crumb('上一级',parts.slice(0,-1).join('/'),false));
    }
    fillCrumbs();
    panel.append(crumbs);

    const pathLine=el('p','','rm-sv-hint');pathLine.hidden=true;
    panel.append(pathLine);

    const bodyList=el('div');
    const headerRow=el('div',undefined,'rm-sv-row head');
    headerRow.append(el('span','名称'),el('span','大小','rm-sv-col'),el('span','修改时间','rm-sv-col when'));
    bodyList.append(headerRow);
    panel.append(bodyList);
    box.append(panel);
    const my=++token;
    bodyList.append(el('div','正在读取目录…','rm-sv-row'));
    let result=null,error='';
    try{result=await api.saveList(state.account,state.game,state.rel||'');}
    catch(e){error=String(e?.message||e);}
    if(my!==token||!alive())return;
    bodyList.replaceChildren(headerRow);
    pathLine.hidden=false;
    if(!result){
      pathLine.textContent=error||'';
      bodyList.append(el('div',error||'读取失败。','rm-sv-row'));
      return;
    }
    if(result.roots){
      state.rootLabels={...(state.rootLabels||{})};
      for(const r of result.roots||[])if(r&&r.key&&r.label)state.rootLabels[r.key]=r.label;
      fillCrumbs();
    }
    if(result.path)pathLine.textContent='真实路径：'+result.path;
    else{
      const missing=(result.entries||[]).reduce((n,e)=>n+(e.missing||0),0);
      pathLine.textContent=(result.hint||'')+(missing?' 另有 '+missing+' 个记录在本机不存在（可能未安装或已过期）。':'');
    }
    for(const entry of result.entries||[]){
      const row=el('div',undefined,'rm-sv-row');
      const cell=el('button');cell.type='button';
      cell.append(icon(entry.dir?P.folder:P.file),el('span',entry.name,'rm-sv-file'));
      const next=entry.rel||((state.rel?state.rel+'/':'')+entry.name);
      if(entry.dir){
        cell.title=entry.root&&entry.path?('进入 '+entry.name+'（'+entry.path+'）'):('进入 '+entry.name);
        cell.addEventListener('click',()=>{state.rel=next;paint();});
      }else{
        cell.title='在资源管理器中显示';
        cell.addEventListener('click',()=>void reveal(next));
      }
      const info=entry.dir
        ? (entry.files+' 个文件'+(entry.bytes?' · '+size(entry.bytes):'')+(entry.missing?' · 缺失 '+entry.missing:''))
        : size(entry.size);
      row.append(cell,el('span',info,'rm-sv-col'),el('span',when(entry.mtime),'rm-sv-col when'));
      bodyList.append(row);
    }
    if(!(result.entries||[]).length)bodyList.append(el('div','这个目录是空的。','rm-sv-row'));
  }

  async function paintBackup(){
    const tools=el('div',undefined,'rm-sv-tools');
    const location=el('span','备份目录：'+(state.prefs.backupDir||''),'rm-sv-count');
    const all=act('备份全部',()=>void backupAll());
    all.disabled=!state.data?.total||!!state.busy;
    tools.append(location,
      act('打开目录',()=>void api.saveShow('').catch(e=>api.toast(String(e?.message||e),'error'))),
      all,el('div',undefined,'rm-sv-spacer'),act('刷新',()=>void load()));
    box.append(tools,
      el('p','每款游戏按账号保存为 ZIP，包内按 root 位置（r0、r1、r12…）记录真实存档目录。恢复前请退出游戏，等待 Steam 云同步结束；恢复会先自动备份当前存档（_pre），再写回对应目录并覆盖同名文件。','rm-sv-hint'));
    const panel=el('div',undefined,'rm-sv-panel');
    box.append(panel);
    const my=++token;
    panel.append(el('div','正在读取备份…','rm-sv-row'));
    let result=null,error='';
    try{result=await api.saveBackups();}
    catch(e){error=String(e?.message||e);}
    if(my!==token||!alive())return;
    panel.replaceChildren();
    if(!result){
      panel.append(el('div',error||'读取失败。','rm-sv-row'));
      return;
    }
    location.textContent='备份目录：'+result.dir;
    const items=result.items||[];
    if(!items.length){
      panel.append(emptyBox('还没有备份','在游戏卡片或「存档目录」里点「备份」，就会在这里出现一份 zip。'));
      return;
    }
    panel.append(el('div',items.length+' 份备份 · 共 '+size(result.bytes),'rm-sv-sub'));
    for(const item of items)panel.append(backupRow(item));
  }

  function backupRow(item){
    const row=el('div',undefined,'rm-sv-bk');
    row.title=item.name;
    const info=el('div');
    info.append(el('div',item.game+' '+(item.safety?'（恢复前自动备份）':''),'rm-sv-bk-name'));
    const sub=el('div',undefined,'rm-sv-bk-sub');
    sub.append(el('span','AppID '+item.appid),el('span','SteamID '+item.account),
      el('span',String(item.stamp).replace(/^(\d{4})(\d{2})(\d{2})-(\d{2})(\d{2})(\d{2})$/,'$1-$2-$3 $4:$5:$6')),
      el('span',size(item.bytes)));
    info.append(sub);
    const acts=el('div',undefined,'rm-sv-bk-acts');
    const recover=act('恢复',()=>void restore(item),'rm-primary');
    recover.disabled=!state.data||!!state.busy;
    if(!state.data)recover.title='请先在存档设置中指定 userdata 目录';
    acts.append(
      recover,
      act('找文件',()=>void api.saveShow(item.name).catch(e=>api.toast(String(e?.message||e),'error'))),
      act('删除',()=>void removeBackup(item)));
    row.append(info,acts);
    return row;
  }

  async function runAction(action,refresh=false){
    if(state.busy){api.toast('请等待当前存档操作完成。','info');return;}
    state.busy=true;
    const buttons=[...box.querySelectorAll('button,select,input')].filter(b=>!b.disabled);
    for(const b of buttons)b.disabled=true;
    try{
      await action();
    }catch(e){api.toast(String(e?.message||e),'error');}
    finally{
      state.busy=false;
      for(const b of buttons)b.disabled=false;
      if(alive()){
        if(refresh)void load();else if(state.tab==='backup')paint();
      }
    }
  }

  function backupOne(game,account){
    if(!account){api.toast('这个游戏没有可备份的账号目录。','error');return;}
    return runAction(()=>backupLocalSave(api,account,game.id,size));
  }

  function backupAll(){
    if(!state.data)return;
    const todo=[];
    for(const game of state.data.games||[]){
      for(const account of game.accounts||[])todo.push({game,account});
    }
    if(!todo.length)return;
    return runAction(async()=>{
      const bytes=todo.reduce((sum,x)=>sum+x.account.bytes,0);
      if(!await api.confirm('备份全部','将新建 '+todo.length+' 份 ZIP，原始大小约 '+size(bytes)+'。保留旧备份，超过 512 MB 的项目请单独备份。继续？'))return;
      let done=0;
      for(const task of todo){
        try{
          const r=await api.saveBackup(task.account.id,task.game.id,false);
          if(r?.status==='ok')done++;
        }catch{}
      }
      const failed=todo.length-done;
      api.toast('已备份 '+done+' 份'+(failed?'，'+failed+' 份未完成，请单独尝试。':'。'),failed?'error':'success');
    });
  }

  function restore(item){
    return runAction(async()=>{
      const legacy=item.format===1;
      const ok=await api.confirm('恢复存档',
        '请先退出游戏。将「'+item.game+'」的 '+item.stamp+' 备份按原 root 位置写回 SteamID '+item.account+' 的真实存档目录（游戏安装目录、我的文档、AppData 等）。'+(legacy?'这是旧版备份，只会还原 userdata/remote 下的云存档文件，其他条目会跳过。':'')+
        '已有存档会先另存一份（_pre），然后覆盖同名文件，保留其他文件。继续？');
      if(!ok||!alive())return;
      const r=await api.saveRestore(item.name);
      if(r?.status!=='ok')throw Error(r?.message||'恢复失败。');
      let msg='已恢复 '+r.restored+' 个文件'+((r.targets&&r.targets.length>1)?'（'+r.targets.length+' 个位置）':'')+(r.safety?'，原进度已自动备份。':'。');
      if(r.skipped)msg+=' 已跳过 '+r.skipped+' 个配置/缓存条目。';
      api.toast(msg,'success');
    },true);
  }

  function removeBackup(item){
    return runAction(async()=>{
      if(!await api.confirm('删除备份','将「'+item.name+'」移到备份目录下的 .trash 文件夹？')||!alive())return;
      await api.saveDelete(item.name);
      api.toast('已移到 .trash','success');
    });
  }

  async function reveal(rel){
    try{await api.saveOpen(state.account,state.game,rel||'');}
    catch(e){api.toast(String(e?.message||e),'error');}
  }

  function paintSettings(){
    const data=state.prefs||{};
    const form=el('div',undefined,'rm-sv-form');
    const field=(label,value,hint)=>{
      const wrap=el('div',undefined,'rm-sv-field');
      wrap.append(el('label',label));
      const input=el('input');input.type='text';input.value=value||'';input.spellcheck=false;
      input.setAttribute('aria-label',label);
      wrap.append(input,el('small',hint));
      return {wrap,input};
    };
    const rootField=field('存档目录',data.savedRoot,'留空自动检测。'+(data.root?'当前路径：'+data.root+'（用于读取各账号的 remotecache.vdf；存档文件可能在游戏安装目录、文档或 AppData 等位置）':'请填写 Steam 安装目录下的 userdata 路径。'));
    rootField.input.placeholder=data.auto&&data.root?data.root:'自动检测';
    const backupField=field('备份目录',data.savedBackup,'留空使用默认目录。'+(data.backupDir?'当前路径：'+data.backupDir:''));
    backupField.input.placeholder=data.savedBackup?'默认目录':data.backupDir||'默认目录';
    form.append(rootField.wrap,backupField.wrap);
    const line=el('div',undefined,'rm-sv-line');
    const apply=auto=>runAction(async()=>{
      const r=await api.saveSettings(auto?'':rootField.input.value.trim(),backupField.input.value.trim());
      api.toast(String(r?.note||'设置已保存。'),'success');
      state.game=state.account=state.rel='';state.page=1;
      if(alive())await load();
    });
    line.append(act('保存',()=>void apply(false),'rm-primary'),act('恢复自动检测',()=>void apply(true)),act('打开存档目录',()=>{
      if(!data.root||data.exists===false){api.toast('还没有可打开的目录','error');return;}
      void api.saveRevealRoot().catch(e=>api.toast(String(e?.message||e),'error'));
    }));
    form.append(line);
    const stats=el('div',undefined,'rm-sv-stat');
    const put=(value,label)=>{const cell=el('div');cell.append(el('strong',String(value)),el('span',label));stats.append(cell);};
    put(data.accounts?data.accounts.length:0,'个 SteamID');
    put(data.total||0,'个有存档的游戏');
    put(data.files||0,'个存档文件');
    put(size(data.bytes||0),'占用空间');
    if(state.error)box.append(el('p',state.error,'rm-sv-hint'));
    box.append(form);
    if(state.data)box.append(el('h3','本机情况'),stats,
      el('p','已排除截图和公共配置。每条存档按 remotecache.vdf 的 root 类型解析到真实目录；同一游戏的多个账号合并显示，可在「存档目录」中切换。','rm-sv-hint'));
  }

  void load();
}

// ---- 导入游戏 / 还原 .o --------------------------------------------------
// 宿主把解锁清单存成 <Steam>/config/stplug-in/<AppID>.o，Steam 侧只读 .o。
// 这个页面负责两件事：拖进来就写（识别 → 交主程序生成 .o → 提示重启），
// 以及把 stplug-in 里已有的 .o 用宿主的 RC4 密钥还原成 Lua。
const reinaLuaCss=`
.rm-import h2{margin:0 0 8px}
.rm-imp-lead{margin:0 0 14px;color:#596f84;line-height:1.7}
.rm-imp-stage{border:1px solid #dfe7ef;border-radius:14px;background:#f8fbff;padding:10px;margin:0 0 10px}
.rm-imp-drop{display:block;width:100%;height:132px;border:0;border-radius:10px;background:#fff}
.rm-imp-actions{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 10px}
.rm-imp-state{margin:9px 0 0;color:#4a6b88;font-size:12.5px;line-height:1.7}
.rm-imp-state[data-state=ok]{color:#1c7a45}
.rm-imp-state[data-state=error]{color:#b3352a}
.rm-imp-meta{margin:8px 0 0;color:#7b8ea3;font-size:12px;line-height:1.65;overflow-wrap:anywhere}
.rm-imp-card{margin:12px 0 0;padding:14px;border:1px solid #d9e6f5;border-radius:12px;background:#fff}
.rm-imp-head{display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:8px}
.rm-imp-head strong{font-size:16px;line-height:1.4;overflow-wrap:anywhere}
.rm-imp-sub{display:block;margin-top:3px;color:#5c7389;font-size:12.5px;font-variant-numeric:tabular-nums}
.rm-imp-badge{padding:3px 9px;border-radius:999px;background:#eef4fc;border:1px solid #d7e6f7;color:#21619e;font-size:12px;font-weight:650;white-space:nowrap}
.rm-imp-badge.rm-ok{background:#e9f7ee;border-color:#c9e8d4;color:#1c7a45}
.rm-imp-badge.rm-warn{background:#fdf4e6;border-color:#f3dfbf;color:#8a5c12}
.rm-imp-effect{margin:12px 0 0;padding:10px 12px;border-radius:10px;background:#eef6ff;border:1px solid #cfe3f8;color:#12528f;font-size:13px;line-height:1.7}
.rm-imp-effect strong{display:block;margin:0 0 2px;font-size:14px}
.rm-imp-effect span{display:block;color:#4a6b88;font-size:12.5px}
.rm-imp-warn{margin:9px 0 0;padding:7px 10px;border-radius:9px;background:#fdf7ea;border:1px solid #f2e3c4;color:#7d5716;font-size:12.5px;line-height:1.65}
.rm-imp-btns{display:flex;flex-wrap:wrap;gap:8px;margin:11px 0 0}
.rm-imp-btns button{min-height:34px;padding:6px 14px;font-size:13px}
.rm-o-box{margin:22px 0 0;padding:14px;border:1px solid #e2e9f1;border-radius:12px;background:#fbfdff}
.rm-o-box h3{margin:0 0 6px;font-size:15px}
.rm-o-lead{margin:0 0 6px;color:#596f84;font-size:12.5px;line-height:1.7}
.rm-o-list{margin:12px 0 0;max-height:320px;overflow:auto;border:1px solid #e6edf5;border-radius:10px;background:#fff}
.rm-o-row{display:flex;gap:10px;align-items:baseline;width:100%;padding:7px 10px;border:0;border-bottom:1px solid #eef3f9;background:none;text-align:left;font:inherit;color:#1c3350;cursor:pointer}
.rm-o-row:hover{background:#f2f8ff}
.rm-o-row[aria-current=true]{background:#e8f1fc}
.rm-o-id{font-variant-numeric:tabular-nums;font-weight:650;min-width:78px}
.rm-o-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#4a6b88;font-size:12.5px}
.rm-o-tag{white-space:nowrap;color:#7b8ea3;font-size:12px}
.rm-o-bad{color:#b3352a}
.rm-o-text{margin:10px 0 0;padding:10px;border:1px solid #e6edf5;border-radius:10px;background:#0f1c2b;color:#dbe7f3;font:12px/1.6 ui-monospace,Consolas,monospace;white-space:pre-wrap;word-break:break-all;max-height:260px;overflow:auto}
@media(max-width:520px){.rm-imp-drop{height:112px}.rm-imp-btns button{flex:1 1 auto}}
`;

const RM_DROP_CSS=`
html,body{margin:0;height:100%;background:transparent;font:600 14px/1.6 "Segoe UI","Microsoft YaHei UI",sans-serif;color:#28608f}
.drop{height:100%;display:grid;place-content:center;justify-items:center;gap:4px;border:1.5px dashed #c3d8ec;border-radius:10px;background:linear-gradient(180deg,#fbfdff,#f2f8ff);text-align:center;cursor:pointer;transition:border-color .15s,background .15s}
.drop.over{border-color:#4d93db;background:#eaf4ff;color:#125eb4}
.drop strong{font-size:15px}
.drop span{font-weight:500;font-size:12.5px;color:#6b8399}
:root[data-theme='dark']{color:#8cc4ff}
:root[data-theme='dark'] body{color:#8cc4ff}
:root[data-theme='dark'] .drop{border-color:rgba(87,199,255,.35);background:linear-gradient(180deg,#1c1e24,#17181d)}
:root[data-theme='dark'] .drop.over{border-color:#57c7ff;background:rgba(87,199,255,.12);color:#7cd3ff}
:root[data-theme='dark'] .drop span{color:rgba(236,240,246,.66)}
`;

function rmB64(bytes){
  let out='';
  for(let i=0;i<bytes.length;i+=16384)out+=String.fromCharCode(...bytes.subarray(i,i+16384));
  return btoa(out);
}

function rmNotifyLibrary(doc){
  // 宿主自己导入完会派发这个事件重读游戏库；我们照发一次，避免还要手动刷新。
  const win=doc?.defaultView;
  if(!win?.dispatchEvent||typeof win.CustomEvent!=='function')return;
  try{win.dispatchEvent(new win.CustomEvent('games-library-changed'));}catch{}
}

async function rmGameName(api,id,hint){
  // 结果行要写游戏名。先问 Steam 本地目录，再退回清单里的标题尾部。
  try{
    const r=await api.steamName(id);
    if(r?.status==='ok'&&r.name)return String(r.name).trim();
  }catch{}
  // 清单标题常是「4824820's Lua and Manifest ... · となりの爆乳奥さん」，取最后一段。
  const text=String(hint||''), tail=text.split(' · ').pop().trim();
  if(tail&&!/^\d{1,10}$/.test(tail)&&!/Lua and Manifest/i.test(tail))return tail;
  return 'AppID '+id;
}

function renderRmImport(body,api){
  // 拖进来就写：识别 → 交主程序生成 .o → 只提示重启。界面不碰清单正文。
  const doc=body.ownerDocument;
  const el=(t,s,c)=>{const n=doc.createElement(t);if(s!==undefined)n.textContent=s;if(c)n.className=c;return n};
  const root=el('section',undefined,'rm-import');
  root.append(el('h2','导入游戏'),
    el('p','把 .lua 拖进来就写入 Steam，重启后生效。','rm-imp-lead'));

  // 拖放区必须自成文档：宿主的整窗拖放挂在 window 捕获阶段，普通元素收不到 drop。
  const stage=el('div',undefined,'rm-imp-stage');
  const frame=el('iframe',undefined,'rm-imp-drop');
  frame.setAttribute('title','拖入 Lua 文件');
  frame.setAttribute('sandbox','allow-same-origin');
  stage.append(frame);

  const picker=el('input');picker.type='file';picker.accept='.lua';picker.hidden=true;
  picker.setAttribute('aria-label','选择 Lua 文件');
  const pickBtn=el('button','选择 Lua 文件','rm-control');pickBtn.type='button';
  const revealBtn=el('button','打开 stplug-in','rm-control');revealBtn.type='button';
  const restartBtn=el('button','重启 Steam','rm-control');restartBtn.type='button';
  const actions=el('div',undefined,'rm-imp-actions');
  actions.append(pickBtn,revealBtn,restartBtn);
  const state=el('p',undefined,'rm-imp-state');state.setAttribute('role','status');
  const meta=el('p',undefined,'rm-imp-meta');
  const card=el('div',undefined,'rm-imp-card');card.hidden=true;

  root.append(stage,actions,state,card,meta,picker);
  body.append(root);

  let busy=false, scanned=null;
  const alive=()=>typeof root.isConnected==='boolean'?root.isConnected:true;
  function say(text,st){
    state.textContent=text;
    if(st)state.dataset.state=st;else delete state.dataset.state;
  }
  function sync(){pickBtn.disabled=busy;restartBtn.disabled=busy;}
  function steamState(){
    Promise.resolve().then(()=>api.luaSteamState()).then(s=>{
      if(!alive()||!s||s.status==='error')return;
      meta.textContent='Steam：'+(s.steam||'未找到')+' · stplug-in 现有 '+s.count+' 个 .o'+
        (s.running?' · 正在运行':' · 未运行');
    }).catch(()=>{});
  }

  function drawResult(r,info={}){
    card.hidden=false;
    card.replaceChildren();
    const name=info.name||('AppID '+r.id);
    const done=r.produced||r.already;
    const head=el('div',undefined,'rm-imp-head');
    const left=el('div');
    left.append(el('strong',name),
      el('span','AppID '+r.id+' · '+(r.depots||0)+' 个 Depot'+
        (r.keys?' · 含 '+r.keys+' 个密钥':''),'rm-imp-sub'));
    head.append(left,el('span',r.already?'已在库里':'已导入',
      'rm-imp-badge'+(done?' rm-ok':' rm-warn')));
    card.append(head);
    card.append(el('p','导入 '+name+' 成功，重启 Steam 生效。','rm-imp-effect'));
    const note=r.note||info.note||'';
    if(note)card.append(el('p',note,'rm-imp-warn'));
    const row=el('div',undefined,'rm-imp-btns');
    const go=el('button','立即重启 Steam','rm-control rm-primary');go.type='button';
    go.disabled=busy;go.addEventListener('click',()=>void restartSteam());
    const again=el('button','再导一个','rm-control');again.type='button';
    again.addEventListener('click',()=>picker.click());
    row.append(go,again);
    card.append(row);
    // 宿主自己导入完会派发这个事件重读游戏库，这里照发一次。
    rmNotifyLibrary(doc);
  }

  async function take(list){
    if(busy||!alive())return;
    const file=list[0];
    if(!file)return;
    busy=true;sync();card.hidden=true;
    say('正在识别 '+(file.name||'文件')+'…');
    try{
      if(!/\.lua$/i.test(file.name||''))throw new Error('只接受 .lua 文件。');
      if(file.size>1048576)throw new Error('文件不能超过 1 MiB。');
      const buf=new Uint8Array(await file.arrayBuffer());
      let text;
      try{text=new TextDecoder('utf-8',{fatal:true}).decode(buf);}
      catch{throw new Error('只支持 UTF-8 文本 Lua。');}
      if(text.includes('\0')||text.charCodeAt(0)===27)throw new Error('不是纯文本 Lua。');
      const encoded=rmB64(buf);
      const info=await api.luaRecipe(file.name,encoded);
      if(!alive())return;
      if(info?.status!=='ok')throw new Error(info?.message||'识别失败。');
      // 识别通过就直接写，不再等第二次点击。
      say('AppID '+info.id+' 已识别，正在写入 Steam…');
      const r=await api.luaImport(file.name,encoded);
      if(!alive())return;
      if(!r||r.status==='error')throw new Error(r?.message||'导入失败。');
      const name=await rmGameName(api,r.id,info.title);
      if(!alive())return;
      drawResult(r,{name,note:info.note});
      say('导入 '+name+' 成功，重启 Steam 生效。','ok');
      void steamState();
    }catch(e){if(alive())say(String(e?.message||e),'error');}
    finally{busy=false;if(alive())sync();}
  }

  async function restartSteam(){
    if(busy||!alive())return;
    if(!(await api.confirm('重启 Steam','Steam 会关闭并重新启动，正在下载或运行的游戏会中断。继续？')))return;
    busy=true;sync();say('正在重启 Steam…');
    try{
      const r=await api.steamRestart();
      if(!alive())return;
      say(r?.message||'已请求重启。',r?.status==='ok'?'ok':'error');
      void steamState();
    }catch(e){if(alive())say(String(e?.message||e),'error');}
    finally{busy=false;if(alive())sync();}
  }

  // ---- 插件里已保存的副本：不重新下载也能直接写 --------------------------
  const savedBox=el('section',undefined,'rm-o-box');
  savedBox.append(el('h3','已保存的副本'),
    el('p','点「写入 Steam」直接写，不用重新下载。','rm-o-lead'));
  const savedList=el('div',undefined,'rm-o-list');savedList.hidden=true;
  savedBox.append(savedList);
  root.append(savedBox);

  function drawCopies(r){
    if(!r?.items?.length){
      savedList.hidden=true;
      savedBox.append(el('p','插件里还没有保存过副本。','rm-imp-meta'));
      return;
    }
    savedList.hidden=false;savedList.replaceChildren();
    for(const item of r.items){
      const row=el('div',undefined,'rm-o-row rm-cp-row');
      row.append(el('span',item.id,'rm-o-id'),
        el('span',item.ok?(item.title||'（没有注释行）'):(item.reason||'读不出来'),
          'rm-o-name'+(item.ok?'':' rm-o-bad')),
        el('span',item.ok?((item.depots||0)+' depot · '+item.keys+' 密钥'):'','rm-o-tag'));
      if(item.ok){
        const go=el('button','写入 Steam','rm-control');go.type='button';
        go.addEventListener('click',()=>void importSaved(item,go));
        row.append(go);
      }
      savedList.append(row);
    }
  }
  async function importSaved(item,node){
    if(busy||!alive())return;
    busy=true;node.disabled=true;say('正在写入 '+item.id+'.o…');
    try{
      const r=await api.luaImportSaved(item.id);
      if(!alive())return;
      if(!r||r.status==='error')throw new Error(r?.message||'写入失败。');
      const name=await rmGameName(api,r.id,item.title);
      if(!alive())return;
      drawResult(r,{name});
      say('导入 '+name+' 成功，重启 Steam 生效。','ok');
      void steamState();
    }catch(e){if(alive())say(String(e?.message||e),'error');}
    finally{busy=false;if(alive()){node.disabled=false;sync();}}
  }

  // ---- stplug-in 里已有的 .o → .lua（只读）--------------------------------
  const box=el('section',undefined,'rm-o-box');
  box.append(el('h3','把 stplug-in 里的 .o 还原成 .lua'),
    el('p','只读，不改 stplug-in。','rm-o-lead'));
  const oActions=el('div',undefined,'rm-imp-btns');
  const scanBtn=el('button','扫描并还原','rm-control rm-primary');scanBtn.type='button';
  const exportBtn=el('button','全部导出为 .lua','rm-control');exportBtn.type='button';
  exportBtn.disabled=true;
  oActions.append(scanBtn,exportBtn);
  const oState=el('p',undefined,'rm-imp-state');oState.setAttribute('role','status');
  const oList=el('div',undefined,'rm-o-list');oList.hidden=true;
  const preview=el('pre',undefined,'rm-o-text');preview.hidden=true;
  box.append(oActions,oState,oList,preview);
  root.append(box);

  function oSay(text,st){
    oState.textContent=text;
    if(st)oState.dataset.state=st;else delete oState.dataset.state;
  }
  function drawList(items){
    oList.hidden=false;oList.replaceChildren();
    preview.hidden=true;preview.textContent='';
    for(const item of items.slice(0,400)){
      const row=el('button',undefined,'rm-o-row');row.type='button';
      row.append(el('span',item.id,'rm-o-id'),
        el('span',item.ok?(item.title||'（没有注释行）'):(item.reason||'解不开'),
          'rm-o-name'+(item.ok?'':' rm-o-bad')),
        el('span',item.ok?((item.depots||0)+' depot · '+item.bytes+' B'):'','rm-o-tag'));
      if(item.ok)row.addEventListener('click',()=>void showOne(item.id,row));
      else row.disabled=true;
      oList.append(row);
    }
  }
  async function showOne(id,row){
    for(const node of oList.children)node.removeAttribute('aria-current');
    row.setAttribute('aria-current','true');
    try{
      const r=await api.oText(id);
      if(!alive())return;
      if(r?.status!=='ok')throw new Error(r?.message||'读不出来。');
      preview.hidden=false;preview.textContent=r.text;
    }catch(e){if(alive()){preview.hidden=false;preview.textContent=String(e?.message||e);}}
  }
  async function scan(){
    if(busy||!alive())return;
    busy=true;scanBtn.disabled=true;oSay('正在解开 stplug-in 里的 .o…');
    try{
      const r=await api.oScan();
      if(!alive())return;
      if(!r||r.status==='error')throw new Error(r?.message||'扫描失败。');
      scanned=r;
      oSay(r.message+(r.bad?(' 有 '+r.bad+' 个没解出来，见列表。'):'')+
        (r.items&&r.items.length<r.total?(' 列表只列前 '+r.items.length+' 个，导出不受影响。'):''),
        r.ok?'ok':'error');
      drawList(r.items);
    }catch(e){scanned=null;if(alive())oSay(String(e?.message||e),'error');}
    finally{busy=false;scanBtn.disabled=false;exportBtn.disabled=!(scanned&&scanned.ok);}
  }
  async function exportAll(){
    if(busy||!alive())return;
    busy=true;exportBtn.disabled=true;
    oSay('正在把还原出来的 Lua 写成文件…');
    try{
      const r=await api.oExport();
      if(!alive())return;
      if(!r||r.status==='error')throw new Error(r?.message||'导出失败。');
      oSay(r.message+(r.failed?(' 有 '+r.failed+' 个没导出。'):''),'ok');
    }catch(e){if(alive())oSay(String(e?.message||e),'error');}
    finally{busy=false;exportBtn.disabled=!(scanned&&scanned.ok);}
  }

  pickBtn.addEventListener('click',()=>picker.click());
  restartBtn.addEventListener('click',()=>void restartSteam());
  revealBtn.addEventListener('click',async()=>{
    try{
      const r=await api.luaReveal();
      if(r?.status!=='ok')say(r?.message||'打开目录失败。','error');
    }catch(e){say(String(e?.message||e),'error');}
  });
  picker.addEventListener('change',()=>{
    const files=Array.from(picker.files||[]);picker.value='';
    if(files.length)void take(files);
  });
  scanBtn.addEventListener('click',()=>void scan());
  exportBtn.addEventListener('click',()=>void exportAll());

  frame.srcdoc='<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"></head><body></body></html>';
  frame.addEventListener('load',()=>{
    const inner=frame.contentDocument;
    if(!inner?.body||!alive())return;
    inner.documentElement.dataset.theme=document.documentElement.dataset.theme||'light';
    const frameTheme=()=>{if(inner.documentElement)inner.documentElement.dataset.theme=document.documentElement.dataset.theme||'light';};
    const frameThemeObs=new MutationObserver(()=>{if(!frame.isConnected){frameThemeObs.disconnect();return;}frameTheme();});
    frameThemeObs.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
    const style=inner.createElement('style');style.textContent=RM_DROP_CSS;inner.head.append(style);
    const area=inner.createElement('div');area.className='drop';
    const line1=inner.createElement('strong');line1.textContent='松手就直接写进 Steam';
    const line2=inner.createElement('span');line2.textContent='拖入 .lua · 或点击选择 · AppID 按内容认';
    area.append(line1,line2);inner.body.append(area);
    inner.body.addEventListener('dragover',e=>{
      e.preventDefault();
      if(e.dataTransfer)e.dataTransfer.dropEffect='copy';
      area.classList.add('over');
    });
    inner.body.addEventListener('dragleave',()=>area.classList.remove('over'));
    inner.body.addEventListener('drop',e=>{
      e.preventDefault();area.classList.remove('over');
      void take(Array.from(e.dataTransfer?.files||[]));
    });
    area.addEventListener('click',()=>{if(!busy)picker.click();});
  });

  sync();steamState();
  Promise.resolve().then(()=>api.luaCopies()).then(r=>{if(alive())drawCopies(r);}).catch(()=>{});
  return root;
}
