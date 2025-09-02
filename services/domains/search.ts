import { 
  DomainResult, 
  ICDSoftDomainCheckResponse, 
  ICDSoftDomainParseResponse,
  icdSoftDomainCheckResponseSchema,
  icdSoftDomainParseResponseSchema,
  domainResultSchema
} from '@/libs/schemas/domain';

class DomainSearchService {
  private readonly apiUrl: string;
  private readonly authToken: string;

  constructor() {
    this.apiUrl = process.env.RESELLER_APP_URL || '';
    this.authToken = (process.env.RESELLER_API_TOKEN || '').replace(/^["']|["']$/g, '');
    
    if (!this.apiUrl || !this.authToken) {
      throw new Error('Missing RESELLER_APP_URL or RESELLER_API_TOKEN environment variables');
    }
  }

  /**
   * Check if a single domain is available for registration
   */
  async checkDomain(domain: string): Promise<DomainResult> {
    try {
      const requestBody = {
        auth_token: this.authToken,
        domain: domain.toLowerCase().trim()
      };

      const response = await fetch(`${this.apiUrl}/domain-check`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const rawResult = await response.json();
      
      // Validate the API response with Zod
      const result = icdSoftDomainCheckResponseSchema.parse(rawResult);

      if (!result.status) {
        throw new Error('API returned error status');
      }

      // Extract SLD and TLD from domain
      const domainParts = domain.split('.');
      const extension = domainParts.length > 1 ? `.${domainParts.slice(1).join('.')}` : '';
      const sld = domainParts[0];

      const domainResult: DomainResult = {
        domain: result.data.domain,
        available: result.data.available === 1,
        offered: result.data.offered === 1,
        icann: result.data.icann === 1,
        transferable: result.data.transfer === 1,
        extension,
        sld
      };

      // Validate the result with Zod before returning
      return domainResultSchema.parse(domainResult);

    } catch (error) {
      console.error('Error checking domain:', error);
      
      // Extract SLD and TLD for error case
      const domainParts = domain.split('.');
      const extension = domainParts.length > 1 ? `.${domainParts.slice(1).join('.')}` : '';
      const sld = domainParts[0];

      const errorResult: DomainResult = {
        domain,
        available: false,
        offered: false,
        icann: false,
        transferable: false,
        extension,
        sld,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      };

      return domainResultSchema.parse(errorResult);
    }
  }

  /**
   * Check multiple domains with different extensions
   */
  async searchDomains(
    sld: string, 
    extensions: string[] = ['.com', '.net', '.org', '.info', '.biz', '.io', '.co']
  ): Promise<DomainResult[]> {
    const cleanSld = sld.toLowerCase().trim().replace(/[^a-z0-9-]/g, '');
    
    if (!cleanSld) {
      throw new Error('Invalid domain name');
    }

    const domainPromises = extensions.map(extension => {
      const fullDomain = `${cleanSld}${extension}`;
      return this.checkDomain(fullDomain);
    });

    try {
      const results = await Promise.allSettled(domainPromises);
      
      return results.map((result, index) => {
        if (result.status === 'fulfilled') {
          return result.value;
        } else {
          const extension = extensions[index];
          return {
            domain: `${cleanSld}${extension}`,
            available: false,
            offered: false,
            icann: false,
            transferable: false,
            extension,
            sld: cleanSld,
            error: 'Failed to check domain'
          };
        }
      });
    } catch (error) {
      console.error('Error in bulk domain search:', error);
      throw error;
    }
  }

  /**
   * Parse a hostname into SLD and TLD parts using the API
   */
  async parseDomain(hostname: string): Promise<{ sld: string; tld: string; }> {
    try {
      const response = await fetch(`${this.apiUrl}/domain-tldsld`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          auth_token: this.authToken,
          hostname: hostname.toLowerCase().trim()
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const rawResult = await response.json();
      
      // Validate the API response with Zod
      const result = icdSoftDomainParseResponseSchema.parse(rawResult);

      if (!result.status) {
        throw new Error('API returned error status');
      }

      return {
        sld: result.data.sld,
        tld: result.data.tld
      };

    } catch (error) {
      console.error('Error parsing domain:', error);
      // Fallback to simple parsing
      const parts = hostname.split('.');
      return {
        sld: parts[0],
        tld: parts.slice(1).join('.')
      };
    }
  }
}

// Export singleton instance
export const domainSearchService = new DomainSearchService();

// Export the class for testing purposes
export { DomainSearchService };