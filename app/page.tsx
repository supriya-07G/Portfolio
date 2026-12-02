import { PortfolioClient } from '../components/PortfolioClient';
import { getGitHubOverview } from '../lib/github';

export const dynamic = 'force-static';

export default async function Page() {
  const githubData = await getGitHubOverview();
  return <PortfolioClient githubData={githubData} />;
}
