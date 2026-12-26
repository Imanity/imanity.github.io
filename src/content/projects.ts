import type { Localized } from '../i18n/locales'
import {
  denshaNihongo,
  hoshizoraMieru,
  keshikiEngine,
  remoteDashboard,
  suumoviz,
  tentaikansoku,
  yuuyake,
} from './projectCatalog'

export type ProjectLink = {
  /** site: 在线地址；repo: 源码仓库；page: 本站内的页面 */
  kind: 'site' | 'repo' | 'page'
  label: Localized<string>
  href: string
}

export type ProjectFeature = {
  title: string
  description: string
}

export type ProjectImage = {
  src: string
  width: number
  height: number
  alt: Localized<string>
  caption?: Localized<string>
}

/** Everything a project page says, written once per language. */
export type ProjectText = {
  summary: string
  overview: string[]
  features: ProjectFeature[]
  implementation: string[]
  credits?: string[]
}

export type Project = {
  /** 详情页地址 /projects/:slug */
  slug: string
  name: string
  status: 'planning' | 'active' | 'archived'
  /** 与经历相同的写法，如 "2026.11 - Present" */
  period: string
  tags: string[]
  /** 第一个链接作为主要入口 */
  links: ProjectLink[]
  /** 项目截图，列表卡片与详情页共用 */
  image?: ProjectImage
  text: Localized<ProjectText>
}

const githubLabel: Localized<string> = { 'zh-CN': 'GitHub', ja: 'GitHub', en: 'GitHub' }

export const projects: Project[] = [
  {
    slug: 'tamatamatori',
    name: 'Tamatamatori',
    status: 'active',
    period: '2026.11 - Present',
    tags: ['React', 'TypeScript', 'MapLibre', 'KeshikiEngine', 'MCP'],
    links: [
      {
        kind: 'site',
        label: { 'zh-CN': '在线使用', ja: 'アプリを開く', en: 'Open app' },
        href: 'https://imanity.github.io/Tamatamatori/',
      },
      { kind: 'repo', label: githubLabel, href: 'https://github.com/Imanity/Tamatamatori' },
    ],
    image: {
      src: '/assets/projects/tamatamatori.webp',
      width: 1440,
      height: 900,
      alt: {
        'zh-CN':
          'Tamatamatori 工作区：左侧地图上的机位与拍摄方向，中间是蓝调时刻的东京塔预览，右侧为图层与标注，下方为镜头参数',
        ja: 'Tamatamatori の作業画面。左の地図に撮影地と方向、中央にブルーアワーの東京タワーのプレビュー、右にレイヤーとラベル、下にレンズ設定',
        en: 'Tamatamatori workspace: camera spot and direction on the map, a blue-hour preview of Tokyo Tower, layers and labels on the right, lens settings below',
      },
      caption: {
        'zh-CN': '线上版 · 2027-01-16 17:20 的东京塔预览（模拟画面）',
        ja: '公開版 · 2027-01-16 17:20 の東京タワー（シミュレーション）',
        en: 'Live app · Tokyo Tower on 2027-01-16 at 17:20 (simulated view)',
      },
    },
    text: {
      'zh-CN': {
        summary: '摄影机位规划工具：在地图上选机位、预览画面，也能从想要的画面反推机位与时刻。',
        overview: [
          '面向风光与星空摄影的拍摄规划 Web App。在地图上放置机位、设定朝向与镜头，选好拍摄时刻，就能在预览中看到这个机位实际的山体、水面、建筑与树林，以及太阳、月亮、星空和银河在画面里的位置。',
          '预览由与 HoshizoraMieru 共用的渲染库 KeshikiEngine 绘制，天空与地面都按物理亮度计算，可以在肉眼所见与相机照片之间切换。相机按机位高程加离地高度定位，匹配焦距、画幅与横竖幅，日月星辰会不会被山或楼挡住一看便知。',
          '除了“给定时间看画面”，也能反过来推算：在画面里放下日月的期望位置，列出天体落到该处的日期与时刻；或在地图上选定山顶、地标，求出能让日月落在它顶部的机位，例如钻石富士。',
        ],
        features: [
          {
            title: '地图选点与取景',
            description:
              '在 OpenFreeMap 底图上放置机位、拖动方向把手，扇形实时显示水平视场；支持地点搜索、定位和直接粘贴经纬度。',
          },
          {
            title: '山体、建筑与树林',
            description:
              '真实高程生成山体与水面，加上推算的积雪、附近的建筑与桥梁、示意的树林，以及东京塔、晴空塔等 22 处自制地标精模，一起参与遮挡；日本部分城市使用实测模型。',
          },
          {
            title: '日月与天象',
            description:
              '本地计算日月位置、角尺寸、月相与大气折射；时间轴标出黄金时刻、蓝调时刻和日月出没，并支持运行轨迹、日食与月食。',
          },
          {
            title: '星空与深空',
            description:
              '亮星、88 星座、银河与银河拱桥，15 个深空目标可搜索并一键朝向；相机可自动或手动曝光，并对比普通、改机与窄带三种相机的差别，可叠加当地光污染。',
          },
          {
            title: '天气与动态目标',
            description:
              '按预报显示云、云海、雨雪与雨后的湿地面，提示雷暴、彩虹与日月晕的位置；另有潮汐、极光、流星雨数量估算、彗星，以及 ISS 与天宫的过境轨迹。',
          },
          {
            title: '构图约束搜索',
            description:
              '指定最多四个地面或天体目标在画面里的位置，按机位、日期、月相和天空条件搜索；搜索后自动检查树林、水面与建筑，未见遮挡的排在前面，可试看、存为机位或导出 .ics 日历。',
          },
          {
            title: '机位保存与分享',
            description:
              '机位保存位置、方向、镜头、时间与图层设置，可通过链接或分享码分享，打开后先预览、确认后才应用；整个机位库可以导出与导入。',
          },
          {
            title: '面向 AI 的接口',
            description:
              '发布 llms.txt 与 JSON Schema，并提供推算命令行和 MCP 服务器；本地版内置可调用 Codex 或 Claude Code 的对话助手。',
          },
        ],
        implementation: [
          'React 19 + TypeScript + Vite；地图用 MapLibre GL JS，拍摄预览于 2026 年 12 月改由 KeshikiEngine（WebGL2）绘制。',
          'Astronomy Engine 本地计算星历，satellite.js（SGP4）推算空间站轨道；反向推算在 Web Worker 中逐日求解。',
          '推算结果与山中湖钻石富士实拍时刻对照，中位差约 1 分钟。',
          '界面支持中文、英语与日语，构建时检查三语词条是否齐全。',
          'GitHub Actions 每 3 小时更新空间站轨道与彗星目录，测试通过后发布到 GitHub Pages。',
          'GitHub Pages 提供纯前端版；Node 服务版提供文件机位库与 Agent 对话，也已在 GCP VM 运行并接入 Remote Dashboard。',
        ],
        credits: [
          '地图：OpenFreeMap、OpenMapTiles、OpenStreetMap',
          '地面：Mapterhorn、EOxCloudless、Overture Maps、国土交通省 PLATEAU',
          '天文：Astronomy Engine、HYG 星表、NASA/GSFC Deep Star Maps',
          '环境：Open-Meteo、NOAA SWPC、World Atlas 2015 光污染图集',
        ],
      },
      ja: {
        summary: '撮影計画ツール：地図で撮影地を選んでプレビュー。撮りたい構図から場所と時刻を逆算することもできます。',
        overview: [
          '風景・星景写真のための撮影計画 Web アプリです。地図上に撮影地を置き、向きとレンズを決めて撮影時刻を選ぶと、その場所から見える実際の山、水面、建物、森林と、太陽・月・星空・天の川が画面のどこに来るかをプレビューできます。',
          'プレビューは HoshizoraMieru と共用の描画ライブラリ KeshikiEngine が描きます。空も地面も物理的な輝度で計算し、肉眼の見え方とカメラの写り方を切り替えられます。カメラは撮影地の標高に地上高を加えた位置に置かれ、焦点距離・センサーサイズ・縦横を反映。太陽や月、星が山や建物に隠れるかどうかをひと目で確認できます。',
          '「時刻を決めて画面を見る」だけでなく、逆算もできます。画面に太陽や月を置きたい位置を指定すると、そこに来る日付と時刻を一覧にします。地図で山頂やランドマークを選べば、太陽や月がその真上に来る撮影地（ダイヤモンド富士など）を求めます。',
        ],
        features: [
          {
            title: '地図で撮影地と画角を決める',
            description:
              'OpenFreeMap の地図に撮影地を置き、方向ハンドルをドラッグすると、水平画角が扇形でリアルタイムに表示されます。地名検索、現在地、緯度経度の貼り付けにも対応。',
          },
          {
            title: '山・建物・森林',
            description:
              '実際の標高から山と水面を描き、推定した積雪、周囲の建物や橋、イメージとしての森林、東京タワーや東京スカイツリーなど自作のランドマーク精密モデル22か所を加えて遮蔽を判定。日本の一部都市では実測モデルを使います。',
          },
          {
            title: '太陽・月と天文現象',
            description:
              '太陽と月の位置・視直径・月相・大気差をブラウザ内で計算。タイムラインにはゴールデンアワー、ブルーアワー、日月の出入りを表示し、軌跡や日食・月食にも対応します。',
          },
          {
            title: '星空と深宇宙',
            description:
              '輝星、88 星座、天の川とそのアーチに対応し、15 の深宇宙天体を検索してワンクリックで向けられます。露出は自動・手動を選べ、無改造・改造・ナローバンドの写り方を比較可能。現地の光害も重ねられます。',
          },
          {
            title: '天気と動く対象',
            description:
              '予報に基づいて雲、雲海、雨雪、雨上がりの濡れた地面を表示し、雷雨や虹・暈の位置も案内。潮汐、オーロラ、流星群の出現数の見積もり、彗星、ISS と天宮の通過軌道にも対応します。',
          },
          {
            title: '構図条件の検索',
            description:
              '地上・天体の対象を最大4つ指定し、画面内の位置、撮影地、日付、月相、空の条件から検索。検索後は森林・水面・建物を自動で確認し、遮るものが見当たらない候補を先に表示。試写、保存、.ics カレンダーへの書き出しができます。',
          },
          {
            title: '撮影地の保存と共有',
            description:
              '撮影地には位置・方向・レンズ・時刻・レイヤー設定が含まれ、リンクや共有コードで共有できます。開くとまずプレビューが表示され、確認してから適用。ライブラリ全体の書き出しと読み込みにも対応します。',
          },
          {
            title: 'AI 向けのインターフェース',
            description:
              'llms.txt と JSON Schema を公開し、逆算のコマンドラインと MCP サーバーを提供。ローカル版には Codex や Claude Code を呼び出すチャットアシスタントを内蔵しています。',
          },
        ],
        implementation: [
          'React 19 + TypeScript + Vite。地図は MapLibre GL JS、撮影プレビューは 2026 年 12 月に KeshikiEngine（WebGL2）へ移行。',
          'Astronomy Engine で天体暦をローカル計算し、satellite.js（SGP4）で宇宙ステーションの軌道を推算。逆算は Web Worker で日ごとに解く。',
          '逆算結果を山中湖のダイヤモンド富士の実写時刻と照合し、差の中央値は約 1 分。',
          'UI は中国語・英語・日本語に対応し、ビルド時に3言語の文言が揃っているか確認。',
          'GitHub Actions が 3 時間ごとに宇宙ステーションの軌道と彗星カタログを更新し、テスト通過後に GitHub Pages へ公開。',
          'GitHub Pages はフロントエンドのみ。Node サーバー版はファイル式の撮影地ライブラリとエージェントチャットを提供し、GCP VM でも稼働して Remote Dashboard に接続済み。',
        ],
        credits: [
          '地図：OpenFreeMap、OpenMapTiles、OpenStreetMap',
          '地上：Mapterhorn、EOxCloudless、Overture Maps、国土交通省 PLATEAU',
          '天文：Astronomy Engine、HYG 星表、NASA/GSFC Deep Star Maps',
          '環境：Open-Meteo、NOAA SWPC、World Atlas 2015 光害アトラス',
        ],
      },
      en: {
        summary:
          'A shot-planning tool: pick a spot on the map and preview the view, or start from the picture you want and find where and when to take it.',
        overview: [
          'A planning web app for landscape and astrophotography. Place a camera on the map, set the direction and lens, choose a time, and the preview shows the real mountains, water, buildings and woodland from that spot, plus where the sun, moon, stars and Milky Way will sit in the frame.',
          'KeshikiEngine, the rendering library shared with HoshizoraMieru, draws the preview. Sky and ground are computed as physical brightness, and you can switch between what the eye sees and what a camera records. The camera sits at the ground elevation plus its height above ground and matches the focal length, sensor and orientation, so you can tell at a glance whether a mountain or building will block the sun, moon or stars.',
          'It also works backwards. Mark where you want the sun or moon in the frame and it lists the dates and times it will be there; or pick a summit or landmark on the map and it finds the spots where the sun or moon lines up on top of it, such as Diamond Fuji.',
        ],
        features: [
          {
            title: 'Pick a spot and frame the shot',
            description:
              'Drop a camera on the OpenFreeMap base map and drag the direction handle; a wedge shows the horizontal field of view live. Search for places, use your location or paste coordinates.',
          },
          {
            title: 'Mountains, buildings and woodland',
            description:
              'Real elevation data shapes the mountains and water, joined by estimated snow, nearby buildings and bridges, illustrative woodland and 22 hand-built landmarks such as Tokyo Tower and Tokyo Skytree. All of them count towards occlusion, and some Japanese cities use surveyed models.',
          },
          {
            title: 'Sun, moon and sky events',
            description:
              'Positions, apparent sizes, lunar phase and atmospheric refraction are computed in the browser. The timeline marks golden hour, blue hour and rise and set times, with sun and moon paths and solar and lunar eclipses.',
          },
          {
            title: 'Stars and deep sky',
            description:
              'Bright stars, all 88 constellations, the Milky Way and its arch, plus 15 deep-sky targets you can search for and aim at in one click. Expose automatically or by hand, compare stock, modified and narrowband cameras, and overlay local light pollution.',
          },
          {
            title: 'Weather and moving targets',
            description:
              'Shows forecast clouds, seas of cloud, rain, snow and wet ground, with hints for thunderstorms and where rainbows or halos would appear. Also covers tides, aurora, meteor counts, comets, and ISS and Tiangong passes.',
          },
          {
            title: 'Composition search',
            description:
              'Set frame positions for up to four ground or celestial targets and search by location, date, moon phase and sky conditions. Results are checked against woodland, water and buildings, with clear views listed first; preview them, save shots or export an .ics calendar.',
          },
          {
            title: 'Save and share shots',
            description:
              'A shot stores the position, direction, lens, time and layer settings, and can be shared as a link or a code. Opening one shows a preview first and applies it only after you confirm. The whole library can be exported and imported.',
          },
          {
            title: 'Built for AI assistants',
            description:
              'Publishes llms.txt and JSON Schemas, with a solver command line and an MCP server. The local edition includes a chat assistant that runs Codex or Claude Code.',
          },
        ],
        implementation: [
          'React 19 + TypeScript + Vite, with MapLibre GL JS for the map. The shooting preview moved to KeshikiEngine (WebGL2) in December 2026.',
          'Astronomy Engine computes ephemerides locally and satellite.js (SGP4) propagates station orbits; reverse planning solves day by day in a Web Worker.',
          'Solved times were checked against photos of Diamond Fuji at Lake Yamanaka: the median difference is about one minute.',
          'The interface comes in Chinese, English and Japanese, and the build checks that all three are complete.',
          'GitHub Actions refreshes station orbits and the comet catalogue every three hours and publishes to GitHub Pages once the tests pass.',
          'GitHub Pages serves the front-end edition. The Node server adds a file-based shot library and agent chat, and also runs on a GCP VM monitored by Remote Dashboard.',
        ],
        credits: [
          'Maps: OpenFreeMap, OpenMapTiles, OpenStreetMap',
          'Ground: Mapterhorn, EOxCloudless, Overture Maps, MLIT PLATEAU',
          'Astronomy: Astronomy Engine, HYG star catalogue, NASA/GSFC Deep Star Maps',
          'Environment: Open-Meteo, NOAA SWPC, World Atlas 2015 of artificial night sky brightness',
        ],
      },
    },
  },
  hoshizoraMieru,
  keshikiEngine,
  tentaikansoku,
  suumoviz,
  remoteDashboard,
  yuuyake,
  denshaNihongo,
  {
    slug: 'tabi-gallery',
    name: 'Tabi Gallery',
    status: 'active',
    period: '2026.7 - Present',
    tags: ['React', 'TypeScript', 'Node.js'],
    links: [
      {
        kind: 'page',
        label: { 'zh-CN': '在照片页查看', ja: '写真ページで見る', en: 'See it on Photos' },
        href: '/photos',
      },
    ],
    image: {
      src: '/assets/projects/tabi-gallery.webp',
      width: 1440,
      height: 900,
      alt: {
        'zh-CN': '本站照片页：照片瀑布流、排序选项与地图筛选侧栏',
        ja: 'このサイトの写真ページ：写真のマソンリー、並び替え、地図での絞り込み',
        en: "This site's Photos page: photo grid, sort options and map filter sidebar",
      },
      caption: {
        'zh-CN': '本站照片页：瀑布流、排序与地图筛选',
        ja: 'このサイトの写真ページ：マソンリー・並び替え・地図での絞り込み',
        en: "This site's Photos page: grid, sorting and map filter",
      },
    },
    text: {
      'zh-CN': {
        summary: '照片瀑布流、检索和地图组件库。',
        overview: [
          '可复用的 React 照片图库组件库，负责照片展示、多维检索与地图浏览；照片文件和元数据由使用方保存并传入。本站的照片页就是用它搭建的。',
          '各部分独立导出：瀑布流、标签筛选、地图筛选、搜索框、照片详情等可以自由组装，页面布局由使用方决定，样式可用 className 与 --tg-* CSS 变量定制。',
          '同时配套本地工具链：图片转换命令行与可视化管理器，负责批量导入、元数据编辑和 AI 照片评价。',
        ],
        features: [
          {
            title: '网格瀑布流',
            description:
              '由 ResizeObserver 测量行跨度，数组前部的照片出现在首行，而不是先填满左列；支持懒加载与空结果提示。',
          },
          {
            title: '多维检索',
            description: '全文、标签与地点组合筛选，搜索状态由 usePhotoSearch Hook 管理，可单独复用。',
          },
          {
            title: '地图浏览',
            description:
              'Leaflet + OpenStreetMap，Supercluster 按国家与坐标距离分级聚类；点击标记筛选照片，悬浮显示地点与缩略图。',
          },
          {
            title: '照片详情',
            description: '全屏原图、可跳转的标签、格式化的拍摄时间、单点地图，以及可折叠的 AI 评价。',
          },
          {
            title: '中日英界面',
            description: '组件内置中文、日语和英语文案，跟随页面语言切换，也可以通过 locale 参数指定。',
          },
          {
            title: '图片转换工具',
            description:
              '多种格式统一转为 JPEG，支持追加与替换模式、续号和内容去重，并自动登记到图库清单。',
          },
          {
            title: '可视化管理器',
            description:
              '本地 Node 服务，可创建和切换图库、分批导入、预览照片并自动保存元数据，维护中英日标签与国家词表。',
          },
          {
            title: 'AI 照片评价',
            description:
              '通过已登录的 Codex CLI 为新导入的照片打分，并生成中、英、日三语点评，随站点一起发布。',
          },
        ],
        implementation: [
          'Vite library mode 输出 ESM、CommonJS、TypeScript 类型声明与 CSS，React 18.2–19 作为 peer dependency。',
          'Leaflet 按需加载，Supercluster 构建多层级地点聚类；Sharp 负责图片转换与尺寸读取。',
          '管理器基于 Node.js 原生 HTTP 与文件系统 API，设置与任务保存在被 Git 忽略的本地目录。',
        ],
      },
      ja: {
        summary: '写真のマソンリー表示・検索・地図のコンポーネントライブラリ。',
        overview: [
          '写真の表示、多面的な検索、地図での閲覧を担う、再利用可能な React 写真ギャラリーライブラリです。写真ファイルとメタデータは利用側が保持して渡します。このサイトの写真ページもこれで作られています。',
          'マソンリー、タグ絞り込み、地図絞り込み、検索ボックス、写真詳細などを個別にエクスポートしているので自由に組み合わせられます。レイアウトは利用側が決め、スタイルは className と --tg-* CSS 変数でカスタマイズできます。',
          'ローカルのツールチェーンも用意しています。画像変換のコマンドラインとビジュアル管理ツールで、一括取り込み、メタデータ編集、AI による写真評価を行います。',
        ],
        features: [
          {
            title: 'グリッド型マソンリー',
            description:
              'ResizeObserver で行の高さを測り、配列の先頭の写真が左列ではなく最初の行に並ぶようにしています。遅延読み込みと該当なしの表示に対応。',
          },
          {
            title: '多面的な検索',
            description:
              '全文・タグ・場所を組み合わせて絞り込み。検索状態は usePhotoSearch フックで管理し、単体でも再利用できます。',
          },
          {
            title: '地図で閲覧',
            description:
              'Leaflet + OpenStreetMap。Supercluster で国と距離に応じて段階的にクラスタリングし、マーカーのクリックで写真を絞り込み、ホバーで場所とサムネイルを表示します。',
          },
          {
            title: '写真の詳細',
            description: '全画面表示、リンク付きのタグ、整形された撮影日時、撮影地の地図、折りたためる AI 評価。',
          },
          {
            title: '中日英の UI',
            description:
              'コンポーネントに中国語・日本語・英語の文言を内蔵し、ページの言語に合わせて切り替わります。locale パラメータで指定することもできます。',
          },
          {
            title: '画像変換ツール',
            description:
              'さまざまな形式を JPEG に統一し、追加・置換モード、連番、内容による重複排除に対応。ギャラリー一覧へも自動で登録します。',
          },
          {
            title: 'ビジュアル管理ツール',
            description:
              'ローカルの Node サービスで、ギャラリーの作成・切り替え、分割取り込み、プレビュー、メタデータの自動保存、中英日のタグ・国名辞書の管理ができます。',
          },
          {
            title: 'AI による写真評価',
            description:
              'ログイン済みの Codex CLI で新しく取り込んだ写真を採点し、中国語・英語・日本語の講評を生成して、サイトと一緒に公開します。',
          },
        ],
        implementation: [
          'Vite のライブラリモードで ESM・CommonJS・TypeScript 型定義・CSS を出力し、React 18.2–19 を peer dependency とする。',
          'Leaflet はオンデマンドで読み込み、Supercluster で多階層の地点クラスタを構築。画像変換とサイズ取得は Sharp。',
          '管理ツールは Node.js 標準の HTTP とファイルシステム API で構築し、設定とタスクは Git 管理外のローカルディレクトリに保存。',
        ],
      },
      en: {
        summary: 'React components for photo grids, search and maps.',
        overview: [
          "A reusable React photo gallery library for showing, searching and mapping photos; the consuming site keeps the image files and metadata and passes them in. This site's Photos page is built with it.",
          'Every part is exported on its own (grid, tag filter, map filter, search box, photo detail), so the consumer owns the layout and styles it with className and --tg-* CSS variables.',
          'It comes with a local toolchain: an image conversion command line and a visual manager for batch imports, metadata editing and AI photo reviews.',
        ],
        features: [
          {
            title: 'Grid masonry',
            description:
              'ResizeObserver measures row spans so the first photos in the array land on the first row instead of filling the left column. Supports lazy loading and an empty state.',
          },
          {
            title: 'Multi-faceted search',
            description:
              'Combine full-text, tag and place filters; search state lives in the usePhotoSearch hook, which also works on its own.',
          },
          {
            title: 'Map browsing',
            description:
              'Leaflet + OpenStreetMap, with Supercluster grouping places by country and distance at each zoom level. Click a marker to filter photos; hover to see the place and a thumbnail.',
          },
          {
            title: 'Photo detail',
            description:
              'Full-screen view, linked tags, formatted capture time, a location map and a collapsible AI review.',
          },
          {
            title: 'Chinese, Japanese and English UI',
            description:
              'Components ship with Chinese, Japanese and English copy and follow the page language, or take a locale prop.',
          },
          {
            title: 'Image conversion',
            description:
              'Converts many formats to JPEG with append and replace modes, sequential numbering and content-based deduplication, and registers the gallery automatically.',
          },
          {
            title: 'Visual manager',
            description:
              'A local Node service to create and switch galleries, import in batches, preview photos with autosaved metadata, and maintain Chinese, English and Japanese tag and country names.',
          },
          {
            title: 'AI photo reviews',
            description:
              'Uses a signed-in Codex CLI to score newly imported photos and write reviews in Chinese, English and Japanese, published with the site.',
          },
        ],
        implementation: [
          'Vite library mode outputs ESM, CommonJS, TypeScript declarations and CSS, with React 18.2–19 as a peer dependency.',
          'Leaflet loads on demand and Supercluster builds multi-level place clusters; Sharp handles image conversion and dimensions.',
          "The manager runs on Node.js's built-in HTTP and file system APIs and keeps settings and tasks in a git-ignored local folder.",
        ],
      },
    },
  },
  {
    slug: 'homepage',
    name: 'Personal Homepage',
    status: 'active',
    period: '2026.7 - Present',
    tags: ['React', 'TypeScript'],
    links: [
      {
        kind: 'site',
        label: { 'zh-CN': '访问主页', ja: 'サイトを開く', en: 'Visit site' },
        href: 'https://imanity.github.io/',
      },
      { kind: 'repo', label: githubLabel, href: 'https://github.com/Imanity/imanity.github.io' },
    ],
    image: {
      src: '/assets/projects/homepage.webp',
      width: 1440,
      height: 900,
      alt: {
        'zh-CN': '个人主页首页：自我介绍与随机挑选的照片拼贴',
        ja: 'サイトのトップページ：自己紹介とランダムに選んだ写真のコラージュ',
        en: 'Home page: an introduction and a collage of randomly picked photos',
      },
      caption: {
        'zh-CN': '首页：自我介绍与随机照片拼贴',
        ja: 'トップページ：自己紹介と写真のコラージュ',
        en: 'Home page: introduction and photo collage',
      },
    },
    text: {
      'zh-CN': {
        summary: '个人主页：照片、项目与个人简介。',
        overview: [
          '也就是你正在浏览的这个网站，部署在 GitHub Pages 上，集中展示旅行照片、个人项目与经历。',
          '照片的展示与检索由 Tabi Gallery 提供；本站负责页面、内容与照片数据，图库配置以 JSON 分批维护。',
        ],
        features: [
          {
            title: '首页',
            description: '随机挑选的照片拼贴、按相册挑选的最近拍摄与近况。',
          },
          {
            title: '照片',
            description:
              '瀑布流配合地图与标签筛选，提供带评分扰动的默认排序、评分、随机与时间排序；每张照片有独立详情页与上一张、下一张导航。',
          },
          {
            title: '项目与简介',
            description: '项目列表与详情页，以及教育、工作经历的时间线。',
          },
          {
            title: '中日英三语',
            description: '界面与内容支持中文、日语和英语，按浏览器语言自动选择，也可以在页头切换。',
          },
          {
            title: '轻量路由',
            description:
              '不引入路由库，基于 History API 切换页面；GitHub Pages 通过 404.html 回退支持直接打开深层链接。',
          },
          {
            title: '明暗主题',
            description: '默认跟随系统，也可以手动切换。',
          },
        ],
        implementation: [
          'React 19 + TypeScript 6 + Vite 8，图标使用 Lucide。',
          '照片等二进制资源由 Git LFS 管理；推送 main 后由 GitHub Actions 构建并部署。',
          '图库清单、照片配置与中英日标签词表放在 public/data，运行时加载并校验。',
          '文案与内容按语言维护，切换语言时同步更新 <html lang>，照片组件与标签名随之切换。',
        ],
      },
      ja: {
        summary: '個人サイト：写真・プロジェクト・プロフィール。',
        overview: [
          'いまご覧のこのサイトです。GitHub Pages で公開し、旅の写真、個人プロジェクト、経歴をまとめています。',
          '写真の表示と検索は Tabi Gallery が担い、このサイトはページ・コンテンツ・写真データを管理します。ギャラリー設定は JSON で分けて管理しています。',
        ],
        features: [
          {
            title: 'トップページ',
            description: 'ランダムに選んだ写真のコラージュ、アルバムごとに選んだ最近の写真、近況。',
          },
          {
            title: '写真',
            description:
              'マソンリーに地図とタグの絞り込みを組み合わせ、評価に揺らぎを加えたおすすめ順、評価順、ランダム、日付順で並べ替え。写真ごとに詳細ページがあり、前後の写真へ移動できます。',
          },
          {
            title: 'プロジェクトとプロフィール',
            description: 'プロジェクト一覧と詳細ページ、学歴と職歴のタイムライン。',
          },
          {
            title: '中国語・日本語・英語',
            description:
              'UI とコンテンツは中国語・日本語・英語に対応。ブラウザの言語で自動的に選び、ヘッダーから切り替えることもできます。',
          },
          {
            title: '軽量ルーティング',
            description:
              'ルーティングライブラリを使わず History API でページを切り替え、GitHub Pages では 404.html のフォールバックで直接リンクにも対応。',
          },
          {
            title: 'ライト・ダークテーマ',
            description: 'システム設定に従い、手動でも切り替えられます。',
          },
        ],
        implementation: [
          'React 19 + TypeScript 6 + Vite 8。アイコンは Lucide。',
          '写真などのバイナリは Git LFS で管理し、main へのプッシュ後に GitHub Actions がビルドしてデプロイ。',
          'ギャラリー一覧、写真設定、中英日のタグ辞書は public/data に置き、実行時に読み込んで検証。',
          '文言とコンテンツは言語ごとに管理し、切り替え時に <html lang> を更新。写真コンポーネントとタグ名も追従します。',
        ],
      },
      en: {
        summary: 'My personal site: photos, projects and a short bio.',
        overview: [
          "The site you're reading now. It runs on GitHub Pages and brings together my travel photos, side projects and background.",
          'Tabi Gallery handles showing and searching photos; this site owns the pages, content and photo data, with gallery settings kept in separate JSON files.',
        ],
        features: [
          {
            title: 'Home',
            description:
              "A collage of randomly picked photos, recent shots picked one per album, and what I'm up to.",
          },
          {
            title: 'Photos',
            description:
              'A grid with map and tag filters, sorted by a default order that adds slight randomness to ratings, by rating, at random or by date. Every photo has its own page with previous and next navigation.',
          },
          {
            title: 'Projects and about',
            description: 'A project list with detail pages, and a timeline of work and education.',
          },
          {
            title: 'Chinese, Japanese and English',
            description:
              'The interface and content come in Chinese, Japanese and English, chosen from the browser language and switchable in the header.',
          },
          {
            title: 'Lightweight routing',
            description:
              'No router library: pages switch through the History API, and a 404.html fallback on GitHub Pages lets deep links open directly.',
          },
          {
            title: 'Light and dark themes',
            description: 'Follows the system setting, or switch by hand.',
          },
        ],
        implementation: [
          'React 19 + TypeScript 6 + Vite 8, with Lucide icons.',
          'Photos and other binaries live in Git LFS; pushing to main triggers a GitHub Actions build and deploy.',
          'The gallery list, photo settings and Chinese, English and Japanese tag names live in public/data and are loaded and validated at runtime.',
          'Copy and content are kept per language; switching updates <html lang>, and the photo components and tag names follow.',
        ],
      },
    },
  },
]

export function getProjectHref(project: Project) {
  return `/projects/${project.slug}`
}

export function findProject(slug: string | null) {
  return slug ? projects.find((project) => project.slug === slug) : undefined
}

export function isExternalLink(link: ProjectLink) {
  return link.kind !== 'page'
}
