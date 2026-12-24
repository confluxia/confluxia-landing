import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { drawOrbit } from "./orbit.js";

function Brand() {
  return (
    <a className="brand" href="#top">
      <img src="/logo.svg" alt="" />
      Confluxia
    </a>
  );
}
// The web app, fixed when the page is built.
const appUrl = import.meta.env.VITE_APP_URL?.trim() || "https://app.confluxia.io";

function LaunchApp() {
  return (
    <a className="button" href={appUrl}>
      Launch app{" "}
      <svg viewBox="0 0 24 24">
        <use href="#arrow" />
      </svg>
    </a>
  );
}
function CommunityLinks() {
  return (
    <div className="community-links">
      <a
        href="https://discord.gg/cRpR3PTtsB"
        aria-label="Join Confluxia on Discord"
        title="Discord"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path
            fillRule="evenodd"
            d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.51l-.61 1.24a18.4 18.4 0 0 0-5.64 0l-.62-1.24a19.8 19.8 0 0 0-4.89 1.52C.58 9 .08 13.51.32 17.96a19.8 19.8 0 0 0 6 3.08l1.24-2.02a12 12 0 0 1-1.9-.92l.47-.37a14.5 14.5 0 0 0 11.74 0l.47.37a12 12 0 0 1-1.9.92l1.24 2.02a19.8 19.8 0 0 0 6-3.08c.32-5.16-.85-9.63-3.36-13.59ZM8 15.2a2 2.35 0 1 1 0-4.7 2 2.35 0 1 1 0 4.7Zm8 0a2 2.35 0 1 1 0-4.7 2 2.35 0 1 1 0 4.7Z"
          />
        </svg>
      </a>
      <a
        href="https://github.com/confluxia"
        aria-label="View Confluxia on GitHub"
        title="GitHub"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg aria-hidden="true" viewBox="0 0 16 16">
          <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.49c-2.23.48-2.7-.95-2.7-.95-.36-.92-.89-1.17-.89-1.17-.73-.49.05-.48.05-.48.8.06 1.22.83 1.22.83.72 1.22 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.35-1.02.08-2.12 0 0 .67-.22 2.2.82A7.65 7.65 0 0 1 8 3.87c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.43 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.19c0 .21.15.46.55.38A8 8 0 0 0 8 0Z" />
        </svg>
      </a>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  useEffect(() => {
    if (!open) return;
    function handleKey(event) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current.focus();
      }
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open]);
  return (
    <header>
      <div className="wrap bar">
        <Brand />
        <nav
          id="links"
          className={open ? "open" : ""}
          onClick={() => setOpen(false)}
        >
          <a href="#how">How it works</a>
          <a href="#network">Network</a>
          <a href="#roadmap">Roadmap</a>
          <a href="#faq">FAQ</a>
        </nav>
        <LaunchApp />
        <button
          aria-label="Toggle navigation"
          aria-controls="links"
          aria-expanded={open}
          ref={toggle}
          onClick={() => setOpen(!open)}
        >
          <svg viewBox="0 0 24 24">
            <path d="M2 7h20M2 16h20" />
          </svg>
        </button>
      </div>
    </header>
  );
}
function Orbit() {
  const canvas = useRef(null);
  useEffect(() => {
    drawOrbit(canvas.current);
  }, []);
  return <canvas ref={canvas} />;
}
function Hero() {
  return (
    <div className="sky">
      <section className="wrap hero">
        <div className="intro">
          <div className="tag">
            <i></i>Bittensor EVM Testnet
          </div>
          <h1>
            Private transfers
            <br />
            <span>for TAO.</span>
          </h1>
          <p>
            Confluxia uses zero-knowledge proofs to let you withdraw TAO to
            another wallet without revealing which deposit was yours.
          </p>
          <div className="actions">
            <LaunchApp />
            <a className="button ghost" href="#how">
              How it works{" "}
              <svg viewBox="0 0 24 24">
                <use href="#down" />
              </svg>
            </a>
          </div>
        </div>
        <div className="art" aria-hidden="true">
          <Orbit />
        </div>
      </section>
    </div>
  );
}
function Facts() {
  return (
    <div className="facts">
      <dl className="wrap">
        <div>
          <dt>
            <svg viewBox="0 0 24 24">
              <path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5" />
            </svg>
            Network
          </dt>
          <dd>Bittensor EVM Testnet</dd>
        </div>
        <div>
          <dt>
            <svg viewBox="0 0 24 24">
              <path d="M5 6h14M5 6l7 13 7-13" />
              <circle cx="5" cy="6" r="3" />
              <circle cx="19" cy="6" r="3" />
              <circle cx="12" cy="19" r="3" />
            </svg>
            Subnet
          </dt>
          <dd>SN727</dd>
        </div>
        <div>
          <dt>
            <svg viewBox="0 0 24 24">
              <path d="M12 2 3 6v5q0 7 9 11 9-4 9-11V6zM8 12l3 3 5-6" />
            </svg>
            Proof system
          </dt>
          <dd>Groth16</dd>
        </div>
        <div>
          <dt>
            <svg viewBox="0 0 24 24">
              <ellipse cx="12" cy="6" rx="9" ry="4" />
              <path d="M3 6v12c0 5 18 5 18 0V6M3 12c0 5 18 5 18 0" />
            </svg>
            Deposit pools
          </dt>
          <dd>4 denominations</dd>
        </div>
      </dl>
    </div>
  );
}
function HowItWorks() {
  return (
    <section className="wrap block" id="how">
      <small>How it works</small>
      <h2>From deposit to withdrawal</h2>
      <div className="columns">
        <article>
          <b>01</b>
          <h3>Choose a pool</h3>
          <p>
            Pick 1, 10, 100 or 1,000 TAO. Save your secret note before signing.
            The pool records a public commitment, while the note stays on your
            device.
          </p>
        </article>
        <article>
          <b>02</b>
          <h3>Prove ownership</h3>
          <p>
            Enter your note and the receiving address. Your browser builds a
            proof that you hold a valid deposit in the pool without identifying
            it.
          </p>
        </article>
        <article>
          <b>03</b>
          <h3>Withdraw TAO</h3>
          <p>
            Submit directly or use a relayer to pay gas. The contract verifies
            the proof, marks the note as spent and sends TAO minus applicable
            fees.
          </p>
        </article>
      </div>
    </section>
  );
}
function Network() {
  return (
    <div className="tint">
      <section className="wrap block split" id="network">
        <div>
          <small>Subnet 727</small>
          <h2>Who runs the network?</h2>
          <p>
            Confluxia is live on Bittensor EVM Testnet. The subnet currently
            rewards miners for generating transaction traffic.
          </p>
        </div>
        <div className="roles">
          <article>
            <h3>Miners</h3>
            <p>
              Miners link wallets to their Bittensor identities and generate
              traffic by depositing and withdrawing testnet TAO.
            </p>
          </article>
          <article>
            <h3>Relayers</h3>
            <p>
              Relayers submit withdrawals using their own gas in exchange for a
              fee. Confluxia plans to make this the main role of miners as
              adoption grows.
            </p>
          </article>
          <article>
            <h3>Validators</h3>
            <p>
              Validators use transaction data from the backend to calculate
              miner scores and submit weights to Bittensor each epoch.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
function Roadmap() {
  return (
    <section className="wrap block" id="roadmap">
      <small>Roadmap</small>
      <h2>From testnet to community governance</h2>
      <ol className="timeline">
        <li aria-current="step">
          <small>01 · Current</small>
          <h3>Testnet launch</h3>
          <p>
            Confluxia is live on testnet. Miners generate traffic by testing
            deposits and withdrawals with testnet TAO.
          </p>
        </li>
        <li>
          <small>02 · Next</small>
          <h3>Mainnet launch</h3>
          <p>
            Launch Confluxia on Bittensor EVM mainnet and open the pools to
            users transferring TAO.
          </p>
        </li>
        <li>
          <small>03 · Planned</small>
          <h3>Relayer mining</h3>
          <p>
            Once enough users request withdrawals, shift from traffic mining
            to rewarding miners for relaying those withdrawals.
          </p>
        </li>
        <li>
          <small>04 · Planned</small>
          <h3>Alpha governance</h3>
          <p>
            Make the subnet’s alpha token the governance token for Confluxia,
            giving holders a voice in protocol decisions.
          </p>
        </li>
      </ol>
    </section>
  );
}
function FAQ() {
  return (
    <section className="wrap block split" id="faq">
      <div>
        <small>FAQ</small>
        <h2>Common questions</h2>
      </div>
      <div>
        <details open>
          <summary>What stays private?</summary>
          <p>
            Deposits and withdrawals are public. The proof hides which deposit
            funded a withdrawal. Timing, wallet reuse and low pool activity can
            still give observers clues.
          </p>
        </details>
        <details>
          <summary>What if I lose my note?</summary>
          <p>
            You need the note to generate a withdrawal proof. The app cannot
            recover it. Keep a secure backup and never share it with anyone who
            should not be able to withdraw your TAO.
          </p>
        </details>
        <details>
          <summary>Do I need TAO for gas?</summary>
          <p>
            Deposits and direct withdrawals require gas. With a relayed
            withdrawal, the operator pays gas and receives a fee from the
            withdrawn amount. A protocol fee may also apply.
          </p>
        </details>
        <details>
          <summary>Which network should I use?</summary>
          <p>
            This version targets Bittensor EVM Testnet, chain ID 945. Use
            testnet TAO only. The older 0.1 TAO pool is closed to new deposits.
          </p>
        </details>
      </div>
    </section>
  );
}
export default function App() {
  useLayoutEffect(() => {
    // The browser may look for the fragment before React mounts the sections.
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <>
      <svg xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }}>
        <symbol id="arrow" viewBox="0 0 24 24">
          <path d="M5 19 19 5M5 5h14v14" />
        </symbol>
        <symbol id="down" viewBox="0 0 24 24">
          <path d="M12 3v18m-7-7 7 7 7-7" />
        </symbol>
      </svg>

      <Header />
      <main>
        <Hero />
        <Facts />
        <HowItWorks />
        <Network />
        <Roadmap />
        <FAQ />
      </main>
      <footer>
        <div className="wrap bar">
          <Brand />
          <CommunityLinks />
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
