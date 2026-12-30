import type { SearchPlatform } from '@felixisapi/shared/types.js';

// Runtime copy of shared/types.ts SEARCH_PLATFORMS. The server only ever
// imports types from @felixisapi/shared (it is not compiled into dist), so the
// list lives here too; a test pins the two together.
export const SEARCH_PLATFORMS: readonly SearchPlatform[] = ['tavily', 'exa', 'firecrawl', 'linkup', 'parallel', 'serpsearch', 'keenable', 'brave', 'outcrawl', 'tinyfish', 'serpapi'];

const SEARCH_PLATFORM_SET = new Set<string>(SEARCH_PLATFORMS);

/** True for platforms whose keys serve web search only, never chat. */
export function isSearchPlatform(platform: string): platform is SearchPlatform {
  return SEARCH_PLATFORM_SET.has(platform);
}
