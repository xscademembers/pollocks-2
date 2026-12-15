"use client";

import type { CSSProperties } from "react";
import { BRANCHES } from "@/lib/images";
import {
  Chars,
  EnquiryForm,
  Field,
  MagButton,
  Reveal,
  RevealObserver,
} from "@/components/ui";

const answerStyle = {
  margin: "22px 0 24px",
  fontSize: "clamp(2rem,4.6vw,4.4rem)",
} as CSSProperties;

export function ContactPage() {
  return (
    <RevealObserver>
      <section className="ph">
        <div className="wrap">
          <Reveal as="span" className="tag mono">
            Contact us
          </Reveal>
          <Chars as="h1" className="h1">
            {[
              "How can",
              <br key="b" />,
              "we ",
              <span key="a" className="ac">
                help you?
              </span>,
            ]}
          </Chars>
          <Reveal as="p" className="lead" delay={500}>
            Our team is ready to answer your questions. Fill out the form and
            we&apos;ll come back to you in a jiffy.
          </Reveal>
        </div>
      </section>

      <section className="pad" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <Chars as="h2" className="h2" style={{ marginBottom: 40 }}>
            {[
              "Our ",
              <span key="a" className="ac">
                branches
              </span>,
            ]}
          </Chars>
          <div>
            {BRANCHES.map((b) => (
              <a className="bl rv" href="tel:+919391401900" key={b.no}>
                <span className="n">{b.no}</span>
                <h3 className="h3">{b.name}</h3>
                <span className="ad">{b.address}</span>
                <span className="go">→</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="pad" style={{ paddingTop: 0 }}>
        <div className="wrap adm">
          <div className="stick">
            <Reveal as="span" className="tag mono">
              Our staff can
            </Reveal>
            <Chars as="h2" className="h2" style={answerStyle}>
              {[
                "Get you ",
                <span key="a" className="ac">
                  answers.
                </span>,
              ]}
            </Chars>
            <Reveal as="p" className="lead" style={{ marginBottom: 28 }}>
              Answer media inquiries · Solve regulatory questions · Help with
              visit requests · Address general inquiries.
            </Reveal>
            <div style={{ display: "grid", gap: 12 }} className="rv">
              <a className="ci" href="tel:+919391401900">
                <span className="ic">☎</span>
                <div>
                  <small>Call us</small>
                  <b>+91 93914 01900</b>
                </div>
              </a>
              <a className="ci" href="mailto:info@pollocks.in">
                <span className="ic">✉</span>
                <div>
                  <small>Email</small>
                  <b>info@pollocks.in</b>
                </div>
              </a>
            </div>
          </div>
          <div className="fm rv">
            <span className="tag mono">Send a message</span>
            <EnquiryForm message="Message sent — thank you for contacting Pollocks.">
              <div className="fg">
                <Field id="c1" label="Your name" required />
                <Field id="c2" label="Phone" type="tel" required />
                <Field id="c3" label="Email" type="email" required full />
                <Field id="c4" label="Message" as="textarea" required full />
              </div>
              <MagButton type="submit" className="pbtn a" style={{ marginTop: 34 }}>
                Send message ↗
              </MagButton>
            </EnquiryForm>
          </div>
        </div>
      </section>
    </RevealObserver>
  );
}
