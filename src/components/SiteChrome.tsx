"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  FOOTER_BRANCHES,
  IMG,
  MENU_PREVIEWS,
  NAV_LINKS,
} from "@/lib/images";
import { NavProvider } from "@/components/NavContext";
import { MagLink } from "@/components/ui";

export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [word, setWord] = useState("Learn");
  const [done, setDone] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [preview, setPreview] = useState(0);
  const [hide, setHide] = useState(false);
  const [solid, setSolid] = useState(false);
  const [curtain, setCurtain] = useState<"idle" | "cover" | "reveal">("idle");
  const [curtainTxt, setCurtainTxt] = useState("Home");
  const [toastMsg, setToastMsg] = useState("");
  const [toastOn, setToastOn] = useState(false);
  const busy = useRef(false);
  const prevPath = useRef(pathname);
  const menuOpenRef = useRef(false);
  const velRef = useRef(0);
  const numRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLElement>(null);
  const curRef = useRef<HTMLDivElement>(null);
  const toastTimer = useRef(0);

  useEffect(() => {
    const words = ["Learn", "Grow", "Lead", "Pollocks"];
    let wi = 0;
    let raf = 0;
    let cancel = false;
    let finished = false;
    const timers: number[] = [];
    const iv = window.setInterval(() => {
      wi = Math.min(wi + 1, words.length - 1);
      setWord(words[wi]);
    }, 560);

    const finish = (armDelay: number) => {
      if (cancel || finished) return;
      finished = true;
      window.clearInterval(iv);
      setDone(true);
      document.body.classList.add("ready");
      timers.push(
        window.setTimeout(() => {
          if (!cancel) window.dispatchEvent(new Event("pollocks:ready"));
        }, armDelay),
      );
    };

    const t0 = performance.now();
    const tick = (t: number) => {
      if (cancel) return;
      const p = Math.min((t - t0) / 2200, 1);
      if (numRef.current) numRef.current.textContent = String(Math.round(p * 100));
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      if (p < 1) raf = requestAnimationFrame(tick);
      else timers.push(window.setTimeout(() => finish(500), 250));
    };
    raf = requestAnimationFrame(tick);
    timers.push(window.setTimeout(() => finish(0), 6500));

    return () => {
      cancel = true;
      cancelAnimationFrame(raf);
      window.clearInterval(iv);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  useEffect(() => {
    const onToast = (e: Event) => {
      setToastMsg((e as CustomEvent<string>).detail);
      setToastOn(true);
      window.clearTimeout(toastTimer.current);
      toastTimer.current = window.setTimeout(() => setToastOn(false), 4200);
    };
    window.addEventListener("pollocks:toast", onToast);
    return () => {
      window.removeEventListener("pollocks:toast", onToast);
      window.clearTimeout(toastTimer.current);
    };
  }, []);

  useEffect(() => {
    menuOpenRef.current = menuOpen;
    document.body.classList.toggle("lock", menuOpen);
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const vh = window.innerHeight;
        velRef.current = y - lastY;
        setHide(y > lastY && y > 200 && !menuOpenRef.current);
        setSolid(y > 60);
        lastY = y;

        document.querySelectorAll<HTMLElement>(".page.active [data-par]").forEach((img) => {
          const parent = img.parentElement;
          if (!parent) return;
          const r = parent.getBoundingClientRect();
          if (r.bottom < -100 || r.top > vh + 100) return;
          const factor = parseFloat(img.dataset.par || "0");
          img.style.setProperty("--py", `${-(r.top + r.height / 2 - vh / 2) * factor}px`);
        });

        document.querySelectorAll<HTMLElement>(".page.active [data-nx]").forEach((n) => {
          const parent = n.parentElement;
          if (!parent) return;
          const r = parent.getBoundingClientRect();
          n.style.setProperty(
            "--nx",
            `${(r.top - vh / 2) * parseFloat(n.dataset.nx || "0")}px`,
          );
        });

        const stm = document.getElementById("stm");
        if (stm) {
          const r = stm.getBoundingClientRect();
          const p = Math.min(Math.max((vh * 0.82 - r.top) / (r.height + vh * 0.3), 0), 1);
          const words = stm.querySelectorAll(".fw");
          const n = Math.round(p * words.length);
          words.forEach((w, i) => w.classList.toggle("on", i < n));
        }

        const hs = document.getElementById("hs");
        const tr = document.getElementById("hsTr");
        if (hs && tr) {
          const hr = hs.getBoundingClientRect();
          const prog = Math.min(Math.max(-hr.top / (hr.height - vh), 0), 1);
          const max = tr.scrollWidth - window.innerWidth;
          tr.style.transform = `translateX(${-prog * max}px)`;
          const bar = document.getElementById("hsB");
          if (bar) bar.style.width = `${prog * 100}%`;
          const label = document.getElementById("hsN");
          if (label) {
            label.textContent = String(Math.min(6, Math.floor(prog * 6) + 1)).padStart(2, "0");
          }
        }

        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    let raf = 0;
    const loop = () => {
      const sk = Math.max(-14, Math.min(14, velRef.current * 0.45));
      document.querySelectorAll<HTMLElement>(".mq-sk").forEach((m) => {
        m.style.transform = `skewX(${-sk}deg)`;
      });
      velRef.current *= 0.9;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!window.matchMedia("(pointer:fine)").matches) return;
    const cur = curRef.current;
    if (!cur) return;
    let cx = 0;
    let cy = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      cur.style.opacity = "1";
      const target = e.target instanceof Element ? e.target : null;
      const g = target?.closest(".gc, .bl");
      if (g instanceof HTMLElement) {
        const r = g.getBoundingClientRect();
        g.style.setProperty("--x", `${e.clientX - r.left}px`);
        g.style.setProperty("--y", `${e.clientY - r.top}px`);
      }
    };

    const loop = () => {
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      cur.style.transform = `translate(${cx}px,${cy}px)`;
      raf = requestAnimationFrame(loop);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      if (!target) return;
      const marked = target.closest("[data-cur]");
      const hot = target.closest("a, button, .fq, .vl span, .rk");
      cur.classList.remove("big", "mid");
      cur.textContent = "";
      if (marked instanceof HTMLElement && marked.dataset.cur === "mid") {
        cur.classList.add("mid");
      } else if (marked instanceof HTMLElement && marked.dataset.cur) {
        cur.classList.add("big");
        cur.textContent = marked.dataset.cur;
      } else if (hot) {
        cur.classList.add("mid");
      }
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (prevPath.current === pathname) return;
    prevPath.current = pathname;
    window.scrollTo(0, 0);
    setCurtain("reveal");
    const t = window.setTimeout(() => {
      setCurtain("idle");
      busy.current = false;
    }, 1000);
    return () => window.clearTimeout(t);
  }, [pathname]);

  const navigate = useCallback(
    (href: string, label: string) => {
      if (busy.current) return;
      const dest = href === "/" ? "/" : href;
      if (dest === pathname) {
        setMenuOpen(false);
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      busy.current = true;
      setMenuOpen(false);
      setCurtainTxt(label);
      setCurtain("cover");
      window.setTimeout(() => {
        router.push(dest);
      }, 950);
    },
    [pathname, router],
  );

  return (
    <NavProvider value={{ navigate }}>
      <div id="loader" className={done ? "done" : undefined}>
        <div className="half t" />
        <div className="half b" />
        <div className="c">
          <div id="ldWord">
            <span key={word}>{word}</span>
          </div>
          <div className="ldl">
            <i id="ldBar" ref={barRef} />
          </div>
          <div className="mono" style={{ color: "var(--mut)" }}>
            <span id="ldNum" ref={numRef}>
              0
            </span>
            % · Pollocks School · Est. 1966
          </div>
        </div>
      </div>

      <div
        className={`blinds${curtain === "cover" ? " cover" : ""}${curtain === "reveal" ? " reveal" : ""}`}
        id="blinds"
      >
        {Array.from({ length: 6 }, (_, k) => (
          <i key={k} style={{ ["--k" as string]: k }} />
        ))}
      </div>
      <div className={`bl-t${curtain === "cover" ? " show" : ""}`} id="blT">
        {curtainTxt}
      </div>
      <div className="cur" id="cur" ref={curRef} />

      <header className={`hdr${hide ? " hide" : ""}${solid ? " solid" : ""}`} id="hdr">
        <Link
          href="/"
          className="lg"
          data-cur="mid"
          onClick={(e) => {
            e.preventDefault();
            navigate("/", "Home");
          }}
        >
          <span className="pill">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={IMG.logo} alt="Pollocks School" />
          </span>
        </Link>
        <div className="hr">
          <MagLink href="/admission" label="Admission" className="pbtn a">
            Apply 2026–27 ↗
          </MagLink>
          <button
            className={`menu-b${menuOpen ? " open" : ""}`}
            id="menuB"
            type="button"
            aria-label="Menu"
            onClick={() => {
              setHide(false);
              setMenuOpen((open) => !open);
            }}
          >
            <span>Menu</span>
            <span className="ic">
              <i />
              <i />
            </span>
          </button>
        </div>
      </header>

      <div className={`ov${menuOpen ? " open" : ""}`} id="ov">
        <nav id="ovNav">
          {NAV_LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onMouseEnter={() => setPreview(i)}
              onClick={(e) => {
                e.preventDefault();
                navigate(l.href, l.label);
              }}
            >
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <b>{l.label}</b>
            </a>
          ))}
        </nav>
        <div className="pv" id="pv">
          {MENU_PREVIEWS.map((img, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={`${img.src}-${i}`}
              className={preview === i ? "on" : undefined}
              src={img.src}
              alt=""
              style={img.position ? { objectPosition: img.position } : undefined}
            />
          ))}
        </div>
        <div className="ft mono">
          <span>+91 93914 01900</span>
          <span>info@pollocks.in</span>
          <span>Visakhapatnam, India</span>
        </div>
      </div>

      <main>{children}</main>

      <footer>
        <div className="wrap">
          <div className="fcta">
            <a
              href="/admission"
              onClick={(e) => {
                e.preventDefault();
                navigate("/admission", "Admission");
              }}
            >
              Let&apos;s talk <span className="ac">admissions ↗</span>
            </a>
          </div>
          <div className="fgr">
            <div>
              <span className="lg">
                <span
                  className="pill"
                  style={{
                    background: "#fff",
                    borderRadius: 12,
                    padding: "6px 12px",
                    display: "inline-block",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={IMG.logo} alt="Pollocks" style={{ height: 28 }} />
                </span>
              </span>
              <p style={{ color: "var(--mut)", marginTop: 18, maxWidth: 300 }}>
                Quality CBSE education from Pre-Nursery to the Tenth Standard, in
                Visakhapatnam since 1966.
              </p>
            </div>
            <div>
              <h5>Pages</h5>
              <ul>
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(l.href, l.label);
                      }}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h5>Branches</h5>
              <ul>
                {FOOTER_BRANCHES.map((b) => (
                  <li key={b}>
                    <a
                      href="/contact"
                      onClick={(e) => {
                        e.preventDefault();
                        navigate("/contact", "Contact");
                      }}
                    >
                      {b}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h5>Contact</h5>
              <ul>
                <li>
                  <a href="tel:+919391401900">+91 93914 01900</a>
                </li>
                <li>
                  <a href="mailto:info@pollocks.in">info@pollocks.in</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="fw2" id="fw2">
            {"Pollocks".split("").map((letter, i) => (
              <span key={`${letter}-${i}`}>{letter}</span>
            ))}
          </div>
          <div className="fb">
            <span>Pollocks School © 2026. All rights reserved.</span>
            <span className="mono">Design 02 — Noir</span>
          </div>
        </div>
      </footer>

      <div className={`toast${toastOn ? " show" : ""}`} id="toast">
        ✓ <span>{toastMsg}</span>
      </div>
    </NavProvider>
  );
}
