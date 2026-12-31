import type { ComponentType } from 'react'
import type { Messages } from '../i18n/messages'
import { About } from '../pages/About'
import { HomePage } from '../pages/Home'
import { NotFound } from '../pages/NotFound'
import { PhotoDetailPage } from '../pages/PhotoDetailPage'
import { PhotoFootprintPage } from '../pages/PhotoFootprintPage'
import { Photos } from '../pages/Photos'
import { ProjectDetailPage } from '../pages/ProjectDetailPage'
import { Projects } from '../pages/Projects'

export type AppRoute = {
  path: string
  /** Key into the route names in src/i18n/messages.ts */
  id: keyof Messages['routes']
  component: ComponentType
  /** 导航栏中高亮的路径，详情页指向所属列表 */
  navPath?: string
}

export const routes: AppRoute[] = [
  { path: '/', id: 'home', component: HomePage },
  { path: '/photos', id: 'photos', component: Photos },
  { path: '/projects', id: 'projects', component: Projects },
  { path: '/about', id: 'about', component: About },
]

export const notFoundRoute: AppRoute = {
  path: '*',
  id: 'notFound',
  component: NotFound,
}

export const photoDetailRoute: AppRoute = {
  path: '/photos/:photoId',
  id: 'photoDetail',
  component: PhotoDetailPage,
  navPath: '/photos',
}

export const photoFootprintPath = '/photos/footprint'

export const photoFootprintRoute: AppRoute = {
  path: photoFootprintPath,
  id: 'photoFootprint',
  component: PhotoFootprintPage,
  navPath: '/photos',
}

export const projectDetailRoute: AppRoute = {
  path: '/projects/:slug',
  id: 'projectDetail',
  component: ProjectDetailPage,
  navPath: '/projects',
}

/** "/photos/abc" + "photos" -> "abc" */
function getDetailParam(path: string, section: string) {
  const match = path.match(new RegExp(`^/${section}/([^/]+)/?$`))

  if (!match) {
    return null
  }

  try {
    return decodeURIComponent(match[1])
  } catch {
    return null
  }
}

export function getPhotoIdFromPath(path: string) {
  return getDetailParam(path, 'photos')
}

export function getProjectSlugFromPath(path: string) {
  return getDetailParam(path, 'projects')
}

export function resolveRoute(path: string) {
  const route = routes.find((item) => item.path === path)

  if (route) {
    return route
  }

  if (path === photoFootprintPath) {
    return photoFootprintRoute
  }

  if (getPhotoIdFromPath(path)) {
    return photoDetailRoute
  }

  if (getProjectSlugFromPath(path)) {
    return projectDetailRoute
  }

  return notFoundRoute
}
