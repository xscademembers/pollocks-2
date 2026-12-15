"use client";

import { BRANCH_OPTIONS, GRADES, IMG } from "@/lib/images";
import {
  Chars,
  EnquiryForm,
  Field,
  MagButton,
  Reveal,
  RevealObserver,
} from "@/components/ui";

export function AdmissionPage() {
  return (
    <RevealObserver>
      <section className="ph">
        <div className="wrap">
          <Reveal as="span" className="tag mono">
            Admissions open 2026–27
          </Reveal>
          <Chars as="h1" className="h1">
            {[
              "Begin the",
              <br key="b" />,
              "future of ",
              <span key="a" className="ac">
                education.
              </span>,
            ]}
          </Chars>
          <Reveal as="p" className="lead" delay={500}>
            Pre-Nursery to Tenth Standard, CBSE. Tell us about your child and our
            team will take it from there.
          </Reveal>
        </div>
      </section>

      <section className="pad" style={{ paddingTop: 20 }}>
        <div className="wrap adm">
          <div className="stick">
            <div
              className="clip"
              style={{ height: 280, borderRadius: 22, marginBottom: 30 }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={IMG.admission} alt="" />
            </div>
            <div className="stp rv">
              <span className="n">01</span>
              <div>
                <h3 className="h3">Seamless learning</h3>
                <p>
                  Our programs integrate smoothly into your child&apos;s
                  educational journey.
                </p>
              </div>
            </div>
            <div className="stp rv">
              <span className="n">02</span>
              <div>
                <h3 className="h3">Expert guidance</h3>
                <p>Be supported by experienced educators every step of the way.</p>
              </div>
            </div>
            <div className="stp rv">
              <span className="n">03</span>
              <div>
                <h3 className="h3">See the results</h3>
                <p>
                  Discover how personalised learning can enhance your child&apos;s
                  development.
                </p>
              </div>
            </div>
          </div>
          <div className="fm rv">
            <span className="tag mono">Admission enquiry form</span>
            <EnquiryForm message="Enquiry received — our admissions team will call you soon.">
              <div className="fg">
                <Field id="a1" label="Child name" required />
                <Field id="a2" label="Parent name" required />
                <Field id="a3" label="Phone" type="tel" required />
                <Field id="a4" label="Email" type="email" required />
                <Field id="a5" label="Date of birth" type="date" />
                <Field
                  id="a6"
                  label="Admission grade"
                  as="select"
                  required
                  options={GRADES}
                />
                <Field
                  id="a7"
                  label="Select a branch"
                  as="select"
                  required
                  options={BRANCH_OPTIONS}
                />
                <Field id="a8" label="Previous school" />
                <Field id="a9" label="Address" full />
                <Field id="a10" label="Message" as="textarea" required full />
              </div>
              <MagButton
                type="submit"
                className="pbtn a"
                style={{ marginTop: 34 }}
              >
                Submit enquiry ↗
              </MagButton>
            </EnquiryForm>
          </div>
        </div>
      </section>
    </RevealObserver>
  );
}
