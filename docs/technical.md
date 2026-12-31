# 技术说明

> 本文描述当前代码结构与运行方式，更新于 2026-11-16。

## 项目定位

`imanity.github.io` 是部署到 GitHub Pages 的个人主页，负责页面、个人资料、项目资料和照片数据。照片展示能力由同级项目 `@imanity/tabi-gallery` 提供，本站不重复实现图库逻辑。

## 技术栈

- React 19 + TypeScript 6
- Vite 8
- Lucide React 图标
- Leaflet + OpenStreetMap 栅格底图
- GitHub Pages + GitHub Actions
- Git LFS 管理照片等二进制资源

## 代码结构

```text
src/
├─ app/          路由表与应用入口组件
├─ components/   站点布局和通用 UI
├─ content/      个人资料与项目数据
├─ gallery/      图库 JSON 加载、校验与共享状态
├─ i18n/         语言检测、界面文案（中日英）与 I18nProvider
├─ pages/        首页、照片、项目、简介和 404 页面
└─ styles/       全站样式
public/
├─ assets/       照片等静态资源
├─ data/         图库清单、照片配置与 i18n 词表
└─ 404.html      GitHub Pages 的单页应用回退
```

## 运行方式

1. `src/main.tsx` 加载全站样式并挂载 React 应用。
2. `src/app/App.tsx` 根据 `window.location.pathname` 匹配路由。
3. 站内链接通过 History API 切换页面，浏览器前进/后退由 `popstate` 同步。
4. 普通内容从 `src/content` 读取；`GalleryProvider` 在运行时读取 `public/data/galleries/index.json`、标签/国家词表及其中登记的图库配置。
5. 照片页从共享图库状态中取得照片，再独立组装瀑布流、排序、地图和标签筛选组件；侧栏以放大的地图为首，支持滚轮缩放及拖动，地图下方不显示地点列表，标签面板放在地图下方且默认折叠，折叠时展示按照片数降序排列的前 5 个标签，展开后显示全部。“默认”在分数上加入最多 ±2 分的随机扰动，使相近分数可交错排列、分差超过 4 分时保持高分在前；未评分照片使用 60 分作为中性值。“评分”严格按分数降序，同分按照片 ID 稳定排序，未评分始终在后；也保留纯随机和拍摄时间正序、倒序。随机种子和所选排序保存在当前标签页的 sessionStorage，筛选和详情往返保持顺序，默认或随机模式点击“换一组”更新种子。旧“评分优先”的会话选择自动映射为“默认”。缺少或无法识别拍摄时间的照片始终位于有效时间照片之后。

足迹页 `/photos/footprint` 由照片页地图标题栏的“足迹”进入，用图库的 `PhotoFootprint` 在接近全屏的地图上显示一段时间内的拍摄地点热力图。本站只负责路由、入口、配色（`global.css` 的 `--heat-1` 至 `--heat-4` 与 `--footprint-tile-filter`，深浅色各一套）和状态：时间范围写入 `?range=`（`1m` / `3m` / `6m` / `1y` / `all` / `2025-04-20..2025-05-07`，默认 `1y`），地图视角写入当前历史记录的 `history.state`，因此从照片详情后退会回到原来的范围和位置。

照片详情使用 `/photos/:photoId` 动态路径。照片卡片链接到对应详情；详情页支持全屏原图、可跳转标签、格式化拍摄时间、Leaflet 地点地图，以及带缩略图的上一张/下一张导航。标签跳转采用 `/photos?tag=<标签>`，照片列表会用该参数初始化筛选状态。

有 `aiReview` 的照片在详情页显示默认折叠的“AI 评价”，展开后展示 0–100 分和评价文字。新增评价在一次调用中生成 `comments.zh-CN`、`comments.en` 和 `comments.ja`，三语共用同一分数。详情组件按 `locale` 属性或 `<html lang>` 选择文本，并响应页面语言变化；数据加载保留所有翻译。旧的 `comment: string` 继续显示，可通过管理器补评生成三语。照片瀑布流采用 ResizeObserver 测量的网格，确保数组前部照片出现在首行，而非按 CSS 多栏先填满左列。

全站在 `html` 上设置 `scrollbar-gutter: stable`，为占位式垂直滚动条预留空间，避免照片加载、筛选或页面切换时因滚动条显隐导致内容横向偏移。

项目详情使用 `/projects/:slug` 动态路径。项目卡片整卡链接到详情，主要链接（在线地址或站内页面）单独作为按钮；详情页展示状态、时间、概述、关键数字、主要功能、实现、数据来源、技术栈与链接，并提供上一个/下一个项目导航。外部链接在新标签页打开。

项目没有引入专用路由库。新增页面时，需要同时新增页面组件并更新 `src/app/routes.ts`；详情类路由通过 `navPath` 指定导航栏中高亮的所属列表。

### 多语言

全站支持简体中文（`zh-CN`）、日语（`ja`）和英语（`en`）。`src/main.tsx` 在挂载前调用 `detectLocale()`：先读 localStorage 的 `locale`，再按 `navigator.languages` 匹配，其余语言一律用英语；随后设置 `<html lang>` 并交给 `I18nProvider`。页头的语言按钮显示语言图标与当前语言（中 / 日 / EN，手机上只显示图标），点开是自定义菜单（`role="menu"` + `menuitemradio`）：打开时焦点落在当前语言，方向键、Home/End 移动，Esc 关闭并把焦点还给按钮，点击外部关闭；鼠标悬停时焦点跟随，同一时间只高亮一项。切换时先更新 `<html lang>`，再保存选择并重新渲染，不刷新页面。

- 界面文案集中在 `src/i18n/messages.ts`，以中文版本的结构为类型，日语和英语必须提供同样的键；带数量或变量的文案写成函数。路由名通过 `routes.ts` 中的 `id` 对应 `messages.routes`。
- 内容（`profile.ts`、`projects.ts`）中需要翻译的字段使用 `Localized<T>`（按 locale 为键的对象），页面通过 `useI18n().localize()` 取当前语言；时间段的“至今”由 `formatPeriod` 按语言替换，列表（如照片页的国家）用 `Intl.ListFormat` 连接。
- 照片本身的标题、描述和地点名称不翻译。标签和国家名来自词表：`GalleryProvider` 只下载一次原始配置，按当前语言重新解析照片；`localizeTag` 把任意语言或 ID 写成的标签换成当前语言，因此 `/photos?tag=山` 在英文下也会选中 Mountain。切换语言时照片浏览区重新挂载，已选筛选随之清空。
- 照片组件来自 `@imanity/tabi-gallery`，本站把当前 locale 显式传给各组件，日期格式也随之变化。
- 日语页面在 `:root:lang(ja)` 下使用 Inter（拉丁字母）+ 苹果设备的冬青黑体，其他平台用自托管的 Noto Sans JP（`@fontsource-variable/noto-sans-jp`，按 unicode-range 切片，只下载页面用到的字；中文和英文页面不引用它，因此不会下载）。日文字体排在系统字体和中文字体之前，避免汉字显示为中文字形。排版上正文加 0.03em 字距并使用 `line-break: strict`，标题与按钮、标签等界面文字开启 `palt` 比例字宽，标题和导语用 `word-break: auto-phrase` 按词组断行。

### GitHub Pages 路由回退

GitHub Pages 直接访问 `/photos` 等路径时会先返回 `public/404.html`。该文件把原路径放入 `redirect` 查询参数并跳回根路径，`src/main.tsx` 再恢复原地址，随后由前端路由渲染对应页面。

## 内容维护

- 界面文案：`src/i18n/messages.ts`（中日英三份，键必须一致）
- 个人资料：`src/content/profile.ts`（`text` 与每段经历的 `text` 按语言填写）
- 项目列表与详情：`src/content/projects.ts` 与 `src/content/projectCatalog.ts`（前者定义类型与顺序；`slug` 决定详情页地址，`links` 的第一项为主要入口；`text`、链接名与截图说明按语言填写）
- 项目截图：`public/assets/projects/` 中的 WebP / JPEG，在项目的 `image` 中登记真实尺寸、替代文字与图注；来源、部署状态与本次盘点见 [Projects 内容维护](projects.md)
- 图库清单：`public/data/galleries/index.json`
- 照片配置：`public/data/galleries/*.json`
- 标签和国家词表：`public/data/gallery-taxonomy.json`
- 照片文件：`public/assets/photos/<gallery-id>/`

每份图库 JSON 包含 `version`、`id`、`title` 和 `photos`。照片中的 `tags` 和 `location.country` 保存稳定 ID；保存时，国家会同步为第一个 tag，切换国家则替换旧的国家 tag。词表以 locale 为键保存显示名称和旧值别名。站点根据 HTML `lang` 选择翻译，并兼容尚未迁移的旧中文值。加载时会验证配置结构、坐标、图片尺寸和跨图库照片 ID；图片路径以站点公开根目录为基准。

图片导入和元数据编辑复用 `tabi-gallery/tools`：

```powershell
npm run tools:images -- --input D:\Photos\raw --output .\public\assets\photos\travel --config .\public\data\galleries\travel.json --gallery travel --title "Travel"
npm run tools:gallery -- --open
```

图片导入默认追加到已有配置，继续现有编号，并按原图内容哈希跳过重复照片。每个图库使用独立配置和照片目录；只有显式传入 `--mode replace` 才会替换照片列表。

新增照片默认在本机排队调用已登录的 Codex CLI 评价。管理器支持自定义 prompt、模型和超时、单张或批量补评、失败重试与关闭自动评价；命令行导入可用 `--no-ai` 跳过。`.tabi-gallery/` 保存未提交的设置与持久化队列，公开 JSON 只保存 `aiReview` 结果。后台写回与元数据保存共用文件锁，保存表单不会覆盖后台新生成的评价。具体设置与命令见相邻 `tabi-gallery/docs/ai-photo-reviews.md`。

可视化管理器可维护 locale、标签、国家及翻译，并在照片编辑区通过复选框和下拉框引用词表。标签或国家仍被图库使用时，后端会拒绝删除对应词条。

管理器支持先选择配置目录，再通过文件列表选取或新建图库。导入时可为新增照片设置默认位置，编辑时可为单张照片打开地图选点弹窗；地图复用展示端的 Leaflet + OSM 组件，支持点击、拖动标记与手工坐标输入。取消选点不修改照片，应用后继续自动保存。组件库的 `npm run build` 会生成管理器前端资源；消费者启动命令直接使用该构建结果。

地图默认使用 Leaflet + OSM，不需要 API key。可通过图库组件的 `mapOptions` 配置瓦片 URL、署名和缩放上限。使用条件、迁移与排查方法见 [地图配置](maps.md)。

## 本地依赖关系

当前 `package.json` 通过 `file:../tabi-gallery` 依赖图库包，Vite 又将包入口直接映射到相邻仓库源码：

```text
D:\Projects\
├─ imanity.github.io\
└─ tabi-gallery\
```

因此本地开发和 CI 都需要这两个项目。`react` 与 `react-dom` 在 Vite 中做了去重，避免站点与图库加载两份 React。

## 常用命令

```powershell
npm install          # 安装依赖
npm run dev          # 启动开发服务器
npm run typecheck    # TypeScript 检查
npm run build        # 类型检查并生成 dist/
npm run preview      # 预览生产构建
```

## 部署

`.github/workflows/deploy.yml` 在 `main` 分支更新时执行：

1. 拉取本站（包含 Git LFS 文件）和 `tabi-gallery`；
2. 检查照片目录中没有残留 LFS 指针文件；
3. 使用 Node.js 24 安装依赖并构建；
4. 上传 `dist/` 并部署到 GitHub Pages。

私有的 `tabi-gallery` 仓库需要配置 `TABI_GALLERY_TOKEN`；公开仓库可使用默认的 GitHub token。

## 当前技术边界

- 站点是纯静态前端，没有服务端、数据库或登录系统。
- 个人与项目内容维护在 TypeScript 中，照片配置维护在公开 JSON 中；没有 CMS。
- 地图使用 Leaflet + OSM 和 Supercluster，支持固定像素标记、国家级/坐标距离分级聚类、单个标记筛选照片和自定义瓦片源；单张照片标记悬浮时会在地点名称下方显示缩略图，多张照片的聚合点仍只显示地点。
- 自动化仅覆盖构建部署，尚无单元测试、端到端测试和 lint 命令。
- 图库发布到 npm 前，本站不能脱离相邻的 `tabi-gallery` 仓库独立构建。
