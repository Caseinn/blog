/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly SITE_URL?: string;
  readonly BASE_PATH?: string;
  readonly CI_SKIP_CONTENT_COLLECTIONS?: string;
  readonly CI_SKIP_AUTO_OG_IMAGE?: string;
  readonly PUBLIC_GITHUB_HANDLE?: string;
  readonly PUBLIC_GITHUB_REPO?: string;
  readonly PUBLIC_INSTAGRAM_HANDLE?: string;
  readonly PUBLIC_LINKEDIN_HANDLE?: string;
  readonly PUBLIC_GISCUS_ENABLED?: string;
  readonly PUBLIC_GISCUS_REPO?: string;
  readonly PUBLIC_GISCUS_REPO_ID?: string;
  readonly PUBLIC_GISCUS_CATEGORY?: string;
  readonly PUBLIC_GISCUS_CATEGORY_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
