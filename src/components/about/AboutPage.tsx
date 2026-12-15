"use client";

import type { CSSProperties } from "react";
import { IMG } from "@/lib/images";
import { Chars, Reveal, RevealObserver } from "@/components/ui";

const d = (n: number) => ({ "--d": n }) as CSSProperties;

export function AboutPage() {
  return (
    <RevealObserver>
      <section className="ph">
        <div className="wrap">
          <Reveal as="span" className="tag mono">
            Inside Pollocks School
          </Reveal>
          <Chars as="h1" className="h1">
            {[
              "Excellence",
              <br key="b" />,
              "in ",
              <span key="a" className="ac">
                education.
              </span>,
            ]}
          </Chars>
          <Reveal as="p" className="lead" delay={500}>
            We foster an environment where children are not just taught but
            inspired to learn on their own terms — to think independently and
            solve problems creatively.
          </Reveal>
        </div>
      </section>

      <section className="pad" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <Reveal as="span" className="tag mono" style={{ marginBottom: 30 }}>
            Our standing
          </Reveal>
          <div>
            <div className="rk rv">
              <div className="n" data-count={3} data-suffix="rd">
                0
              </div>
              <div className="tx mono" style={{ color: "var(--mut)" }}>
                in the city
              </div>
              <span className="arrow">→</span>
            </div>
            <div className="rk rv">
              <div className="n" data-count={5} data-suffix="th">
                0
              </div>
              <div className="tx mono" style={{ color: "var(--mut)" }}>
                in the state
              </div>
              <span className="arrow">→</span>
            </div>
            <div className="rk rv">
              <div className="n" data-count={242}>
                0
              </div>
              <div className="tx mono" style={{ color: "var(--mut)" }}>
                in the country
              </div>
              <span className="arrow">→</span>
            </div>
          </div>
        </div>
      </section>

      <section className="pad" style={{ paddingTop: 0 }}>
        <div className="wrap sp" style={{ alignItems: "start" }}>
          <div className="stick">
            <Reveal as="span" className="tag mono">
              Our philosophy
            </Reveal>
            <Chars as="h2" className="h2" style={{ marginTop: 24 }}>
              {[
                "Teachers who",
                <br key="b" />,
                <span key="a" className="ac">
                  facilitate.
                </span>,
              ]}
            </Chars>
            <div className="pt clip par" style={{ aspectRatio: "4/3", marginTop: 40 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={IMG.classroom} alt="" data-par=".1" />
            </div>
          </div>
          <div>
            <Reveal
              as="p"
              className="lead"
              style={{ fontSize: "1.25rem", color: "var(--fg)", maxWidth: "none" }}
            >
              Inside Pollocks, learning is a personal journey. Our philosophy is
              centred on personal motivation and self-discovery.
            </Reveal>
            <Reveal as="p" className="lead" style={{ marginTop: 26, maxWidth: "none" }}>
              Teachers are more than instructors — they guide students in
              exploring new ideas and applying knowledge in practical, real-world
              scenarios.
            </Reveal>
            <Reveal as="p" className="lead" style={{ marginTop: 26, maxWidth: "none" }}>
              The curriculum is dynamic and continuously evolving, incorporating
              contemporary practices and technologies. We balance academic rigour
              with extracurricular pursuits so students develop holistically.
            </Reveal>
            <Reveal as="p" className="lead" style={{ marginTop: 26, maxWidth: "none" }}>
              Our commitment to individualised education lets us identify and
              nurture each student&apos;s innate strengths while addressing areas
              for improvement — no child is left behind, and each progresses at a
              pace that is comfortable yet challenging.
            </Reveal>
            <Reveal as="p" className="q" style={{ marginTop: 50 }}>
              We are not just preparing students for tests; we are preparing them{" "}
              <span className="ac">for life.</span>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="pad" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal as="span" className="tag mono">
            We are driven by
          </Reveal>
          <Chars as="h2" className="h2" style={{ margin: "24px 0 50px" }}>
            {[
              "Four ",
              <span key="a" className="ac">
                pillars.
              </span>,
            ]}
          </Chars>
          <div className="g2">
            <div className="gc rv">
              <span className="no">/01</span>
              <h3 className="h3">Innovative learning</h3>
              <p>
                Cutting-edge teaching methods and technologies create a dynamic
                learning environment that inspires curiosity and critical thinking.
              </p>
            </div>
            <div className="gc rv" style={d(100)}>
              <span className="no">/02</span>
              <h3 className="h3">Student-centred approach</h3>
              <p>
                Every student is unique. Their needs, growth and aspirations sit
                at the heart of our practice — in a supportive, inclusive
                community.
              </p>
            </div>
            <div className="gc rv">
              <span className="no">/03</span>
              <h3 className="h3">Excellence in education</h3>
              <p>
                Our commitment to academic excellence equips students with the
                knowledge and skills to succeed in a rapidly changing world.
              </p>
            </div>
            <div className="gc rv" style={d(100)}>
              <span className="no">/04</span>
              <h3 className="h3">Sustainability in education</h3>
              <p>
                We instil values of sustainability and responsibility, empowering
                students to make a positive impact through their actions and
                choices.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pad" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="g2">
            <div className="gc rv" style={{ padding: "50px 40px" }}>
              <span className="no">Our mission</span>
              <h3 className="h3" style={{ fontSize: "2rem", marginBottom: 16 }}>
                Enlightened citizens of tomorrow.
              </h3>
              <p>
                To maintain physical health. To have a scientific attitude. To
                think philosophically. To enquire intellectually and analytically.
                To practise moral goodness. To develop aesthetic, creative
                expression. To build enlightened citizens of tomorrow.
              </p>
            </div>
            <div className="gc rv" style={{ padding: "50px 40px", ...d(120) }}>
              <span className="no">Our vision</span>
              <h3 className="h3" style={{ fontSize: "2rem", marginBottom: 16 }}>
                More than good grades.
              </h3>
              <p>
                Going to school is not just pursuing good grades. Pollocks demands
                that its students be active participants in the community —
                fostering a sense of responsibility to our society and the world.
              </p>
            </div>
          </div>
          <div style={{ marginTop: 100 }}>
            <Reveal as="span" className="tag mono">
              Our values
            </Reveal>
            <Reveal as="p" className="lead" style={{ marginTop: 20, maxWidth: 760 }}>
              Pollocks is committed to creating opportunities for intellectual and
              personal growth in an inclusive environment. We enhance leadership
              skills through hard work and the confidence to face uncertainty in a
              global society.
            </Reveal>
            <div className="vl rv">
              <span>Excellence</span>
              <span>Curiosity</span>
              <span>Respect</span>
              <span>Responsibility</span>
              <span>Humility</span>
              <span>Integrity</span>
            </div>
          </div>
        </div>
      </section>
    </RevealObserver>
  );
}
