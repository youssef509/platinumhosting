import { useState, useCallback } from 'react';
import { DomainResult, DomainSearchRequest, domainSearchRequestSchema } from '@/libs/schemas/domain';

interface UseDomainSearchResult {
  results: DomainResult[];
  isSearching: boolean;
  error: string | null;
  searchDomains: (domain: string, searchType?: 'single' | 'bulk', extensions?: string[]) => Promise<void>;
  clearResults: () => void;
  clearError: () => void;
}

export const useDomainSearch = (): UseDomainSearchResult => {
  const [results, setResults] = useState<DomainResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchDomains = useCallback(async (
    domain: string, 
    searchType: 'single' | 'bulk' = 'bulk',
    extensions?: string[]
  ) => {
    if (!domain.trim()) {
      setError('Domain name is required');
      return;
    }

    setIsSearching(true);
    setError(null);
    setResults([]);

    try {
      // Validate request data
      const requestData: DomainSearchRequest = {
        domain: domain.trim().toLowerCase(),
        searchType,
        extensions
      };

      const validatedData = domainSearchRequestSchema.parse(requestData);

      const response = await fetch('/api/domains/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(validatedData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Search failed');
      }

      const searchResults: DomainResult[] = searchType === 'single' ? [data.result] : data.results;
      setResults(searchResults);

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred during search';
      setError(errorMessage);
      console.error('Domain search error:', err);
    } finally {
      setIsSearching(false);
    }
  }, []);

  const clearResults = useCallback(() => {
    setResults([]);
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    results,
    isSearching,
    error,
    searchDomains,
    clearResults,
    clearError,
  };
};
