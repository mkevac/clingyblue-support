import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Privacy() {
  return (
    <main>
      <article className="document">
        <Link className="back" href="/">← ClingyBlue</Link>
        <h1>Privacy policy</h1>
        <p className="updated">Effective July 18, 2026</p>

        <div className="callout">
          <p><strong>ClingyBlue does not collect, transmit, sell, or share personal data.</strong></p>
        </div>

        <h2>Data collection</h2>
        <p>ClingyBlue has no accounts, analytics, advertising, tracking, telemetry, or network access. The developer and third parties do not receive data from the app.</p>

        <h2>Bluetooth information</h2>
        <p>The app reads paired-device connection and available battery information locally through macOS Bluetooth services. This information stays on your Mac.</p>

        <h2>Preferences and notifications</h2>
        <p>Your selected device and preferences are stored locally on your Mac. Connection and battery notifications are generated locally by macOS.</p>

        <h2>Changes</h2>
        <p>If ClingyBlue’s data practices change, this policy and the App Store privacy disclosure will be updated before the change is released.</p>

        <h2>Contact</h2>
        <p>Questions about this policy may be directed through the <Link href="/support">ClingyBlue support page</Link>.</p>
      </article>
    </main>
  );
}
