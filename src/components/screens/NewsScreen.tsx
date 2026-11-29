import React, { useState } from 'react';
import { Info } from 'lucide-react';
import { NewsItem } from '../../types/edhub';
import { Badge } from '../ui/Badge';
import { SegmentedControl } from '../ui/SegmentedControl';

interface NewsScreenProps {
  news: NewsItem[];
}

type NewsCategoryFilter = 'Усі' | NewsItem['category'];

export const NewsScreen: React.FC<NewsScreenProps> = ({ news }) => {
  const [category, setCategory] = useState<NewsCategoryFilter>('Усі');

  const filteredNews =
    category === 'Усі'
      ? news
      : news.filter((item) => item.category === category);

  return (
    <div className="space-y-6">
      {/* Urgent VNS Information Banner */}
      <section
        aria-label="Важливе оголошення ВНС"
        className="rounded-lg border border-[#0369A1]/30 bg-[#E0F2FE] px-5 py-4 flex items-start gap-3 text-[#0369A1]"
      >
        <Info className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <p className="text-[13px] leading-[18px] font-semibold">
            Планове технічне обслуговування серверів ВНС
          </p>
          <p className="mt-0.5 text-[12px] leading-[18px]">
            У неділю з 02:00 до 04:00 портал vns.lpnu.ua буде тимчасово недоступним. Здайте поточні лабораторні роботи завчасно.
          </p>
        </div>
      </section>

      {/* Main News Feed */}
      <section
        aria-labelledby="news-feed-heading"
        className="rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] overflow-hidden"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-[#CBD5E1]">
          <h2
            id="news-feed-heading"
            className="text-[15px] leading-6 font-semibold text-[#0F172A]"
          >
            Стрічка новин НУ «Львівська політехніка»
          </h2>
          <SegmentedControl<NewsCategoryFilter>
            ariaLabel="Фільтр категорій новин"
            value={category}
            onChange={setCategory}
            options={[
              { value: 'Усі', label: 'Усі' },
              { value: 'Навчання', label: 'Навчання' },
              { value: 'Події', label: 'Події' },
              { value: 'Система', label: 'Система' },
              { value: 'ВНС', label: 'ВНС' },
            ]}
          />
        </div>

        <div className="p-6 space-y-6">
          {filteredNews.map((item) => (
            <article
              key={item.id}
              className="pl-4 border-l-2 border-[#0369A1] space-y-1.5"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-[11px] leading-[18px] text-[#2563EB]">
                  {item.date} · {item.category}
                </span>
                {item.isUrgentInfo && <Badge variant="info">Інфо ВНС</Badge>}
              </div>
              <h3 className="text-[15px] leading-[22px] font-semibold text-[#0F172A]">
                {item.title}
              </h3>
              <p className="text-[13px] leading-[20px] text-[#475569]">
                {item.content}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
