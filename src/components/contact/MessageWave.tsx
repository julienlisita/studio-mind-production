const BARS = 64;

/** Onde dessinée par le texte saisi. Sur mobile, une barre sur deux est affichée. */
export default function MessageWave({ text }: { text: string }) {
  const length = text.length;

  return (
    <div aria-hidden="true" className="message-wave">
      {Array.from({ length: BARS }, (_, i) => {
        const active = length > BARS || i < length;
        const code = active
          ? text.charCodeAt(length > BARS ? Math.floor((i * length) / BARS) : i)
          : 0;
        const height = !active ? 4 : code <= 32 ? 6 : 14 + ((code * 37 + i * 11) % 48);
        return <span key={i} data-on={active} style={{ height }} />;
      })}
    </div>
  );
}
