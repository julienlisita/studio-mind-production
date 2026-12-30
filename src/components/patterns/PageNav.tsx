import './PageNav.css';

/** Sommaire interne d'une page. */
export default function PageNav({ items }: { items: readonly { href: string; label: string }[] }) {
  return (
    <nav aria-label="Dans cette page" className="page-nav">
      <div className="wrap flex flex-wrap gap-x-7 px-6 py-2 bureau:gap-x-10 bureau:px-16 bureau:py-3.5">
        {items.map((item) => (
          <a key={item.href} className="nav page-nav__link" href={item.href}>
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
