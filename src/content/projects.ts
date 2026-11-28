import type { Localized } from '../i18n/locales'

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
    tags: ['React', 'TypeScript', 'WebGL'],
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
          '山中湖机位的钻石富士预览：太阳落在富士山顶，左侧地图画出机位与日月方位线，下方为镜头与时间轴',
        ja: '山中湖から見たダイヤモンド富士のプレビュー。太陽が富士山頂に沈み、左の地図には撮影地と太陽・月の方位線、下にはレンズ設定とタイムライン',
        en: 'Preview of Diamond Fuji from Lake Yamanaka: the sun sets on the summit, the map on the left shows the camera spot and sun and moon bearings, with lens settings and a timeline below',
      },
      caption: {
        'zh-CN': '山中湖机位，2027-02-14 16:23 的钻石富士预览',
        ja: '山中湖から、2027-02-14 16:23 のダイヤモンド富士',
        en: 'Diamond Fuji from Lake Yamanaka, 2027-02-14 16:23',
      },
    },
    text: {
      'zh-CN': {
        summary: '摄影机位规划工具：地图选机位，预览地形、日月与星空。',
        overview: [
          '面向风光与星空摄影的拍摄规划 Web App。在地图上放置机位、设定朝向与镜头，选好拍摄时刻，就能在预览中看到这个机位实际的山体轮廓与水面，以及太阳、月亮、星空和银河在画面里的位置。',
          '预览以真实 DEM 高程渲染地形，相机按机位高程加离地高度定位，匹配焦距、画幅与横竖幅；日月、星点和深空天体与地形共享深度，可以直接判断是否会被山体遮挡。',
          '除了“给定时间看画面”，也能反过来推算：在画面里放下日月的期望位置，列出天体落到该处的日期与时刻；或在地图上选定山顶、地标，求出能让日月落在它顶部的机位，例如钻石富士。',
        ],
        features: [
          {
            title: '地图选点与取景',
            description:
              '在 OpenFreeMap 底图上放置机位、拖动方向把手，扇形实时显示水平视场；支持地点搜索、定位和直接粘贴经纬度。',
          },
          {
            title: '真实地形预览',
            description:
              '以 Mapterhorn DEM 渲染山体、OpenMapTiles 水体显示水面，长焦时按视场细化地形网格；可开启周边约 5 km 的建筑体块与地标精模参与遮挡。',
          },
          {
            title: '日月与天象',
            description:
              '本地计算日月位置、角尺寸、月相与大气折射；时间轴标出黄金时刻、蓝调时刻和日月出没，并支持运行轨迹、日食与月食。',
          },
          {
            title: '星空与深空',
            description:
              '亮星、88 星座连线与银河全景纹理，M31、M42、马头等深空目标提供影像参考，区分未改机与 Hα 改机的相机响应，可叠加光污染图集。',
          },
          {
            title: '天气与动态目标',
            description:
              'Open-Meteo 七天逐小时云量与降水、潮汐、NOAA 极光预报、流星雨密度估算、彗星目录，以及 ISS 与天宫空间站的过境轨迹。',
          },
          {
            title: '反向推算',
            description:
              '找时间、找机位或两者都找：地图画出按 DEM 通视区分的对齐线与候选机位，结果可试看、存为机位或导出 .ics 日历。',
          },
          {
            title: '机位保存与分享',
            description:
              '机位保存位置、方向、镜头、时间与图层设置，可通过链接或分享码分享，打开后先预览、确认后才应用。',
          },
          {
            title: '面向 AI 的接口',
            description:
              '发布 llms.txt 与 JSON Schema，并提供推算命令行和 MCP 服务器；本地版内置可调用 Codex 或 Claude Code 的对话助手。',
          },
        ],
        implementation: [
          'React 19 + TypeScript + Vite；MapLibre GL JS 固定为 6.16.0，并通过补丁支持远山地形 LOD 与空间投影。',
          'Astronomy Engine 本地计算星历，satellite.js（SGP4）推算空间站轨道；反向推算在 Web Worker 中逐日求解。',
          '推算结果与山中湖钻石富士实拍时刻对照，中位差约 1 分钟。',
          'GitHub Actions 每 3 小时更新空间站轨道与彗星目录，测试通过后发布到 GitHub Pages。',
          '双部署：GitHub Pages 为纯前端版；本地 Node 服务额外提供文件机位库与 Agent 对话。',
        ],
        credits: [
          '地图：OpenFreeMap、OpenMapTiles、OpenStreetMap',
          '高程：Mapterhorn DEM',
          '天文：Astronomy Engine、HYG 星表、ESO/S. Brunier 银河全景',
          '环境：Open-Meteo、NOAA SWPC、World Atlas 2015 光污染图集',
        ],
      },
      ja: {
        summary: '撮影計画ツール：地図で撮影地を選び、地形・太陽と月・星空をプレビュー。',
        overview: [
          '風景・星景写真のための撮影計画 Web アプリです。地図上に撮影地を置き、向きとレンズを決めて撮影時刻を選ぶと、その場所から見える実際の山の稜線や水面、そして太陽・月・星空・天の川が画面のどこに来るかをプレビューできます。',
          'プレビューは実際の DEM 標高データで地形を描画し、カメラは撮影地の標高に地上高を加えた位置に置かれ、焦点距離・センサーサイズ・縦横を反映します。太陽・月・星・深宇宙天体は地形と深度を共有するので、山に隠れるかどうかをそのまま確認できます。',
          '「時刻を決めて画面を見る」だけでなく、逆算もできます。画面に太陽や月を置きたい位置を指定すると、そこに来る日付と時刻を一覧にします。地図で山頂やランドマークを選べば、太陽や月がその真上に来る撮影地（ダイヤモンド富士など）を求めます。',
        ],
        features: [
          {
            title: '地図で撮影地と画角を決める',
            description:
              'OpenFreeMap の地図に撮影地を置き、方向ハンドルをドラッグすると、水平画角が扇形でリアルタイムに表示されます。地名検索、現在地、緯度経度の貼り付けにも対応。',
          },
          {
            title: '実地形のプレビュー',
            description:
              'Mapterhorn DEM で山を、OpenMapTiles の水域で水面を描画し、望遠では画角に合わせて地形メッシュを細かくします。周囲約 5 km の建物ボリュームやランドマークの精密モデルも遮蔽に加えられます。',
          },
          {
            title: '太陽・月と天文現象',
            description:
              '太陽と月の位置・視直径・月相・大気差をブラウザ内で計算。タイムラインにはゴールデンアワー、ブルーアワー、日月の出入りを表示し、軌跡や日食・月食にも対応します。',
          },
          {
            title: '星空と深宇宙',
            description:
              '輝星、88 星座の線、天の川のパノラマに加え、M31・M42・馬頭星雲などの深宇宙天体を画像で参照できます。無改造機と Hα 改造機の写り方を切り替えられ、光害マップも重ねられます。',
          },
          {
            title: '天気と動く対象',
            description:
              'Open-Meteo の 7 日間・1 時間ごとの雲量と降水、潮汐、NOAA のオーロラ予報、流星群の出現数の見積もり、彗星カタログ、ISS と天宮の通過軌道。',
          },
          {
            title: '逆算',
            description:
              '時刻・撮影地・その両方を求められます。地図には DEM による見通しを区別した整列線と候補地が描かれ、結果は試し見、撮影地として保存、.ics カレンダーへの書き出しができます。',
          },
          {
            title: '撮影地の保存と共有',
            description:
              '撮影地には位置・方向・レンズ・時刻・レイヤー設定が含まれ、リンクや共有コードで共有できます。開くとまずプレビューが表示され、確認してから適用されます。',
          },
          {
            title: 'AI 向けのインターフェース',
            description:
              'llms.txt と JSON Schema を公開し、逆算のコマンドラインと MCP サーバーを提供。ローカル版には Codex や Claude Code を呼び出すチャットアシスタントを内蔵しています。',
          },
        ],
        implementation: [
          'React 19 + TypeScript + Vite。MapLibre GL JS は 6.16.0 に固定し、パッチで遠景地形の LOD と空間投影に対応。',
          'Astronomy Engine で天体暦をローカル計算し、satellite.js（SGP4）で宇宙ステーションの軌道を推算。逆算は Web Worker で日ごとに解く。',
          '逆算結果を山中湖のダイヤモンド富士の実写時刻と照合し、差の中央値は約 1 分。',
          'GitHub Actions が 3 時間ごとに宇宙ステーションの軌道と彗星カタログを更新し、テスト通過後に GitHub Pages へ公開。',
          '2 つのデプロイ形態：GitHub Pages はフロントエンドのみ、ローカルの Node サーバー版はファイル式の撮影地ライブラリとエージェントチャットを追加。',
        ],
        credits: [
          '地図：OpenFreeMap、OpenMapTiles、OpenStreetMap',
          '標高：Mapterhorn DEM',
          '天文：Astronomy Engine、HYG 星表、ESO/S. Brunier 天の川パノラマ',
          '環境：Open-Meteo、NOAA SWPC、World Atlas 2015 光害アトラス',
        ],
      },
      en: {
        summary:
          'A shot-planning tool: pick a spot on the map and preview the terrain, sun, moon and stars.',
        overview: [
          'A planning web app for landscape and astrophotography. Place a camera on the map, set the direction and lens, choose a time, and the preview shows the real ridgelines and water from that spot, plus where the sun, moon, stars and Milky Way will sit in the frame.',
          'The preview renders terrain from real DEM elevation data. The camera sits at the ground elevation plus its height above ground and matches the focal length, sensor and orientation. The sun, moon, stars and deep-sky objects share depth with the terrain, so you can see directly whether a mountain will block them.',
          'It also works backwards. Mark where you want the sun or moon in the frame and it lists the dates and times it will be there; or pick a summit or landmark on the map and it finds the spots where the sun or moon lines up on top of it, such as Diamond Fuji.',
        ],
        features: [
          {
            title: 'Pick a spot and frame the shot',
            description:
              'Drop a camera on the OpenFreeMap base map and drag the direction handle; a wedge shows the horizontal field of view live. Search for places, use your location or paste coordinates.',
          },
          {
            title: 'Real terrain preview',
            description:
              'Mountains come from the Mapterhorn DEM and water from OpenMapTiles; at long focal lengths the terrain mesh is refined to the field of view. Buildings within about 5 km and detailed landmark models can join the occlusion.',
          },
          {
            title: 'Sun, moon and sky events',
            description:
              'Positions, apparent sizes, lunar phase and atmospheric refraction are computed in the browser. The timeline marks golden hour, blue hour and rise and set times, with sun and moon paths and solar and lunar eclipses.',
          },
          {
            title: 'Stars and deep sky',
            description:
              'Bright stars, all 88 constellation figures and a Milky Way panorama, plus image references for deep-sky targets such as M31, M42 and the Horsehead. Switch between stock and Hα-modified camera response and overlay a light-pollution atlas.',
          },
          {
            title: 'Weather and moving targets',
            description:
              'Seven-day hourly cloud cover and precipitation from Open-Meteo, tides, NOAA aurora forecasts, meteor shower rate estimates, a comet catalogue, and ISS and Tiangong passes.',
          },
          {
            title: 'Reverse planning',
            description:
              'Solve for the time, the spot, or both. The map draws alignment lines and candidate spots, marked by DEM line of sight; results can be previewed, saved as shots or exported to an .ics calendar.',
          },
          {
            title: 'Save and share shots',
            description:
              'A shot stores the position, direction, lens, time and layer settings, and can be shared as a link or a code. Opening one shows a preview first and applies it only after you confirm.',
          },
          {
            title: 'Built for AI assistants',
            description:
              'Publishes llms.txt and JSON Schemas, with a solver command line and an MCP server. The local edition includes a chat assistant that runs Codex or Claude Code.',
          },
        ],
        implementation: [
          'React 19 + TypeScript + Vite; MapLibre GL JS is pinned to 6.16.0 and patched for distant-terrain LOD and spatial projection.',
          'Astronomy Engine computes ephemerides locally and satellite.js (SGP4) propagates station orbits; reverse planning solves day by day in a Web Worker.',
          'Solved times were checked against photos of Diamond Fuji at Lake Yamanaka: the median difference is about one minute.',
          'GitHub Actions refreshes station orbits and the comet catalogue every three hours and publishes to GitHub Pages once the tests pass.',
          'Two deployments: GitHub Pages serves the front end only, while a local Node server adds a file-based shot library and agent chat.',
        ],
        credits: [
          'Maps: OpenFreeMap, OpenMapTiles, OpenStreetMap',
          'Elevation: Mapterhorn DEM',
          'Astronomy: Astronomy Engine, HYG star catalogue, ESO/S. Brunier Milky Way panorama',
          'Environment: Open-Meteo, NOAA SWPC, World Atlas 2015 of artificial night sky brightness',
        ],
      },
    },
  },
  {
    slug: 'suumoviz',
    name: 'Suumoviz',
    status: 'active',
    period: '2026.9 - Present',
    tags: ['Python', 'React', 'TypeScript', 'GitHub Actions'],
    links: [
      {
        kind: 'site',
        label: { 'zh-CN': '查看地图', ja: '地図を見る', en: 'View map' },
        href: 'https://imanity.github.io/suumoviz/',
      },
      { kind: 'repo', label: githubLabel, href: 'https://github.com/Imanity/suumoviz' },
    ],
    image: {
      src: '/assets/projects/suumoviz.webp',
      width: 1440,
      height: 900,
      alt: {
        'zh-CN': '东京都中古マンション单价均价的分区着色地图，左侧为类别、维度、时间轴与走势',
        ja: '東京都の中古マンションの平米単価平均を地域別に塗り分けた地図。左に種別・指標・タイムライン・推移',
        en: 'Choropleth map of the average price per m² of used condos in Tokyo, with category, metric, timeline and trend on the left',
      },
      caption: {
        'zh-CN': '中古マンション单价均价，按区市町村着色',
        ja: '中古マンションの平米単価平均（区市町村別）',
        en: 'Average price per m² of used condos, by municipality',
      },
    },
    text: {
      'zh-CN': {
        summary: 'SUUMO 东京在售房源采集与房价地图可视化。',
        overview: [
          '每天自动采集一次东京都 SUUMO 在售房源（中古／新築マンション、新築／中古一戸建て）的列表页，按区域统计价格，在地图上分区着色展示。',
          '地图随缩放在区市町村、町・大字、丁目・字三级区域间切换，可选单价或总价的均价、中位数以及在售套数作为着色维度；拖动时间轴回看任意一天，点击区域查看走势。',
          '采集遵守 robots.txt，单连接、每 5 秒 1 页，按 7 天轮转每天只扫约 1/7 的列表页；网页只发布按区域汇总的数字，不发布单条房源。',
        ],
        features: [
          {
            title: '克制的采集',
            description:
              '每次运行前重新读取 robots.txt，请求间隔不少于 5 秒；遇到 403、429 或验证码立即停止，并冷却 24 小时（7 天内再次触发为 72 小时）。',
          },
          {
            title: '7 天轮转',
            description:
              '全量约 700 个列表页，每天约 100 页，每 7 天覆盖全部房源一次；按地址升序分页，轮转不易漂移。',
          },
          {
            title: '房源状态与事件',
            description:
              '维护房源状态表，生成新挂牌、调价与下架事件；最后一次被扫到后 9 天内算在售，下架超过 90 天移入归档，历史统计保持不变。',
          },
          {
            title: '地址到区域',
            description:
              '列表页地址经国交省「位置参照情報」对应到町丁目，再关联 e-Stat 2020 国勢調査小地域边界。',
          },
          {
            title: '分区着色地图',
            description:
              '地理院タイル淡色底图上按连续色阶着色，三级区域随缩放切换，也可固定粒度；无数据或样本不足的区域不着色。',
          },
          {
            title: '时间轴与走势',
            description:
              '按日期还原当天的在售状态，沿时间轴查看变化；点击区域显示当前维度的走势，侧栏列出地图范围内的区域排行。',
          },
          {
            title: '数据保护',
            description:
              '采集结果逐行编码混淆后存放在 data 分支，每天的差异与明文一样小；样本少于 3 套的区域不显示价格，避免暴露单套房源。',
          },
        ],
        implementation: [
          'Python 3.12 采集包：列表页解析、限速抓取、轮转计划、合并统计与编码；pytest 测试完全离线，ruff 检查。',
          'GitHub Actions 每天日本时间 03:17 定时采集，提交 data 分支后重新构建并发布 Pages。',
          '前端为 Vite + React + MapLibre GL JS；区域边界由 mapshaper 简化为三级共用边线的 TopoJSON。',
        ],
        credits: [
          '底图：地理院タイル（国土地理院）',
          '地址对照：大字・町丁目レベル位置参照情報（国土交通省）',
          '区域边界：国勢調査 2020 年小地域境界データ（総務省統計局 e-Stat）',
          '房源：SUUMO 列表页，网页只展示按区域汇总的统计值',
        ],
      },
      ja: {
        summary: 'SUUMO の東京の売り物件を収集し、価格を地図で可視化。',
        overview: [
          '東京都の SUUMO の売り物件（中古・新築マンション、新築・中古一戸建て）の一覧ページを毎日自動で収集し、地域ごとに価格を集計して、地図に塗り分けて表示します。',
          '地図はズームに応じて区市町村、町・大字、丁目・字の 3 階層を切り替え、平米単価または総額の平均・中央値、掲載件数を色分けの指標に選べます。タイムラインで任意の日を振り返り、地域をクリックすると推移を表示します。',
          '収集は robots.txt に従い、1 接続・5 秒に 1 ページのペースで、7 日間のローテーションにより毎日一覧ページの約 1/7 だけを巡回します。Web では地域ごとの集計値のみを公開し、個別の物件は公開しません。',
        ],
        features: [
          {
            title: '控えめな収集',
            description:
              '実行のたびに robots.txt を読み直し、リクエスト間隔は 5 秒以上。403・429・CAPTCHA に遭遇したらすぐに停止し、24 時間（7 日以内の再発時は 72 時間）休止します。',
          },
          {
            title: '7 日間ローテーション',
            description:
              '全体で約 700 の一覧ページを 1 日約 100 ページずつ巡回し、7 日で全物件を一巡。住所の昇順でページ分けするため、ローテーションがずれにくい。',
          },
          {
            title: '物件の状態とイベント',
            description:
              '物件の状態表を保持し、新規掲載・価格変更・掲載終了のイベントを生成。最後に確認されてから 9 日以内を掲載中とみなし、終了から 90 日を超えた物件はアーカイブへ移して、過去の集計を保ちます。',
          },
          {
            title: '住所から地域へ',
            description:
              '一覧ページの住所を国土交通省「位置参照情報」で町丁目に対応付け、e-Stat の 2020 年国勢調査小地域境界と結び付けます。',
          },
          {
            title: '塗り分け地図',
            description:
              '地理院タイルの淡色地図の上に連続カラースケールで塗り分け。3 階層はズームで切り替わり、粒度の固定も可能。データがない、または件数が少ない地域は塗りません。',
          },
          {
            title: 'タイムラインと推移',
            description:
              '日付ごとにその日の掲載状況を復元し、タイムラインで変化を追えます。地域をクリックすると現在の指標の推移を表示し、サイドバーには地図範囲内の地域ランキングを表示します。',
          },
          {
            title: 'データ保護',
            description:
              '収集結果は行ごとに難読化して data ブランチに保存し、日々の差分は平文と同じくらい小さく保ちます。3 件未満の地域は価格を表示せず、個別の物件が特定されないようにしています。',
          },
        ],
        implementation: [
          'Python 3.12 の収集パッケージ：一覧ページの解析、レート制限付き取得、ローテーション計画、マージと集計、難読化。pytest は完全オフラインで実行し、ruff で検査。',
          'GitHub Actions が毎日日本時間 03:17 に収集し、data ブランチへコミットしたあと Pages を再ビルドして公開。',
          'フロントエンドは Vite + React + MapLibre GL JS。地域境界は mapshaper で 3 階層が境界線を共有する TopoJSON に簡略化。',
        ],
        credits: [
          '地図：地理院タイル（国土地理院）',
          '住所対照：大字・町丁目レベル位置参照情報（国土交通省）',
          '地域境界：国勢調査 2020 年小地域境界データ（総務省統計局 e-Stat）',
          '物件：SUUMO の一覧ページ。Web では地域ごとの集計値のみを表示',
        ],
      },
      en: {
        summary: 'Collects Tokyo for-sale listings from SUUMO and maps prices by area.',
        overview: [
          'Every day it collects the SUUMO listing pages for homes for sale across Tokyo (used and new condos, new and used houses), aggregates prices by area and colours them on a map.',
          'The map switches between three levels (municipality, town and chōme) as you zoom. Colour by the average or median price per m² or total price, or by the number of listings; scrub the timeline to any past day and click an area to see its trend.',
          'Collection follows robots.txt with a single connection at one page every five seconds, and a seven-day rotation visits only about a seventh of the listing pages each day. The site publishes per-area aggregates only, never individual listings.',
        ],
        features: [
          {
            title: 'Polite collection',
            description:
              'Re-reads robots.txt on every run and waits at least five seconds between requests. A 403, 429 or CAPTCHA stops the run at once and pauses collection for 24 hours (72 hours if it happens again within seven days).',
          },
          {
            title: 'Seven-day rotation',
            description:
              'About 700 listing pages in total, roughly 100 a day, covering every listing once a week. Pages are sorted by address so the rotation stays stable.',
          },
          {
            title: 'Listing states and events',
            description:
              'Keeps a table of listing states and records new listings, price changes and removals. A listing counts as on sale for nine days after it was last seen; listings gone for over 90 days move to an archive so past statistics stay unchanged.',
          },
          {
            title: 'From address to area',
            description:
              "Addresses are matched to chōme with MLIT's location reference data, then linked to the 2020 census small-area boundaries from e-Stat.",
          },
          {
            title: 'Choropleth map',
            description:
              'Areas are coloured on a continuous scale over the GSI pale base map. The three levels switch with zoom or can be fixed; areas with no data or too few listings stay blank.',
          },
          {
            title: 'Timeline and trends',
            description:
              'Rebuilds what was on sale on each date so you can follow changes along the timeline. Clicking an area shows the trend for the current metric, and the sidebar ranks the areas in view.',
          },
          {
            title: 'Data protection',
            description:
              "Collected data is obfuscated line by line on a data branch, keeping daily diffs as small as plain text. Areas with fewer than three listings show no price, so single homes can't be identified.",
          },
        ],
        implementation: [
          'Python 3.12 collector: listing parsing, rate-limited fetching, rotation planning, merging, statistics and obfuscation; pytest runs fully offline, checked with ruff.',
          'GitHub Actions collects daily at 03:17 Japan time, commits to the data branch, then rebuilds and publishes Pages.',
          'Front end in Vite + React + MapLibre GL JS; area boundaries are simplified with mapshaper into a TopoJSON whose three levels share edges.',
        ],
        credits: [
          'Base map: GSI Tiles (Geospatial Information Authority of Japan)',
          'Address matching: ōaza and chōme location reference data (MLIT)',
          'Area boundaries: 2020 Census small-area boundary data (Statistics Bureau, e-Stat)',
          'Listings: SUUMO listing pages; the site shows per-area aggregates only',
        ],
      },
    },
  },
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
