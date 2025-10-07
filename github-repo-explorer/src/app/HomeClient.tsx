'use client';

import { useState } from 'react';
import { GitHubRepository, GitHubSearchResponse } from '@/types/github';
import { fetchPopularRepositories, searchRepositories } from '@/utils/githubApi';
import RepoCard from '@/components/RepoCard';
import Pagination from '@/components/Pagination';
import SearchBar from '@/components/SearchBar';

interface HomeClientProps {
  initialData: GitHubSearchResponse;
}

export default function HomeClient({ initialData }: HomeClientProps) {
  const [repositories, setRepositories] = useState<GitHubRepository[]>(initialData.items);
  const [totalCount, setTotalCount] = useState(initialData.total_count);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async (page: number, keyword?: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      let data: GitHubSearchResponse;
      
      if (keyword) {
        data = await searchRepositories(keyword, page);
      } else {
        data = await fetchPopularRepositories(page);
      }
      
      setRepositories(data.items);
      setTotalCount(data.total_count);
      setCurrentPage(page);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while fetching repositories');
      console.error('Error fetching repositories:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = async (keyword: string) => {
    setSearchKeyword(keyword);
    await fetchData(1, keyword);
  };

  const handleClearSearch = async () => {
    setSearchKeyword('');
    await fetchData(1);
  };

  const handlePageChange = async (page: number) => {
    await fetchData(page, searchKeyword || undefined);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            GitHub Repository Explorer
          </h1>
          <p className="text-lg text-gray-600">
            Discover popular repositories and search for your favorites
          </p>
        </div>

        {/* Search Bar */}
        <SearchBar
          onSearch={handleSearch}
          onClear={handleClearSearch}
          isLoading={isLoading}
        />

        {/* Current Search Info */}
        {searchKeyword && (
          <div className="mb-6 text-center">
            <p className="text-sm text-gray-600">
              Showing results for: <span className="font-semibold">"{searchKeyword}"</span>
            </p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-red-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <p className="text-red-700">{error}</p>
            </div>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center items-center py-12">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
              <span className="text-gray-600">Loading repositories...</span>
            </div>
          </div>
        )}

        {/* Repository Grid */}
        {!isLoading && repositories.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {repositories.map((repo) => (
                <RepoCard key={repo.id} repository={repo} />
              ))}
            </div>

            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalCount={totalCount}
              perPage={30}
              onPageChange={handlePageChange}
              isLoading={isLoading}
            />
          </>
        )}

        {/* No Results */}
        {!isLoading && repositories.length === 0 && !error && (
          <div className="text-center py-12">
            <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No repositories found</h3>
            <p className="text-gray-600">
              {searchKeyword 
                ? `No repositories found for "${searchKeyword}". Try a different search term.`
                : 'No repositories available at the moment.'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
}