import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface PopularExtensionsProps {
  extensions?: string[];
  searchTerm: string;
  onExtensionClick: (extension: string) => void;
  className?: string;
}

const DEFAULT_EXTENSIONS = ['.com', '.net', '.org', '.io', '.co', '.app', '.info', '.biz'];

export const PopularExtensions: React.FC<PopularExtensionsProps> = ({
  extensions = DEFAULT_EXTENSIONS,
  searchTerm,
  onExtensionClick,
  className
}) => {
  const handleExtensionClick = (extension: string) => {
    if (!searchTerm.trim()) {
      return;
    }

    const domainToSearch = searchTerm.includes('.') 
      ? searchTerm.split('.')[0] + extension 
      : searchTerm + extension;
    
    onExtensionClick(domainToSearch);
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Popular Extensions</CardTitle>
        <CardDescription>
          {searchTerm 
            ? "Click on an extension to search with that specific domain" 
            : "Enter a domain name above and click an extension to search"
          }
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {extensions.map((ext) => (
            <Badge
              key={ext}
              variant="outline"
              className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={() => handleExtensionClick(ext)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleExtensionClick(ext);
                }
              }}
            >
              {ext}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
