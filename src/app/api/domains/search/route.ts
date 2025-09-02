import { NextRequest, NextResponse } from 'next/server';
import { domainSearchService } from '../../../../../services/domains/search';
import { domainSearchRequestSchema } from '@/libs/schemas/domain';
import { ZodError } from 'zod';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate request body with Zod
    const validatedData = domainSearchRequestSchema.parse(body);
    const { domain, searchType, extensions } = validatedData;

    const cleanDomain = domain.trim().toLowerCase();

    if (searchType === 'single') {
      // Check single domain (must include extension)
      if (!cleanDomain.includes('.')) {
        return NextResponse.json(
          { error: 'Domain must include extension for single search' },
          { status: 400 }
        );
      }

      const result = await domainSearchService.checkDomain(cleanDomain);
      return NextResponse.json({ result });

    } else if (searchType === 'bulk') {
      // Check domain with multiple extensions
      const sld = cleanDomain.replace(/\..+$/, ''); // Remove any existing extension
      
      const searchExtensions = extensions && Array.isArray(extensions) 
        ? extensions 
        : ['.com', '.net', '.org', '.info', '.biz', '.io', '.co'];

      const results = await domainSearchService.searchDomains(sld, searchExtensions);
      return NextResponse.json({ results });
    }

    return NextResponse.json(
      { error: 'Invalid search type. Use "single" or "bulk"' },
      { status: 400 }
    );

  } catch (error) {
    console.error('Domain search API error:', error);
    
    if (error instanceof ZodError) {
      return NextResponse.json(
        { 
          error: 'Validation error', 
          details: error.issues.map(issue => issue.message).join(', ')
        },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { 
        error: 'Internal server error', 
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
