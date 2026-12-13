// Local interactions for the Next.js site and the portable review copy.
(function () {
  const menus = () => document.querySelectorAll(".mast details[open]");
  document.addEventListener("click", (event) =>
    menus().forEach((menu) => {
      if (!menu.contains(event.target) || event.target.closest("a"))
        menu.open = false;
    }),
  );
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape")
      menus().forEach((menu) => {
        menu.open = false;
        menu.querySelector("summary").focus();
      });
  });
  document.addEventListener("focusin", (event) =>
    menus().forEach((menu) => {
      if (!menu.contains(event.target)) menu.open = false;
    }),
  );
  function setUp() {
    const form = document.getElementById("inquiry");
    if (!form || form.dataset.ready) return;
    form.dataset.ready = "yes";
    const params = new URLSearchParams(
      location.hash.startsWith("#/")
        ? location.hash.split("?")[1] || ""
        : location.search,
    );
    const fields = form.elements;
    const service = params.get("practice");
    const selectedPractice = ["construction", "real-estate"].includes(service)
      ? "construction-real-estate"
      : service;
    const fallback = document.getElementById("fallback");
    if (params.get("request") === "call") fields.request.value = "call";
    if (
      Array.from(fields.practice.options).some(
        (o) => o.value === selectedPractice,
      )
    )
      fields.practice.value = selectedPractice;
    function refresh() {
      document.getElementById("availability").hidden =
        fields.request.value !== "call";
      fallback.hidden = true;
      fields.message.setCustomValidity(
        fields.message.value && !fields.message.value.trim()
          ? "Please describe your inquiry."
          : "",
      );
    }
    form.addEventListener("input", refresh);
    refresh();
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const isCall = fields.request.value === "call";
      const type = isCall ? "Discovery call request" : "Project inquiry";
      const practice = fields.practice.selectedOptions[0].text;
      const body = [
        type,
        "Practice: " + practice,
        "Name: " + fields.namedItem("name").value.trim(),
        "Email: " + fields.email.value.trim(),
        fields.organization.value.trim() &&
          "Organization: " + fields.organization.value.trim(),
        isCall &&
          fields.availability.value.trim() &&
          "Availability: " + fields.availability.value.trim(),
        "\n" + fields.message.value.trim(),
      ]
        .filter(Boolean)
        .join("\n");
      fallback.querySelector("textarea").value = body;
      fallback.hidden = false;
      window.location.href =
        form.action +
        "?subject=" +
        encodeURIComponent(type + " — " + practice) +
        "&body=" +
        encodeURIComponent(body);
    });
  }
  setUp();
  window.addEventListener("reviewpage", setUp);
})();
// A fictional order. Nothing in this simulation contacts an external system.
(function () {
  const records = new WeakMap();
  document.addEventListener("click", (event) => {
    const button = event.target.closest("#approach [data-wo]");
    if (!button) return;
    const root = button.closest("#sim-dispatch");
    const find = (id) => root.querySelector("#wo-" + id);
    const run = root.querySelector("#run-example");
    const panel = find("record");
    const action = button.dataset.wo;
    const state = records.get(root) || { stock: false, site: false, crew: false, approved: false, events: [], initial: panel.cloneNode(true) };
    const check = (key) => root.querySelector('[data-wo="' + key + '"]');
    const write = (id, text) => { find(id).textContent = text; };
    const reveal = (node) => {
      node.focus({ preventScroll: true });
      node.scrollIntoView({ block: "start", behavior: "instant" });
    };
    function log(text) {
      const row = document.createElement("li");
      const time = document.createElement("span");
      time.textContent = "09:" + String(10 + state.events.length * 2).padStart(2, "0");
      row.append(time, text);
      state.events.push(row);
      find("events").append(row);
    }
    const ready = () => state.stock && state.site && state.crew;
    if (action === "reset") {
      records.delete(root);
      panel.replaceWith(state.initial);
      run.setAttribute("aria-expanded", "false");
      run.firstChild.textContent = "Run sample ";
      run.focus({ preventScroll: true });
      root.scrollIntoView({ block: "start", behavior: "instant" });
      return;
    }
    if (action === "run") {
      if (records.has(root)) {
        reveal(find("heading"));
        return;
      }
      records.set(root, state);
      panel.hidden = false;
      run.setAttribute("aria-expanded", "true");
      run.firstChild.textContent = "View order ";
      log("Agent matched SF-04, checked roster AR-21 and drafted the Saturday window. Dispatch held for stock, access and crew confirmation.");
    } else {
      if (!records.has(root) || state.approved) return;
      if (action === "stock" && !state.stock) {
        state.stock = true;
        log("Stores ST-03 confirmed all four lines under reservation RS-614 for T-17.");
      } else if (action === "site" && !state.site) {
        state.site = true;
        log("SV-02 accepted AP-12 and PT-41. Security SG-06 confirmed roster AR-21 and the 6:00 am escort.");
      } else if (action === "crew" && !state.crew) {
        state.crew = true;
        log("FD-01 confirmed roster AR-21, service tools, on-site support and BE-05 inspection coverage.");
      } else if (action === "approve" && ready()) {
        state.approved = true;
        log("SV-02 approved the Feb 20 service window and released the crew packet.");
        log("Agent scheduled T-17 and T-22 with site support and marked the occupant notice sent in the simulation.");
      } else return;
    }
    const done = state.approved;
    const clear = ready();
    const gates = ["stock", "site", "crew"];
    const pending = gates.filter((key) => !state[key]);
    const missing = pending.length;
    const hint = done
      ? "SV-02 approved the schedule. The crew packet and notice were released in this simulation only."
      : clear ? "All checks passed. Review the notice and approve the dispatch below."
      : "Pending review · " + pending.map(key => ({
          stock: "parts reservation", site: "escort and barricades", crew: "crew and equipment"
        })[key]).join(", ") + ".";
    panel.dataset.stage = done ? "done" : clear ? "ready" : "held";
    write("stage", done ? "Dispatched · Demo" : clear ? "Awaiting approval" : "Dispatch blocked");
    write("window", (done ? "Scheduled" : "Proposed") + " · Sat, Feb 20, 2027");
    write("hint", hint);
    write("stock", state.stock ? "RS-614 · All four lines reserved by ST-03." : "Hold · Stock is available but unallocated.");
    write("site", state.site ? "SV-02 approved AP-12. SG-06 confirmed escort." : "Hold · Escort and site plan await review.");
    write("crew", state.crew ? "FD-01 confirmed AR-21, tools and inspection coverage." : "Hold · Verify assignments, tools and inspection coverage.");
    for (const key of gates) {
      find(key).classList.toggle("wo-pass", state[key]);
      const control = check(key);
      control.disabled = state[key];
      control.textContent = key === "crew" ? (state.crew ? "✓ Crew confirmed" : "Confirm crew & equipment") : key === "stock"
        ? state.stock ? "✓ Kit reserved" : "Reserve full kit"
        : state.site ? "✓ Site plan verified" : "Verify escort & plan";
    }
    write("delivery", done ? "Sent · Demo only" : "Queued · Held");
    write("outcome", done ? "Scheduled & dispatched · Notice sent in demo"
      : clear ? "Ready for supervisor approval"
      : "Approval locked · " + missing + (missing === 1 ? " hold" : " holds"));
    write("caption", done
      ? "SV-02 approved on Feb 17, 2027. T-17 and T-22 are scheduled for Feb 20, 6:00–8:30 am PST. No real dispatch or notice occurred."
      : clear ? "As SV-02, approve the proposed window to simulate dispatch and send the demo notice."
      : "No crew dispatched. Notices stay queued until supervisor approval.");
    find("approve").disabled = done || !clear;
    find("approve").hidden = done;
    find("again").hidden = !done;
    if (action === "run") reveal(find("heading"));
    else if (done) reveal(find("outcome"));
    else {
      const next = clear ? find("approve") : check(pending[0]);
      if (pending[0] === "crew") {
        const brief = root.querySelector(".wo-brief");
        brief.open = true;
        reveal(brief.querySelector("summary"));
        return;
      }
      // Move to the remaining prerequisite, then review the queued notice.
      next.focus({ preventScroll: true });
      if (clear) {
        root.querySelector(".wo-notice").scrollIntoView({ block: "start", behavior: "instant" });
      } else {
        next.closest("section").scrollIntoView({ block: "nearest", behavior: "instant" });
      }
    }
  });
})();

// Independent local cases. Switching views preserves each case until its reset.
(function () {
  const states = new WeakMap();
  const receipts = {
    partial: { id: "GR-793", qty: 12, signed: true },
    unsigned: { id: "GR-794", qty: 24, signed: false },
    complete: { id: "GR-795", qty: 24, signed: true },
  };
  const reports = {
    failed: { id: "QA-88", lot: "L-207", grade: "C", units: 240, signed: true },
    other: { id: "QA-89", lot: "L-211", grade: "A", units: 90, signed: true },
    pass: { id: "QA-90", lot: "L-207", grade: "A", units: 240, signed: true },
  };
  function update(root, action) {
    const ap = root.dataset.case === "ap";
    const one = (selector) => root.querySelector(selector);
    const input = one("select");
    const output = one("[data-output=status]");
    const reason = one("[data-output=reason]");
    const verdict = one(".ent-verdict");
    const run = one("[data-action=run]");
    const check = one("[data-action=check]");
    const approve = one("[data-action=approve]");
    const results = one(".ent-result");
    const history = one("ol");
    const active = states.get(root);
    const log = (message) => {
      const item = document.createElement("li");
      const step = document.createElement("span");
      step.textContent = String(history.children.length + 1).padStart(2, "0");
      item.append(step, message);
      history.append(item);
    };
    const reveal = (target, area) => {
      target.focus({ preventScroll: true });
      area.scrollIntoView({ block: "start", behavior: "instant" });
    };
    if (action === "reset" && active) {
      const initial = active.initial;
      states.delete(root);
      root.replaceWith(initial);
      reveal(initial.querySelector("[data-action=run]"), initial);
      return;
    }
    if (action === "run" && !active) {
      states.set(root, { initial: root.cloneNode(true), verified: null, complete: false });
      run.hidden = true;
      one("[data-action=reset]").hidden = false;
      results.hidden = false;
      output.textContent = ap ? "Invoice held · 24 units unmatched" : "240 units held · 2 orders paused";
      reason.textContent = ap
        ? "AP-81 routes to receiving for proof of delivery and to accounts payable for review. The $9,000 invoice stays on hold."
        : "The agent flags all of L-207, including 60 unallocated units. SO-67 draws from a different lot and stays open.";
      verdict.textContent = ap ? "Waiting for verified receipt evidence." : "Waiting for a passing report on L-207.";
      log(ap ? "Matched INV-816 to PO-4821 line 3 and GR-792. Missing 24 units at $75 each." : "Matched INSP-418 to all 240 units in L-207 and traced allocations.");
      log(ap ? "AP-3 blocked approval. Routed AP-81 to receiving and AP." : "Held L-207, SO-41 and SO-52. Simulated alerts to QA, warehouse and planning.");
      reveal(output, results);
      return;
    }
    if (!active || active.complete) return;
    if (action === "change" || action === "check") {
      active.verified = null;
      let message = "Selection changed. Check this record to continue. The hold remains.";
      if (action === "check") {
        if (ap) {
          const doc = receipts[input.value];
          if (!doc) return;
          const total = 96 + (doc.signed ? doc.qty : 0);
          const missing = 120 - total;
          if (!missing && doc.signed) active.verified = doc.id;
          message = doc.id + (doc.signed ? " verified" : " unsigned and excluded") + " · " + total + " of 120 units confirmed. " +
            (missing ? missing + " units ($" + (missing * 75).toLocaleString("en-US") + ") still unmatched." : "Line 3 matches. AP review required.");
        } else {
          const doc = reports[input.value];
          if (!doc) return;
          const same = doc.lot === "L-207" && doc.units === 240;
          if (same && doc.signed && ["A", "B"].includes(doc.grade)) active.verified = doc.id;
          message = doc.id + " · " + doc.lot + ", " + doc.units + " units, grade " + doc.grade + ". " +
            (!same ? "Wrong lot. Hold remains." : active.verified ? "Signed pass. QA lead must review." : "Below grade B. Hold remains.");
        }
        log(message);
      }
      root.dataset.progress = active.verified ? "verified" : "held";
      if (ap) {
        reason.textContent = active.verified
          ? "Receiving verified the other 24 units under GR-795. Return INV-816 to the AP reviewer for a decision."
          : "Receiving must confirm the full balance before INV-816 can return to AP. The $9,000 invoice stays on hold.";
      }
      output.textContent = ap
        ? active.verified ? "Matched · AP review required" : "Invoice held · Receipt exception"
        : active.verified ? "Passed · QA approval required" : "240 units held · 2 orders paused";
      check.hidden = !!active.verified;
      approve.hidden = !active.verified;
      verdict.textContent = message;
      if (active.verified) approve.focus({ preventScroll: true });
      if (action === "check") verdict.scrollIntoView({block:"nearest", behavior:"instant"});
    } else if (action === "approve" && active.verified &&
        (ap ? receipts : reports)[input.value]?.id === active.verified) {
      active.complete = true;
      root.dataset.progress = "review";
      approve.hidden = true;
      input.disabled = true;
      output.textContent = ap ? "Back with AP · No payment authorized" : "QA approved the proposal · Stock held";
      reason.textContent = ap
        ? "GR-792 and GR-795 account for all 120 units. The invoice can resume the approval workflow. AP retains the payment decision."
        : "The QA lead accepted QA-90. The warehouse must verify and release L-207 separately. Both affected orders remain paused.";
      verdict.textContent = ap ? "Handed to AP in this simulation only." : "Proposal forwarded to warehouse review in this simulation only.";
      log(ap ? "Returned INV-816 to the AP reviewer. No funds moved." : "QA lead approved proposal QA-74. No stock released or orders shipped.");
      reveal(output, results);
    }
  }
  document.addEventListener("click", (event) => {
    const tab = event.target.closest("#approach [data-scenario]");
    if (tab) {
      const root = tab.closest("#approach");
      root.querySelectorAll("[data-scenario]").forEach((choice) => {
        choice.setAttribute("aria-pressed", String(choice === tab));
        root.querySelector("#" + choice.getAttribute("aria-controls")).hidden = choice !== tab;
      });
      return;
    }
    const button = event.target.closest(".ent [data-action]");
    if (button) update(button.closest(".ent"), button.dataset.action);
  });
  document.addEventListener("change", (event) => {
    if (event.target.matches(".ent select")) update(event.target.closest(".ent"), "change");
  });
})();

