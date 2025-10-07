import { fetchPopularRepositories } from '@/utils/githubApi';
import HomeClient from './HomeClient';

export default async function Home() {
  try {
    // Fetch initial data on the server for SSR
    const initialData = await fetchPopularRepositories(1);
    
    return <HomeClient initialData={initialData} />;
  } catch (error) {
    console.error('Error fetching initial data:', error);
    
    // Fallback data in case of server-side fetch failure
    const fallbackData = {
      total_count: 0,
      incomplete_results: false,
      items: []
    };
    
    return <HomeClient initialData={fallbackData} />;
  }
}