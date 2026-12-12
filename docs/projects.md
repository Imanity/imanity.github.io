# Projects 内容维护

最近盘点：2026-12-13（JST）。本次先将主页 main 快进到 `051c907`，再读取 `D:/Projects` 中的本地项目；其他项目没有执行 pull、部署或修改源码。

项目类型、原有条目与显示顺序在 `src/content/projects.ts`；新增项目和新版 SuumoViz 的三语介绍在 `src/content/projectCatalog.ts`。列表和详情共用这些数据。

## 当前条目与依据

| 项目 | 当前内容 | 主要核对来源 |
| --- | --- | --- |
| Tamatamatori | 摄影预览、最多四目标的构图搜索、机位与本地 Agent；Pages 和 VM 部署 | `Tamatamatori/README.md`、构图搜索与本地部署文档 |
| Tentaikansoku | M5 主要处理链路、分离与对齐、流星与后处理；全景仍在规划 | `Tentaikansoku/README.md`、`docs/progress.md`、`docs/roadmap.md` |
| SuumoViz | 东京、神奈川、埼玉、千叶买房与租房；VM 入口为主要链接，保留东京 Pages 版 | `Suumoviz/suumoviz/README.md`、`docs/vm-deployment.md`、实际 VM 页面 |
| Remote Dashboard | 四个已接入项目、资源历史、任务时间线、维护任务与公网 IP 适配 | `Remote_dashboard/README.md`、`docs/deployment.md`、`server/adapter.mjs` |
| Yuuyake | VM 上的晨昏窗口相机采集；预测模型尚未实现 | `Yuuyake/README.md`、`docs/PROGRESS.md`、`docs/OPERATIONS.md` |
| DenshaNihongo | 本地离线数据与工具，尚无应用界面 | `DenshaNihongo/data/README.md`、`scripts/jp.py`、构建与校验脚本 |
| Tabi Gallery | 图库组件、地图筛选、管理与 AI 评价 | `Homepage/tabi-gallery/README.md` 及已有本站条目 |
| Personal Homepage | 当前个人站点 | 本仓库源码及已有条目 |

通过 SSH 只读检查确认 `tamatamatori`、`suumoviz-api`、`yuuyake-collector`、`remote-dashboard` 四个服务均为 active。没有向公开页面增加私人控制台入口或私有源码链接；DenshaNihongo 只介绍结构与工具，不复制学习素材。

## 截图来源

| 文件 | 来源与尺寸 |
| --- | --- |
| `suumoviz-vm.jpg` | 2026-12-13 实际访问 VM 的首都圈地图，1280×720；保留页面数据日期和覆盖进度 |
| `tentaikansoku.jpg` | 复制自该仓库 `docs/acceptance/metal-2026-12-05/ui_final.jpg`，1440×900；250 张 RAW 实拍验收，使用手动多帧设置，不代表目前默认帧数 |
| `remote-dashboard.jpg` | 本地明确标注的演示模式，1265×712；生产初始凭据失效，未将演示数据描述为生产监测结果 |

上述截图复用现有 `image` 字段，在列表和详情中显示；替代文字与图注均有中、日、英三份。Yuuyake 当前无产品页面、DenshaNihongo 当前无界面，因此不使用虚构截图。

SuumoViz VM 当前使用临时公网 IP。后续 IP 改变时需要同步更新项目的在线链接；截图不随部署自动刷新。
