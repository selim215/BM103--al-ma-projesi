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
    <section>
      <div className="mb-5">
        <p className="max-w-[60ch] text-[14px] leading-relaxed text-muted">
          Karta dokunup cevabı gör; biliyorsan sağa, bilmiyorsan sola kaydır. Sola kaydırılanlar tur sonunda yeniden sorulur.
        </p>
      </div>

      <HapCardSwipeDeck items={deckItems} resetKey={week.id} />
    </section>
  );
};
