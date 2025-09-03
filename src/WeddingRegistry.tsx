import { RegistryStyles } from './RegistryStyles';
import { RegistryHeader } from './RegistryHeader';
import { CashGiftCard } from './CashGiftCard';
import { LegoGiftCard } from './LegoGiftCard';
import { RegistryFooter } from './RegistryFooter';

export interface WeddingRegistryProps {
  coupleNames?: string;
  subtitle?: string;
  venmoHandle?: string;
  paypalHandle?: string;
  zelleEmail?: string;
  legoUrl?: string;
  productImageUrl?: string;
  legoPrice?: number;
}

export default function WeddingRegistry(props: WeddingRegistryProps) {
  return (
    <div className="wr">
      <RegistryStyles />
      <RegistryHeader {...props} />
      <section className="hero" aria-label="Ways to gift">
        <div className="grid">
          <CashGiftCard {...props} />
          <LegoGiftCard {...props} />
        </div>
      </section>
      <RegistryFooter {...props} />
    </div>
  );
}
