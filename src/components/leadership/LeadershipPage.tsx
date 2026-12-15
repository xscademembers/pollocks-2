"use client";

import type { CSSProperties } from "react";
import { IMG } from "@/lib/images";
import { Chars, Reveal, RevealObserver } from "@/components/ui";

const nameStyle = {
  fontSize: "clamp(2rem,4.6vw,4.4rem)",
} as CSSProperties;

export function LeadershipPage() {
  return (
    <RevealObserver>
      <section className="ph">
        <div className="wrap">
          <Reveal as="span" className="tag mono">
            Leadership
          </Reveal>
          <Chars as="h1" className="h1">
            {[
              "Crafting Pollocks",
              <br key="b" />,
              "everyday & ",
              <span key="a" className="ac">
                enriching forever.
              </span>,
            ]}
          </Chars>
          <Reveal as="p" className="lead" delay={500}>
            We challenge our students to celebrate the rich tradition of Pollocks,
            set by our Founder, and to seek an educated future armed with the
            values set by her.
          </Reveal>
        </div>
      </section>

      <section style={{ padding: "60px 0 0" }}>
        <div className="wrap">
          <article className="ldr">
            <div className="nm" data-nx="-.08">
              Founder
            </div>
            <div className="pt clip par" data-cur="mid">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={IMG.founder}
                alt="Late Mrs. Vijaya Lakshmi Chitra"
                data-par=".06"
                style={{ objectPosition: "50% 25%" }}
              />
            </div>
            <div>
              <div className="rl mono rv">Founder</div>
              <Chars as="h2" className="h2" style={nameStyle}>
                Late Mrs. Vijaya Lakshmi Chitra
              </Chars>
              <Reveal as="p">
                A value of legacy. Pollocks is indebted to her vision that led to
                the inception of the School in 1966. She contributed to the
                leadership and vision of the Schools since then.
              </Reveal>
              <p className="pl rv">
                We challenge our students to celebrate the rich tradition of
                Pollocks and the values set by her.
              </p>
            </div>
          </article>

          <article className="ldr rv2">
            <div className="nm" data-nx=".08">
              Admin
            </div>
            <div className="pt clip par" data-cur="mid">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={IMG.sandeep}
                alt="Mr. Sandeep Chitra"
                data-par=".06"
                style={{ objectPosition: "50% 20%" }}
              />
            </div>
            <div>
              <div className="rl mono rv">Director / Administration</div>
              <Chars as="h2" className="h2" style={nameStyle}>
                Mr. Sandeep Chitra
              </Chars>
              <Reveal as="p">
                An institution built on the philosophy of “learning to learn
                happily and mindfully” can be founded only on the building blocks
                of tradition and technology. When the tradition of a 2000-year-old
                civilization — home to Nalanda, Takshashila and the birthplace of
                four major religions — joins hands with the technological
                revolution of the 21st century, Pollocks takes shape.
              </Reveal>
              <Reveal as="p">
                At Pollocks, every learning space is curated to ensure a
                real-world connection. Our mission is to develop human minds that
                will lead the world and impact society positively.
              </Reveal>
              <p className="pl rv">
                Humane skills must be harnessed for the betterment of society —
                not just employability.
              </p>
            </div>
          </article>

          <article className="ldr">
            <div className="nm" data-nx="-.08">
              Academics
            </div>
            <div className="pt clip par" data-cur="mid">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={IMG.rajini}
                alt="Mrs. Rajini Chitra"
                data-par=".06"
                style={{ objectPosition: "50% 20%" }}
              />
            </div>
            <div>
              <div className="rl mono rv">Director / Academics</div>
              <Chars as="h2" className="h2" style={nameStyle}>
                Mrs. Rajini Chitra
              </Chars>
              <Reveal as="p">
                A typical classroom learning experience often revolves around the
                ‘Why’ of a concept and seldom is restricted to the ‘What’. The
                ground-plus-three quadrangle layout of our campus provides the
                ideal environment where inquiry and curiosity are nurtured with
                the five senses.
              </Reveal>
              <Reveal as="p">
                Instructional activities motivate learners in ‘doing things’ so
                their thinking becomes visible, allowing timely feedback that
                helps every learner construct knowledge in their own style.
              </Reveal>
              <p className="pl rv">
                Children grow up to love learning and challenge their own
                abilities lifelong.
              </p>
            </div>
          </article>
        </div>
      </section>
    </RevealObserver>
  );
}
