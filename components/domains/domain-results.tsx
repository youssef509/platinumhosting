import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { DomainResult } from '@/libs/schemas/domain';

interface DomainResultsProps {
  results: DomainResult[];
  searchTerm: string;
  onAddToCart?: (domain: string) => void;
  className?: string;
}

export const DomainResults: React.FC<DomainResultsProps> = ({
  results,
  searchTerm,
  onAddToCart,
  className
}) => {
  const getStatusIcon = (result: DomainResult) => {
    if (result.error) {
      return <AlertCircle className="h-5 w-5 text-yellow-500" />;
    }
    return result.available ? (
      <CheckCircle className="h-5 w-5 text-green-500" />
    ) : (
      <XCircle className="h-5 w-5 text-red-500" />
    );
  };

  const getStatusBadge = (result: DomainResult) => {
    if (result.error) {
      return <Badge variant="destructive">Error</Badge>;
    }
    if (result.available) {
      return <Badge variant="default" className="bg-green-600">Available</Badge>;
    }
    return <Badge variant="secondary">Taken</Badge>;
  };

  const getAdditionalInfo = (result: DomainResult) => {
    const info = [];
    if (result.offered) info.push('Offered');
    if (result.icann) info.push('ICANN');
    if (result.transferable) info.push('Transferable');
    return info;
  };

  const handleAddToCart = (domain: string) => {
    if (onAddToCart) {
      onAddToCart(domain);
    } else {
      // Default behavior - could show a toast or navigate to cart
      console.log('Add to cart:', domain);
    }
  };

  if (results.length === 0) {
    return null;
  }

  const displaySearchTerm = searchTerm.includes('.') ? searchTerm.split('.')[0] : searchTerm;

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Search Results</CardTitle>
        <CardDescription>
          Domain availability for "{displaySearchTerm}"
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {results.map((result) => (
            <div
              key={result.domain}
              className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                {getStatusIcon(result)}
                <div>
                  <p className="font-medium">{result.domain}</p>
                  <div className="flex items-center gap-2 mt-1">
                    {getStatusBadge(result)}
                    {result.error && (
                      <span className="text-sm text-muted-foreground">
                        {result.error}
                      </span>
                    )}
                    {!result.error && getAdditionalInfo(result).length > 0 && (
                      <span className="text-sm text-muted-foreground">
                        {getAdditionalInfo(result).join(', ')}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              {result.available && !result.error && (
                <Button 
                  size="sm" 
                  onClick={() => handleAddToCart(result.domain)}
                >
                  Add to Cart
                </Button>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
