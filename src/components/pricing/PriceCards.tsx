import Button from '@/components/ui/Button';
import Pending, { SHOW_PENDING } from '@/components/ui/Pending';
import { priceCards, type PriceRow } from '@/data/pricing';
import './PriceCards.css';

// En production, une ligne sans prix connu n'est pas affichée.
const isVisible = (row: PriceRow) => SHOW_PENDING || typeof row.price === 'string';

export default function PriceCards() {
  return (
    <ul className="prices">
      {priceCards.map((card, i) => (
        <li key={card.title} className="price-card" data-accent={card.accent}>
          <h2 className="price-card__title">{card.title}</h2>
          <p className="price-card__text">{card.text}</p>
          {card.groups.map((group, g) => {
            const rows = group.rows.filter(isVisible);
            if (rows.length === 0) return null;
            return (
              <div key={group.title ?? g}>
                {group.title && <h3 className="price-card__group">{group.title}</h3>}
                <dl className={group.title ? 'price-rows price-rows--grouped' : 'price-rows'}>
                  {rows.map((row) => (
                    <div key={row.label}>
                      <dt>{row.label}</dt>
                      <dd>
                        {typeof row.price === 'string' ? (
                          <strong className="text-lg">{row.price}</strong>
                        ) : (
                          <Pending inline label={row.price.pending} className="price-card__slot" />
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            );
          })}
          {i === 0 && (
            <div className="mt-auto pt-7">
              <Button href="#devis" className="w-full !justify-between">
                Préparer mon devis
              </Button>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
