import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  try {
    const apiUrl = process.env.RESELLER_APP_URL;
    const authToken = process.env.RESELLER_API_TOKEN;
    
    // Remove quotes if they exist
    const cleanToken = authToken?.replace(/^["']|["']$/g, '');
    
    console.log('API URL:', apiUrl);
    console.log('Token length:', cleanToken?.length);
    console.log('Token (first 10 chars):', cleanToken?.substring(0, 10));
    
    if (!apiUrl || !cleanToken) {
      return NextResponse.json({
        error: 'Missing environment variables',
        hasUrl: !!apiUrl,
        hasToken: !!cleanToken,
        tokenLength: cleanToken?.length || 0
      }, { status: 500 });
    }

    // Test with a simple domain check
    const response = await fetch(`${apiUrl}/domain-check`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        auth_token: cleanToken,
        domain: 'test-domain-12345.com'
      })
    });

    const responseText = await response.text();
    console.log('Response status:', response.status);
    console.log('Response text:', responseText);

    let responseData;
    try {
      responseData = JSON.parse(responseText);
    } catch {
      responseData = { rawResponse: responseText };
    }

    return NextResponse.json({
      status: response.status,
      ok: response.ok,
      data: responseData,
      config: {
        apiUrl,
        tokenProvided: !!cleanToken,
        tokenLength: cleanToken.length
      }
    });

  } catch (error) {
    console.error('Test API error:', error);
    return NextResponse.json({
      error: 'Test failed',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}
