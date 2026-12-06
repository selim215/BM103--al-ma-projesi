import React, { useMemo } from 'react';
import { WeekModule } from '../types/course';
import { HapCardSwipeDeck, HapDeckCardItem } from './HapCardSwipeDeck';

interface HapCardsProps {
  week: WeekModule;
  onPeekSlide: (weekId: string, slideNum: number) => void;
}

export const HapCards: React.FC<HapCardsProps> = ({ week, onPeekSlide }) => {
  const deckItems: HapDeckCardItem[] = useMemo(
    () =>
      week.hapBilgiler.map((item, idx) => ({
        id: `${week.id}-hap-${idx}`,
        badge: item.badge,
        sourceLabel: `PDF Sayfa ${item.slide}`,
        question: <span>{item.q}</span>,
        answer: <span>{item.a}</span>,
        peekSourceLabel: `Sayfa ${item.slide}`,
        onPeekSource: () => onPeekSlide(week.id, item.slide),
      })),
    [week, onPeekSlide]
  );

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
      <div className="mb-4 border-b border-slate-200 pb-3.5 text-center">
        <h2 className="text-lg font-bold text-[#09251C]">
          {week.tag} — Hap Bilgiler &amp; Sınav Tuzakları
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-slate-600">
          Karta dokunup cevabı gör; biliyorsan sağa, bilmiyorsan sola kaydır. Sola kaydırılanlar tur sonunda yeniden sorulur.
        </p>
      </div>

      <HapCardSwipeDeck items={deckItems} resetKey={week.id} />
    </section>
  );
};
