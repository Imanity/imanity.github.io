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

export const yuuyake: Project = {
  slug: 'yuuyake',
  name: 'Yuuyake',
  status: 'active',
  period: '2026.12 - Present',
  tags: ['Python', 'SQLite', 'systemd', 'GCP'],
  links: [{ kind: 'repo', label: github, href: 'https://github.com/Imanity/Yuuyake' }],
  text: {
    'zh-CN': {
      summary: '日本朝霞与晚霞预测项目，目前在 VM 上采集日出日落窗口的相机图像。',
      overview: [
        '希望结合物理光线追踪与统计标定，预测日本各地朝霞和晚霞的表现。当前处于数据采集阶段，预测模型与可视化页面尚未实现。',
        '气象厅火山监视相机采集器已部署在 GCP VM。按每台相机当地的日出、日落时间，采集前二十分钟到后十五分钟的窗口，为后续实况标注与标定准备数据。',
      ],
      features: [
        { title: '按相机计算采集窗口', description: '目录记录九十五台相机及朝向复核信息；在各自晨昏窗口每分钟检查一次，保存上游每两分钟产生的新帧。' },
        { title: '缺测与补采', description: '识别占位图，使用 SQLite 索引追踪帧、窗口和缺测；每日补采结束窗口内可找回的图像。' },
        { title: '有界原图保留', description: '原图保留三十天，过期删除后索引保留清理标记；提供健康检查、状态和采集统计，并接入 Remote Dashboard。' },
      ],
      implementation: [
        'Python 3.11+，采集器仅使用标准库，无第三方运行依赖。',
        'systemd 常驻采集与定时补采，内部使用带时区的 UTC 时间，在窗口计算和显示边界转换为 JST。',
        '后续计划：气象预报存档、朝向复核、图像弱标签与物理模型标定。',
      ],
      credits: ['相机图像：気象庁ホームページ「監視カメラ画像」。图像及派生数据不随源码分发。'],
    },
    ja: {
      summary: '日本の朝焼け・夕焼け予測。現在は VM で日の出・日の入り前後のカメラ画像を収集中。',
      overview: [
        '物理的な光線追跡と統計的な補正を組み合わせ、日本各地の朝焼け・夕焼けを予測する計画です。現在はデータ収集段階で、予測モデルと可視化ページは未実装です。',
        '気象庁の火山監視カメラ画像の収集器を GCP VM に配置済み。各カメラの日の出・日の入り20分前から15分後までを収集し、今後の実況ラベル付けと補正に備えます。',
      ],
      features: [
        { title: 'カメラごとの収集時間', description: '95台のカメラと方角の確認情報を管理。各地点の朝夕の時間帯に毎分確認し、上流が2分ごとに生成する新しいフレームを保存します。' },
        { title: '欠測と補完収集', description: '代替画像を判別し、SQLite でフレーム・時間帯・欠測を記録。終了した時間帯の取得可能な画像を毎日補完します。' },
        { title: '元画像の保存期間', description: '元画像は30日間保存し、削除後も索引に記録を残します。正常性・状態・収集統計を提供し、Remote Dashboard で監視します。' },
      ],
      implementation: [
        'Python 3.11 以降。収集器は標準ライブラリのみで実行。',
        'systemd で常駐収集と定期補完を実行。内部時刻はタイムゾーン付き UTC、時間帯計算と表示では JST に変換。',
        '今後は気象予報の保存、方角の再確認、画像の弱ラベル化、物理モデルの補正を進める予定。',
      ],
      credits: ['画像：気象庁ホームページ「監視カメラ画像」。画像・派生データはソースコードに同梱しません。'],
    },
    en: {
      summary: 'A sunrise and sunset colour forecast project for Japan, currently collecting camera images on a VM.',
      overview: [
        'Aims to combine physical ray tracing with statistical calibration to predict sunrise and sunset colours across Japan. It is currently in the collection stage; the forecasting model and visualization page are not implemented yet.',
        'A JMA volcano-camera collector runs on a GCP VM. For each camera it collects from twenty minutes before to fifteen minutes after local sunrise and sunset, preparing observations for later labeling and calibration.',
      ],
      features: [
        { title: 'Camera-specific windows', description: 'A catalog tracks 95 cameras and direction checks. The collector checks each active window every minute and saves new frames produced upstream every two minutes.' },
        { title: 'Missing frames and backfill', description: 'Detects placeholder images and tracks frames, windows and gaps in SQLite. Daily backfill retrieves available images from completed windows.' },
        { title: 'Bounded image retention', description: 'Keeps original images for thirty days and preserves purge markers in the index. Health, status and collection statistics are monitored through Remote Dashboard.' },
      ],
      implementation: [
        'Python 3.11 or later, with only the standard library required by the collector.',
        'systemd runs the collector and scheduled backfill. Internal timestamps use timezone-aware UTC, with JST conversion for window calculations and display.',
        'Next steps: forecast archives, direction checks, weak image labels and physical-model calibration.',
      ],
      credits: ['Camera images: Japan Meteorological Agency volcano monitoring cameras. Images and derived data are not distributed with the source.'],
    },
  },
}

export const denshaNihongo: Project = {
  slug: 'densha-nihongo',
  name: 'DenshaNihongo',
  status: 'active',
  period: '2026.12 - Present',
  tags: ['Python', 'SudachiPy', 'JLPT', 'JSON'],
  links: [],
  text: {
    'zh-CN': {
      summary: '为「电车日语」准备的 JLPT N5–N1 离线词库、语法与假名标注工具。',
      overview: [
        '为通勤日语学习整理离线内容，目前完成的是数据与构建工具，还没有应用界面或在线演示。词库覆盖 JLPT N5–N1，整理中文释义、读音、音调、例句和来源。',
        '当前本地数据包含 12,611 个单词与 741 条语法，统一使用可转为 ruby 的假名标记。语法素材仅作个人学习使用，本站仅介绍项目，不分发数据。',
      ],
      features: [
        { title: '统一内容结构', description: '将不同来源转成 JSON 与词库 CSV，保留稳定 ID、级别、词频、例句和来源，方便后续应用记录学习进度。' },
        { title: '假名与读音处理', description: '词汇保留人工注音，语法例句使用 SudachiPy 分词，结合词库与数字量词规则补全读音，并标记自动生成内容。' },
        { title: '可重建与勘误', description: '固定上游版本，分开保存原始数据、补充释义和勘误；构建与校验脚本检查注音、缺失字段和修正项。' },
      ],
      implementation: [
        'Python + SudachiPy / SudachiDict，脚本负责获取来源、构建词库与语法、读音复核及数据校验。',
        '人工整理、自动注音和 AI 补充释义保留来源标记，避免把不同质量的数据混为一体。',
        '项目仍在本地准备阶段，暂不提供源码或数据下载入口。',
      ],
    },
    ja: {
      summary: '「電車日本語」向けの JLPT N5〜N1 オフライン語彙・文法データとふりがな処理。',
      overview: [
        '通勤中の日本語学習に向けたオフライン教材の整理。現在あるのはデータと構築ツールで、アプリ画面やオンラインデモはまだありません。JLPT N5〜N1 の中国語訳・読み・アクセント・例文・出典をまとめています。',
        'ローカルには12,611語と文法741項目があり、ruby に変換できる統一形式で読みを記録。文法素材は個人学習用のため、このサイトでは紹介のみ行い、データは配布しません。',
      ],
      features: [
        { title: '統一したデータ構造', description: '複数の出典を JSON と語彙 CSV に変換。安定 ID、級、頻度、例文、出典を保持し、将来の学習進捗管理に備えます。' },
        { title: 'ふりがなと読み', description: '語彙の手動注音を保持。文法例文は SudachiPy、語彙データ、数詞・助数詞ルールを組み合わせ、自動生成であることを明示します。' },
        { title: '再構築と訂正', description: '上流バージョンを固定し、元データ・補足訳・訂正を分離。構築と検証スクリプトが読み、欠落項目、訂正の適用を確認します。' },
      ],
      implementation: [
        'Python と SudachiPy / SudachiDict。取得、語彙・文法の構築、読みの照合、データ検証をスクリプト化。',
        '手作業の整理、自動ふりがな、AI による補足訳にそれぞれ出典情報を保持。',
        'ローカルで準備中のため、ソースやデータのダウンロードリンクはまだありません。',
      ],
    },
    en: {
      summary: 'Offline JLPT N5–N1 vocabulary, grammar and furigana tools for a commuter Japanese-learning app.',
      overview: [
        'Prepares offline Japanese-learning content for commuting. The current work is a dataset and build tools; there is no application interface or online demo yet. Entries cover JLPT N5–N1 with Chinese meanings, readings, pitch accents, examples and sources.',
        'Local data contains 12,611 words and 741 grammar entries with consistent ruby-compatible reading markup. Grammar materials are for personal study; this site describes the project without distributing the data.',
      ],
      features: [
        { title: 'Consistent content structure', description: 'Converts multiple sources into JSON and vocabulary CSV while keeping stable IDs, levels, frequency, examples and provenance for future learning-progress tracking.' },
        { title: 'Furigana and readings', description: 'Preserves manually annotated vocabulary readings. Grammar examples combine SudachiPy, the vocabulary and number-counter rules, with automatically generated annotations marked explicitly.' },
        { title: 'Reproducible builds and corrections', description: 'Pins upstream revisions and separates source data, supplementary translations and corrections. Build and validation scripts check readings, missing fields and correction application.' },
      ],
      implementation: [
        'Python with SudachiPy and SudachiDict, with scripts for source retrieval, vocabulary and grammar builds, reading review and validation.',
        'Keeps provenance for manually curated content, generated readings and AI-written supplementary meanings.',
        'Currently in local preparation, with no source or dataset download link yet.',
      ],
    },
  },
}
