import Link from "next/link";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <p className="eyebrow">ClingyBlue for macOS</p>
        <h1>Your headphones,<br />one click away.</h1>
        <p className="lede">
          A small menu-bar utility that reconnects paired Bluetooth headphones
          and shows their available battery status.
        </p>
        <div className="actions">
          <Link className="button primary" href="/support">Get support</Link>
          <Link className="button secondary" href="/privacy">Privacy policy</Link>
        </div>
      </section>

      <section className="featureGrid" aria-label="ClingyBlue highlights">
        <article>
          <span>01</span>
          <h2>Menu-bar simple</h2>
          <p>Connect, disconnect, and choose a paired device without opening a window.</p>
        </article>
        <article>
          <span>02</span>
          <h2>Battery-aware</h2>
          <p>See battery information—including individual earbuds—when your device reports it.</p>
        </article>
        <article>
          <span>03</span>
          <h2>Private by design</h2>
          <p>No account, analytics, tracking, advertising, or network access.</p>
        </article>
      </section>

      <footer>
        <p>© 2026 Marko Kevac</p>
        <nav aria-label="Footer">
          <Link href="/support">Support</Link>
          <Link href="/privacy">Privacy</Link>
        </nav>
      </footer>
    </main>
  );
}
