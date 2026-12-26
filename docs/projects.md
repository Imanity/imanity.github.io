# Projects 内容维护

最近盘点：2026-12-26（JST）。本次更新 Tamatamatori、Yuuyake、DenshaNihongo，新增 HoshizoraMieru 与 KeshikiEngine，依据各仓库 main 分支的最新提交；其余条目沿用 2026-12-13 的盘点。

项目类型、原有条目与显示顺序在 `src/content/projects.ts`；HoshizoraMieru、KeshikiEngine、Tentaikansoku、SuumoViz、Remote Dashboard、Yuuyake、DenshaNihongo 的三语介绍在 `src/content/projectCatalog.ts`。列表和详情共用这些数据。

## 当前条目与依据

| 项目 | 当前内容 | 主要核对来源 |
| --- | --- | --- |
| Tamatamatori | 摄影预览（2026-12 起由 KeshikiEngine 绘制）、最多四目标的构图搜索与遮挡检查、机位与本地 Agent；Pages 和 VM 部署 | `Tamatamatori/README.md`、`docs/plan/alignment-validation.md`、`THIRD_PARTY_NOTICES.md` |
| HoshizoraMieru | 星空预览，单张、银河拱桥与流星雨规划，离线使用；Pages 部署 | `HoshizoraMieru/README.md`、`docs/roadmap.md`、`docs/architecture.md` |
| KeshikiEngine | 上面两个应用共用的渲染库，以 GitHub Release 发布，没有线上演示 | `KeshikiEngine/README.md`、`docs/architecture.md`、`docs/rendering.md`、`docs/data-sources.md` |
| Tentaikansoku | M5 主要处理链路、分离与对齐、流星与后处理；全景仍在规划 | `Tentaikansoku/README.md`、`docs/progress.md`、`docs/roadmap.md` |
| SuumoViz | 东京、神奈川、埼玉、千叶买房与租房；VM 入口为主要链接，保留东京 Pages 版 | `Suumoviz/suumoviz/README.md`、`docs/vm-deployment.md`、实际 VM 页面 |
| Remote Dashboard | 四个已接入项目、资源历史、任务时间线、维护任务与公网 IP 适配 | `Remote_dashboard/README.md`、`docs/deployment.md`、`server/adapter.mjs` |
| Yuuyake | 火烧云推测、回顾与看板网页，相机采集与每日打分；公开在 VM 的 8082 端口 | `Yuuyake/README.md`、`docs/PROGRESS.md`、`docs/DESIGN.md`、实际 VM 页面 |
| DenshaNihongo | JLPT 单词与语法学习应用，间隔复习、统计与离线同步；部署在 VM，需访问密钥 | `DenshaNihongo/README.md`、`docs/design.md`、`docs/deploy.md`、`data/README.md` |
| Tabi Gallery | 图库组件、地图筛选、管理与 AI 评价 | `Homepage/tabi-gallery/README.md` 及已有本站条目 |
| Personal Homepage | 当前个人站点 | 本仓库源码及已有条目 |

公开边界：

- 不放私人控制台入口或私有源码链接。DenshaNihongo 是需要密钥的单用户应用，仓库私有，语法内容不能公开，因此只作介绍，不放链接，截图也不出现语法内容。
- Yuuyake 按其仓库规则一律写「推测／推測」，不写「预报／予報」，说明不是天气预报，并保留气象厅、Open-Meteo 与国土地理院三处署名。

## 截图来源

| 文件 | 来源与尺寸 |
| --- | --- |
| `tamatamatori.webp` | 2026-12-26 截自 GitHub Pages 线上版，1440×900；机位 35.654, 139.751，离地 40 m，方位 315°，28 mm，2027-01-16 17:20 |
| `hoshizora-mieru.webp` | 2026-12-26 截自 GitHub Pages 线上版，1440×900；纳木错 30.72, 90.97，2027-04-08 05:00（UTC+8），银河拱桥模式 |
| `keshiki-engine.webp` | 2026-12-26 本地运行 v0.20.0 演示页，裁取取景框内的画面，1362×906；参数 `lat=45.9838&lon=7.7606&t=2026-09-20T05:12:00Z&az=259&alt=8&f=32` |
| `yuuyake.webp` | 2026-12-26 截自 VM 线上推测页，1440×900，地图放大一级 |
| `densha-nihongo.webp` | 2026-12-26 本地运行正式构建，使用仓库自带的测试密钥与脚本生成的演示进度；学新词、复习、统计三张手机页面拼成 1440×900 |
| `suumoviz-vm.jpg` | 2026-12-13 实际访问 VM 的首都圈地图，1280×720；保留页面数据日期和覆盖进度 |
| `tentaikansoku.jpg` | 复制自该仓库 `docs/acceptance/metal-2026-12-05/ui_final.jpg`，1440×900；250 张 RAW 实拍验收，使用手动多帧设置，不代表目前默认帧数 |
| `remote-dashboard.jpg` | 本地明确标注的演示模式，1265×712；生产初始凭据失效，未将演示数据描述为生产监测结果 |

上述截图复用现有 `image` 字段，在列表和详情中显示；替代文字与图注均有中、日、英三份。模拟画面与演示数据都在图注中注明。

SuumoViz 与 Yuuyake 的入口都用 VM 当前的公网 IP。IP 改变时需要同步更新这两个项目的在线链接；截图不随部署自动刷新。
