/* Static markup for the features section: copy, scene SVGs and the screen.
   Edit text here. Scenes are concept visuals with sample data. */
export const FEATURES_MARKUP = String.raw`

  <!-- scene templates (one SVG per feature), cloned into the desktop screen and the mobile cards -->
  <template id="ft-scenes">
    <!-- 01 GREEN TYRE COUNT (pilot) -->
    <div class="sc" data-s="0"><svg viewBox="0 0 800 460" aria-hidden="true">
      <g class="pop" style="--d:.1s"><text x="60" y="56">Machine BM-04 · auto-stitch signal</text></g>
      <g class="pop" style="--d:.25s"><rect class="tile" x="520" y="28" width="220" height="48" rx="24"/><circle cx="548" cy="52" r="6" fill="#f2f2f3"/>
      <text x="564" y="56" class="tx-ink">Staff card S-0427</text></g>
      <g class="pop" style="--d:.5s"><line class="lim" x1="90" y1="148" x2="180" y2="148"/><text x="90" y="136">Min. build time</text></g>
      <line class="hl" x1="60" y1="250" x2="740" y2="250"/>
      <path class="ln draw" style="--len:1500;--d:.3s" d="M60 250 H90 V170 H180 V250 H220 V170 H310 V250 H350 V170 H372 V250 H420 V170 H510 V250 H550 V170 H640 V250 H740"/>
      <g class="pop" style="--d:1.3s"><rect x="342" y="162" width="38" height="96" rx="6" fill="none" class="s-sig" stroke-width="1.4"/><text x="361" y="148" text-anchor="middle" class="tx-sig">Too short</text></g>
      <g class="pop" style="--d:.8s"><text x="135" y="284" text-anchor="middle">101</text></g>
      <g class="pop" style="--d:.95s"><text x="265" y="284" text-anchor="middle">102</text></g>
      <g class="pop" style="--d:1.3s"><text x="361" y="284" text-anchor="middle" class="tx-sig">Review</text></g>
      <g class="pop" style="--d:1.1s"><text x="465" y="284" text-anchor="middle">103</text></g>
      <g class="pop" style="--d:1.25s"><text x="595" y="284" text-anchor="middle" class="tx-ink">104</text></g>
      <g class="pop" style="--d:1.6s"><rect x="60" y="320" width="680" height="46" rx="23" fill="#18181a" class="s-sig" stroke-opacity=".6"/>
        <circle cx="88" cy="343" r="6" class="f-sig"/><text x="106" y="347" class="tx-sig">Heartbeat alert · BM-07 quiet for 12 min</text></g>
    </svg></div>

    <!-- 02 PASSPORT -->
    <div class="sc" data-s="1"><svg viewBox="0 0 800 460" aria-hidden="true">
      <g class="dm" id="ft-dm"></g>
      <g class="pop" style="--d:.15s"><text x="226" y="62">Tyre ID · on the steel band</text>
      <text x="226" y="114" class="tx-ink" style="font-size:44px;letter-spacing:.04em;font-weight:500">P1-2611-00427</text></g>
      <line class="hl" x1="80" y1="250" x2="720" y2="250"/>
      <line class="ln draw" style="--len:640;--d:.4s" x1="80" y1="250" x2="720" y2="250"/>
      <g>
        <circle class="node" style="--d:.5s" cx="80" cy="250" r="9"/><circle class="node" style="--d:.7s" cx="171" cy="250" r="9"/>
        <circle class="node" style="--d:.9s" cx="263" cy="250" r="9"/><circle class="node" style="--d:1.1s" cx="354" cy="250" r="9"/>
        <circle class="node" style="--d:1.3s" cx="446" cy="250" r="9"/><circle class="node" style="--d:1.5s" cx="537" cy="250" r="9"/>
        <circle class="node" style="--d:1.7s" cx="629" cy="250" r="9"/><circle class="node" style="--d:1.9s" cx="720" cy="250" r="9"/>
      </g>
      <g class="pop" style="--d:.5s"><text x="80" y="292" text-anchor="middle">Material</text></g>
      <g class="pop" style="--d:.7s"><text x="171" y="222" text-anchor="middle">Compound</text></g>
      <g class="pop" style="--d:.9s"><text x="263" y="292" text-anchor="middle" class="tx-ink">Band</text></g>
      <g class="pop" style="--d:1.1s"><text x="354" y="222" text-anchor="middle">Layers</text></g>
      <g class="pop" style="--d:1.3s"><text x="446" y="292" text-anchor="middle">Cure</text></g>
      <g class="pop" style="--d:1.5s"><text x="537" y="222" text-anchor="middle">Check</text></g>
      <g class="pop" style="--d:1.7s"><text x="629" y="292" text-anchor="middle">Container</text></g>
      <g class="pop" style="--d:1.9s"><text x="720" y="222" text-anchor="middle">Customer</text></g>
      <g class="pop" style="--d:2.1s"><text x="400" y="360" text-anchor="middle" class="tx-ink">Base · cushion · tread, each linked to its batch</text></g>
    </svg></div>

    <!-- 02 CONTAINMENT -->
    <div class="sc" data-s="2"><svg viewBox="0 0 800 460" aria-hidden="true">
      <g class="pop" style="--d:.1s"><rect x="40" y="190" width="190" height="80" rx="16" fill="none" class="s-sig" stroke-width="1.6"/>
      <text x="60" y="222" class="tx-sig">Batch flagged</text><text x="60" y="250" class="tx-ink" style="font-size:16px;letter-spacing:.02em">Cushion C-1030-11</text></g>
      <path class="ln draw" style="--len:560;--d:.4s" d="M230 230 H290 M290 230 V110 H312 M290 230 V350 H312 M290 230 H312"/>
      <g class="pop" style="--d:.7s"><text x="318" y="82">In work in progress · 12</text></g>
      <g class="pop" style="--d:.8s"><text x="318" y="190">In the warehouse · 26</text></g>
      <g class="pop" style="--d:.9s"><text x="318" y="322" class="tx-sig">Loaded for export, order EX-2611 · 8</text></g>
      <g id="ft-dots"></g>
      <g class="pop" style="--d:1.9s"><rect x="560" y="388" width="180" height="48" rx="24" class="f-sig"/>
      <text x="650" y="417" text-anchor="middle" style="fill:#0c0c0d;font-weight:600">Hold all 46</text></g>
    </svg></div>

    <!-- 03 QUALITY CHECK -->
    <div class="sc" data-s="3"><svg viewBox="0 0 800 460" aria-hidden="true">
      <g class="pop" style="--d:.1s"><rect class="hl" x="60" y="24" width="330" height="176" rx="16"/><text x="82" y="52">Ultrasound A-scan · solid</text>
        <path class="ln draw" style="--len:560;--d:.4s" d="M82 176 H140 L146 96 L152 176 H230 L236 140 L242 176 H300 L306 150 L312 176 H368"/></g>
      <g class="pop" style="--d:1.3s"><circle cx="236" cy="140" r="11" fill="none" class="s-sig" stroke-width="1.4"/><text x="254" y="126" class="tx-sig">Void</text></g>
      <g class="pop" style="--d:.25s"><rect class="hl" x="410" y="24" width="330" height="176" rx="16"/><text x="432" y="52">Weight vs target</text>
        <text x="432" y="110" class="tx-ink" style="font-size:34px;letter-spacing:0;text-transform:none;font-weight:500">+0.4 kg</text>
        <rect class="hl" x="432" y="144" width="286" height="8" rx="4"/>
        <line x1="560" y1="134" x2="560" y2="162" stroke="#f2f2f3" stroke-width="1.4"/>
        <text x="560" y="182" text-anchor="middle">Target for this size</text></g>
      <g class="pop" style="--d:1.1s"><circle cx="594" cy="148" r="7" class="f-sig"/><text x="718" y="108" text-anchor="end" class="tx-sig">Rubber giveaway</text></g>
      <g class="pop" style="--d:.4s"><rect class="hl" x="60" y="220" width="330" height="124" rx="16"/><text x="82" y="248">Shore A per layer · solid</text>
        <text x="82" y="280">Tread</text><rect x="180" y="271" width="144" height="10" rx="5" fill="#3a3a3e"/><text x="370" y="280" text-anchor="end" class="tx-ink">72</text>
        <text x="82" y="304">Cushion</text><rect x="180" y="295" width="126" height="10" rx="5" fill="#3a3a3e"/><text x="370" y="304" text-anchor="end" class="tx-ink">63</text>
        <text x="82" y="328">Base</text><rect x="180" y="319" width="172" height="10" rx="5" fill="#3a3a3e"/><text x="370" y="328" text-anchor="end" class="tx-ink" dx="0">86</text></g>
      <g class="pop" style="--d:.55s"><rect class="hl" x="410" y="220" width="330" height="124" rx="16"/><text x="432" y="248">Dimensions · mm · 18×6×12⅛</text>
        <text x="432" y="280">Outer diameter</text><text x="718" y="280" text-anchor="end" class="tx-ink">457.6</text>
        <text x="432" y="304">Band bore</text><text x="718" y="304" text-anchor="end" class="tx-ink">308.1</text>
        <text x="432" y="328">Width</text><text x="718" y="328" text-anchor="end" class="tx-ink">152.9</text></g>
      <g class="pop" style="--d:.8s"><rect class="tile" x="60" y="368" width="206" height="52" rx="26"/><text x="163" y="399" text-anchor="middle" class="tx-ink">Pass</text></g>
      <g class="pop" style="--d:.9s"><rect class="tile pick" x="297" y="368" width="206" height="52" rx="26"/><text x="400" y="399" text-anchor="middle" class="tx-ink">Suspect</text></g>
      <g class="pop" style="--d:1s"><rect class="tile" x="534" y="368" width="206" height="52" rx="26"/><text x="637" y="399" text-anchor="middle" class="tx-ink">Fail</text></g>
    </svg></div>

    <!-- 04 DRIFT -->
    <div class="sc" data-s="4"><svg viewBox="0 0 800 460" aria-hidden="true">
      <g class="pop" style="--d:1.6s">
        <rect x="150" y="16" width="500" height="80" rx="20" fill="#18181a" class="s-sig" stroke-opacity=".6"/>
        <circle cx="184" cy="56" r="7" class="f-sig"/>
        <text x="204" y="48" class="tx-sig">Drift alert · Build line B2</text>
        <text x="204" y="76" class="tx-ink" style="font-size:16px;letter-spacing:0;text-transform:none">Weight is trending heavy. Every tyre still passes.</text>
      </g>
      <line class="lim" x1="80" y1="150" x2="730" y2="150"/><text x="80" y="140">Upper limit</text>
      <line class="hl" x1="80" y1="270" x2="730" y2="270"/><text x="730" y="292" text-anchor="end">Target weight</text>
      <line class="lim" x1="80" y1="390" x2="730" y2="390"/><text x="80" y="414">Lower limit</text>
      <path class="ln draw" id="ft-spc-line" style="--len:1400;--d:.2s" d=""/>
      <g id="ft-spc"></g>
      <g class="pop" style="--d:1.4s"><text x="730" y="440" text-anchor="end">Last 40 tyres, build line B2</text></g>
    </svg></div>

    <!-- 05 CORE CURE -->
    <div class="sc" data-s="5"><svg viewBox="0 0 800 460" aria-hidden="true">
      <text x="80" y="48">Temperature</text>
      <line class="hl" x1="80" y1="60" x2="80" y2="360"/><line class="hl" x1="80" y1="360" x2="560" y2="360"/>
      <text x="560" y="388" text-anchor="end">Cure time</text>
      <path class="ln draw" style="--len:700;--d:.3s" d="M80 340 C120 140 170 104 240 100 L560 100"/>
      <path class="core draw" style="--len:620;--d:.9s" d="M80 340 C220 336 330 220 420 170 S520 140 560 136"/>
      <g class="pop" style="--d:1s"><text x="300" y="88" class="tx-ink">Mould surface, logged</text></g>
      <g class="pop" style="--d:2s"><text x="446" y="208" class="tx-sig">Core, estimated</text></g>
      <text x="648" y="66" text-anchor="middle">State of cure</text>
      <rect class="hl" x="620" y="80" width="56" height="280" rx="10"/>
      <rect class="bar f-sig" style="--d:1.8s" x="620" y="119" width="56" height="241" rx="10"/>
      <line x1="608" y1="94" x2="688" y2="94" stroke="#f2f2f3" stroke-width="1.4"/>
      <text x="694" y="98">Target</text>
      <g class="pop" style="--d:2.4s"><text x="648" y="388" text-anchor="middle" class="tx-sig">Core 86%, est.</text></g>
      <g class="pop" style="--d:2.6s"><text x="80" y="420">Surface curve looked normal · tyre sent to ultrasound first</text></g>
    </svg></div>

    <!-- 06 PROCESS CLUES + COST -->
    <div class="sc" data-s="6"><svg viewBox="0 0 800 460" aria-hidden="true">
      <g class="pop" style="--d:.2s">
        <rect x="150" y="16" width="500" height="92" rx="20" fill="#18181a" stroke="#f2f2f3" stroke-opacity=".14"/>
        <text x="178" y="50">Scrap and rework cost · this week</text>
        <text x="178" y="88" class="tx-ink" style="font-size:24px;letter-spacing:0;text-transform:none;font-weight:500">LKR 412,000</text>
      </g>
      <text x="150" y="168">Void rate by press · sample size shown</text>
      <line class="hl" x1="150" y1="400" x2="650" y2="400"/>
      <rect class="bar" style="--d:.6s" x="170" y="340" width="56" height="60" rx="6" fill="#3a3a3e"/>
      <rect class="bar" style="--d:.7s" x="266" y="319" width="56" height="81" rx="6" fill="#3a3a3e"/>
      <rect class="bar f-sig" style="--d:.8s" x="362" y="208" width="56" height="192" rx="6"/>
      <rect class="bar" style="--d:.9s" x="458" y="346" width="56" height="54" rx="6" fill="#3a3a3e"/>
      <rect class="bar" style="--d:1s" x="554" y="328" width="56" height="72" rx="6" fill="#3a3a3e"/>
      <g class="pop" style="--d:1.2s"><text x="198" y="330" text-anchor="middle">n=150</text><text x="294" y="309" text-anchor="middle">n=148</text><text x="390" y="198" text-anchor="middle" class="tx-ink">n=140</text><text x="486" y="336" text-anchor="middle">n=152</text><text x="582" y="318" text-anchor="middle">n=146</text></g>
      <text x="198" y="426" text-anchor="middle">P-01</text><text x="294" y="426" text-anchor="middle">P-02</text>
      <text x="390" y="426" text-anchor="middle" class="tx-sig">P-03</text><text x="486" y="426" text-anchor="middle">P-04</text><text x="582" y="426" text-anchor="middle">P-05</text>
      <g class="pop" style="--d:1.5s"><text x="432" y="240" class="tx-ink">Worth checking: cure dips</text><text x="432" y="260" class="tx-ink">at minute 14 on P-03</text></g>
    </svg></div>

    <!-- 08 AI ROOT-CAUSE DETECTIVE + ASK TYODE -->
    <div class="sc" data-s="7"><svg viewBox="0 0 800 460" aria-hidden="true">
      <g class="pop" style="--d:.1s">
        <rect x="40" y="10" width="720" height="100" rx="20" fill="#18181a" stroke="#f2f2f3" stroke-opacity=".14"/>
        <text x="68" y="42" class="tx-sig">Root-cause draft · 5 bead faults in 2 days</text>
        <text x="68" y="70" class="tx-ink" style="font-size:16px;letter-spacing:0;text-transform:none">Bead faults on size 6.50-10 link to compound batch C-1182,</text>
        <text x="68" y="93" class="tx-ink" style="font-size:16px;letter-spacing:0;text-transform:none">used only on Press 7. A past report found a similar case.</text>
      </g>
      <text x="40" y="150">Likely causes · ranked</text>
      <text x="40" y="182" class="tx-ink">Batch C-1182</text><rect class="hl" x="170" y="172" width="220" height="12" rx="6"/><rect class="barx f-sig" style="--d:.5s" x="170" y="172" width="196" height="12" rx="6"/>
      <text x="40" y="218">Press 7</text><rect class="hl" x="170" y="208" width="220" height="12" rx="6"/><rect class="barx" style="--d:.65s" x="170" y="208" width="104" height="12" rx="6" fill="#3a3a3e"/>
      <text x="40" y="254">Night shift</text><rect class="hl" x="170" y="244" width="220" height="12" rx="6"/><rect class="barx" style="--d:.8s" x="170" y="244" width="36" height="12" rx="6" fill="#3a3a3e"/>
      <g class="pop" style="--d:1.1s"><text x="40" y="294" class="tx-ink">Draft hold list · 46 tyres</text></g>
      <text x="430" y="150">Sources cited · each one checked</text>
      <g class="pop" style="--d:.6s"><rect class="hl" x="430" y="164" width="330" height="30" rx="15"/><text x="450" y="184" class="tx-ink">Tyre GT-2611-0427</text><text x="742" y="184" text-anchor="end">Opens</text></g>
      <g class="pop" style="--d:.75s"><rect class="hl" x="430" y="200" width="330" height="30" rx="15"/><text x="450" y="220" class="tx-ink">Batch record C-1182</text><text x="742" y="220" text-anchor="end">Opens</text></g>
      <g class="pop" style="--d:.9s"><rect class="hl" x="430" y="236" width="330" height="30" rx="15"/><text x="450" y="256" class="tx-ink">Cure log · Press 7</text><text x="742" y="256" text-anchor="end">Opens</text></g>
      <g class="pop" style="--d:1.05s"><rect class="hl" x="430" y="272" width="330" height="30" rx="15"/><text x="450" y="292" class="tx-ink">Past report IR-0312</text><text x="742" y="292" text-anchor="end">Opens</text></g>
      <g class="pop" style="--d:1.4s"><rect class="hl" x="40" y="326" width="720" height="46" rx="23"/>
        <text x="66" y="353" class="tx-sig">Ask Tyode</text>
        <text x="170" y="354" class="tx-ink" style="font-size:15px;letter-spacing:0;text-transform:none">“What happened to tyre GT-2611-0427?”</text></g>
      <g class="pop" style="--d:1.6s"><rect class="tile" x="40" y="394" width="220" height="48" rx="24"/><text x="150" y="422" text-anchor="middle" class="tx-ink">Local model</text></g>
      <g class="pop" style="--d:1.7s"><rect class="tile" x="290" y="394" width="220" height="48" rx="24"/><text x="400" y="422" text-anchor="middle" class="tx-ink">Places no holds</text></g>
      <g class="pop" style="--d:1.8s"><rect class="tile pick" x="540" y="394" width="220" height="48" rx="24"/><text x="650" y="422" text-anchor="middle" class="tx-ink">Engineer approves</text></g>
    </svg></div>

    <!-- 09 DIGITAL ANDON -->
    <div class="sc" data-s="8"><svg viewBox="0 0 800 460" aria-hidden="true">
      <g class="pop" style="--d:.1s"><text x="40" y="34">Button panel · BM-04</text>
        <rect class="hl" x="40" y="50" width="280" height="250" rx="20"/></g>
      <g class="pop" style="--d:.25s"><rect class="tile pick" x="58" y="68" width="94" height="100" rx="14"/><circle cx="105" cy="106" r="15" class="f-sig"/><text x="105" y="150" text-anchor="middle" class="tx-sig" style="font-size:9px;letter-spacing:.02em">Maintenance</text></g>
      <g class="pop" style="--d:.35s"><rect class="tile" x="162" y="68" width="94" height="100" rx="14"/><circle cx="209" cy="106" r="15" fill="none" stroke="#f2f2f3" stroke-width="1.4"/><text x="209" y="150" text-anchor="middle" style="font-size:9px;letter-spacing:.02em">Material</text></g>
      <g class="pop" style="--d:.45s"><rect class="tile" x="58" y="182" width="94" height="100" rx="14"/><circle cx="105" cy="220" r="15" fill="none" stroke="#f2f2f3" stroke-width="1.4"/><text x="105" y="264" text-anchor="middle" style="font-size:9px;letter-spacing:.02em">Other</text></g>
      <g class="pop" style="--d:.55s"><rect class="tile" x="162" y="182" width="94" height="100" rx="14"/><circle cx="209" cy="220" r="15" fill="none" stroke="#f2f2f3" stroke-width="1.4"/><text x="209" y="264" text-anchor="middle" style="font-size:9px;letter-spacing:.02em">Help</text></g>
      <g class="pop" style="--d:.65s"><rect x="274" y="68" width="28" height="38" rx="6" class="f-sig"/><rect x="274" y="112" width="28" height="38" rx="6" fill="#2a2a2d"/><rect x="274" y="156" width="28" height="38" rx="6" fill="#2a2a2d"/><rect x="274" y="200" width="28" height="38" rx="6" fill="#2a2a2d"/><rect x="274" y="244" width="28" height="38" rx="6" fill="#2a2a2d"/></g>
      <path class="ln draw" style="--len:60;--d:.8s" d="M320 118 H360"/>
      <g class="pop" style="--d:.3s"><text x="360" y="34">Every machine, live</text><text x="760" y="34" text-anchor="end" class="tx-ink">1 of 6 stopped</text></g>
      <g class="pop" style="--d:.5s"><rect class="hl" x="360" y="182" width="126" height="118" rx="16"/><text x="376" y="210" class="tx-ink">BM-01</text><text x="376" y="280">Running</text></g>
      <g class="pop" style="--d:.6s"><rect class="hl" x="497" y="182" width="126" height="118" rx="16"/><text x="513" y="210" class="tx-ink">BM-02</text><text x="513" y="280">Running</text></g>
      <g class="pop" style="--d:.7s"><rect class="hl" x="634" y="182" width="126" height="118" rx="16"/><text x="650" y="210" class="tx-ink">BM-03</text><text x="650" y="280">Running</text></g>
      <g class="pop" style="--d:1s"><rect x="360" y="50" width="126" height="118" rx="16" class="f-sig"/><text x="376" y="78" style="fill:#0c0c0d;font-weight:600">BM-04</text><text x="376" y="122" style="fill:#0c0c0d;font-size:28px;letter-spacing:-.02em;font-weight:600">6 min</text><text x="376" y="148" style="fill:#0c0c0d;font-weight:600">Stopped</text></g>
      <g class="pop" style="--d:.8s"><rect class="hl" x="497" y="50" width="126" height="118" rx="16"/><text x="513" y="78" class="tx-ink">BM-05</text><text x="513" y="148">Running</text></g>
      <g class="pop" style="--d:.9s"><rect class="lim" x="634" y="50" width="126" height="118" rx="16"/><text x="650" y="78">BM-06</text><text x="650" y="148">Not planned</text></g>
      <line class="hl" x1="100" y1="352" x2="700" y2="352"/>
      <line class="ln draw" style="--len:400;--d:1.2s" x1="100" y1="352" x2="500" y2="352"/>
      <circle class="node" style="--d:1.2s" cx="100" cy="352" r="8"/><circle class="node" style="--d:1.5s" cx="300" cy="352" r="8"/><circle class="node" style="--d:1.8s" cx="500" cy="352" r="8"/><circle cx="700" cy="352" r="8" fill="#0c0c0d" class="s-sig" stroke-width="1.6"/>
      <g class="pop" style="--d:1.2s"><text x="100" y="388" text-anchor="middle" class="tx-ink">Press</text></g>
      <g class="pop" style="--d:1.5s"><text x="300" y="388" text-anchor="middle" class="tx-ink">Acknowledge</text></g>
      <g class="pop" style="--d:1.8s"><text x="500" y="388" text-anchor="middle" class="tx-ink">Resolve</text></g>
      <g class="pop" style="--d:2s"><text x="700" y="388" text-anchor="middle" class="tx-sig">Restart</text></g>
      <g class="pop" style="--d:2.2s"><text x="400" y="430" text-anchor="middle">Every step timed · shift report written automatically</text></g>
    </svg></div>
  </template>

  <!-- intro -->
  <header class="ft-intro">
    <div class="ft-kicker"><span>Features</span><span>Trace · Check · Explain · Respond</span></div>
    <h2 class="ft-h" id="ft-title"><span class="ln"><span>One passport.</span></span><span class="ln"><span>Every tyre explained.</span></span></h2>
    <p class="ft-lede">Tyode counts every tyre, records its history, helps engineers explain defects and calls the right team when a machine stops. It only reads from your machines, so the line never slows.</p>
  </header>

  <!-- pinned scroll stage -->
  <div class="ft-scroll">
    <div class="ft-stage" id="ft-stage">
      <div class="ft-copy">
        <div class="ft-module" id="ft-module"><b>Trace</b><i>Where</i></div>

        <div class="ft-items">
          <span class="ft-index" id="ft-index" aria-hidden="true">01</span>

          <article class="ft-item" data-i="0">
            <h3><span class="ln"><span>Counted by machine,</span></span><span class="ln"><span>not by hand.</span></span></h3>
            <p>Every build is read from the machine's own signal, and only counts if it takes the minimum build time for its size.</p>
            <ul><li>PLC or clip-on contacts</li><li>Staff-card sign-in</li><li>Short cycles reviewed</li><li>Heartbeat alert</li></ul>
          </article>
          <article class="ft-item" data-i="1">
            <h3><span class="ln"><span>One tyre.</span></span><span class="ln"><span>One passport.</span></span></h3>
            <p>A heat-resistant label on a pneumatic tyre, or a code on a solid tyre's steel band. Every stage adds itself with one scan.</p>
            <ul><li>Solid and pneumatic</li><li>One scan per stage</li><li>Works offline</li></ul>
          </article>
          <article class="ft-item" data-i="2">
            <h3><span class="ln"><span>Contain a bad batch</span></span><span class="ln"><span>in one click.</span></span></h3>
            <p>Flag a batch, band or press and see every tyre it touched, even those already in a container. Hold them all at once.</p>
            <ul><li>Trace back and forward</li><li>Container level</li><li>Claim lookup in seconds</li></ul>
          </article>
          <article class="ft-item" data-i="3">
            <h3><span class="ln"><span>Every check,</span></span><span class="ln"><span>on the record.</span></span></h3>
            <p>Weight and size come straight from the plant's scales and gauges and are checked against spec. The instruments measure; the inspector decides.</p>
            <ul><li>Weight and size · both lines</li><li>Pass or fail vs spec</li><li>Ultrasound · solid</li><li>Shore A per layer · solid</li></ul>
          </article>
          <article class="ft-item" data-i="4">
            <h3><span class="ln"><span>Catch the drift</span></span><span class="ln"><span>before the scrap.</span></span></h3>
            <p>Rules watch weight, hardness and size by line, mould and press. A drift raises an alert while every tyre still passes.</p>
            <ul><li>Drift alerts</li><li>Rubber giveaway</li><li>Supervisor alerts</li></ul>
          </article>
          <article class="ft-item" data-i="5">
            <span class="ft-tag">Solid lines only</span>
            <h3><span class="ln"><span>See the core</span></span><span class="ln"><span>the surface hides.</span></span></h3>
            <p>Thick rubber cures from the outside in. Tyode estimates the core from each press's temperature log and sends doubtful tyres to ultrasound first.</p>
            <ul><li>Press loggers</li><li>Checked by thermocouple</li><li>Risk-based checks</li></ul>
          </article>
          <article class="ft-item" data-i="6">
            <h3><span class="ln"><span>Find the cause,</span></span><span class="ln"><span>not someone to blame.</span></span></h3>
            <p>Defect rates are compared across presses, moulds and batches, with sample sizes shown. Engineers get a lead to check, and the cost in rupees.</p>
            <ul><li>Process clues</li><li>Cost of poor quality</li><li>Mould life</li></ul>
          </article>
          <article class="ft-item" data-i="7">
            <h3><span class="ln"><span>An AI detective</span></span><span class="ln"><span>that shows its working.</span></span></h3>
            <p>When a rule fires, it compares failed tyres with good ones and drafts a report with every source cited. An engineer approves it; the AI never places a hold.</p>
            <ul><li>Every source cited</li><li>Engineer approves</li><li>Runs on a local model</li><li>Ask Tyode</li></ul>
          </article>
          <article class="ft-item" data-i="8">
            <span class="ft-tag">Digital ANDON</span>
            <h3><span class="ln"><span>One press.</span></span><span class="ln"><span>The right team knows.</span></span></h3>
            <p>An operator presses one of four buttons. The stack light comes on, the team is alerted and the clock starts. Supervisors see every machine live.</p>
            <ul><li>Unanswered calls escalate</li><li>Downtime and response times</li><li>Unreported stops flagged</li><li>Automatic shift reports</li><li>Keeps presses offline</li></ul>
          </article>
        </div>

        <div class="ft-rulebox" aria-hidden="true">
          <div class="ft-groups"><span id="ft-g0" class="on">Trace</span><span id="ft-g1">Check</span><span id="ft-g2">Explain</span><span id="ft-g3">Respond</span></div>
          <span class="ft-rule"><i class="ft-tick" style="left:33.333%"></i><i class="ft-tick" style="left:55.556%"></i><i class="ft-tick" style="left:88.889%"></i><span class="ft-marker"></span></span>
          <ol class="ft-names">
            <li style="--i:0"><button data-go="0" tabindex="-1">Count</button></li>
            <li style="--i:.125"><button data-go="1" tabindex="-1">Passport</button></li>
            <li style="--i:.25"><button data-go="2" tabindex="-1">Contain</button></li>
            <li style="--i:.375"><button data-go="3" tabindex="-1">Checks</button></li>
            <li style="--i:.5"><button data-go="4" tabindex="-1">Drift</button></li>
            <li style="--i:.625"><button data-go="5" tabindex="-1">Core cure</button></li>
            <li style="--i:.75"><button data-go="6" tabindex="-1">Clues</button></li>
            <li style="--i:.875"><button data-go="7" tabindex="-1">AI</button></li>
            <li style="--i:1"><button data-go="8" tabindex="-1">Andon</button></li>
          </ol>
        </div>
      </div>

      <div class="ft-screen" id="ft-screen" aria-hidden="true">
        <div class="ft-hud"><span class="rec"><i></i><span id="ft-hud-l">Trace / Green tyre count</span></span><span class="clk"><span id="ft-clock">Pilot line · 02:14:09</span><span id="ft-hud-r">01 / 09</span></span></div>
        <div id="ft-scenes-desk"></div>
        <div class="ft-bloom"></div><div class="ft-sheen"></div><div class="ft-prog"><i></i></div>
        <div class="ft-foot"><div class="ft-readout" id="ft-readout"><small>Machine count</small><b>104</b> builds, <em>log said 120</em></div><span>Concept visual · sample data</span></div>
      </div>

      <!-- mobile / reduced motion: stacked cards (filled by script) -->
      <div class="ft-mob" id="ft-mob"></div>
    </div>
  </div>

  <!-- closing -->
  <div class="ft-close">
    <h2>Every tyre traced.<br><span>Every defect explained.</span></h2>
    <a class="ft-cta" href="#footer">Book a walkthrough <i aria-hidden="true">&rarr;</i></a>
    <p class="ft-note">Tyode is in development, with a one-line pilot planned. Visuals are concept previews with sample data.</p>
  </div>
`;
