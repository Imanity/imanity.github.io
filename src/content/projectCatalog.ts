import type { Project } from './projects'

const github = { 'zh-CN': 'GitHub', ja: 'GitHub', en: 'GitHub' }

export const suumoviz: Project = {
  slug: 'suumoviz',
  name: 'SuumoViz',
  status: 'active',
  period: '2026.9 - Present',
  tags: ['Python', 'React', 'MapLibre', 'SQLite', 'GCP'],
  links: [
    {
      kind: 'site',
      label: { 'zh-CN': '首都圈地图', ja: '首都圏マップ', en: 'Greater Tokyo map' },
      href: 'http://35.189.153.229:8080/',
    },
    {
      kind: 'site',
      label: { 'zh-CN': '东京地图 · Pages 版', ja: '東京マップ · Pages 版', en: 'Tokyo map · Pages edition' },
      href: 'https://imanity.github.io/suumoviz/',
    },
    { kind: 'repo', label: github, href: 'https://github.com/Imanity/suumoviz' },
  ],
  image: {
    src: '/assets/projects/suumoviz-vm.jpg',
    width: 1280,
    height: 720,
    alt: {
      'zh-CN': 'SuumoViz 首都圈房价地图：左侧条件筛选、中间分区着色地图、右侧区域统计与近七天变化',
      ja: 'SuumoViz の首都圏住宅価格マップ。左に絞り込み、中央に地域別の色分け地図、右に地域統計と直近7日間の変化',
      en: 'SuumoViz Greater Tokyo housing map with filters, a choropleth map, area statistics and changes over the last seven days',
    },
    caption: {
      'zh-CN': 'GCP VM 实际页面 · 2026-12-13 · 东京、神奈川、埼玉、千叶的中古公寓',
      ja: 'GCP VM の実画面 · 2026-12-13 · 東京・神奈川・埼玉・千葉の中古マンション',
      en: 'Live GCP VM · 2026-12-13 · Used condos in Tokyo, Kanagawa, Saitama and Chiba',
    },
  },
  text: {
    'zh-CN': {
      summary: '首都圈买房与租房地图：按区域比较价格、租金和每周走势。',
      overview: [
        '从 SUUMO 列表页采集东京、神奈川、埼玉与千叶的房源，在地图上按区市町村、町、丁目比较挂牌价格和租金。GCP VM 独立采集并提供查询，原东京 GitHub Pages 版仍保留。',
        '买房按七天、租房按十四天轮转采集。地图、区域排行和每周走势跟随房屋类别、户型、面积与房龄筛选；首轮尚未完成的地区会显示覆盖进度。',
      ],
      features: [
        { title: '地图与区域分析', description: '三级区域随缩放切换，可查看总价、单价的均值与中位数、在售套数，以及近七天新收录、调价、重新上架与下架观察。' },
        { title: '买房与租房', description: '支持中古／新建公寓、中古／新建独栋与租房；租金包含管理费、共益费，筛选后重新计算区域统计。' },
        { title: '轮转采集与每周快照', description: '逐页保存采集进度，失败后可续跑；保留每周区域快照，完整覆盖并经过宽限期后才连接可比较的走势。' },
        { title: '只展示区域汇总', description: '数据库只保留统计字段与快照，不保存单套房源名称、地址、链接或单条历史；价格指标至少三个有效样本才展示。' },
      ],
      implementation: [
        'Python 采集与只读聚合 API，SQLite WAL 存储；React + TypeScript + MapLibre GL JS 绘制地图。',
        'GCP VM 上由 systemd 调度、Nginx 提供入口，并接入 Remote Dashboard 的状态、日志和部署。',
        '遵循 robots.txt，请求间隔至少五秒；遇到 403、429 或验证码停止，并保留冷却状态。',
        'VM 与 Pages 各自运行：新版在 main 开发，东京静态版使用 pages-stable。VM 当前入口使用临时公网 IP。',
      ],
      credits: ['房源：SUUMO 列表页', '底图：国土地理院；地址匹配：国土交通省位置参照情報', '区域边界：e-Stat 国勢調査 2020 小地域'],
    },
    ja: {
      summary: '首都圏の売買・賃貸マップ。地域別の価格、家賃、週ごとの推移を比較。',
      overview: [
        'SUUMO の一覧ページから東京・神奈川・埼玉・千葉の物件を収集し、市区町村・町・丁目ごとに募集価格と家賃を可視化します。GCP VM が独立して収集・集計し、従来の東京版 GitHub Pages も残しています。',
        '売買は7日、賃貸は14日のローテーションで収集。物件種別・間取り・面積・築年数で地図、ランキング、週ごとの推移を絞り込めます。初回収集中の地域はカバー状況を表示します。',
      ],
      features: [
        { title: '地図と地域分析', description: 'ズームに合わせて3段階の地域を切り替え、総額・平米単価の平均と中央値、掲載件数、直近7日間の新規・価格変更・再掲載・掲載終了の観測を表示。' },
        { title: '売買と賃貸', description: '中古・新築マンション、中古・新築一戸建て、賃貸に対応。家賃は管理費・共益費込みで、条件に応じて地域統計を再計算します。' },
        { title: '巡回収集と週次スナップショット', description: 'ページごとに進捗を保存し、中断後も再開可能。地域の週次スナップショットを残し、一巡と猶予期間が終わってから比較可能な推移を表示します。' },
        { title: '地域集計のみ公開', description: '保存するのは統計項目とスナップショットで、物件名・住所・リンク・個別履歴は保存しません。価格の表示には有効サンプルが3件以上必要です。' },
      ],
      implementation: [
        'Python の収集器と読み取り専用集計 API、SQLite WAL。地図は React + TypeScript + MapLibre GL JS。',
        'GCP VM 上で systemd が定期実行し、Nginx が配信。Remote Dashboard に状態・ログ・デプロイを統合。',
        'robots.txt を確認し、リクエスト間隔は最低5秒。403・429・CAPTCHA で停止し、待機状態を保存。',
        'VM と Pages は独立して稼働。新版は main、東京の静的版は pages-stable。VM の入口は現在一時的な外部 IP。',
      ],
      credits: ['物件：SUUMO 一覧ページ', '地図：国土地理院、住所照合：国土交通省位置参照情報', '地域境界：e-Stat 国勢調査2020 小地域'],
    },
    en: {
      summary: 'A Greater Tokyo housing map for comparing asking prices, rents and weekly trends by area.',
      overview: [
        'Collects SUUMO listing pages across Tokyo, Kanagawa, Saitama and Chiba and maps asking prices and rents at municipality, town and chōme levels. A GCP VM collects and serves its own data; the original Tokyo GitHub Pages edition remains available.',
        'For-sale listings follow a seven-day rotation and rentals a fourteen-day rotation. Property type, layout, area and building age filter the map, rankings and weekly trends together. Regions still in their first collection cycle show coverage progress.',
      ],
      features: [
        { title: 'Maps and area analysis', description: 'Three geographic levels follow the zoom. Compare mean and median total and unit prices, stock counts, and newly observed listings, price changes, relistings and removals over seven days.' },
        { title: 'Buying and renting', description: 'Covers new and used condos and detached houses, plus rentals. Rent includes management and common service fees; area statistics are recalculated for each filter.' },
        { title: 'Rotating collection and weekly snapshots', description: 'Progress is saved after each page so interrupted runs can resume. Weekly area snapshots produce comparable trends after a full cycle and grace period.' },
        { title: 'Area aggregates only', description: 'Stores statistical fields and snapshots, without individual property names, addresses, links or histories. Price metrics require at least three valid samples.' },
      ],
      implementation: [
        'Python collector and read-only aggregation API with SQLite WAL; React, TypeScript and MapLibre GL JS for the map.',
        'Runs on a GCP VM with systemd scheduling and Nginx, with status, logs and deployment integrated into Remote Dashboard.',
        'Checks robots.txt and waits at least five seconds between requests. A 403, 429 or CAPTCHA stops collection and persists a cooldown.',
        'VM and Pages run independently: main develops the new edition, while pages-stable supplies the static Tokyo edition. The VM currently uses an ephemeral public IP.',
      ],
      credits: ['Listings: SUUMO listing pages', 'Base map: GSI Tiles; address matching: MLIT location reference data', 'Area boundaries: e-Stat 2020 Census small-area data'],
    },
  },
}

export const tentaikansoku: Project = {
  slug: 'tentaikansoku',
  name: 'Tentaikansoku',
  status: 'active',
  period: '2026.11 - Present',
  tags: ['Python', 'React', 'FastAPI', 'OpenCV', 'CUDA / Metal'],
  links: [{ kind: 'repo', label: github, href: 'https://github.com/Imanity/Tentaikansoku' }],
  image: {
    src: '/assets/projects/tentaikansoku.jpg',
    width: 1440,
    height: 900,
    alt: {
      'zh-CN': 'Tentaikansoku 星空处理界面：左侧原片、中央银河与流星合成结果、右侧导出选项，下方显示管线和日志',
      ja: 'Tentaikansoku の星景処理画面。左に元画像、中央に天の川と流星の合成結果、右に書き出し設定、下に処理工程とログ',
      en: 'Tentaikansoku with source frames, a Milky Way and meteor composite, export options, processing stages and logs',
    },
    caption: {
      'zh-CN': '本地处理界面 · 2026-12-05 的 250 张 RAW 实拍验收，手动多帧堆栈',
      ja: 'ローカル処理画面 · 2026-12-05、RAW 250枚の実写検証、複数フレームのスタック設定',
      en: 'Local processing · 250 real RAW frames, 2026-12-05, with multiple-frame stacking selected',
    },
  },
  text: {
    'zh-CN': {
      summary: '本地星空风光处理：RAW 导入、天地分离、星点对齐、流星识别与合成。',
      overview: [
        '把固定机位或赤道仪跟踪拍摄的星空序列处理成成片。浏览器中的工作台展示原片、处理管线、中间预览与日志，计算由本地 Python 引擎完成。',
        '目前已实现到 M5 的主要处理链路：导入后手动开始，依次审核帧、天空蒙版、对齐与流星，再完成天地合成和导出。全景拼接仍在后续计划中。',
      ],
      features: [
        { title: 'RAW 与校准', description: '支持常见相机 RAW、TIFF、JPEG、PNG、FITS，以及暗场、平场、偏置帧；提供质量分析、基准帧推荐和镜头校正。' },
        { title: '天空与地景分别处理', description: '本地天空分割结合时序信息和画笔修正；星点对齐后分别选择天空、地景帧数。当前默认各一张，可手动增加。' },
        { title: '流星与后处理', description: '检测并审核流星候选，提取后贴回成片；支持去背景梯度、缩星、逐颗流星显隐与亮度调整，以及局部草稿预览。' },
        { title: '分层结果与导出', description: '查看合成、天空与地景图层，导出 16-bit TIFF、PNG 或 JPEG；可选接入本地外部 Hα 观测数据。' },
      ],
      implementation: [
        'Python + FastAPI、NumPy、OpenCV、rawpy 与 SQLite；React + TypeScript 工作台使用 Mantine、TanStack Query 和 OpenSeadragon。',
        '处理能力统一为带参数 schema 的算子，通过依赖图、缓存和进程池执行；修改参数后重算受影响的下游。',
        '可选 CUDA 或 Apple Silicon Metal 加速时间背景与堆栈合并，不可用时回退 CPU；原片保持只读。',
      ],
    },
    ja: {
      summary: 'ローカルの星景処理。RAW 読み込み、天地分離、星の位置合わせ、流星検出と合成。',
      overview: [
        '固定撮影や赤道儀で撮った星空の連続写真を仕上げるツールです。ブラウザの作業画面で元画像・処理工程・途中結果・ログを確認し、計算はローカルの Python エンジンが行います。',
        'M5 までの主要工程を実装済み。読み込み後に処理を開始し、フレーム・天空マスク・位置合わせ・流星を順に確認して、天地合成と書き出しへ進みます。パノラマ合成は今後の予定です。',
      ],
      features: [
        { title: 'RAW とキャリブレーション', description: '主なカメラ RAW、TIFF・JPEG・PNG・FITS、ダーク・フラット・バイアスフレームに対応。品質分析、基準フレーム推薦、レンズ補正を備えます。' },
        { title: '空と地景を別々に処理', description: 'ローカルの天空分割と時系列情報を使い、ブラシでも修正可能。星の位置合わせ後、空と地景の枚数を個別に選択します。現在の初期値は各1枚で、手動で増やせます。' },
        { title: '流星と仕上げ', description: '候補を検出・確認して流星を抽出し、完成画像へ合成。背景勾配除去、星の縮小、流星ごとの表示・明るさ調整、部分プレビューに対応。' },
        { title: 'レイヤーと書き出し', description: '合成・天空・地景を確認し、16-bit TIFF、PNG、JPEG で書き出せます。ローカルの外部 Hα 観測データも任意で利用可能。' },
      ],
      implementation: [
        'Python + FastAPI、NumPy、OpenCV、rawpy、SQLite。React + TypeScript の作業画面に Mantine、TanStack Query、OpenSeadragon を使用。',
        'パラメータ schema を持つ演算子を依存グラフ・キャッシュ・プロセスプールで実行し、変更の影響を受ける後段のみ再計算。',
        '時間背景とスタック合成は CUDA または Apple Silicon Metal を任意で利用し、使用できない場合は CPU に切り替え。元画像は読み取り専用。',
      ],
    },
    en: {
      summary: 'Local nightscape processing: RAW import, sky separation, star alignment, meteor detection and compositing.',
      overview: [
        'Processes fixed-tripod or tracked nightscape sequences into finished images. A browser workbench shows source frames, processing stages, intermediate previews and logs, while a local Python engine does the computation.',
        'The main pipeline through M5 is implemented. Start processing after import, review frames, sky masks, alignment and meteors, then composite and export. Panorama stitching remains planned.',
      ],
      features: [
        { title: 'RAW and calibration', description: 'Supports common camera RAW formats, TIFF, JPEG, PNG and FITS, plus dark, flat and bias frames. Includes quality analysis, reference-frame recommendations and lens correction.' },
        { title: 'Separate sky and ground processing', description: 'Local sky segmentation combines temporal information with brush corrections. After star alignment, select sky and ground frame counts independently; both currently default to one and can be increased.' },
        { title: 'Meteors and finishing', description: 'Detect and review meteor candidates, extract them and paste them into the composite. Includes gradient removal, star reduction, individual meteor visibility and brightness, and local draft previews.' },
        { title: 'Layers and export', description: 'Inspect composite, sky and ground layers and export 16-bit TIFF, PNG or JPEG. Local external Hα observations can optionally be incorporated.' },
      ],
      implementation: [
        'Python, FastAPI, NumPy, OpenCV, rawpy and SQLite; a React and TypeScript workbench with Mantine, TanStack Query and OpenSeadragon.',
        'Schema-based operators run through a dependency graph, cache and process pool. Parameter changes recompute the affected downstream stages.',
        'Optional CUDA or Apple Silicon Metal accelerates temporal backgrounds and stack merging, with CPU fallback. Source images remain read-only.',
      ],
    },
  },
}

export const remoteDashboard: Project = {
  slug: 'remote-dashboard',
  name: 'Remote Dashboard',
  status: 'active',
  period: '2026.12 - Present',
  tags: ['React', 'Fastify', 'SQLite', 'systemd', 'GCP'],
  links: [],
  image: {
    src: '/assets/projects/remote-dashboard.jpg',
    width: 1265,
    height: 712,
    alt: {
      'zh-CN': 'Remote Dashboard 本地演示界面，展示 VM 资源与任务时间线',
      ja: 'Remote Dashboard のローカルデモ。VM リソースとタスクのタイムライン',
      en: 'Remote Dashboard local demo showing VM resources and a task timeline',
    },
    caption: {
      'zh-CN': '本地演示数据 · 生产控制台已在 GCP VM 部署，仅限管理员登录',
      ja: 'ローカルのデモデータ · 本番は GCP VM で稼働、管理者ログインが必要',
      en: 'Local demo data · Production runs on a GCP VM with administrator sign-in',
    },
  },
  text: {
    'zh-CN': {
      summary: '私人 VM 服务控制台：查看资源、定时任务与日志，管理重启和部署。',
      overview: [
        '把 GCP VM 上分散的 systemd 服务集中到一个控制台。目前实际接入 Tamatamatori、SuumoViz、Yuuyake 和控制台自身；生产入口需要管理员登录。',
        '总览显示主机资源、各项目状态和任务时间线。展开项目可看 CPU／内存历史与关联服务；运行日志、维护任务输出和操作记录分别可查。',
      ],
      features: [
        { title: '过去与未来的任务', description: '时间线展示过去二十四小时的实际运行和未来二十四小时的计划，区分成功、失败、运行中及随机延迟窗口。' },
        { title: '资源历史与日志', description: '按项目展示 CPU、内存与七天历史，读取主服务和关联定时器日志，支持筛选与持续刷新。' },
        { title: '独立维护任务', description: '重启和部署经确认后执行，维护进程独立于网页与 Dashboard；关闭页面或重启控制台后仍可查看结果。' },
        { title: '公网 IP 自动适配', description: '读取 GCP 元数据检测外部 IP 变化，协调证书、Nginx 和登录来源；失败时退避与回滚。' },
      ],
      implementation: [
        'React + TypeScript、Fastify 和 SQLite；systemd 常驻运行，Nginx 提供 HTTPS。',
        '专用 helper 按项目、操作和日志单元白名单执行；会话、CSRF、来源检查和审计记录覆盖管理 API。',
        '部署使用已推送的分支、标签或完整提交号，各项目保留自己的构建与健康检查流程。',
      ],
    },
    ja: {
      summary: '個人用 VM 管理画面。リソース、定期タスク、ログを確認し、再起動とデプロイを管理。',
      overview: [
        'GCP VM の systemd サービスを一つの画面に集約。現在は Tamatamatori、SuumoViz、Yuuyake と管理画面自身を接続済みです。本番の利用には管理者ログインが必要です。',
        '概要にはホストのリソース、各プロジェクトの状態、タスクのタイムラインを表示。プロジェクトを展開すると CPU・メモリ履歴と関連サービスを確認でき、実行ログや保守作業の出力・履歴も参照できます。',
      ],
      features: [
        { title: '過去と未来のタスク', description: '過去24時間の実行と未来24時間の予定を表示。成功・失敗・実行中・ランダム遅延の時間帯を区別します。' },
        { title: 'リソース履歴とログ', description: 'プロジェクトごとの CPU・メモリと7日間の履歴、主サービスや関連タイマーのログを表示。絞り込みと継続更新に対応。' },
        { title: '独立した保守タスク', description: '確認後に再起動・デプロイを実行。作業はページや管理画面から独立し、ページを閉じたり管理画面を再起動した後も結果を確認できます。' },
        { title: '外部 IP 変更への追従', description: 'GCP メタデータで IP 変更を検出し、証明書・Nginx・ログイン元を更新。失敗時は待機して再試行・ロールバックします。' },
      ],
      implementation: [
        'React + TypeScript、Fastify、SQLite。systemd で常駐し、Nginx が HTTPS を提供。',
        '専用 helper がプロジェクト・操作・ログ単位の許可リストを適用。管理 API はセッション、CSRF、送信元確認、監査ログを使用。',
        'デプロイ対象は push 済みのブランチ・タグ・完全なコミット番号。ビルドと正常性確認は各プロジェクトの手順を利用。',
      ],
    },
    en: {
      summary: 'A private VM console for resources, scheduled tasks, logs, restarts and deployment.',
      overview: [
        'Brings systemd services on a GCP VM into one console. Tamatamatori, SuumoViz, Yuuyake and the dashboard itself are connected in production, which requires administrator sign-in.',
        'The overview shows host resources, project status and a task timeline. Expand a project for CPU and memory history and related units; inspect service logs, maintenance output and operation records.',
      ],
      features: [
        { title: 'Past runs and upcoming tasks', description: 'A timeline shows actual runs over the past 24 hours and schedules for the next 24, distinguishing success, failure, running jobs and randomized delay windows.' },
        { title: 'Resource history and logs', description: 'Per-project CPU and memory with seven days of history, plus logs for primary services and related timers, with filters and continuous refresh.' },
        { title: 'Independent maintenance jobs', description: 'Confirmed restarts and deployments run independently of the page and dashboard process. Results remain available after closing the page or restarting the console.' },
        { title: 'Public IP adaptation', description: 'Detects external IP changes through GCP metadata and coordinates certificates, Nginx and the login origin, with backoff and rollback on failure.' },
      ],
      implementation: [
        'React, TypeScript, Fastify and SQLite, kept running by systemd and served over HTTPS through Nginx.',
        'A dedicated helper enforces project, action and log-unit allowlists. Management APIs use sessions, CSRF protection, origin checks and audit records.',
        'Deploys pushed branches, tags or full commit IDs using each project’s own build and health-check workflow.',
      ],
    },
  },
}

export const hoshizoraMieru: Project = {
  slug: 'hoshizora-mieru',
  name: 'HoshizoraMieru',
  status: 'active',
  period: '2026.12 - Present',
  tags: ['React', 'TypeScript', 'WebGL2', 'KeshikiEngine', 'PWA'],
  links: [
    {
      kind: 'site',
      label: { 'zh-CN': '在线使用', ja: 'アプリを開く', en: 'Open app' },
      href: 'https://imanity.github.io/HoshizoraMieru/',
    },
    { kind: 'repo', label: github, href: 'https://github.com/Imanity/HoshizoraMieru' },
  ],
  image: {
    src: '/assets/projects/hoshizora-mieru.webp',
    width: 1440,
    height: 900,
    alt: {
      'zh-CN': 'HoshizoraMieru 的银河拱桥规划：纳木错的星空上叠着八张画框与拍摄顺序，右侧是拼接方案，下方是整夜的时间轴',
      ja: 'HoshizoraMieru の天の川アーチ計画。ナムツォの星空に8枚の撮影枠と順番を重ね、右に合成プラン、下に一晩のタイムライン',
      en: 'Milky Way arch planning in HoshizoraMieru: eight numbered frames over the sky at Namtso, the panorama plan on the right and a whole-night timeline below',
    },
    caption: {
      'zh-CN': '线上版 · 纳木错，2027-04-08 05:00 的银河拱桥规划（模拟画面）',
      ja: '公開版 · ナムツォ、2027-04-08 05:00 の天の川アーチ計画（シミュレーション）',
      en: 'Live app · Planning a Milky Way arch at Namtso, 2027-04-08 05:00 (simulated view)',
    },
  },
  text: {
    'zh-CN': {
      summary: '星空预览与拍摄规划：看到某地某时真实的天空，据此规划银河与流星雨。',
      overview: [
        '选好机位和时间，就能看到那里白天、晨昏与夜晚的天空：银河、日月行星、深空天体，以及铺着卫星影像的真实山体、积雪、水面、建筑与树林。画面可以按相机参数显示，也可以按肉眼观感显示。',
        '在这片天空上直接规划拍摄：单张构图、银河拱桥接片，或整晚的流星雨。计划和机位都写在链接里，可以分享；保存机位后，没有网络的野外也能打开。',
        '画面由 KeshikiEngine 渲染，它最初就是从这个项目里拆出来的，现在与 Tamatamatori 共用。',
      ],
      features: [
        { title: '真实的星空', description: '星点、银河与黄道光按物理亮度计算，月光、光污染与晨昏自然地影响能看到多少星；放大后可见月面和 M31、M42 等深空影像。' },
        { title: '银河拱桥', description: '按相机、焦距和重叠比例算出几列几行、每张的指向与云台步距，叠在天空上预览，并计入山体遮挡给出当晚的最佳时段。' },
        { title: '流星雨', description: '按辐射点高度、月光与光污染估计整晚的数量，模拟堆栈后的画面，并生成按时间排列的拍摄计划。' },
        { title: '单张取景', description: '画框直接画在天空上，可拖动、旋转与吸附；进入取景器即为成片范围，并按 NPF 与 500 法则给出不拖线的快门。' },
        { title: '天气与天象', description: '接入分层云量、雨雪、云海与光污染；预告日月食、空间站过境与极光，彗星和天体可查升起、中天与落下时刻。' },
        { title: '离线与分享', description: '保存机位后可离线查看星空、地景与上次的预报；机位、时间、视角和计划都在网址中，不经过服务器。天体标注支持中、英、日文。' },
      ],
      implementation: [
        'React + Zustand + TypeScript，Vite 构建为纯静态站点；检查通过后由 GitHub Actions 发布到 GitHub Pages。',
        '规划算法是纯函数，不依赖画面与网络，拱桥试算表作为回归测试。',
        '太阳、月球与行星的位置与 JPL Horizons 对照，四地四个时刻的最大误差为 18 角秒。',
        'Service Worker 与 Cache Storage 保存程序和机位数据，更新时只下载有变化的文件。',
      ],
      credits: [
        '渲染与天文：KeshikiEngine',
        '星空：HYG 星表、DSS、NASA/GSFC Deep Star Maps',
        '地面：Mapterhorn、EOxCloudless、OpenStreetMap、Overture Maps、国土交通省 PLATEAU',
        '天气：Open-Meteo；光污染：New World Atlas（Falchi 等 2016）',
      ],
    },
    ja: {
      summary: '星空プレビューと撮影計画。その場所・その時刻の空を見て、天の川や流星群の撮影を組み立てます。',
      overview: [
        '撮影地と時刻を選ぶと、昼・薄明・夜の空が見えます。天の川、太陽・月・惑星、深宇宙天体に加え、衛星画像を貼った実際の山、積雪、水面、建物、森林も描画します。カメラの設定に合わせた写り方と、肉眼での見え方を切り替えられます。',
        'その空の上で、1枚の構図、天の川アーチのパノラマ、一晩の流星群の撮影を計画できます。計画と撮影地はリンクに含まれるので共有でき、撮影地を保存しておけば電波のない現地でも使えます。',
        '描画は KeshikiEngine が担当します。もともとこのプロジェクトから切り出したもので、現在は Tamatamatori と共用しています。',
      ],
      features: [
        { title: '実際に近い星空', description: '星・天の川・黄道光を物理的な輝度で計算し、月明かり、光害、薄明によって見える星の数が自然に変わります。拡大すると月面や M31・M42 などの画像も見られます。' },
        { title: '天の川アーチ', description: 'カメラ、焦点距離、重なりの割合から列数と行数、各カットの向き、雲台の送り角を計算して空に重ねて表示。山による遮蔽も考慮し、その夜の最適な時間帯を示します。' },
        { title: '流星群', description: '放射点の高度、月明かり、光害から一晩の出現数を見積もり、比較明合成した画面をシミュレーション。時間順の撮影計画も作成します。' },
        { title: '1枚の構図', description: '撮影枠を空に直接描き、ドラッグ・回転・吸着で調整。ファインダーに入ると写る範囲だけを表示し、NPF と 500 ルールで星が流れないシャッター速度を示します。' },
        { title: '天気と天文現象', description: '層別の雲量、雨雪、雲海、光害を反映。日食・月食、宇宙ステーションの通過、オーロラを知らせ、彗星や天体の出没・南中時刻も確認できます。' },
        { title: 'オフラインと共有', description: '保存した撮影地は、星空・地形・前回の予報をオフラインで表示できます。撮影地・時刻・視点・計画は URL に入り、サーバーには送りません。天体名は中国語・英語・日本語に対応。' },
      ],
      implementation: [
        'React + Zustand + TypeScript。Vite で静的サイトとしてビルドし、チェック通過後に GitHub Actions が GitHub Pages へ公開。',
        '計画のアルゴリズムは画面や通信に依存しない純粋関数で、アーチの試算表を回帰テストに使用。',
        '太陽・月・惑星の位置を JPL Horizons と照合し、4地点・4時刻での最大誤差は18秒角。',
        'Service Worker と Cache Storage でプログラムと撮影地のデータを保存し、更新時は変わったファイルだけを取得。',
      ],
      credits: [
        '描画と天文計算：KeshikiEngine',
        '星空：HYG 星表、DSS、NASA/GSFC Deep Star Maps',
        '地上：Mapterhorn、EOxCloudless、OpenStreetMap、Overture Maps、国土交通省 PLATEAU',
        '天気：Open-Meteo、光害：New World Atlas（Falchi ほか 2016）',
      ],
    },
    en: {
      summary: 'A night-sky preview and shooting planner: see the real sky for a place and time, then plan Milky Way and meteor shots.',
      overview: [
        'Pick a spot and a time to see its sky by day, twilight or night: the Milky Way, sun, moon, planets and deep-sky objects above real mountains textured with satellite imagery, plus snow, water, buildings and woodland. Switch between what a camera would record and what your eyes would see.',
        'Plan directly on that sky: a single frame, a stitched Milky Way arch or a whole night of meteors. Plans and locations live in the link, so they can be shared, and a saved location also opens in the field without a connection.',
        'KeshikiEngine draws the scene. It was originally split out of this project and is now shared with Tamatamatori.',
      ],
      features: [
        { title: 'A realistic sky', description: 'Stars, the Milky Way and zodiacal light are computed as physical brightness, so moonlight, light pollution and twilight naturally change how much you can see. Zoom in for the lunar surface and objects such as M31 and M42.' },
        { title: 'Milky Way arch', description: 'Works out columns, rows, the aim of every frame and the head rotation from your camera, focal length and overlap, overlays them on the sky, and suggests the best time that night with mountains taken into account.' },
        { title: 'Meteor showers', description: 'Estimates the count for the night from radiant altitude, moonlight and light pollution, simulates the stacked result and builds a timed shooting plan.' },
        { title: 'Single frames', description: 'Drag, rotate and snap a frame drawn on the sky, then enter the viewfinder to see exactly what the photo covers. NPF and 500-rule limits suggest shutter speeds without star trails.' },
        { title: 'Weather and sky events', description: 'Layered clouds, rain, snow, seas of cloud and light pollution shape the view. Eclipses, space station passes and aurora are announced, with rise, transit and set times for comets and other objects.' },
        { title: 'Offline and sharing', description: 'Saved locations show the sky, landscape and last forecast offline. Location, time, view and plan stay in the URL and are never sent to a server. Sky labels come in Chinese, English and Japanese.' },
      ],
      implementation: [
        'React, Zustand and TypeScript, built with Vite as a static site and published to GitHub Pages by GitHub Actions once the checks pass.',
        'Planning algorithms are pure functions, independent of rendering and the network, with a table of arch solutions as a regression test.',
        'Sun, moon and planet positions were checked against JPL Horizons; the largest error across four places and four times was 18 arcseconds.',
        'A Service Worker and Cache Storage hold the app and location data; updates download only the files that changed.',
      ],
      credits: [
        'Rendering and astronomy: KeshikiEngine',
        'Sky: HYG star catalogue, DSS, NASA/GSFC Deep Star Maps',
        'Ground: Mapterhorn, EOxCloudless, OpenStreetMap, Overture Maps, MLIT PLATEAU',
        'Weather: Open-Meteo; light pollution: New World Atlas (Falchi et al. 2016)',
      ],
    },
  },
}

export const keshikiEngine: Project = {
  slug: 'keshiki-engine',
  name: 'KeshikiEngine',
  status: 'active',
  period: '2026.12 - Present',
  tags: ['TypeScript', 'three.js', 'WebGL2', 'GLSL', 'Web Worker'],
  links: [{ kind: 'repo', label: github, href: 'https://github.com/Imanity/KeshikiEngine' }],
  image: {
    src: '/assets/projects/keshiki-engine.webp',
    width: 1362,
    height: 906,
    alt: {
      'zh-CN': 'KeshikiEngine 渲染的马特洪峰日出：山尖被染成橙红，山谷仍在阴影中，画面带三分线与方位标',
      ja: 'KeshikiEngine が描画したマッターホルンの日の出。山頂だけが赤く染まり、谷はまだ影の中。三分割線と方位の目盛り付き',
      en: 'Sunrise on the Matterhorn rendered by KeshikiEngine: the summit glows orange while the valley is still in shadow, with thirds guides and compass marks',
    },
    caption: {
      'zh-CN': '演示页渲染 · 利菲尔湖附近望马特洪峰，2026-09-20 07:12 日出（非照片）',
      ja: 'デモページの描画 · リッフェル湖付近から見たマッターホルン、2026-09-20 07:12 の日の出（写真ではありません）',
      en: 'Rendered by the demo page · The Matterhorn from near Riffelsee at sunrise, 2026-09-20 07:12 (not a photo)',
    },
  },
  text: {
    'zh-CN': {
      summary: '由机位、时间与相机得出真实画面的浏览器渲染库，供多个拍摄规划应用共用。',
      overview: [
        '给定经纬度、时刻和镜头，画出那里应有的景色：星空与银河、日月食、大气与晨昏、真实地形与积雪、水面、树林、建筑、道路桥梁，以及天气与光污染。',
        '它从 HoshizoraMieru 拆分而来，Tamatamatori 随后也换用它绘制预览，两个应用因此共用同一套天空、地形与遮挡。全部在浏览器中以 WebGL2 完成，不需要后端。',
      ],
      features: [
        { title: '先算亮度，再曝光', description: '所有图层输出物理亮度，最后统一曝光与色调映射。月光冲淡银河、晨昏渐变、光污染淹没暗星都由计算得出，不逐个调特效。' },
        { title: '相机与肉眼', description: '按 ISO、光圈、快门和白平衡模拟照片，区分普通、改机与窄带对 Hα 星云的响应；也可以按暗适应后的肉眼显示。' },
        { title: '真实的地面', description: '由高程数据画出山体，铺上卫星影像与当季颜色；积雪取自 Sentinel-2，再按雪深推算之后的变化。水面随风起浪、随潮汐升降，并映出天空与山影。' },
        { title: '城市与地标', description: '建筑按真实轮廓立起，日本部分城市使用 PLATEAU 实测模型，另有 22 座自制地标精模；夜里有窗灯、路灯与航空障碍灯。' },
        { title: '天气', description: '按预报画出分层的云、云海、雨雪、沙尘、湿地面与新雪，并按地磁活动画出极光。云的形状与雨雪的位置是示意。' },
        { title: '计算可单独使用', description: '天文、光度与光学计算是纯函数，也能在 Node 中运行，Tamatamatori 的推算工具即由此与预览保持一致。' },
      ],
      implementation: [
        'TypeScript + three.js，全项目共用一个可在球极与直线之间过渡的投影；着色器与 TypeScript 中的同一公式由真实浏览器测试校验一致。',
        '地形、建筑、道路、树林与积雪在 Web Worker 中生成，不阻塞画面。',
        '场景由应用以 Zustand 式的 store 传入，库不依赖任何界面框架，也不保存用户内容。',
        '附带 Vite 插件；每个版本经 GitHub Actions 检查后以 Release 发布，应用锁定版本使用。',
        '代码为 MIT；随库数据各依原许可，其中部分仅限非商业使用。',
      ],
      credits: [
        '星空：HYG 与 AT-HYG、OpenNGC、Stellarium、DSS、SDSS、NSNS、NASA/GSFC SVS',
        '地面：Mapterhorn、EOxCloudless、Copernicus Sentinel-2、ESA WorldCover、OpenStreetMap',
        '建筑：Overture Maps、国土交通省 PLATEAU；地标精模由 Tamatamatori 制作',
        '天气与环境：Open-Meteo、NOAA SWPC、New World Atlas（Falchi 等 2016）',
      ],
    },
    ja: {
      summary: '撮影地・時刻・カメラから実景に近い画面を描く、ブラウザ用の描画ライブラリ。複数の撮影計画アプリで共用。',
      overview: [
        '緯度経度、時刻、レンズを渡すと、そこで見えるはずの景色を描きます。星空と天の川、日食・月食、大気と薄明、実際の地形と積雪、水面、森林、建物、道路と橋、天気と光害に対応しています。',
        'HoshizoraMieru から切り出したもので、その後 Tamatamatori のプレビューもこのライブラリに置き換えました。両アプリは同じ空・地形・遮蔽の計算を共有します。すべてブラウザの WebGL2 で動作し、バックエンドは不要です。',
      ],
      features: [
        { title: '輝度を計算してから露出', description: 'すべてのレイヤーが物理的な輝度を出力し、最後にまとめて露出とトーンマッピングを行います。月明かりで薄れる天の川、薄明の変化、光害に埋もれる星は、個別の演出ではなく計算の結果です。' },
        { title: 'カメラと肉眼', description: 'ISO・絞り・シャッター・ホワイトバランスから写真の写り方を再現し、無改造・改造・ナローバンドで Hα 星雲の写り方を区別。暗順応した肉眼の見え方にも切り替えられます。' },
        { title: '実際の地面', description: '標高データから山を描き、衛星画像と季節の色を重ねます。積雪は Sentinel-2 を基に、その後の変化を積雪深から推定。水面は風で波立ち、潮汐で上下し、空と山を映します。' },
        { title: '都市とランドマーク', description: '建物は実際の輪郭から立ち上げ、日本の一部都市では PLATEAU の実測モデルを使用。自作のランドマーク精密モデル22棟も収録し、夜は窓明かり・街灯・航空障害灯がともります。' },
        { title: '天気', description: '予報に基づく層別の雲、雲海、雨雪、砂塵、濡れた地面、新雪を描き、地磁気活動からオーロラも描画。雲の形や雨粒・雪片の位置はイメージです。' },
        { title: '計算だけでも使える', description: '天文・測光・光学の計算は純粋関数で、Node でも動きます。Tamatamatori の逆算ツールもこれを使い、プレビューと結果を揃えています。' },
      ],
      implementation: [
        'TypeScript + three.js。平射図法と直線射影を連続的に切り替えられる一つの投影を全体で共用し、シェーダーと TypeScript の同じ式が一致することを実ブラウザのテストで確認。',
        '地形・建物・道路・森林・積雪は Web Worker で生成し、描画を止めません。',
        'シーンはアプリ側から Zustand 形式の store で渡します。UI フレームワークには依存せず、ユーザーの内容も保存しません。',
        'Vite プラグインを同梱。各バージョンは GitHub Actions のチェック後に Release として公開し、アプリはバージョンを固定して利用。',
        'コードは MIT。同梱データはそれぞれのライセンスに従い、一部は非商用に限られます。',
      ],
      credits: [
        '星空：HYG・AT-HYG、OpenNGC、Stellarium、DSS、SDSS、NSNS、NASA/GSFC SVS',
        '地上：Mapterhorn、EOxCloudless、Copernicus Sentinel-2、ESA WorldCover、OpenStreetMap',
        '建物：Overture Maps、国土交通省 PLATEAU。ランドマーク精密モデルは Tamatamatori が制作',
        '天気・環境：Open-Meteo、NOAA SWPC、New World Atlas（Falchi ほか 2016）',
      ],
    },
    en: {
      summary: 'A browser rendering library that turns a place, time and camera into a realistic view, shared by several photo-planning apps.',
      overview: [
        'Give it coordinates, a time and a lens and it draws what should be visible there: stars and the Milky Way, eclipses, atmosphere and twilight, real terrain and snow, water, woodland, buildings, roads and bridges, weather and light pollution.',
        'It was split out of HoshizoraMieru, and Tamatamatori later moved its preview onto it, so both apps share the same sky, terrain and occlusion. Everything runs in the browser on WebGL2, with no backend.',
      ],
      features: [
        { title: 'Brightness first, exposure last', description: 'Every layer outputs physical luminance, followed by a single exposure and tone-mapping step. Moonlight washing out the Milky Way, twilight gradients and light pollution hiding faint stars come from the calculation, not separate effects.' },
        { title: 'Camera and eye', description: 'Simulates photos from ISO, aperture, shutter and white balance, with stock, modified and narrowband responses to Hα nebulae, or shows the view of a dark-adapted eye.' },
        { title: 'Real ground', description: 'Mountains come from elevation data with satellite imagery and seasonal colour. Snow starts from Sentinel-2 and is carried forward by snow depth. Water ripples with the wind, follows the tide and reflects the sky and mountains.' },
        { title: 'Cities and landmarks', description: 'Buildings rise from their real outlines, some Japanese cities use surveyed PLATEAU models, and 22 landmarks have hand-built detailed models. Windows, street lights and aviation lights come on at night.' },
        { title: 'Weather', description: 'Draws layered clouds, seas of cloud, rain, snow, dust, wet ground and fresh snow from the forecast, and aurora from geomagnetic activity. Cloud shapes and the positions of drops and flakes are illustrative.' },
        { title: 'Usable without the renderer', description: 'Astronomy, photometry and optics are pure functions that also run in Node, which is how Tamatamatori keeps its solver consistent with the preview.' },
      ],
      implementation: [
        'TypeScript and three.js, with one projection that blends between stereographic and rectilinear. Real-browser tests check that formulas shared by the shaders and TypeScript agree.',
        'Terrain, buildings, roads, woodland and snow are generated in Web Workers without blocking the view.',
        'The app passes the scene in as a Zustand-style store; the library depends on no UI framework and stores no user content.',
        'Ships with a Vite plugin. Each version is checked by GitHub Actions and published as a release, which apps pin.',
        'The code is MIT. Bundled data keeps its original licences, some of them non-commercial only.',
      ],
      credits: [
        'Sky: HYG and AT-HYG, OpenNGC, Stellarium, DSS, SDSS, NSNS, NASA/GSFC SVS',
        'Ground: Mapterhorn, EOxCloudless, Copernicus Sentinel-2, ESA WorldCover, OpenStreetMap',
        'Buildings: Overture Maps, MLIT PLATEAU; landmark models made for Tamatamatori',
        'Weather and environment: Open-Meteo, NOAA SWPC, New World Atlas (Falchi et al. 2016)',
      ],
    },
  },
}

export const yuuyake: Project = {
  slug: 'yuuyake',
  name: 'Yuuyake',
  status: 'active',
  period: '2026.12 - Present',
  tags: ['Python', 'JavaScript', 'Leaflet', 'SQLite', 'GCP'],
  links: [
    {
      kind: 'site',
      label: { 'zh-CN': '查看推测', ja: '推測を見る', en: 'See the outlook' },
      href: 'https://35.189.153.229:8082/',
    },
    { kind: 'repo', label: github, href: 'https://github.com/Imanity/Yuuyake' },
  ],
  image: {
    src: '/assets/projects/yuuyake.webp',
    width: 1440,
    height: 900,
    alt: {
      'zh-CN': 'Yuuyake 推测页：日本地图上按 0–4 级着色的 91 处相机位置，右侧是方法切换与指数最高的地方',
      ja: 'Yuuyake の推測ページ。日本地図上の91地点を0〜4段階で色分けし、右に方法の切り替えと指数の高い場所を表示',
      en: 'Yuuyake outlook page: 91 camera sites across Japan coloured by a 0–4 index, with a method switch and the highest-scoring places on the right',
    },
    caption: {
      'zh-CN': '线上页面 · 2026-12-26 发布的次日早晨推测（趣味推测，不是天气预报）',
      ja: '公開ページ · 2026-12-26 発表、翌朝の推測（撮影向けの参考で、天気予報ではありません）',
      en: 'Live site · Next-morning outlook issued on 2026-12-26 (a hobby estimate, not a weather forecast)',
    },
  },
  text: {
    'zh-CN': {
      summary: '给摄影爱好者的火烧云推测：估计日本各地日出、日落的云会不会被染红，再用实况画面检验。',
      overview: [
        '每天 01:00 和 13:00（日本时间）更新，对日本 91 处相机所在地给出接下来日出、日落的火烧云指数（0–4 级）。在地图上点任意位置，也能当场推测那里的指数。',
        '推测完还要对答案：系统在每个日出、日落窗口采集气象厅火山监视相机的画面，每晚由 Claude 打分，再和推测逐一比较，成绩公开在看板上。',
        '这是趣味推测，不是天气预报，也可能完全不准。后续计划加入物理模型与统计标定，要等实况积累够了再上线。',
      ],
      features: [
        { title: '三种方法并排', description: '本站基线之外，按 Skyglow 和 sunsetglow 公开的方法各自独立重写了一份作对照；三者使用同一份 ECMWF 数据，可在页面上切换比较。' },
        { title: '点地图推测', description: '点选日本一带的任意位置，由浏览器直接向 Open-Meteo 取数并在本机计算，通常几秒出结果，所选位置不会发给本站服务器。' },
        { title: '回顾', description: '按日期查看每台相机的实况等级、推测与误差，并比较三种方法当次谁更准；登录后可以人工打分，人工结果优先。' },
        { title: '看板', description: '汇总各方法与实况的平均差，对照「只看云量」的做法，并显示采集完整率与每日打分情况。' },
        { title: '自动采集', description: '按每台相机当地的日出、日落，从前 20 分钟采到后 15 分钟，每两分钟一帧；缺帧当晚补采，原图保留 30 天，打分与推测长期保存。' },
      ],
      implementation: [
        '后端为 Python，采集、推测与网页服务都只用标准库，SQLite 建索引；前端是原生 JavaScript 模块加 Leaflet，没有构建步骤。',
        '点地图推测的方法在 Python 与 JavaScript 中各有一份，由测试逐项比对，保证结果一致。',
        '部署在 GCP VM：systemd 负责采集与定时任务，Nginx 提供 HTTPS，并接入 Remote Dashboard。入口使用公网 IP。',
        '本站基线目前是第三版，按 2026-12-12 至 12-22 的实况调整，因此这段时间的成绩会偏好。',
      ],
      credits: [
        '相机图像出典：気象庁ホームページ（監視カメラ画像），图像不随源码分发',
        'Weather data by Open-Meteo.com（ECMWF、CAMS）',
        '地图：国土地理院；对照方法参考：couletian/Skyglow、b-z/sunsetglow',
      ],
    },
    ja: {
      summary: '写真好きのための朝焼け・夕焼け推測。日本各地で日の出・日の入りの雲が染まるかを見積もり、実際の画像で答え合わせします。',
      overview: [
        '毎日1時と13時（日本時間）に更新し、日本の91か所のカメラ地点について、次の日の出・日の入りの焼け具合を0〜4段階の指数で示します。地図上の好きな場所をクリックすれば、その場で指数を推測できます。',
        '推測の後には答え合わせがあります。気象庁の火山監視カメラの画像を日の出・日の入りの時間帯に収集し、毎晩 Claude が採点。推測と一つずつ比べ、成績をダッシュボードで公開しています。',
        '撮影の参考にするための推測であり、天気予報ではありません。まったく外れることもあります。今後は物理モデルと統計的な補正を加える計画で、実況データが十分に集まってから公開します。',
      ],
      features: [
        { title: '三つの方法を並べて比較', description: '独自の基準モデルに加え、公開されている Skyglow と sunsetglow の方法をそれぞれ独自に実装し直して対照群に。同じ ECMWF データを使い、ページ上で切り替えられます。' },
        { title: '地図をクリックして推測', description: '日本周辺の好きな地点を選ぶと、ブラウザが Open-Meteo から直接データを取得して端末内で計算します。通常は数秒で結果が出て、選んだ位置は本サイトのサーバーに送られません。' },
        { title: '振り返り', description: '日付ごとに各カメラの実況・推測・誤差を表示し、三つの方法のどれが近かったかを比較。ログインすると手動で採点でき、その結果を優先します。' },
        { title: 'ダッシュボード', description: '各方法と実況の平均差を集計し、「雲量だけを見る」方法とも比較。画像の収集率と毎日の採点状況も表示します。' },
        { title: '自動収集', description: 'カメラごとに日の出・日の入りの20分前から15分後まで、2分ごとの画像を収集。欠けた画像はその夜に補完し、元画像は30日間、採点と推測は長期保存します。' },
      ],
      implementation: [
        'バックエンドは Python。収集・推測・Web サーバーは標準ライブラリのみで動き、索引は SQLite。フロントエンドはビルド不要の JavaScript モジュールと Leaflet。',
        'クリック推測の計算は Python と JavaScript の両方にあり、テストで項目ごとに一致を確認。',
        'GCP VM 上で systemd が収集と定期処理を、Nginx が HTTPS を担当し、Remote Dashboard に接続。入口は外部 IP です。',
        '基準モデルは現在第3版。2026-12-12〜12-22 の実況に合わせて調整したため、この期間の成績は良く出ます。',
      ],
      credits: [
        '出典：気象庁ホームページ（監視カメラ画像）。画像はソースコードに同梱しません',
        'Weather data by Open-Meteo.com（ECMWF、CAMS）',
        '地図：国土地理院。対照群の参考：couletian/Skyglow、b-z/sunsetglow',
      ],
    },
    en: {
      summary: 'A sunrise and sunset colour outlook for photographers in Japan, checked afterwards against real camera images.',
      overview: [
        'Updated daily at 01:00 and 13:00 Japan time, it gives a 0–4 colour index for the next sunrise and sunset at 91 camera sites across Japan. Click anywhere on the map to estimate that spot too.',
        'Every estimate is then checked. Images from Japan Meteorological Agency volcano cameras are collected around each sunrise and sunset, scored nightly by Claude and compared with the estimates, with results published on a scoreboard.',
        'This is a hobby estimate, not a weather forecast, and it can be completely wrong. A physical model and statistical calibration are planned next, once enough observations have built up.',
      ],
      features: [
        { title: 'Three methods side by side', description: 'Alongside its own baseline, the site independently reimplements the published Skyglow and sunsetglow methods as comparisons. All three use the same ECMWF data and can be switched on the page.' },
        { title: 'Click-to-estimate', description: 'Pick any point around Japan and your browser fetches data straight from Open-Meteo and calculates locally, usually within seconds. The location is not sent to this site’s server.' },
        { title: 'Review', description: 'Browse each camera’s observed level, estimate and error by date, and see which method came closest. Signed-in users can score images by hand, which takes priority.' },
        { title: 'Scoreboard', description: 'Tracks the average gap between each method and the observations against a cloud-cover-only comparison, plus image coverage and daily scoring.' },
        { title: 'Automatic collection', description: 'Collects a frame every two minutes from 20 minutes before to 15 minutes after each camera’s local sunrise and sunset. Gaps are filled that night; originals are kept for 30 days, while scores and estimates are kept long term.' },
      ],
      implementation: [
        'The Python backend uses only the standard library for collection, estimates and the web server, with SQLite as the index. The front end is plain JavaScript modules and Leaflet with no build step.',
        'Click-to-estimate has matching Python and JavaScript implementations, compared item by item in tests.',
        'Runs on a GCP VM with systemd for collection and scheduled jobs, Nginx for HTTPS and Remote Dashboard for monitoring. It is reached by public IP.',
        'The baseline is on its third version, tuned on observations from 2026-12-12 to 12-22, so its scores for that period look better than they should.',
      ],
      credits: [
        'Camera images: Japan Meteorological Agency website (volcano monitoring cameras); images are not distributed with the source',
        'Weather data by Open-Meteo.com (ECMWF, CAMS)',
        'Map: Geospatial Information Authority of Japan; comparison methods based on couletian/Skyglow and b-z/sunsetglow',
      ],
    },
  },
}

export const denshaNihongo: Project = {
  slug: 'densha-nihongo',
  name: 'DenshaNihongo',
  status: 'active',
  period: '2026.12 - Present',
  tags: ['React', 'TypeScript', 'Hono', 'SQLite', 'PWA', 'FSRS'],
  links: [],
  image: {
    src: '/assets/projects/densha-nihongo.webp',
    width: 1440,
    height: 900,
    alt: {
      'zh-CN': '电车日语的三个手机页面：带假名和例句的新词卡片、只显示单词的复习卡、各级进度与每日新学统计',
      ja: '「電車日本語」のスマートフォン画面3枚。ふりがなと例文付きの新出語カード、単語だけを見せる復習カード、級別の進捗と日ごとの統計',
      en: 'Three phone screens from DenshaNihongo: new-word cards with furigana and examples, a review card showing only the word, and progress by level with daily statistics',
    },
    caption: {
      'zh-CN': '学新词、复习与统计 · 本地运行的正式构建，学习进度为演示数据',
      ja: '新出語・復習・統計 · ローカルで動かした本番ビルド、学習進捗はデモデータ',
      en: 'Learning, reviewing and statistics · Production build running locally with demo progress',
    },
  },
  text: {
    'zh-CN': {
      summary: '在电车上背 JLPT N5–N1 单词和语法的网页应用，手机优先，断网也能用。',
      overview: [
        '为通勤做的日语学习应用：按 N5 到 N1 的顺序一页一页学新词和语法，记住后进入复习，由间隔重复算法 FSRS 决定哪天再考。信号断断续续的电车里也能照常学习，联网后自动同步。',
        '内容来自此前整理的离线词库：12,611 个单词与 741 条语法，都有中文释义，汉字标注假名。这是单用户的个人应用，需要访问密钥；语法素材仅供个人学习，本站只介绍项目，不提供入口和数据。',
      ],
      features: [
        { title: '学新的', description: '默认一页十个单词或两条语法，附读音、音调、释义与例句，看完再换下一页；已经会的点「已认识」跳过，自动补上新的。' },
        { title: '复习', description: '先只看单词或句型回想，再翻面选对错。刚学的和常错的排在前面，答错的十分钟后再出现，选错了可以撤销。' },
        { title: '统计', description: '分级显示已掌握、学习中与未学的数量，以及最近 14、30 或 90 天每日新学和复习的曲线，单词与语法分开统计。' },
        { title: '离线与同步', description: '词库和页面缓存在手机上，每次作答先存本地，联网后批量上传；每条记录有唯一编号，重传也不会重复计数。' },
        { title: '假名与发音', description: '注音用网页原生的 ruby 显示，按日文字形排版；点一下即用系统自带的日语语音朗读。' },
      ],
      implementation: [
        '前端为 React + TypeScript + Tailwind CSS，做成可添加到主屏幕的 PWA；出题与 FSRS 排序都在手机上计算。',
        '服务端为 Hono 与 Node 自带的 SQLite，打包成单个文件，只负责保存记录和统计。',
        '部署在 GCP VM，Nginx 提供 HTTPS，systemd 常驻运行，每天自动备份数据库；发布前先跑测试，健康检查失败自动退回上一版。',
        '词库由 Python 与 SudachiPy 构建：固定上游版本，原始数据、补充释义与勘误分开保存；自动注音和 AI 补充的释义都有标记。',
      ],
      credits: [
        '单词：egg rolls《JLPT N1–N5 一万词》（CC BY-NC 4.0）；补充词表：tanos.co.uk（Jonathan Waller，CC BY）',
        '复习算法：FSRS（ts-fsrs）',
      ],
    },
    ja: {
      summary: '電車の中で JLPT N5〜N1 の単語と文法を覚える Web アプリ。スマートフォン優先で、オフラインでも使えます。',
      overview: [
        '通勤のために作った日本語学習アプリです。N5 から N1 の順に1ページずつ新しい単語と文法を学び、覚えたものは復習へ。次にいつ出題するかは間隔反復アルゴリズム FSRS が決めます。電波が途切れる車内でもそのまま学習でき、つながったときに自動で同期します。',
        '内容は以前から整理してきたオフラインデータで、12,611語と文法741項目に中国語訳とふりがなを付けています。利用者1人の個人用アプリで、アクセスキーが必要です。文法素材は個人学習用のため、このサイトでは紹介のみ行い、入口やデータは公開していません。',
      ],
      features: [
        { title: '新しく学ぶ', description: '初期設定は1ページに単語10語または文法2項目。読み・アクセント・意味・例文を見てから次のページへ。知っている項目はボタン一つで飛ばせ、新しい項目が補充されます。' },
        { title: '復習', description: 'まず単語や文型だけを見て思い出し、裏返して正誤を選びます。覚えたてのものと間違えやすいものを優先し、間違えたカードは10分後に再出題。押し間違いは取り消せます。' },
        { title: '統計', description: '習得済み・学習中・未学習の数を級別に表示し、直近14・30・90日の新規学習と復習の推移も確認できます。単語と文法は別々に集計します。' },
        { title: 'オフラインと同期', description: '教材とページを端末に保存し、解答はまずローカルに記録してから、接続時にまとめて送信。記録ごとに固有の ID があり、再送しても二重に数えません。' },
        { title: 'ふりがなと発音', description: 'ふりがなは Web 標準の ruby で表示し、日本語の字形で組みます。ボタンを押すと端末の日本語音声で読み上げます。' },
      ],
      implementation: [
        'フロントエンドは React + TypeScript + Tailwind CSS。ホーム画面に追加できる PWA で、出題と FSRS の並べ替えは端末側で計算。',
        'サーバーは Hono と Node 内蔵の SQLite を1ファイルにまとめ、記録の保存と集計だけを担当。',
        'GCP VM に配置し、Nginx が HTTPS、systemd が常駐を担当。データベースは毎日自動でバックアップ。公開前にテストを実行し、正常性確認に失敗すると前の版へ自動で戻します。',
        '語彙・文法データは Python と SudachiPy で構築。上流の版を固定し、元データ・補足訳・訂正を分けて管理。自動で付けた読みと AI による補足訳には印を付けています。',
      ],
      credits: [
        '単語：egg rolls「JLPT N1–N5 一万词」（CC BY-NC 4.0）、補充語彙表：tanos.co.uk（Jonathan Waller、CC BY）',
        '復習アルゴリズム：FSRS（ts-fsrs）',
      ],
    },
    en: {
      summary: 'A phone-first web app for learning JLPT N5–N1 vocabulary and grammar on the train, even offline.',
      overview: [
        'A Japanese study app built for commuting. Work through new words and grammar page by page from N5 to N1; whatever you have learned moves into review, where the FSRS spaced-repetition algorithm decides when to ask again. It keeps working when the signal drops and syncs once you are back online.',
        'Content comes from an offline dataset prepared earlier: 12,611 words and 741 grammar entries with Chinese meanings and furigana. It is a single-user personal app behind an access key. The grammar material is for personal study, so this site describes the project without linking to the app or its data.',
      ],
      features: [
        { title: 'Learn', description: 'By default each page has ten words or two grammar points with readings, pitch accent, meanings and examples. Mark anything you already know to skip it and a new item takes its place.' },
        { title: 'Review', description: 'Recall from the word or pattern alone, then flip the card and mark it right or wrong. Recently learned and often-missed cards come first, misses return after ten minutes, and a wrong tap can be undone.' },
        { title: 'Statistics', description: 'See mastered, learning and new counts by level, with daily learning and review charts for the last 14, 30 or 90 days. Words and grammar are tracked separately.' },
        { title: 'Offline and sync', description: 'Content and pages are cached on the phone. Answers are saved locally first and uploaded in batches; each has a unique ID, so a retry never counts twice.' },
        { title: 'Furigana and speech', description: 'Readings use native ruby markup with Japanese glyphs, and a tap reads the word aloud with the device’s own Japanese voice.' },
      ],
      implementation: [
        'React, TypeScript and Tailwind CSS, installable as a PWA. Card selection and FSRS scheduling run on the phone.',
        'The server combines Hono and Node’s built-in SQLite in a single bundled file and only stores records and statistics.',
        'Runs on a GCP VM with Nginx for HTTPS, systemd and daily database backups. Tests run before each release, and a failed health check rolls back automatically.',
        'Python and SudachiPy build the dataset from pinned upstream versions, keeping source data, supplementary meanings and corrections separate. Generated readings and AI-written meanings are marked.',
      ],
      credits: [
        'Vocabulary: egg rolls “JLPT N1–N5 10,000 words” (CC BY-NC 4.0); supplementary list: tanos.co.uk (Jonathan Waller, CC BY)',
        'Review algorithm: FSRS (ts-fsrs)',
      ],
    },
  },
}
