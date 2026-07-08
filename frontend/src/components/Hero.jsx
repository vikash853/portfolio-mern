import { useEffect, useState } from "react";

const BIO =
  "B.Tech CS student and MERN stack developer. I build full-stack web apps with React, Node.js, Express and MongoDB, and I'm currently looking for a fresher developer role.";

export default function Hero() {
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setTyped(BIO.slice(0, i));
      if (i >= BIO.length) {
        clearInterval(interval);
        setDone(true);
      }
    }, 14);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="terminal">
          <div className="terminal-titlebar">
            <span className="r" />
            <span className="y" />
            <span className="g" />
            <span className="path">~/portfolio — zsh</span>
          </div>
          <div className="terminal-body">
            <div className="terminal-line">
              <span className="prompt">$</span>
              <span className="cmd">whoami</span>
            </div>

            <h1 className="hero-name">Vikash Shukla</h1>
            <p className="hero-role">MERN Stack Developer &middot; Fresher</p>
            <p className="hero-bio">
              {typed}
              {!done && <span className="cursor" />}
            </p>

            <div className="hero-cta">
              <a className="btn btn-primary" href="#projects">
                view projects →
              </a>
              <a className="btn btn-ghost" href="#contact">
                get in touch
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
