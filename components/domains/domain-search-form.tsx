import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Search } from 'lucide-react';
import { sldSchema, domainNameSchema } from '@/libs/schemas/domain';

interface DomainSearchFormProps {
  onSearch: (domain: string, searchType: 'single' | 'bulk') => void;
  isSearching: boolean;
  className?: string;
}

export const DomainSearchForm: React.FC<DomainSearchFormProps> = ({
  onSearch,
  isSearching,
  className
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const validateAndSearch = () => {
    if (!searchTerm.trim()) {
      setValidationError('Please enter a domain name');
      return;
    }

    const cleanSearchTerm = searchTerm.trim().toLowerCase();
    setValidationError(null);

    try {
      if (cleanSearchTerm.includes('.')) {
        // Validate full domain
        domainNameSchema.parse(cleanSearchTerm);
        onSearch(cleanSearchTerm, 'single');
      } else {
        // Validate SLD only
        sldSchema.parse(cleanSearchTerm);
        onSearch(cleanSearchTerm, 'bulk');
      }
    } catch (error: any) {
      setValidationError(error.errors?.[0]?.message || 'Invalid domain format');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      validateAndSearch();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    if (validationError) {
      setValidationError(null);
    }
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Search for your domain</CardTitle>
        <CardDescription>
          Enter your desired domain name (with or without extension)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Enter domain name (e.g., 'example' or 'example.com')..."
                value={searchTerm}
                onChange={handleInputChange}
                onKeyPress={handleKeyPress}
                className="pl-10"
                aria-invalid={!!validationError}
              />
            </div>
            <Button 
              onClick={validateAndSearch} 
              disabled={isSearching || !searchTerm.trim()} 
              className="px-8"
            >
              {isSearching ? 'Searching...' : 'Search'}
            </Button>
          </div>
          
          {validationError && (
            <div className="text-sm text-red-600 bg-red-50 p-2 rounded border border-red-200">
              {validationError}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
