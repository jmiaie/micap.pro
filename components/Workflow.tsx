import { Arrow } from "./Frame";

function FanDrawing() {
  return (
    <svg className="wo-drawing" viewBox="0 0 180 166" fill="none" stroke="currentColor" aria-hidden="true">
      <path opacity=".35" strokeDasharray="3 4" d="M0 83h180M90 0v166M14 7l152 152M14 159 166 7" />
      <rect x="23" y="16" width="134" height="134" rx="6" />
      <circle cx="90" cy="83" r="61" />
      <circle cx="90" cy="83" r="54" opacity=".5" strokeDasharray="1 4" strokeWidth="3"/>
      {[0, 60, 120, 180, 240, 300].map(angle => (
        <path key={angle} transform={"rotate(" + angle + " 90 83)"} d="M85 69Q67 54 77 40Q89 27 109 40Q98 43 94 69Z" fill="currentColor" fillOpacity=".13" />
      ))}
      <circle cx="90" cy="83" r="14" />
      <circle cx="90" cy="83" r="6" />
      <path d="M25 9h130m-130-4v8m130-8v8M16 16v134m-4-134h8m-8 134h8" opacity=".7"/>
    </svg>
  );
}

function Reset({children}: {children: string}) {
  return <button className="wo-reset" type="button" data-wo="reset">{children}</button>;
}

function Dispatch() {
  return (
    <section id="sim-dispatch" aria-label="Field dispatch" hidden>
        <div className="wo-intro">
          <div>
            <p className="label">Facilities / Work order</p>
            <h3>Can the crew finish in one visit?</h3>
            <p>Catch missing parts, unconfirmed access and gaps in crew coverage before anyone makes the trip. Review the packet as the site supervisor.</p>
  
          </div>
          <div className="wo-inbox">
            <div className="wo-blueprint">
              <FanDrawing />
              <span>SF-04</span>
            </div>
            <div>
              <div className="wo-kicker">Incoming request · Building operations</div>
              <blockquote>“Please replace the west wing supply fan belts at Harbor Court this Saturday before the offices open at nine. Let the tenants know when airflow will be back.”</blockquote>
              <button type="button" id="run-example" className="btn" data-wo="run" aria-expanded="false" aria-controls="wo-record">Run sample <Arrow direction="down" /></button>
            </div>
          </div>
        </div>
        <p className="wo-note">Simulated intake · Wednesday, Feb 17, 2027 · All times local to San Diego (PST).</p>
        <div id="wo-record" hidden>
          <div className="wo-mast">
            <div>
              <div className="wo-kicker">Fictional dispatch packet · WO-270217-08</div>
              <h3 tabIndex={-1} id="wo-heading">Supply fan belt replacement</h3>
            </div>
            <div className="wo-actions">
              <span className="wo-badge" id="wo-stage">Dispatch blocked</span>
              <Reset>Reset</Reset>
            </div>
          </div>
          <div className="wo-strip">
            <div><strong>Harbor Court · HC-02</strong>480 Example Quay, San Diego, CA<br />Building B · Level 4 · West mechanical room B‑412</div>
            <div><strong>Asset SF-04 · Location HC-B04-412</strong>West supply fan · Tag VQ-418<br />Zones W3 and W4 · Suites 301–306 and 401–406</div>
            <div><strong id="wo-window">Proposed · Sat, Feb 20, 2027</strong>Service 6:00–8:30 am PST (San Diego)<br />Reduced airflow 6:30–8:00 am · Handover by 8:30 am</div>
          </div>
          <div className="wo-body">
            <div className="wo-summary">
              <div className="wo-kicker">Dispatch review · Demo site supervisor SV-02</div>
              <p id="wo-hint" role="status" aria-atomic="true">Three holds. Reserve the kit, verify the site plan and confirm the crew.</p>
            </div>
            <div className="wo-grid">
              <section className="wo-panel">
                <h4>Parts &amp; pickup</h4>
                <p>Stores ST-03 matched asset tag VQ-418 to parts list PL-04 rev C and the fan’s approved parts register. All items are in stock.</p>
                <ul className="wo-bom">
                  <li><span>BT-42M</span><span>Matched belt pairs</span><b>2 sets</b></li>
                  <li><span>CL-18</span><span>Cleaning wipes</span><b>1 pack</b></li>
                  <li><span>TG-07</span><span>Service labels</span><b>2 each</b></li>
                  <li><span>WB-06</span><span>Waste sacks</span><b>2 each</b></li>
                </ul>
                <p>One belt pair for the job, one spare. ST-03 has staged the complete kit at B1 stores, cage C, bin 14. Lead T-17 collects it at 6:10 am against the order ID.</p>
                <p className="wo-proof" id="wo-stock">Hold · Stock is available but unallocated.</p>
                <button type="button" data-wo="stock" className="wo-check" aria-describedby="wo-stock">Reserve full kit</button>
              </section>
              <section className="wo-panel">
                <h4>Access &amp; site controls</h4>
                <p>Security SG-06 checks crew badges against roster AR-21 at the east service gate, dock 2, at 6:00 am. Escort via B1 stores and service lift S2 to B-412. Only cleared personnel may enter.</p>
                <p>Plan AP-12 limits access to the fan bay. Marked barricades belong inside B-412 at the bay’s yellow boundary. Keep the door, west corridor and fire exits clear.</p>
                <p>SV-02 reviews the plan with SG-06 and must verify placement and clear egress on site before work. Site permit PT-41 and approved procedure FM-27 govern the job.</p>
                <p className="wo-proof" id="wo-site">Hold · Escort and site plan await review.</p>
                <button type="button" data-wo="site" className="wo-check" aria-describedby="wo-site">Verify escort &amp; plan</button>
              </section>
            </div>
            <details className="wo-brief">
              <summary>Crew review · Labor, tools &amp; sign-off</summary>
              <div className="wo-grid">
                <section>
                  <h4>Roster AR-21 · 6:00–8:30 am PST</h4>
                  <p>Each role is available for the full Saturday window. FD-01 must confirm coverage and equipment before dispatch. Facilities desk FD-01 coordinates changes via the building duty channel 4. Use the role IDs below for the crew radio directory.</p>
                  <p><b>Mechanical crew</b> · Lead T-17 owns pickup and the belt replacement under FM-27. Technician T-22 assists, handles waste and brings cart CT-4, tool case TK-8 (hand tools, belt gauge and alignment meter) and site-required PPE for both. Floor-level access via S2 is confirmed. No lift platform is planned.</p>
                  <p><b>Site support</b> · ST-03 releases the kit. SG-06 escorts the crew. SV-02 supplies the marked barriers, checks permits and verifies work-zone controls. Building engineer BE-05 manages the outage, brings calibrated meter MT-09 and inspects restoration.</p>
                </section>
                <section>
                  <h4>Scope &amp; acceptance</h4>
                  <p>Inspection IN-32 confirms belt wear only. Replace one matched pair on SF-04. No other repairs are authorized. Facilities has cleared the outage and the 9:00 am opening constraint.</p>
                  <p><b>Return to service</b> · BE-05 records W3 and W4 within 5% of the site’s reference airflow in log BL-04 and no active fan alarms for 15 minutes by 8:00 am. SV-02 confirms the area is clear and signs the order with BE-05 by 8:30 am. T-17 logs parts used and returns unused stock.</p>
                  <p><b>Stop and escalate</b> · For any mismatch in tags, parts, crew, access, permits or conditions, pause and contact SV-02. Failed checks or a threatened 8:00 am restoration go to BE-05 and FD-01 for review, tenant updates and rescheduling if needed. No automatic restart or closeout.</p>
                </section>
              </div>
              <div className="wo-crew">
                <span className="wo-proof" id="wo-crew">Hold · Verify assignments, tools and inspection coverage.</span>
                <button type="button" data-wo="crew" className="wo-check" aria-describedby="wo-crew">Confirm crew &amp; equipment</button>
              </div>
            </details>
            <section className="wo-notice">
              <div>
                <h4>Occupant notice</h4>
                <span className="wo-badge" id="wo-delivery">Queued · Held</span>
              </div>
              <div>
                <p><b>To</b> · West wing occupants and tenant leads in suites 301–306 and 401–406<br /><b>Copy</b> · Facilities desk FD-01, security SG-06 and building engineer BE-05</p>
                <blockquote>“On Saturday, Feb 20, 2027, fan maintenance runs from 6:00 to 8:30 am PST. Expect reduced airflow on floors 3 and 4 west from 6:30 am to 8:00 am, when we expect normal service to resume. Please avoid mechanical room B-412 and use the main lobby. Contact the facilities desk via the building directory for assistance or updates.”</blockquote>
              </div>
            </section>
            <div className="wo-decision">
              <div>
                <div className="wo-kicker">Fictional simulation · WO-270217-08</div>
                <h4 id="wo-outcome" tabIndex={-1}>Approval locked · 3 holds</h4>
                <p id="wo-caption">No crew dispatched. Notices stay queued until supervisor approval.</p>
              </div>
              <button id="wo-approve" type="button" className="btn" data-wo="approve" disabled>Approve &amp; dispatch <Arrow /></button>
              <button className="btn light" type="button" data-wo="reset" id="wo-again" hidden>Reset sample</button>
            </div>
            <div className="wo-log">
              <div>
                <h4>Order history</h4>
                <p>WO-270217-08 · Feb 17, 2027<br />Simulated local time · PST</p>
              </div>
              <ol id="wo-events"></ol>
            </div>
            <p className="wo-note">Illustrative planning only. Actual work requires site-specific authorization and qualified review. This simulation cannot grant access, send notices or authorize work.</p>
          </div>
        </div>
    </section>
  );
}
const cases = [
  ["ap", "Supplier payment"],
  ["qa", "Quality hold"],
  ["dispatch", "Field dispatch"],
];

function EnterpriseCase({ ap }: { ap: boolean }) {
  const key = ap ? "ap" : "qa";
  const records = ap ? [
    ["Purchasing", "PO-4821", "120 units", "Line 3 · HX-40 at $75 each", 100],
    ["Receiving", "GR-792", "96 units", "Dock B · 24 unconfirmed", 80],
    ["Accounts payable", "INV-816", "120 units", "$9,000 billed against PO-4821", 100],
  ] : [
    ["Quality system", "INSP-418", "Failed", "Lot L-207 · Finish grade C, grade B or better required", 100],
    ["Warehouse", "L-207", "240 units", "Bin D04 · 180 allocated, 60 unassigned", 75],
    ["Order system", "SKU H-81", "3 open orders", "Two draw from L-207. One uses lot L-211.", 67],
  ];
  return (
    <section id={"sim-" + key} className="ent" hidden={!ap} aria-labelledby={key + "-title"} data-case={key}>
      <div className="ent-banner">
        <div>
          <div className="wo-kicker">{ap ? "Finance / Three-way match" : "Manufacturing / Lot trace"}</div>
          <h3 id={key + "-title"}>{ap ? "120 billed. Only 96 received." : "One failed lot. Which orders stop?"}</h3>
          <p>{ap ? "The $9,000 invoice matches the purchase order. Receiving can’t account for $1,800 of it." : "Trace the failed lot across three orders. Pause only the shipments that depend on the failed lot."}</p>
        </div>
        <button type="button" className="btn light" data-action="run">{ap ? "Run match" : "Trace orders"} <Arrow /></button>
        <button type="button" className="wo-reset" data-action="reset" hidden>Reset sample</button>
      </div>
      <div className="ent-sources">
        {records.map(([source, id, value, note, width], index) => (
          <div key={id} className={(ap ? index === 1 : index === 0) ? "ent-alert" : ""}>
            <div className="ent-key"><span>{source}</span><b>{id}</b></div>
            <strong data-value={index}>{value}</strong>
            {ap && <div className="ent-bar" aria-hidden="true"><i style={{width: width + "%"}} /></div>}
            <p data-note={index}>{note}</p>
          </div>
        ))}
      </div>
      <div className="ent-result" hidden>
        <div className="ent-context">
          <div className="wo-kicker">Fictional simulation · {ap ? "Exception AP-81" : "Containment QA-74"}</div>
          <h4 tabIndex={-1} data-output="status"></h4>
          <p data-output="reason"></p>
          {ap ? (
            <p><b>Policy AP-3</b> · Every invoiced unit needs a signed receipt against the same PO line. Receiving owns the discrepancy. Only the AP reviewer can resume approval. This demo cannot authorize payment.</p>
          ) : (
            <div>
              <ul className="ent-orders">
                {[["SO-41","L-207","110"],["SO-52","L-207","70"],["SO-67","L-211","90"]].map(([id,lot,count],i) => (
                  <li key={id}><b>{id}</b><span>{lot} · {count} units</span><strong data-order={i}>{i === 2 ? "Unaffected" : "On hold"}</strong></li>
                ))}
              </ul>
              <p><b>Routing</b> · QA lead, warehouse and order planning receive a simulated alert. Only the QA lead can approve a release proposal. Warehouse retains final control.</p>
            </div>
          )}
        </div>
        <div className="ent-branch">
          <label htmlFor={key + "-input"}>{ap ? "Try a receiving update" : "Try a QA reinspection"}</label>
          <select id={key + "-input"} autoComplete="off">
            {ap ? <>
              <option value="partial">GR-793 · 12 verified</option>
              <option value="unsigned">GR-794 · 24 unsigned</option>
              <option value="complete">GR-795 · 24 verified</option>
            </> : <>
              <option value="failed">QA-88 · Still grade C</option>
              <option value="other">QA-89 · Grade A, other lot</option>
              <option value="pass">QA-90 · Grade A, same lot</option>
            </>}
          </select>
          <p>{ap ? "Each alternative replaces the last test against the original 96 units. Try a signed receipt for the balance." : "Compare independent inspection reports. A pass must cover the entire held lot and carry a QA signature."}</p>
          <button type="button" className="btn" data-action="check">{ap ? "Verify receipt" : "Check report"} <Arrow /></button>
          <button type="button" className="btn" data-action="approve" hidden>{ap ? "Return to AP review" : "Approve proposal as QA lead"} <Arrow /></button>
          <p className="ent-verdict" role="status" aria-atomic="true"></p>
          <button type="button" className="wo-reset" data-action="reset">Reset sample</button>
        </div>
        <div className="wo-log">
          <div><h4>Decision history</h4><p>{ap ? "INV-816 · AP-81" : "L-207 · QA-74"} · Simulated sequence</p></div>
          <ol></ol>
        </div>
      </div>
    </section>
  );
}

export function Workflow() {
  return (
    <section className="demo" id="approach" aria-labelledby="wo-title">
      <div className="wrap pad">
        <div className="wo-top">
          <div>
            <p className="label">Fictional simulation · Agentic Deployment</p>
            <h2 id="wo-title">See the agent at work.</h2>
          </div>
          <a className="link" href="/contact/?request=call&amp;practice=software">Discuss your workflow <Arrow direction="up" /></a>
        </div>
        <div className="wo-options" role="group" aria-label="Choose a fictional workflow">
          {cases.map(([key, title], index) => (
            <button key={key} type="button" data-scenario={key} aria-pressed={index === 0} aria-controls={"sim-" + key}><span>0{index+1}</span>{title}</button>
          ))}
        </div>
        <p className="wo-note">Fictional data, preset rules. Everything stays in this browser. No real payments, approvals, inventory changes, dispatches or messages.</p>
        <EnterpriseCase ap={true} />
        <EnterpriseCase ap={false} />
        <Dispatch />
        <div className="wo-cta">
          <p>Where does your team still reconcile records by hand?</p>
          <a className="link" href="/contact/?request=call&amp;practice=software">Request a discovery call <Arrow direction="up" /></a>
        </div>
      </div>
    </section>
  );
}

