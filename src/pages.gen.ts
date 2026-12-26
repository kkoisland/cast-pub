// deno-fmt-ignore-file
// biome-ignore-all format: generated types do not need formatting
// prettier-ignore
import type { PathsForPages, GetConfigResponse, SearchCodecsForPages } from 'waku/router';

// prettier-ignore
import type { getConfig as File_LangArticlesSlug_getConfig } from './pages/[lang]/articles/[slug]';
// prettier-ignore
import type { getConfig as File_LangIndex_getConfig } from './pages/[lang]/index';
// prettier-ignore
import type { getConfig as File_ArticlesSlug_getConfig } from './pages/articles/[slug]';
// prettier-ignore
import type { getConfig as File_Index_getConfig } from './pages/index';

// prettier-ignore
type Page =
| ({ path: '/[lang]/articles/[slug]' } & GetConfigResponse<typeof File_LangArticlesSlug_getConfig>)
| ({ path: '/[lang]' } & GetConfigResponse<typeof File_LangIndex_getConfig>)
| ({ path: '/articles/[slug]' } & GetConfigResponse<typeof File_ArticlesSlug_getConfig>)
| ({ path: '/' } & GetConfigResponse<typeof File_Index_getConfig>);

// prettier-ignore
type Layout =
| { path: '/' };

// prettier-ignore
declare module 'waku/router' {
  interface RouteConfig {
    paths: PathsForPages<Page>;
  }
  interface CreatePagesConfig {
    pages: Page;
    layouts: Layout;
  }
  interface SearchCodecsConfig extends SearchCodecsForPages<Page> {}
}
