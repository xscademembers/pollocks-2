"use client";

import {
  cloneElement,
  isValidElement,
  useEffect,
  useRef,
  type AnchorHTMLAttributes,
  type CSSProperties,
  type FormEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import { useNav } from "@/components/NavContext";

const GLYPHS = "!<>-_\\/[]{}—=+*^?#";

function countUp(el: HTMLElement) {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix || "";
  const t0 = performance.now();
  const dur = 1800;
  const step = (t: number) => {
    const p = Math.min((t - t0) / dur, 1);
    const ease = 1 - Math.pow(1 - p, 4);
    el.textContent =
      Math.round(target * ease).toLocaleString() + (p >= 1 ? suffix : "");
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function scramble(el: HTMLElement) {
  const to = el.dataset.scr || "";
  const len = to.length;
  const t0 = performance.now();
  const dur = 1100;
  const step = (t: number) => {
    const p = Math.min((t - t0) / dur, 1);
    let out = "";
    for (let i = 0; i < len; i++) {
      out +=
        i < p * len || to[i] === " "
          ? to[i]
          : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
    }
    el.textContent = out;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export function RevealObserver({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let cancel = false;
    let timer = 0;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const t = e.target as HTMLElement;
          t.classList.add("in");
          if (t.dataset.count) countUp(t);
          if (t.dataset.scr) scramble(t);
          io.unobserve(t);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -5% 0px" },
    );

    const arm = () => {
      if (cancel) return;
      root
        .querySelectorAll(".rv, .chars, .clip, .lnx, [data-count], .scr")
        .forEach((el) => {
          el.classList.remove("in");
          void (el as HTMLElement).offsetWidth;
          io.observe(el);
        });
    };

    const start = () => {
      timer = window.setTimeout(arm, 50);
    };

    if (document.body.classList.contains("ready")) start();
    else window.addEventListener("pollocks:ready", start, { once: true });

    return () => {
      cancel = true;
      window.clearTimeout(timer);
      window.removeEventListener("pollocks:ready", start);
      io.disconnect();
    };
  }, []);

  return (
    <div ref={rootRef} className="page active">
      {children}
    </div>
  );
}

function pageLabel(href: string, label?: string) {
  if (label) return label;
  if (href === "/") return "Home";
  const slug = href.replace(/^\//, "");
  return slug.replace(/^\w/, (c) => c.toUpperCase()) || "Home";
}

export function NavLink({
  href,
  className,
  children,
  label,
  style,
  ...rest
}: {
  href: string;
  className?: string;
  children: ReactNode;
  label?: string;
  style?: CSSProperties;
} & Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href" | "className" | "style" | "onClick"
>) {
  const { navigate } = useNav();
  return (
    <a
      href={href}
      className={className}
      style={style}
      {...rest}
      onClick={(e) => {
        e.preventDefault();
        navigate(href, pageLabel(href, label));
      }}
    >
      {children}
    </a>
  );
}

function useMagnet<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.3}px,${(e.clientY - r.top - r.height / 2) * 0.4}px)`;
    };
    const onLeave = () => {
      el.style.transform = "";
    };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);
  return ref;
}

export function MagLink({
  href,
  className,
  children,
  label,
  style,
  ...rest
}: {
  href: string;
  className?: string;
  children: ReactNode;
  label?: string;
  style?: CSSProperties;
} & Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href" | "className" | "style" | "onClick"
>) {
  const ref = useMagnet<HTMLAnchorElement>();
  const { navigate } = useNav();
  return (
    <a
      ref={ref}
      href={href}
      className={`mag ${className ?? ""}`.trim()}
      style={style}
      {...rest}
      onClick={(e) => {
        e.preventDefault();
        navigate(href, pageLabel(href, label));
      }}
    >
      {children}
    </a>
  );
}

export function MagButton({
  className,
  children,
  type = "button",
  style,
}: {
  className?: string;
  children: ReactNode;
  type?: "button" | "submit";
  style?: CSSProperties;
}) {
  const ref = useMagnet<HTMLButtonElement>();
  return (
    <button
      ref={ref}
      type={type}
      className={`mag ${className ?? ""}`.trim()}
      style={style}
    >
      {children}
    </button>
  );
}

function textOf(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement(node)) {
    if (node.type === "br") return " ";
    return textOf((node.props as { children?: ReactNode }).children);
  }
  return "";
}

function splitText(
  text: string,
  mode: "chars" | "words",
  counter: { i: number },
  keyPrefix: string,
): ReactNode[] {
  const out: ReactNode[] = [];
  text.split(/(\s+)/).forEach((t, idx) => {
    if (!t) return;
    if (/^\s+$/.test(t)) {
      out.push(" ");
      return;
    }
    const key = `${keyPrefix}-${idx}`;
    if (mode === "words") {
      const i = counter.i++;
      out.push(
        <span className="cw" key={key}>
          <span className="ch" style={{ "--i": i * 2 } as CSSProperties}>
            {t}
          </span>
        </span>,
      );
      return;
    }
    out.push(
      <span className="cw" key={key}>
        {[...t].map((ch, ci) => {
          const i = counter.i++;
          return (
            <span
              className="ch"
              key={ci}
              style={{ "--i": i } as CSSProperties}
            >
              {ch}
            </span>
          );
        })}
      </span>,
    );
  });
  return out;
}

function splitNode(
  node: ReactNode,
  mode: "chars" | "words",
  counter: { i: number },
  keyPrefix: string,
): ReactNode {
  if (node == null || typeof node === "boolean") return null;
  if (typeof node === "string" || typeof node === "number") {
    return splitText(String(node), mode, counter, keyPrefix);
  }
  if (Array.isArray(node)) {
    return node.map((child, idx) => (
      <span key={`${keyPrefix}-a-${idx}`} style={{ display: "contents" }}>
        {splitNode(child, mode, counter, `${keyPrefix}-${idx}`)}
      </span>
    ));
  }
  if (isValidElement(node)) {
    if (node.type === "br") return node;
    const el = node as ReactElement<{ children?: ReactNode }>;
    return cloneElement(
      el,
      undefined,
      splitNode(el.props.children, mode, counter, `${keyPrefix}-c`),
    );
  }
  return node;
}

export function Chars({
  as: Tag = "h2",
  className = "",
  children,
  base,
  split = "chars",
  style,
}: {
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  children: ReactNode;
  base?: number;
  split?: "chars" | "words";
  style?: CSSProperties;
}) {
  const counter = { i: 0 };
  const label = textOf(children).replace(/\s+/g, " ").trim();
  return (
    <Tag
      className={`chars ${className}`.trim()}
      aria-label={label}
      style={{
        ...style,
        ...(base != null
          ? ({ "--base": `${base}ms` } as CSSProperties)
          : {}),
      }}
    >
      {splitNode(children, split, counter, "c")}
    </Tag>
  );
}

export function Reveal({
  children,
  className = "",
  delay,
  as: Tag = "div",
  style,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "p" | "span" | "h2" | "h3";
  style?: CSSProperties;
}) {
  return (
    <Tag
      className={`rv ${className}`.trim()}
      style={{
        ...style,
        ...(delay != null ? ({ "--d": delay } as CSSProperties) : {}),
      }}
    >
      {children}
    </Tag>
  );
}

export function Marquee({
  children,
  reverse = false,
  as: Tag = "div",
}: {
  children: ReactNode;
  reverse?: boolean;
  as?: "div" | "section";
}) {
  return (
    <Tag className={`mq${reverse ? " rev" : ""}`}>
      <div className="mq-sk">
        <div className="mq-t">
          <span className="mq-i">{children}</span>
          <span className="mq-i" aria-hidden="true">
            {children}
          </span>
        </div>
      </div>
    </Tag>
  );
}

const STATEMENT_KEYS = new Set([
  "bright,",
  "caring,",
  "enthusiastic,",
  "confident",
  "well-balanced",
  "excellence",
  "child.",
]);

export function Statement({ text }: { text: string }) {
  const words = text.trim().split(/\s+/);
  return (
    <p className="stm" id="stm">
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className={`fw${STATEMENT_KEYS.has(w) ? " k" : ""}`}>
          {w}
        </span>
      ))}
    </p>
  );
}

export function Faq({
  items,
}: {
  items: { q: string; a: string }[];
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const buttons = [...root.querySelectorAll<HTMLButtonElement>(".fq button")];
    const onClick = (b: HTMLButtonElement) => () => {
      const f = b.parentElement;
      if (!f) return;
      const wasOpen = f.classList.contains("open");
      root.querySelectorAll(".fq").forEach((x) => x.classList.remove("open"));
      if (!wasOpen) f.classList.add("open");
    };
    const offs = buttons.map((b) => {
      const fn = onClick(b);
      b.addEventListener("click", fn);
      return () => b.removeEventListener("click", fn);
    });
    return () => offs.forEach((off) => off());
  }, [items]);

  return (
    <div ref={rootRef}>
      {items.map((item, i) => (
        <div className={`fq${i === 0 ? " open" : ""}`} key={item.q}>
          <button type="button">
            <span className="n">{String(i + 1).padStart(2, "0")}</span>
            <span>{item.q}</span>
            <span className="pl">+</span>
          </button>
          <div className="bd">
            <div>
              <p>{item.a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function DragTrack({ children }: { children: ReactNode }) {
  const dgRef = useRef<HTMLDivElement>(null);
  const tkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dg = dgRef.current;
    const tk = tkRef.current;
    if (!dg || !tk) return;
    let x = 0;
    let tx = 0;
    let down = false;
    let sx = 0;
    let sv = 0;
    let raf = 0;

    const onDown = (e: PointerEvent) => {
      down = true;
      sx = e.clientX;
      sv = tx;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      tx = sv + (e.clientX - sx);
    };
    const onUp = () => {
      down = false;
    };
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        tx -= e.deltaX;
        e.preventDefault();
      }
    };
    dg.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    dg.addEventListener("wheel", onWheel, { passive: false });

    const loop = () => {
      const min = -(tk.scrollWidth - dg.clientWidth);
      if (!down) tx = Math.max(min, Math.min(0, tx));
      x += (tx - x) * 0.12;
      tk.style.transform = `translateX(${x}px)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      dg.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      dg.removeEventListener("wheel", onWheel);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="dg" id="dg" data-cur="DRAG" ref={dgRef}>
      <div className="dg-t" id="dgT" ref={tkRef}>
        {children}
      </div>
    </div>
  );
}

export function Field({
  id,
  label,
  type = "text",
  required,
  full,
  as = "input",
  options,
}: {
  id: string;
  label: string;
  type?: string;
  required?: boolean;
  full?: boolean;
  as?: "input" | "textarea" | "select";
  options?: readonly string[];
}) {
  const floated = type === "date";
  return (
    <div className={`fd${full ? " full" : ""}`}>
      {as === "textarea" ? (
        <textarea id={id} placeholder=" " required={required} />
      ) : as === "select" ? (
        <select id={id} required={required} defaultValue="">
          <option value="" hidden />
          {options?.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          type={type}
          placeholder=" "
          required={required}
          style={type === "date" ? { colorScheme: "dark" } : undefined}
        />
      )}
      <label
        htmlFor={id}
        style={
          floated
            ? { transform: "translateY(-22px) scale(.75)" }
            : undefined
        }
      >
        {label}
      </label>
      <span className="bar" />
    </div>
  );
}

export function EnquiryForm({
  message,
  children,
}: {
  message: string;
  children: ReactNode;
}) {
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.currentTarget.reset();
    window.dispatchEvent(
      new CustomEvent("pollocks:toast", { detail: message }),
    );
  };
  return <form onSubmit={onSubmit}>{children}</form>;
}
