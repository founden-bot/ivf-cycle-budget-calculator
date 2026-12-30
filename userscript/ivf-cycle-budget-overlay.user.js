// ==UserScript==
// @name         IVF Full-Cycle Budget & Hidden-Fee Calculator (by IVFcost.co)
// @namespace    https://ivfcost.co/
// @version      1.0.0
// @description  Adds a private, browser-local full-cycle IVF budget drawer beside US fertility clinic pricing pages so you can add excluded medications, anesthesia, ICSI, PGT-A, freezing, and frozen transfer fees, check 2027 HSA/FSA offsets, and compare posted clinic prices on IVFcost.co. Zero tracking, zero data sent.
// @author       IVFcost.co (O-mega Enterprise, Inc.)
// @license      MIT
// @homepageURL  https://founden-bot.github.io/ivf-cycle-budget-calculator/
// @supportURL   https://ivfcost.co/my-ivf-plan?utm_source=greasyfork&utm_medium=userscript&utm_campaign=ivf-budget-dist
// @match        *://*.cnyfertility.com/*
// @match        *://*.shadygrovefertility.com/*
// @match        *://*.ccrmivf.com/*
// @match        *://*.rmanetwork.com/*
// @match        *://*.rmaofny.com/*
// @match        *://*.kindbody.com/*
// @match        *://*.pinnaclefertility.com/*
// @match        *://*.extendfertility.com/*
// @match        *://*.springfertility.com/*
// @match        *://*.aspirefertility.com/*
// @match        *://*.bostonivf.com/*
// @match        *://*.ivyfertility.com/*
// @match        *://*.sdfertility.com/*
// @match        *://*.fcionline.com/*
// @match        *://*.fertilityiq.com/*
// @match        *://*.progyny.com/*
// @match        *://*.get-carrot.com/*
// @grant        none
// ==/UserScript==

(function () {
  "use strict";

  if (window.top !== window.self) return;
  if (document.getElementById("ivfcost-budget-root")) return;

  const UTM = "utm_source=greasyfork&utm_medium=userscript&utm_campaign=ivf-budget-dist";

  // Cited US typical add-on ranges from IVFcost.co (verified 2026-10-29; 2027 IRS HSA/FSA limits)
  const ITEMS = [
    { key: "meds", label: "Stimulation medications", low: 3000, typ: 5000, high: 7000, on: true },
    { key: "anesthesia", label: "Anesthesia / sedation", low: 300, typ: 400, high: 500, on: true },
    { key: "icsi", label: "ICSI (sperm injection)", low: 1000, typ: 1750, high: 2500, on: false },
    { key: "pgta", label: "PGT-A genetic testing", low: 3000, typ: 4500, high: 6000, on: true },
    { key: "freeze", label: "Embryo freezing", low: 1000, typ: 1500, high: 2000, on: true },
    { key: "fet", label: "Frozen embryo transfer (FET)", low: 4000, typ: 5000, high: 6900, on: true }
  ];

  const usd = (n) => "$" + Math.round(n).toLocaleString("en-US");
  const amort = (p, apr, mo) => {
    if (p <= 0 || mo <= 0) return 0;
    const r = apr / 100 / 12;
    const f = Math.pow(1 + r, mo);
    return Math.round((p * r * f) / (f - 1));
  };

  // Create isolated Shadow DOM host so clinic site CSS never breaks layout
  const host = document.createElement("div");
  host.id = "ivfcost-budget-root";
  host.style.position = "fixed";
  host.style.bottom = "18px";
  host.style.right = "18px";
  host.style.zIndex = "2147483640";
  document.body.appendChild(host);

  const shadow = host.attachShadow({ mode: "open" });

  const style = document.createElement("style");
  style.textContent = `
    * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, 'Inter', sans-serif; }
    .pill {
      display: inline-flex; align-items: center; gap: 8px;
      background: #C0304C; color: #FFFFFF; border: 0; border-radius: 999px;
      padding: 10px 15px; font-size: 13px; font-weight: 600; cursor: pointer;
      box-shadow: 0 4px 16px rgba(28, 25, 23, 0.22);
    }
    .pill:hover { background: #A1253E; }
    .panel {
      width: 356px; max-width: calc(100vw - 24px); max-height: calc(100vh - 36px); overflow-y: auto;
      background: #FFFFFF; color: #1C1917; border: 1px solid #E7DFDF; border-radius: 14px;
      box-shadow: 0 12px 36px rgba(28, 25, 23, 0.24); padding: 15px; display: none;
    }
    .panel.open { display: block; }
    .head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
    .title { font-size: 14px; font-weight: 700; color: #1C1917; }
    .close { border: 1px solid #E7DFDF; background: #F9F6F6; color: #57534E; border-radius: 6px; padding: 3px 8px; font-size: 12px; cursor: pointer; }
    .privacy { font-size: 11px; color: #166534; background: #DCFCE7; padding: 4px 8px; border-radius: 6px; margin-bottom: 10px; }
    .row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 10px; }
    label { display: block; font-size: 11.5px; font-weight: 600; margin-bottom: 3px; color: #1C1917; }
    input[type="number"], select {
      width: 100%; padding: 6px 8px; border: 1px solid #E7DFDF; border-radius: 7px;
      font-size: 12.5px; background: #FFFFFF; color: #1C1917;
    }
    .checks { display: grid; gap: 5px; margin-bottom: 10px; }
    .chk { display: flex; align-items: center; justify-content: space-between; gap: 6px; font-size: 12px; cursor: pointer; }
    .chk-l { display: flex; align-items: center; gap: 6px; }
    .chk input { accent-color: #C0304C; margin: 0; }
    .mono { font-family: ui-monospace, SFMono-Regular, monospace; font-variant-numeric: tabular-nums; }
    .out { background: #FBF1F3; border: 1px solid rgba(192,48,76,0.22); border-radius: 10px; padding: 10px; margin-bottom: 10px; }
    .out-k { font-size: 10.5px; text-transform: uppercase; letter-spacing: 0.05em; color: #57534E; font-weight: 600; }
    .out-v { font-size: 18px; font-weight: 700; color: #1C1917; margin: 2px 0; }
    .out-s { font-size: 11.5px; color: #57534E; }
    .ctas { display: grid; gap: 6px; }
    .btn-p, .btn-s { display: block; text-align: center; text-decoration: none; padding: 8px 10px; border-radius: 8px; font-weight: 600; font-size: 12px; }
    .btn-p { background: #C0304C; color: #FFFFFF; }
    .btn-s { background: #FFFFFF; color: #1C1917; border: 1px solid #E7DFDF; }
    .foot { margin-top: 8px; font-size: 10.5px; color: #57534E; }
  `;
  shadow.appendChild(style);

  const pill = document.createElement("button");
  pill.type = "button";
  pill.className = "pill";
  pill.textContent = "IVF full-cycle budget";
  shadow.appendChild(pill);

  const panel = document.createElement("div");
  panel.className = "panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "IVF Full-Cycle Budget Calculator");
  panel.innerHTML = `
    <div class="head">
      <span class="title">2027 IVF Full-Cycle Budget</span>
      <button type="button" class="close" id="ivf-close">Close</button>
    </div>
    <div class="privacy">100% browser-local: zero data leaves this page.</div>
    <div class="row2">
      <div>
        <label for="ivf-base">Clinic headline quote ($)</label>
        <input type="number" id="ivf-base" min="0" step="250" value="11500">
      </div>
      <div>
        <label for="ivf-cycles">Cycles planned</label>
        <select id="ivf-cycles">
          <option value="1">1 cycle</option>
          <option value="2" selected>2 cycles (near US avg)</option>
          <option value="3">3 cycles</option>
        </select>
      </div>
    </div>
    <label style="margin-bottom:5px;">Check items NOT included in this clinic's quote:</label>
    <div class="checks" id="ivf-checks"></div>
    <div class="row2">
      <div>
        <label for="ivf-hsa">2027 HSA / FSA ($)</label>
        <input type="number" id="ivf-hsa" min="0" max="9000" step="500" value="3500">
      </div>
      <div>
        <label for="ivf-ins">Insurance / cap ($)</label>
        <input type="number" id="ivf-ins" min="0" max="100000" step="1000" value="0">
      </div>
    </div>
    <div class="out">
      <div class="out-k">Estimated true out-of-pocket total</div>
      <div class="out-v mono" id="ivf-total">$0</div>
      <div class="out-s" id="ivf-sub"></div>
    </div>
    <div class="ctas">
      <a class="btn-p" id="ivf-plan-link" target="_blank" rel="noopener" href="https://ivfcost.co/my-ivf-plan?${UTM}">See posted clinic prices &amp; open grants on IVFcost.co</a>
      <a class="btn-s" id="ivf-fin-link" target="_blank" rel="noopener" href="https://ivfcost.co/tools/ivf-financing-out-of-pocket-calculator?${UTM}">Open full 51-state financing &amp; mandate calculator</a>
      <a class="btn-s" target="_blank" rel="noopener" href="https://ivfcost.co/ivf-quote-check?${UTM}">Check a written clinic quote line by line</a>
    </div>
    <div class="foot">National US ranges cited by IVFcost.co. Educational estimate only, not medical or financial advice.</div>
  `;
  shadow.appendChild(panel);

  const checksWrap = panel.querySelector("#ivf-checks");
  ITEMS.forEach((it) => {
    const lbl = document.createElement("label");
    lbl.className = "chk";
    lbl.innerHTML = `<span class="chk-l"><input type="checkbox" data-key="${it.key}" ${it.on ? "checked" : ""}> ${it.label}</span><span class="mono" style="color:#57534E;">+${usd(it.typ)}</span>`;
    checksWrap.appendChild(lbl);
  });

  function update() {
    const base = Math.max(0, Number(panel.querySelector("#ivf-base").value) || 0);
    const cycles = Math.max(1, Math.min(3, Number(panel.querySelector("#ivf-cycles").value) || 2));
    const hsa = Math.max(0, Math.min(9000, Number(panel.querySelector("#ivf-hsa").value) || 0));
    const ins = Math.max(0, Number(panel.querySelector("#ivf-ins").value) || 0);

    let addLow = 0, addTyp = 0, addHigh = 0;
    const stateMap = {};
    checksWrap.querySelectorAll("input[type='checkbox']").forEach((cb) => {
      const it = ITEMS.find((x) => x.key === cb.dataset.key);
      stateMap[cb.dataset.key] = cb.checked;
      if (cb.checked && it) {
        addLow += it.low;
        addTyp += it.typ;
        addHigh += it.high;
      }
    });

    const perLow = base + addLow;
    const perTyp = base + addTyp;
    const perHigh = base + addHigh;

    const netLow = Math.max(0, perLow * cycles - ins - hsa);
    const netTyp = Math.max(0, perTyp * cycles - ins - hsa);
    const netHigh = Math.max(0, perHigh * cycles - ins - hsa);

    panel.querySelector("#ivf-total").textContent = usd(netLow) + " to " + usd(netHigh);
    panel.querySelector("#ivf-sub").textContent =
      "Typical: " + usd(netTyp) + " (" + usd(perTyp) + "/cycle gross) | 60-mo est: " + usd(amort(netTyp, 12.99, 60)) + "/mo";

    const qs = new URLSearchParams({
      cycles: String(cycles),
      pgta: stateMap.pgta ? "1" : "0",
      icsi: stateMap.icsi ? "1" : "0",
      fet: (stateMap.freeze || stateMap.fet) ? "1" : "0",
      hsa: String(hsa),
      plan: ins > 0 ? "self-funded" : "none",
      cap: String(ins > 0 ? ins : 25000)
    });
    panel.querySelector("#ivf-fin-link").href =
      "https://ivfcost.co/tools/ivf-financing-out-of-pocket-calculator?" + qs.toString() + "&" + UTM;
  }

  pill.addEventListener("click", () => {
    pill.style.display = "none";
    panel.classList.add("open");
    update();
  });
  panel.querySelector("#ivf-close").addEventListener("click", () => {
    panel.classList.remove("open");
    pill.style.display = "inline-flex";
  });
  panel.addEventListener("input", update);
  panel.addEventListener("change", update);
  update();
})();
