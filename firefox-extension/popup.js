(function () {
  const DATA = window.IVF_SSOT;
  const UTM = "utm_source=firefox_amo&utm_medium=extension&utm_campaign=ivf-budget-dist";
  const MEDS = {
    standard: { low: 3000, typical: 5000, high: 7000 },
    "cash-discount": { low: 3677, typical: 4100, high: 4900 },
    mini: { low: 1000, typical: 1750, high: 2500 }
  };
  const byKey = Object.fromEntries(DATA.components.map(c => [c.key, c]));
  const usd = n => "$" + Math.round(n).toLocaleString("en-US");
  const amort = (p, apr, mo) => {
    if (p <= 0 || mo <= 0) return 0;
    const r = apr / 100 / 12;
    const f = Math.pow(1 + r, mo);
    return Math.round((p * r * f) / (f - 1));
  };

  const stSel = document.getElementById("state");
  DATA.states.forEach(s => {
    const o = document.createElement("option");
    o.value = s.code;
    o.textContent = s.name + (s.kind === "ivf" ? " (Mandate)" : "");
    if (s.code === "CA") o.selected = true;
    stSel.appendChild(o);
  });

  function update() {
    const st = DATA.states.find(s => s.code === stSel.value) || DATA.states[0];
    const cycles = Math.max(1, Math.min(4, Number(document.getElementById("cycles").value) || 2));
    const medKey = document.getElementById("meds").value;
    const meds = MEDS[medKey] || MEDS.standard;
    const fet = document.getElementById("opt-fet").checked;
    const pgta = document.getElementById("opt-pgta").checked;
    const icsi = document.getElementById("opt-icsi").checked;
    const plan = document.getElementById("plan").value;
    const hsa = Math.max(0, Math.min(9000, Number(document.getElementById("hsa").value) || 0));
    const tax = Number(document.getElementById("tax").value) || 24;

    const items = [byKey.base, meds, byKey.anesthesia];
    if (icsi) items.push(byKey.icsi);
    if (pgta) items.push(byKey.pgt);
    if (fet) { items.push(byKey.freeze); items.push(byKey.fet); }

    const grossLow = items.reduce((a, b) => a + b.low, 0) * cycles;
    const grossTyp = items.reduce((a, b) => a + b.typical, 0) * cycles;
    const grossHigh = items.reduce((a, b) => a + b.high, 0) * cycles;

    let offLow = 0, offTyp = 0, offHigh = 0;
    if (plan === "fully-insured" && st.kind === "ivf") {
      const mLow = DATA.coverageFacts.mandateOutOfPocketLow * cycles;
      const mMid = Math.round(((DATA.coverageFacts.mandateOutOfPocketLow + DATA.coverageFacts.mandateOutOfPocketHigh) / 2) * cycles);
      const mHigh = DATA.coverageFacts.mandateOutOfPocketHigh * cycles;
      offLow = Math.max(0, grossLow - mLow);
      offTyp = Math.max(0, grossTyp - mMid);
      offHigh = Math.max(0, grossHigh - mHigh);
    } else if (plan === "self-funded") {
      const cap = DATA.coverageFacts.employerMedianCap;
      offLow = Math.min(grossLow, cap);
      offTyp = Math.min(grossTyp, cap);
      offHigh = Math.min(grossHigh, cap);
    }

    const afterLow = Math.max(0, grossLow - offLow);
    const afterTyp = Math.max(0, grossTyp - offTyp);
    const afterHigh = Math.max(0, grossHigh - offHigh);
    const applied = Math.min(afterTyp, hsa);
    const taxSave = Math.round(applied * (tax / 100));
    const oopLow = Math.max(0, afterLow - Math.min(afterLow, hsa));
    const oopTyp = Math.max(0, afterTyp - applied);
    const oopHigh = Math.max(0, afterHigh - Math.min(afterHigh, hsa));

    document.getElementById("out-range").textContent = usd(oopLow) + " to " + usd(oopHigh);
    document.getElementById("out-sub").textContent =
      "Typical: " + usd(oopTyp) + " | 60-mo est: " + usd(amort(oopTyp, 12.99, 60)) + "/mo | Tax save: " + usd(taxSave);

    const mEl = document.getElementById("out-mandate");
    mEl.className = "mandate" + (st.kind === "ivf" ? " ivf" : "");
    mEl.textContent = st.kind === "ivf"
      ? st.name + ": IVF mandate applies to qualifying fully-insured plans (71% of workers are in exempt ERISA plans)."
      : st.name + ": no state IVF mandate. Check employer benefits, grants, and 2027 HSA/FSA limits.";

    const payParam = plan === "self-funded" ? "work" : (plan === "fully-insured" ? "own" : "self");
    document.getElementById("cta-plan").href =
      "https://ivfcost.co/my-ivf-plan?place=" + encodeURIComponent(st.slug) + "&pay=" + payParam + "&stage=start&" + UTM;

    const qs = new URLSearchParams({
      state: st.slug, cycles: String(cycles), pgta: pgta ? "1" : "0", icsi: icsi ? "1" : "0",
      fet: fet ? "1" : "0", meds: medKey, plan: plan, cap: String(DATA.coverageFacts.employerMedianCap),
      hsa: String(hsa), tax: String(tax)
    });
    document.getElementById("cta-fin").href =
      "https://ivfcost.co/tools/ivf-financing-out-of-pocket-calculator?" + qs.toString() + "&" + UTM;
  }

  ["state", "cycles", "meds", "plan", "opt-fet", "opt-pgta", "opt-icsi", "hsa", "tax"].forEach(id => {
    document.getElementById(id).addEventListener("input", update);
    document.getElementById(id).addEventListener("change", update);
  });
  update();
})();
