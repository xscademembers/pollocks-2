"use client";

import type { CSSProperties } from "react";
import { GALLERY, IMG } from "@/lib/images";
import {
  Chars,
  DragTrack,
  Faq,
  MagLink,
  Marquee,
  NavLink,
  Reveal,
  RevealObserver,
  Statement,
} from "@/components/ui";

const d = (n: number) => ({ "--d": n }) as CSSProperties;

export function HomePage() {
  return (
    <RevealObserver>
      <section className="hero">
        <div className="hero-bg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={IMG.hero} alt="Pollocks School" />
        </div>
        <div className="wrap">
          <div className="top mono rv">
            <span className="scr" data-scr="Pollocks School — Est. 1966">
              Pollocks School — Est. 1966
            </span>
            <span className="ac">● Admissions open 2026–27</span>
          </div>
          <Chars as="h1" className="h1" base={500}>
            {[
              "Best CBSE",
              <br key="b1" />,
              "school in",
              <br key="b2" />,
              <span key="a" className="ac">
                Visakhapatnam
              </span>,
            ]}
          </Chars>
          <div className="bt">
            <div className="scrl rv" style={d(900)}>
              <i />
              <span className="mono" style={{ color: "var(--mut)" }}>
                Scroll to explore
              </span>
            </div>
            <p className="lead rv" style={d(1000)}>
              Established in 1966, we provide quality education from Pre-Nursery
              to the Tenth Standard through the C.B.S.E stream — catering to the
              needs of each child.
            </p>
            <MagLink
              href="/admission"
              label="Admission"
              className="spin-b rv"
              data-cur="mid"
              style={d(1100)}
            >
              <svg viewBox="0 0 140 140">
                <defs>
                  <path
                    id="c2"
                    d="M70,70 m-56,0 a56,56 0 1,1 112,0 a56,56 0 1,1 -112,0"
                  />
                </defs>
                <text
                  fill="#000"
                  fontSize="11.5"
                  letterSpacing="3.6"
                  fontWeight="500"
                  style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}
                >
                  <textPath href="#c2">
                    APPLY NOW • ADMISSIONS OPEN • POLLOCKS •
                  </textPath>
                </text>
              </svg>
              <span>↗</span>
            </MagLink>
          </div>
        </div>
      </section>

      <Marquee>
        Pre-Nursery <i>✦</i> <span className="out">to</span> Tenth Standard <i>✦</i>{" "}
        C.B.S.E <i>✦</i> Since 1966 <i>✦</i>
      </Marquee>

      <section className="pad">
        <div className="wrap">
          <Reveal as="span" className="tag mono" style={{ marginBottom: 40 }}>
            Welcome to Pollocks School
          </Reveal>
          <Statement text="Established in 1966, we nurture bright, caring, enthusiastic, confident and well-balanced individuals with academic excellence — and we cater to the needs of each child." />
        </div>
      </section>

      <section className="hs" id="hs">
        <div className="hs-in">
          <div className="hs-hd">
            <Chars as="h2" className="h2">
              {[
                "58 years of",
                <br key="b" />,
                <span key="a" className="ac">
                  infinite possibilities
                </span>,
              ]}
            </Chars>
            <Reveal as="p" className="lead" style={{ maxWidth: 300 }}>
              Explore the innovations of Pollocks School through these pictures.
            </Reveal>
          </div>
          <div className="hs-tr" id="hsTr">
            {GALLERY.map((g) => (
              <div className="hc" data-cur="VIEW" key={g.no}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.src} alt="" />
                <div className="cp">
                  <span>{g.label}</span>
                  <span>{g.no}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="hs-pg mono">
            <span id="hsN">01</span>
            <div className="bar">
              <i id="hsB" />
            </div>
            <span>06</span>
          </div>
        </div>
      </section>

      <section className="pad">
        <div className="wrap">
          <div className="sts">
            <div className="st">
              <div className="n" data-count={80} data-suffix="+">
                0
              </div>
              <div className="l">
                <b>School teachers</b>Experienced educators
              </div>
            </div>
            <div className="st">
              <div className="n" data-count={1567} data-suffix="+">
                0
              </div>
              <div className="l">
                <b>Current students</b>And growing
              </div>
            </div>
            <div className="st">
              <div className="n" data-count={15} data-suffix="+">
                0
              </div>
              <div className="l">
                <b>Awards</b>Academic &amp; beyond
              </div>
            </div>
            <div className="st">
              <div className="n" data-count={1000} data-suffix="+">
                0
              </div>
              <div className="l">
                <b>Alumni students</b>Out in the world
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pad" style={{ paddingTop: 0 }}>
        <div className="wrap sp">
          <div className="pt clip par" data-cur="mid">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={IMG.rajini}
              alt="Mrs. Rajini Chitra"
              data-par=".08"
              style={{ objectPosition: "50% 20%" }}
            />
          </div>
          <div>
            <Reveal as="span" className="tag mono">
              Academic Director&apos;s Bulletin
            </Reveal>
            <Chars as="p" className="q" split="words">
              “A typical classroom revolves around the ‘Why’ of a concept, seldom
              restricted to the ‘What’.”
            </Chars>
            <Reveal as="p" className="lead">
              Our learners are motivated in ‘doing things’ so that their thinking
              becomes visible — and over the years, children grow up to love
              learning and challenge their own abilities lifelong.
            </Reveal>
            <Reveal as="p" style={{ marginTop: 26 }}>
              <b
                style={{
                  fontFamily: "var(--display)",
                  fontSize: "1.3rem",
                  textTransform: "uppercase",
                  letterSpacing: "-.03em",
                }}
              >
                Rajini Chitra
              </b>
              <br />
              <span className="mono ac">Academic Director</span>
            </Reveal>
            <MagLink
              href="/leadership"
              label="Leadership"
              className="pbtn g rv"
              style={{ marginTop: 30, display: "inline-flex" }}
            >
              Meet the leaders ↗
            </MagLink>
          </div>
        </div>
      </section>

      <section className="pad" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Chars as="h2" className="h2" style={{ marginBottom: 50 }}>
            {[
              "Preparing students",
              <br key="b" />,
              "for ",
              <span key="a" className="ac">
                tomorrow.
              </span>,
            ]}
          </Chars>
          <div className="g3">
            <div className="gc rv">
              <span className="no">/01</span>
              <h3 className="h3">Experiential learning</h3>
              <p>
                A modern place where we care about good values and teach the
                latest skills — safe, friendly and supportive, for learning and
                innovation.
              </p>
            </div>
            <div className="gc rv" style={d(120)}>
              <span className="no">/02</span>
              <h3 className="h3">Scholarships &amp; financial aid</h3>
              <p>
                Scholarship programs and financial aid that keep quality
                education within reach of families who value it.
              </p>
            </div>
            <div className="gc rv" style={d(240)}>
              <span className="no">/03</span>
              <h3 className="h3">Sustainable practices</h3>
              <p>
                We care for our planet — in energy use, waste management and
                resource conservation — for the next generations.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pad" style={{ paddingTop: 0, overflow: "hidden" }}>
        <div
          className="wrap"
          style={{
            marginBottom: 46,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <Chars as="h2" className="h2">
            {[
              "Parent",
              <br key="b" />,
              <span key="a" className="ac">
                testimonials
              </span>,
            ]}
          </Chars>
          <span className="mono" style={{ color: "var(--mut)" }}>
            ← Drag to explore →
          </span>
        </div>
        <DragTrack>
          <div className="tc">
            <div>
              <div className="stars">★★★★★</div>
              <blockquote style={{ marginTop: 22 }}>
                “We are really happy about this school — all teachers and
                management really take care, especially my kid in 6th class,
                Benny Abraham. He improved a lot in studies and other
                activities.”
              </blockquote>
            </div>
            <div className="by">
              <div className="av">RS</div>
              <div>
                <b>Rajesh Singampalli</b>
                <small>Parent</small>
              </div>
            </div>
          </div>
          <div className="tc">
            <div>
              <div className="stars">★★★★★</div>
              <blockquote style={{ marginTop: 22 }}>
                “I&apos;m very happy with Pollocks. Nice follow-up and dedicated
                teachers who improve our children. In my family 4 children are
                studying here. Satisfied with Rajini Chitra garu.”
              </blockquote>
            </div>
            <div className="by">
              <div className="av">CS</div>
              <div>
                <b>Chaitanya Srinivas</b>
                <small>Parent of Nalin</small>
              </div>
            </div>
          </div>
          <div className="tc">
            <div>
              <div className="stars">★★★★★</div>
              <blockquote style={{ marginTop: 22 }}>
                “Excellent school in Vizag. Good teachers who see your children
                as their own. There is no partiality — a platform for every
                child to reach their goals and aims.”
              </blockquote>
            </div>
            <div className="by">
              <div className="av">MR</div>
              <div>
                <b>Mohammad Rafi</b>
                <small>Parent</small>
              </div>
            </div>
          </div>
          <div
            className="tc"
            style={{
              background: "var(--acc)",
              color: "#000",
              borderColor: "var(--acc)",
              justifyContent: "center",
            }}
          >
            <h3 className="h3" style={{ fontSize: "2.4rem" }}>
              Join the Pollocks family.
            </h3>
            <NavLink
              href="/admission"
              label="Admission"
              className="pbtn"
              style={{
                background: "#000",
                color: "var(--fg)",
                alignSelf: "flex-start",
              }}
            >
              Apply now ↗
            </NavLink>
          </div>
          <div style={{ width: 60, flex: "none" }} />
        </DragTrack>
      </section>

      <section className="pad" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Chars as="h2" className="h2" style={{ marginBottom: 50 }}>
            {[
              "Quick ",
              <span key="a" className="ac">
                answers
              </span>,
            ]}
          </Chars>
          <Faq
            items={[
              {
                q: "What classes does Pollocks offer?",
                a: "Quality education from Pre-Nursery to the Tenth Standard through the C.B.S.E stream.",
              },
              {
                q: "What is the fee structure?",
                a: "Fees depend on the class and campus. Send an enquiry on the Admission page or call +91 93914 01900 and our team will share the details.",
              },
              {
                q: "Are scholarships available?",
                a: "Yes — Pollocks has scholarship programs and financial aid. Contact the admissions team to learn about eligibility.",
              },
              {
                q: "Can I visit before applying?",
                a: "Absolutely. Request a tour through the enquiry form and see the difference for yourself.",
              },
            ]}
          />
        </div>
      </section>

      <Marquee reverse as="section">
        <span className="out">Admissions open</span> <i>✦</i> 2026–27 <i>✦</i>{" "}
        <span className="out">Admissions open</span> <i>✦</i> 2026–27 <i>✦</i>
      </Marquee>

      <section className="pad cta">
        <div className="wrap">
          <Reveal as="span" className="tag mono">
            Request a tour today
          </Reveal>
          <Chars as="h2" className="h1">
            {[
              "Ready to transform your child's ",
              <span key="a" className="ac">
                learning?
              </span>,
            ]}
          </Chars>
          <MagLink
            href="/admission"
            label="Admission"
            className="pbtn a rv"
            style={{ padding: "22px 44px", fontSize: "1.15rem" }}
          >
            Begin the future of education ↗
          </MagLink>
        </div>
      </section>
    </RevealObserver>
  );
}
