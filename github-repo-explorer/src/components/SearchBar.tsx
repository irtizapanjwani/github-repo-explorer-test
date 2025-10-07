import { useState } from 'react';

interface SearchBarProps {
  onSearch: (keyword: string) => void;
  onClear: () => void;
  isLoading?: boolean;
}

export default function SearchBar({ onSearch, onClear, isLoading = false }: SearchBarProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTerm = searchTerm.trim();
    if (trimmedTerm) {
      onSearch(trimmedTerm);
    }
  };

  const handleClear = () => {
    setSearchTerm('');
    onClear();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setSearchTerm(newValue);
  };

  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      <form onSubmit={handleSubmit}>
        <div className="flex items-center space-x-2">
          {/* Input Field */}
          <div className="flex-1 relative">
            <input
              type="text"
              value={searchTerm}
              onChange={handleInputChange}
              placeholder="Search repositories (e.g., react, vue, python)..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white text-gray-900 placeholder-gray-500"
              disabled={isLoading}
              autoComplete="off"
            />
          </div>

          {/* Clear Button */}
          {searchTerm && (
            <button
              type="button"
              onClick={handleClear}
              className="px-3 py-3 text-gray-400 hover:text-gray-600 transition-colors border border-gray-300 rounded-lg"
              disabled={isLoading}
              title="Clear search"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}

          {/* Search Button */}
          <button
            type="submit"
            disabled={isLoading || !searchTerm.trim()}
            className={`
              px-6 py-3 text-sm font-medium rounded-lg transition-colors
              ${
                searchTerm.trim() && !isLoading
                  ? 'bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }
            `}
          >
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Searching...</span>
              </div>
            ) : (
              'Search'
            )}
          </button>
        </div>
      </form>
      
      <p className="mt-2 text-xs text-gray-500 text-center">
        Search for repositories with over 1,000 stars. Leave empty to browse popular repositories.
      </p>
    </div>
  );
}