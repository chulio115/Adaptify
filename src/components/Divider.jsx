/**
 * Feine Trennlinie zwischen Abschnitten (CI: 1 px, Farbe „line“,
 * so breit wie der Inhalt). Ersetzt die frühere Trennung durch Glow.
 */
export default function Divider() {
  return (
    <div className="max-w-6xl mx-auto px-6" aria-hidden="true">
      <div className="h-px bg-line" />
    </div>
  );
}
