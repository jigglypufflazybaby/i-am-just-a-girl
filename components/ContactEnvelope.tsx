"use client";

import Image from "next/image";
import { useState } from "react";

export function ContactEnvelope() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <section className="contact-scene" aria-labelledby="contact-heading">
      <p className="contact-kicker fly">A little note from me to you</p>
      <h2 id="contact-heading" className="contact-heading fly">
        Let&apos;s keep in touch
      </h2>

      <div className="contact-stage">
        <div className="contact-card-entry fly">
          <div className="contact-card">
            <p className="contact-card-label">Correspondence</p>
            <p className="contact-card-copy">
              Curious creatives, kind people, and lovely ideas are always welcome.
            </p>
            <div className="contact-card-links">
              <a href="mailto:riyasudrik03@gmail.com">Email Riya</a>
              <a
                href="https://www.linkedin.com/in/riya-sudrik-aaa343247/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <a
                href="https://riya-sudrik-portfolio.vercel.app/"
                target="_blank"
                rel="noreferrer"
              >
                Portfolio
              </a>
            </div>
            <p className="contact-card-signature">Riya</p>
          </div>
        </div>

        <div className="contact-envelope-entry fly">
          <div className={`contact-envelope${isOpen ? " opened" : ""}`}>
            <div className="envelope-art-stage" aria-hidden="true">
              <Image
                className="envelope-art envelope-art-open"
                src="/contact/files%20(8)/l1-open-natural.png"
                alt=""
                width={552}
                height={640}
              />
              <Image
                className="envelope-art envelope-art-closed"
                src="/contact/files%20(8)/l2-closed-natural.png"
                alt=""
                width={616}
                height={383}
              />
            </div>
            <article className="contact-letter">
              <div className="letter-copy">
                <p className="letter-small">For curious creatives &amp; kind souls</p>
                <p className="letter-title">Let&apos;s talk</p>
                <p className="letter-message">
                  I&apos;d love to hear what you&apos;re dreaming up.
                </p>
              </div>
            </article>
            <div className="contact-flower" aria-hidden="true">
              <Image
                src="/contact/files%20(8)/lily.png"
                alt=""
                width={669}
                height={1024}
              />
            </div>
            <button
              className="envelope-button"
              type="button"
              aria-expanded={isOpen}
              onClick={() => setIsOpen((open) => !open)}
            >
              {isOpen ? "Close letter" : "Open letter"}
            </button>
          </div>
        </div>

        <div className="contact-photo-entry fly">
          <figure className="contact-photo">
            <Image src="/me.jpg" alt="Riya" width={600} height={600} />
            <figcaption>A little hello from me</figcaption>
          </figure>
        </div>
      </div>

      <p className="contact-bottom-note fly">
        Looking forward to hearing from you
      </p>
    </section>
  );
}
