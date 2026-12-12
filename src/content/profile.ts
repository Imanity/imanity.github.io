import type { Localized } from '../i18n/locales'

export type ProfileExperienceText = {
  title: string
  organization: string
  location?: string
  summary: string[]
  /** Short introduction used in the homepage history. */
  brief: string
  highlights: string[]
}

export type ProfileExperience = {
  /** "2025.8 - Present"; shown through the i18n formatPeriod */
  period: string
  text: Localized<ProfileExperienceText>
}

export type ProfileText = {
  location: string
  city: string
  intro: string
  focus: string[]
}

export const profile = {
  name: 'Tang RJ',
  timeZone: 'Asia/Tokyo',
  links: {
    github: 'https://github.com/Imanity',
    email: 'imanity14@gmail.com',
  },
  text: {
    'zh-CN': {
      location: '现居日本',
      city: '东京',
      intro:
        '1997.2 生于天津，后学习&工作于北京，现居日本东京。主要从事软件开发相关工作，爱好摄影旅拍。',
      focus: [],
    },
    ja: {
      location: '日本在住',
      city: '東京',
      intro:
        '1997 年 2 月、天津生まれ。北京で学び、働いたのち、現在は東京在住。ソフトウェア開発に携わり、趣味は旅先での写真撮影です。',
      focus: [],
    },
    en: {
      location: 'Based in Japan',
      city: 'Tokyo',
      intro:
        'Born in Tianjin in February 1997, I studied and worked in Beijing and now live in Tokyo. I work in software development and love photographing my travels.',
      focus: [],
    },
  } satisfies Localized<ProfileText>,
  experiences: [
    {
      period: '2025.8 - Present',
      text: {
        'zh-CN': {
          title: '株式会社ロボトラック',
          organization: '自动驾驶系统开发工程师 (全栈)',
          location: '东京, 日本',
          brief: '在东京从事自动驾驶数据可视化与路测平台开发。',
          summary: [
            '参与司内新一代自动驾驶数据可视化平台、路测平台开发。',
            '基于 React、Three.js、WebSocket 等完成自驾场景渲染、传感器数据可视化平台搭建。',
            '基于 Go、React 完成路测工具平台开发。',
          ],
          highlights: ['React + Three.js 前端开发', 'Go 后端开发'],
        },
        ja: {
          title: '株式会社ロボトラック',
          organization: '自動運転システム開発エンジニア（フルスタック）',
          location: '日本・東京',
          brief: '東京で自動運転データの可視化と路上試験プラットフォームを開発しています。',
          summary: [
            '社内の次世代自動運転データ可視化プラットフォームと路上試験プラットフォームの開発に参加。',
            'React、Three.js、WebSocket などで、自動運転シーンの描画とセンサーデータ可視化プラットフォームを構築。',
            'Go と React で路上試験ツールのプラットフォームを開発。',
          ],
          highlights: ['React + Three.js フロントエンド開発', 'Go バックエンド開発'],
        },
        en: {
          title: 'RoboTruck Inc.',
          organization: 'Autonomous Driving Systems Engineer (Full Stack)',
          location: 'Tokyo, Japan',
          brief: 'Developing autonomous driving visualization and road-testing platforms in Tokyo.',
          summary: [
            "Working on the company's next-generation autonomous driving data visualization and road-testing platforms.",
            'Built autonomous driving scene rendering and a sensor data visualization platform with React, Three.js and WebSocket.',
            'Developed the road-testing tools platform with Go and React.',
          ],
          highlights: ['Front end with React + Three.js', 'Back end with Go'],
        },
      },
    },
    {
      period: '2021.7 - 2025.2',
      text: {
        'zh-CN': {
          title: '快手',
          organization: '特效研发工程师 (技术美术)',
          location: '北京, 中国',
          brief: '维护自研图形引擎，开发水体渲染、辉光等特效，并参与特效性能优化。',
          summary: [
            '使用及维护司内自研图形引擎，针对业务涉及模型制作、骨骼动画、图形渲染等常见场景提供技术支持。',
            '完成水体渲染、辉光后处理等复杂渲染效果开发。',
            '使用司内机器学习模型对特效数据进行挖掘，搭建线上服务指导性能优化。',
          ],
          highlights: ['计算机图形学', '技术美术', 'OpenGL', 'Lua'],
        },
        ja: {
          title: '快手（Kuaishou）',
          organization: 'エフェクト開発エンジニア（テクニカルアーティスト）',
          location: '中国・北京',
          brief: '独自の描画エンジンを保守し、水面やグローなどのエフェクト開発と性能最適化に携わりました。',
          summary: [
            '社内の独自グラフィックスエンジンを使用・保守し、モデリング、スケルタルアニメーション、レンダリングなど現場でよくある場面を技術面で支援。',
            '水面レンダリングやグローのポストエフェクトなど、複雑な描画効果を開発。',
            '社内の機械学習モデルでエフェクトデータを分析し、パフォーマンス最適化を導くオンラインサービスを構築。',
          ],
          highlights: ['コンピュータグラフィックス', 'テクニカルアート', 'OpenGL', 'Lua'],
        },
        en: {
          title: 'Kuaishou',
          organization: 'Effects R&D Engineer (Technical Artist)',
          location: 'Beijing, China',
          brief: 'Maintained an in-house graphics engine, developed water and bloom effects, and worked on effects performance.',
          summary: [
            "Used and maintained the company's in-house graphics engine, supporting common production work such as modelling, skeletal animation and rendering.",
            'Developed complex rendering effects such as water rendering and bloom post-processing.',
            'Mined effects data with in-house machine learning models and built an online service to guide performance optimization.',
          ],
          highlights: ['Computer graphics', 'Technical art', 'OpenGL', 'Lua'],
        },
      },
    },
    {
      period: '2018.9 - 2021.7',
      text: {
        'zh-CN': {
          title: '清华大学 硕士研究生',
          organization: '软件学院 计算机辅助设计图形学与可视化研究所',
          location: '北京, 中国',
          brief: '在软件学院研究多模态医学图像配准，结合传统数学方法与深度学习。',
          summary: [
            '研究通过传统数学方法及深度学习方法实现三维 CT 图像与三维 MRI / 二维 DSA 等不同模态医学图像之间配准。',
          ],
          highlights: ['医学图像处理', '计算机图形学'],
        },
        ja: {
          title: '清華大学 修士課程',
          organization: 'ソフトウェア学院 CAD・グラフィックス・可視化研究所',
          location: '中国・北京',
          brief: 'ソフトウェア学院で、数理的手法と深層学習による異種医用画像の位置合わせを研究しました。',
          summary: [
            '従来の数理的手法と深層学習により、3 次元 CT 画像と 3 次元 MRI・2 次元 DSA など異なるモダリティの医用画像の位置合わせを研究。',
          ],
          highlights: ['医用画像処理', 'コンピュータグラフィックス'],
        },
        en: {
          title: "Tsinghua University, Master's degree",
          organization: 'School of Software, Institute of CAD, Graphics and Visualization',
          location: 'Beijing, China',
          brief: 'Researched multimodal medical image registration using mathematical methods and deep learning at the School of Software.',
          summary: [
            'Researched registration between 3D CT images and other medical imaging modalities such as 3D MRI and 2D DSA, using both classical mathematical methods and deep learning.',
          ],
          highlights: ['Medical image processing', 'Computer graphics'],
        },
      },
    },
    {
      period: '2014.9 - 2018.7',
      text: {
        'zh-CN': {
          title: '清华大学 本科',
          organization: '软件学院',
          location: '北京, 中国',
          brief: '在清华大学软件学院完成本科学习。',
          summary: [],
          highlights: [],
        },
        ja: {
          title: '清華大学 学士課程',
          organization: 'ソフトウェア学院',
          location: '中国・北京',
          brief: '清華大学ソフトウェア学院で学部課程を修了しました。',
          summary: [],
          highlights: [],
        },
        en: {
          title: "Tsinghua University, Bachelor's degree",
          organization: 'School of Software',
          location: 'Beijing, China',
          brief: 'Completed undergraduate studies at Tsinghua’s School of Software.',
          summary: [],
          highlights: [],
        },
      },
    },
  ] satisfies ProfileExperience[],
}

export function isCurrentPeriod(period: string) {
  return /present/i.test(period)
}
