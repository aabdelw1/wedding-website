import type { WeddingRegistryProps } from './WeddingRegistry';

export function RegistryHeader({
  coupleNames = "Ammar & Maram",
  subtitle = "Thank you for celebrating with us! We kept this simple with just two options. 💛",
}: WeddingRegistryProps) {
  return (
    <header className="header">
      <div className="badge" aria-hidden="true"><span>💍</span></div>
      <h1 className="title">{coupleNames} — Wedding Registry</h1>
      {subtitle && <div className="sub">{subtitle}</div>}
    </header>
  );
}