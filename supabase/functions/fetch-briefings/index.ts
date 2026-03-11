import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const KEYWORDS = ['US', 'Korea', 'Samsung', 'semiconductor', 'defense', 'Nasdaq', 'S&P', 'futures'];

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  const supabase = createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
  );

  // Replace with licensed data provider integrations for production.
  const fetched = [
    {
      source: 'Bloomberg',
      title: 'US futures edge up as semiconductor demand improves',
      content:
        'Nasdaq futures moved higher after stronger AI chip outlook. Samsung-linked suppliers were highlighted by analysts. Traders in Korea assessed spillover effects ahead of local open.',
      link: 'https://www.bloomberg.com/',
    },
    {
      source: 'Reuters',
      title: 'Defense shares lift premarket tone amid geopolitical uncertainty',
      content:
        'US defense names gained with elevated geopolitical headlines. S&P 500 futures remained resilient through the European session. Korean exporters in defense supply chains were in focus.',
      link: 'https://www.reuters.com/',
    },
  ];

  const rows = fetched.filter((item) => {
    const text = `${item.title} ${item.content}`.toLowerCase();
    return KEYWORDS.some((keyword) => text.includes(keyword.toLowerCase()));
  });

  if (rows.length) {
    await supabase.from('briefing_items').insert(rows);
  }

  return new Response(JSON.stringify({ inserted: rows.length }), {
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
});
