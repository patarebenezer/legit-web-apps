export const HOME_PATH = () => '/'

export const BLOG_PATH = () => '/blog'

export const CATEGORY_PATH = (categorySlug: string, page: number = 1) => `/blog/${categorySlug}?page=${page}`

export const ARTICLE_PATH = (categorySlug: string, articleSlug: string) => `/blog/${categorySlug}/${articleSlug}`
