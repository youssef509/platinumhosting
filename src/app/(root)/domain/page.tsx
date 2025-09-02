"use client"

import React, { useState } from "react"
import { Globe } from "lucide-react"
import { useDomainSearch } from "@/hook/use-domain-search"
import { 
  DomainSearchForm, 
  DomainResults, 
  PopularExtensions, 
  ErrorDisplay 
} from "@/components/domains"

export default function DomainSearchPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const { results, isSearching, error, searchDomains, clearError } = useDomainSearch()

  const handleSearch = async (domain: string, searchType: 'single' | 'bulk') => {
    setSearchTerm(domain)
    await searchDomains(domain, searchType)
  }

  const handleExtensionClick = async (domainWithExtension: string) => {
    setSearchTerm(domainWithExtension)
    await searchDomains(domainWithExtension, 'single')
  }

  const handleAddToCart = (domain: string) => {
    // TODO: Implement cart functionality
    console.log('Adding to cart:', domain)
    alert(`Added ${domain} to cart!`) // Temporary feedback
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Globe className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-bold text-balance">Domain Search</h1>
          </div>
          <p className="text-xl text-muted-foreground text-balance">
            Find the perfect domain name
          </p>
        </div>

        {/* Search Form */}
        <DomainSearchForm 
          onSearch={handleSearch}
          isSearching={isSearching}
          className="mb-8"
        />

        {/* Error Display */}
        <ErrorDisplay 
          error={error || ''}
          onDismiss={clearError}
          className="mb-8"
        />

        {/* Results */}
        <DomainResults 
          results={results}
          searchTerm={searchTerm}
          onAddToCart={handleAddToCart}
          className="mb-8"
        />

        {/* Popular Extensions - only show if no results and no error */}
        {results.length === 0 && !error && (
          <PopularExtensions 
            searchTerm={searchTerm}
            onExtensionClick={handleExtensionClick}
          />
        )}
      </div>
    </div>
  )
}
