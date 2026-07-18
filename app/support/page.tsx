import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Support" };

export default function Support() {
  return (
    <main>
      <article className="document">
        <Link className="back" href="/">← ClingyBlue</Link>
        <h1>Support</h1>
        <p className="updated">Updated July 18, 2026</p>

        <div className="callout">
          <p>ClingyBlue lives in the macOS menu bar. Look for the headphones icon near the clock after launch.</p>
        </div>

        <h2>Choose your headphones</h2>
        <p>Right-click the ClingyBlue icon, open the Device submenu, and select any paired classic Bluetooth device.</p>

        <h2>Reconnect</h2>
        <p>Left-click the menu-bar icon to reconnect the selected device. You can also right-click and choose Connect or Disconnect.</p>

        <h2>No devices appear</h2>
        <ul>
          <li>Pair the headphones in System Settings → Bluetooth first.</li>
          <li>Allow ClingyBlue under System Settings → Privacy &amp; Security → Bluetooth.</li>
          <li>ClingyBlue supports classic Bluetooth audio devices; BLE-only devices are not supported.</li>
        </ul>

        <h2>Battery information</h2>
        <p>Battery status is shown only when macOS and the connected device make that information available.</p>

        <h2>Contact</h2>
        <div className="contactCard">
          <p><strong>Developer:</strong> Marko Kevac</p>
          <p><strong>Location:</strong> Dubai, United Arab Emirates</p>
          <p><a href="https://marko.kevac.org/">Developer website</a> · <a href="https://github.com/mkevac">GitHub profile</a></p>
        </div>
      </article>
    </main>
  );
}
