import "./style.css";
import { setupCounter } from "./counter";

const app = document.querySelector<HTMLDivElement>("#app");
if (!app) throw new Error("Missing #app element");

app.innerHTML = `
  <article>
    <p class="meta-tag">SUPACODE VITE TS · v0.1</p>
    <h1 class="hero">Vite + TypeScript,<br/>brand-tokenized.</h1>
    <p class="lede">
      No framework. No JSX. TypeScript + DOM API + Vite HMR.
      Edit <code>src/main.ts</code> to change this page.
    </p>
    <p class="quote">
      "Aviation visibility check, sir. Pre-flight green across the board."
      <span class="quote-attr">— Edison, the SupaCode persona</span>
    </p>

    <h2 style="margin-top:2.5rem;font-size:1.75rem;">Try it</h2>
    <div class="counter-area">
      <button id="counter" type="button">Count is <span id="count">0</span></button>
    </div>
  </article>
`;

setupCounter(
  document.querySelector<HTMLButtonElement>("#counter")!,
  document.querySelector<HTMLElement>("#count")!,
);
