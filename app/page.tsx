import { contact } from "./contact";
import ConsoleNote from "./console-note";

export default function Home() {
  return (
    <div className="page">
      <header className="brand">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/tvi-mark.svg" width={64} height={64} alt="" className="brand-mark" />
        <span className="brand-name">
          THE
          <br />
          VIVEK
          <br />
          INTERFACE
        </span>
      </header>

      <main className="hero">
        <h1 className="headline">
          <span className="line">I design interfaces </span>
          <span className="line">that feel simple </span>
          <span className="line">even when they’re not.</span>
        </h1>

        <nav className="links" aria-label="Contact">
          {contact.map(({ label, href }) =>
            href ? (
              <a key={label} href={href} data-umami-event={`Contact: ${label}`} target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>
                {label}
              </a>
            ) : (
              <span key={label}>{label}</span>
            )
          )}
        </nav>
      </main>

      <ConsoleNote />
    </div>
  );
}
