import { featuredRepoNames } from '../content/profile';

export interface GitHubContributionDay {
  date: string;
  level: 0 | 1 | 2 | 3 | 4;
  count?: number;
}

export interface GitHubLanguageShare {
  name: string;
  percentage: number;
  color: string;
}

export interface GitHubFeaturedRepo {
  name: string;
  url: string;
  description: string;
  primaryLanguage: string | null;
  updatedAt: string | null;
}

export interface GitHubActivityItem {
  id: string;
  summary: string;
  repo: string;
  repoUrl: string;
  date: string;
  type: 'commit' | 'repo' | 'event';
}

export interface GitHubOverview {
  ok: boolean;
  source: 'graphql' | 'rest' | 'public-web' | 'fallback';
  username: string;
  profileUrl: string;
  publicRepoCount: number | null;
  totalContributions: number | null;
  activeDaysCount: number | null;
  contributions: GitHubContributionDay[];
  languages: GitHubLanguageShare[];
  featuredRepos: GitHubFeaturedRepo[];
  recentActivity: GitHubActivityItem[];
  fetchedAt: string;
  fallbackReason?: string;
}

const GITHUB_USER = 'supriya-07G';
const CACHE_TTL_MS = 60 * 60 * 1000;

const globalCache = globalThis as typeof globalThis & {
  __ghOverviewCache?: { data: GitHubOverview; expiresAt: number };
};

const FEATURED_SUMMARIES: Record<string, string> = {
  'SHARP-HEMS': 'DQN smart-home energy management running on Raspberry Pi over MQTT.',
  leo_optimization: 'Python ML models for routing and resource allocation in LEO satellite networks.',
  'BioNano-Sim': 'COSMORA ML pipeline estimating protein radiation damage from OpenMM features.',
  true_label: 'Web app checking food and medicine labels against personal health profiles on Cloud Run.',
  'F.A.K.E.D': 'Deepfake detection and manipulation localisation comparing CNN encoders and U-Net decoders.',
};

const LANGUAGE_COLORS: Record<string, string> = {
  Python: '#8b9cf5',
  TypeScript: '#a78bfa',
  JavaScript: '#f6d37a',
  'Jupyter Notebook': '#e89b6c',
  Java: '#e07a7a',
  'C++': '#7ec8e3',
  HTML: '#e28f70',
  CSS: '#cbb7ff',
};

function getLanguageColor(lang: string, idx: number): string {
  if (LANGUAGE_COLORS[lang]) return LANGUAGE_COLORS[lang];
  const palette = ['#cbb7ff', '#ffd27d', '#8b9cf5', '#6ee7b7', '#e89b6c'];
  return palette[idx % palette.length];
}

function buildLanguageShares(counts: Map<string, number>): GitHubLanguageShare[] {
  const total = [...counts.values()].reduce((a, b) => a + b, 0);
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, count], idx) => ({
      name,
      percentage: total > 0 ? Math.round((count / total) * 1000) / 10 : 0,
      color: getLanguageColor(name, idx),
    }));
}

function buildFallbackOverview(
  reason: string,
  contribData?: { days: GitHubContributionDay[]; total: number | null }
): GitHubOverview {
  const days = contribData?.days ?? [];
  return {
    ok: false,
    source: 'fallback',
    username: GITHUB_USER,
    profileUrl: `https://github.com/${GITHUB_USER}`,
    publicRepoCount: null,
    totalContributions: contribData?.total ?? null,
    activeDaysCount: days.length > 0 ? days.filter((d) => d.level > 0).length : null,
    contributions: days,
    languages: [],
    featuredRepos: featuredRepoNames.map((name) => ({
      name,
      url: `https://github.com/${GITHUB_USER}/${name}`,
      description: FEATURED_SUMMARIES[name] ?? 'Public repository on GitHub.',
      primaryLanguage: null,
      updatedAt: null,
    })),
    recentActivity: [],
    fetchedAt: new Date().toISOString(),
    fallbackReason: reason,
  };
}

function levelFromGraphQL(level: string): 0 | 1 | 2 | 3 | 4 {
  switch (level) {
    case 'FIRST_QUARTILE':
      return 1;
    case 'SECOND_QUARTILE':
      return 2;
    case 'THIRD_QUARTILE':
      return 3;
    case 'FOURTH_QUARTILE':
      return 4;
    default:
      return 0;
  }
}

async function fetchViaGraphQL(token: string): Promise<GitHubOverview | null> {
  const query = `
    query($login: String!) {
      user(login: $login) {
        repositories(privacy: PUBLIC, isFork: false, first: 100, orderBy: {field: UPDATED_AT, direction: DESC}) {
          totalCount
          nodes {
            name
            url
            description
            updatedAt
            primaryLanguage { name }
            languages(first: 8, orderBy: {field: SIZE, direction: DESC}) {
              edges {
                size
                node { name color }
              }
            }
          }
        }
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    }
  `;

  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'supriya-portfolio',
    },
    body: JSON.stringify({ query, variables: { login: GITHUB_USER } }),
    cache: 'no-store',
  });

  if (!res.ok) return null;
  const json = await res.json();
  const user = json?.data?.user;
  if (!user) return null;

  const repoNodes: Array<{
    name: string;
    url: string;
    description: string | null;
    updatedAt: string;
    primaryLanguage: { name: string } | null;
    languages: { edges: Array<{ size: number; node: { name: string; color: string | null } }> };
  }> = user.repositories?.nodes ?? [];

  const langBytes = new Map<string, number>();
  for (const repo of repoNodes) {
    for (const edge of repo.languages?.edges ?? []) {
      langBytes.set(edge.node.name, (langBytes.get(edge.node.name) ?? 0) + edge.size);
    }
  }

  const calendar = user.contributionsCollection?.contributionCalendar;
  const contributions: GitHubContributionDay[] = [];
  for (const week of calendar?.weeks ?? []) {
    for (const day of week.contributionDays ?? []) {
      contributions.push({
        date: day.date,
        count: day.contributionCount,
        level: levelFromGraphQL(day.contributionLevel),
      });
    }
  }

  const repoByName = new Map(repoNodes.map((r) => [r.name, r]));
  const featuredRepos: GitHubFeaturedRepo[] = featuredRepoNames.map((name) => {
    const live = repoByName.get(name);
    return {
      name,
      url: live?.url ?? `https://github.com/${GITHUB_USER}/${name}`,
      description: FEATURED_SUMMARIES[name] ?? live?.description ?? 'Public repository.',
      primaryLanguage: live?.primaryLanguage?.name ?? null,
      updatedAt: live?.updatedAt ?? null,
    };
  });

  return {
    ok: true,
    source: 'graphql',
    username: GITHUB_USER,
    profileUrl: `https://github.com/${GITHUB_USER}`,
    publicRepoCount: user.repositories?.totalCount ?? repoNodes.length,
    totalContributions: calendar?.totalContributions ?? null,
    activeDaysCount: contributions.filter((d) => d.level > 0).length,
    contributions,
    languages: buildLanguageShares(langBytes),
    featuredRepos,
    recentActivity: [],
    fetchedAt: new Date().toISOString(),
  };
}

async function fetchContributionsMarkup(): Promise<{
  days: GitHubContributionDay[];
  total: number | null;
}> {
  try {
    const res = await fetch(`https://github.com/users/${GITHUB_USER}/contributions`, {
      headers: { 'User-Agent': 'supriya-portfolio' },
      cache: 'no-store',
    });
    if (!res.ok) return { days: [], total: null };
    const html = await res.text();
    const matches = [...html.matchAll(/data-date="([^"]+)"[^>]*data-level="([0-4])"/g)];
    const days: GitHubContributionDay[] = matches
      .map((m) => ({
        date: m[1],
        level: Number(m[2]) as 0 | 1 | 2 | 3 | 4,
      }))
      .sort((a, b) => a.date.localeCompare(b.date));

    const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i);
    const total = totalMatch ? Number(totalMatch[1].replace(/,/g, '')) : null;
    return { days, total };
  } catch {
    return { days: [], total: null };
  }
}

async function fetchPublicWebFallback(contribData: {
  days: GitHubContributionDay[];
  total: number | null;
}): Promise<GitHubOverview | null> {
  try {
    const res = await fetch(`https://github.com/${GITHUB_USER}?tab=repositories`, {
      headers: { 'User-Agent': 'supriya-portfolio' },
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const html = await res.text();

    const cntMatch =
      html.match(/Repositories\s*<span[^>]*title="(\d+)"/i) ||
      html.match(/data-tab-item="repositories"[\s\S]*?<span[^>]*class="Counter"[^>]*>(\d+)</i);
    const publicRepoCount = cntMatch ? Number(cntMatch[1]) : null;

    const langCounts = new Map<string, number>();
    for (const m of html.matchAll(/itemprop="programmingLanguage"[^>]*>([^<]+)</g)) {
      const lang = m[1].trim();
      if (lang) {
        langCounts.set(lang, (langCounts.get(lang) ?? 0) + 1);
      }
    }

    const featuredRepos: GitHubFeaturedRepo[] = featuredRepoNames.map((name) => {
      const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const block = html.match(new RegExp(`href="/${GITHUB_USER}/${escaped}"[\\s\\S]*?(?=</li>)`));
      let primaryLanguage: string | null = null;
      if (block) {
        const lm = block[0].match(/itemprop="programmingLanguage"[^>]*>([^<]+)</);
        if (lm) primaryLanguage = lm[1].trim();
      }
      return {
        name,
        url: `https://github.com/${GITHUB_USER}/${name}`,
        description: FEATURED_SUMMARIES[name] ?? 'Public repository.',
        primaryLanguage,
        updatedAt: null,
      };
    });

    if (publicRepoCount === null && contribData.days.length === 0) {
      return null;
    }

    return {
      ok: true,
      source: 'public-web',
      username: GITHUB_USER,
      profileUrl: `https://github.com/${GITHUB_USER}`,
      publicRepoCount,
      totalContributions: contribData.total,
      activeDaysCount:
        contribData.days.length > 0
          ? contribData.days.filter((d) => d.level > 0).length
          : null,
      contributions: contribData.days,
      languages: buildLanguageShares(langCounts),
      featuredRepos,
      recentActivity: [],
      fetchedAt: new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export async function getGitHubOverview(): Promise<GitHubOverview> {
  const now = Date.now();
  if (globalCache.__ghOverviewCache && globalCache.__ghOverviewCache.expiresAt > now) {
    return globalCache.__ghOverviewCache.data;
  }

  const token = process.env.GITHUB_TOKEN;

  try {
    if (token) {
      const gql = await fetchViaGraphQL(token);
      if (gql) {
        globalCache.__ghOverviewCache = { data: gql, expiresAt: now + CACHE_TTL_MS };
        return gql;
      }
    }

    const headers: HeadersInit = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'supriya-portfolio',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };

    const [userRes, reposRes, contribData] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USER}`, {
        headers,
        cache: 'no-store',
      }),
      fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`, {
        headers,
        cache: 'no-store',
      }),
      fetchContributionsMarkup(),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      const webData = await fetchPublicWebFallback(contribData);
      if (webData) {
        globalCache.__ghOverviewCache = { data: webData, expiresAt: now + 10 * 60 * 1000 };
        return webData;
      }
      const status = !userRes.ok ? userRes.status : reposRes.status;
      return buildFallbackOverview(
        status === 403 || status === 429
          ? 'GitHub API rate limit reached; showing repository links.'
          : 'Live GitHub data is temporarily unavailable.',
        contribData
      );
    }

    const userJson = await userRes.json();
    const reposJson = await reposRes.json();

    if (!Array.isArray(reposJson)) {
      const webData = await fetchPublicWebFallback(contribData);
      if (webData) return webData;
      return buildFallbackOverview('Unexpected GitHub response format.', contribData);
    }

    const nonForkRepos = reposJson.filter((r) => !r.fork);
    const langCounts = new Map<string, number>();
    for (const r of nonForkRepos) {
      if (r.language) {
        langCounts.set(r.language, (langCounts.get(r.language) ?? 0) + 1);
      }
    }

    const repoByName = new Map(reposJson.map((r) => [r.name, r]));
    const featuredRepos: GitHubFeaturedRepo[] = featuredRepoNames.map((name) => {
      const live = repoByName.get(name);
      return {
        name,
        url: live?.html_url ?? `https://github.com/${GITHUB_USER}/${name}`,
        description: FEATURED_SUMMARIES[name] ?? live?.description ?? 'Public repository.',
        primaryLanguage: live?.language ?? null,
        updatedAt: live?.pushed_at ?? live?.updated_at ?? null,
      };
    });

    const result: GitHubOverview = {
      ok: true,
      source: 'rest',
      username: GITHUB_USER,
      profileUrl: userJson?.html_url ?? `https://github.com/${GITHUB_USER}`,
      publicRepoCount: typeof userJson?.public_repos === 'number' ? userJson.public_repos : null,
      totalContributions: contribData.total,
      activeDaysCount:
        contribData.days.length > 0
          ? contribData.days.filter((d) => d.level > 0).length
          : null,
      contributions: contribData.days,
      languages: buildLanguageShares(langCounts),
      featuredRepos,
      recentActivity: [],
      fetchedAt: new Date().toISOString(),
    };

    globalCache.__ghOverviewCache = { data: result, expiresAt: now + CACHE_TTL_MS };
    return result;
  } catch {
    return buildFallbackOverview('Unable to reach GitHub right now; showing repository links.');
  }
}
