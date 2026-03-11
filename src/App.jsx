import { useEffect, useMemo, useState } from 'react';
import { CalendarDays, Clock3, Globe2, Languages, LineChart, Newspaper, Sunrise } from 'lucide-react';
import { schedule, seedNews, uiCopy } from './briefings';
import { supabase } from './supabaseClient';

const tickersBase = [
  { symbol: 'NQ1!', name: 'Nasdaq Futures', value: 18342.25 },
  { symbol: 'ES1!', name: 'S&P 500 Futures', value: 5278.5 },
];

const iconByKey = {
  sunrise: Sunrise,
  globe: Globe2,
  clock: Clock3,
  calendar: CalendarDays,
};

const importantKeywords = ['us', 'korea', 'samsung', 'semiconductor', 'defense', 'nasdaq', 's&p', 'futures'];

const toKoreanSummary = (content) => {
  const chunks = content
    .split('.')
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 3);

  return chunks.map((line, index) => `${index + 1}) ${line}.`).join('\n');
};

function App() {
  const [lang, setLang] = useState('ko');
  const [tickers, setTickers] = useState(tickersBase);
  const [news, setNews] = useState(seedNews);
  const copy = uiCopy[lang];

  useEffect(() => {
    const timer = setInterval(() => {
      setTickers((prev) =>
        prev.map((item) => {
          const swing = (Math.random() - 0.5) * 8;
          const value = Number((item.value + swing).toFixed(2));
          const change = Number((value - tickersBase.find((base) => base.symbol === item.symbol).value).toFixed(2));
          return { ...item, value, change };
        }),
      );
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const loadBriefings = async () => {
      if (!supabase) return;
      const { data } = await supabase
        .from('briefing_items')
        .select('id, source, title, content, link, published_at')
        .order('published_at', { ascending: false })
        .limit(20);

      if (data?.length) {
        setNews(data);
      }
    };

    loadBriefings();
  }, []);

  const filteredNews = useMemo(() => {
    return news
      .filter((item) => {
        const text = `${item.title} ${item.content}`.toLowerCase();
        return importantKeywords.some((keyword) => text.includes(keyword));
      })
      .map((item) => ({
        ...item,
        summary: {
          en: item.content.split('.').slice(0, 3).map((line) => line.trim()).filter(Boolean).join('. ') + '.',
          ko: toKoreanSummary(item.content),
        },
      }));
  }, [news]);

  return (
    <div className="min-h-screen text-cream">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <header className="mb-8 rounded-2xl border border-cream/20 bg-[#11114f]/70 p-6 shadow-panel backdrop-blur">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">{copy.dashboardTitle}</h1>
              <p className="mt-1 text-sm text-cream/80">{copy.subtitle}</p>
            </div>
            <div className="flex items-center gap-3 rounded-full border border-cream/20 px-4 py-2">
              <Languages size={18} />
              <span className="text-xs uppercase text-cream/80">{copy.language}</span>
              <button
                type="button"
                onClick={() => setLang((prev) => (prev === 'ko' ? 'en' : 'ko'))}
                className="rounded-full bg-cream px-3 py-1 text-xs font-semibold text-midnight"
              >
                {lang === 'ko' ? 'KO | EN' : 'EN | KO'}
              </button>
            </div>
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {tickers.map((ticker) => (
              <div key={ticker.symbol} className="rounded-xl border border-cream/15 bg-midnight/60 px-4 py-3">
                <div className="flex items-center justify-between text-xs text-cream/70">
                  <span>{ticker.symbol}</span>
                  <span>{ticker.name}</span>
                </div>
                <div className="mt-1 flex items-end gap-3">
                  <span className="text-xl font-semibold">{ticker.value.toLocaleString()}</span>
                  <span className={`text-sm ${ticker.change >= 0 ? 'text-emerald-300' : 'text-rose-300'}`}>
                    {ticker.change >= 0 ? '+' : ''}
                    {ticker.change?.toFixed(2) ?? '0.00'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </header>

        <main className="grid gap-5 lg:grid-cols-3">
          <section className="rounded-2xl border border-cream/20 bg-[#11114f]/70 p-5 shadow-panel">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
              <LineChart size={18} /> {copy.upcoming}
            </h2>
            <div className="space-y-3">
              {schedule.map((item) => {
                const Icon = iconByKey[item.icon];
                return (
                  <article key={item.key} className="rounded-xl border border-cream/15 bg-midnight/50 p-3">
                    <div className="mb-2 flex items-center justify-between text-xs text-cream/70">
                      <span>{item.time}</span>
                      <Icon size={16} />
                    </div>
                    <h3 className="text-sm font-semibold">{item.title[lang]}</h3>
                    <p className="mt-1 text-xs text-cream/80">{item.detail[lang]}</p>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="rounded-2xl border border-cream/20 bg-[#11114f]/70 p-5 shadow-panel lg:col-span-2">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
              <Newspaper size={18} /> {copy.focusedNews}
            </h2>
            {filteredNews.length === 0 ? (
              <p className="rounded-xl border border-cream/15 bg-midnight/50 p-4 text-sm text-cream/80">{copy.noNews}</p>
            ) : (
              <div className="grid gap-3 md:grid-cols-2">
                {filteredNews.map((item) => (
                  <article key={item.id} className="rounded-xl border border-cream/15 bg-midnight/50 p-4">
                    <p className="text-xs text-cream/70">
                      {copy.sources}: {item.source}
                    </p>
                    <h3 className="mt-1 text-sm font-semibold">{item.title}</h3>
                    <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-cream/85">{item.summary[lang]}</p>
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-block rounded-md bg-cream px-3 py-1 text-xs font-semibold text-midnight"
                    >
                      {copy.readMore}
                    </a>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-cream/20 bg-[#11114f]/70 p-5 shadow-panel lg:col-span-2">
            <h2 className="text-lg font-semibold">{copy.sundayOutlook}</h2>
            <p className="mt-2 text-sm text-cream/85">
              {lang === 'ko'
                ? '일요일 브리핑은 다음 주 경제 캘린더, 유동성 집중 구간, PD 배열 및 OTE 구간 관점을 결합해 방향성을 제시합니다.'
                : 'Sunday briefing combines the weekly economic calendar with liquidity mapping, PD arrays, and OTE zones for an ICT-based directional bias.'}
            </p>
          </section>

          <section className="rounded-2xl border border-cream/20 bg-[#11114f]/70 p-5 shadow-panel">
            <h2 className="text-lg font-semibold">{copy.aboutMe}</h2>
            <p className="mt-2 text-sm text-cream/85">{copy.profile}</p>
          </section>
        </main>
      </div>
    </div>
  );
}

export default App;
