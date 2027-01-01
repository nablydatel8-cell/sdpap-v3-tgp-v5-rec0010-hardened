
---

## Repository purpose

This is a separate hardening branch/repository for the REC-0010 package. It preserves the original specification and measurement records unchanged and adds a more reproducible npm package surface, validation, CI, and release automation.

The original repository remains untouched. Changes are isolated here so that:

- the source data can still be audited against the original repository;
- the package API can be improved without rewriting historical repository state;
- CI and release behavior can be reviewed as a focused branch diff;
- installation and data integrity can be verified independently.

The `main` branch contains the reviewed hardening changes. Feature work should use separate branches and be merged only after review.

## 2. Hardware Implementations & Fabrication Topologies

### Line A: CMOS control with oxide RRAM (`NON-REE TGP v5`)

This is a candidate architecture, not a claim that a particular foundry offers a drop-in process. CMOS can provide the control and readout circuitry; an oxide-based resistive memory (RRAM/ReRAM) cell would require a compatible, qualified process module. Availability and integration rules are foundry- and process-specific.

*   **Candidate electrode/oxide stack:** TiN / HfO2 / TiO2 / Ti / TiN. This is a material proposal, not a validated stack or a universal foundry recipe.
*   **Switching model:** Oxide RRAM commonly stores data through changes in resistance associated with the formation and rupture or modification of conductive paths. The actual mechanism, forming requirements, polarity, and usable resistance window depend on the cell and process; a particular tunnelling thickness or switching voltage cannot be asserted without device data.
*   **CMOS integration:** Keep the baseline implementation CMOS-based. CNTFETs are a separate experimental device option and must not be presented as a standard feature of a conventional CMOS/BEOL flow. Any proposed post-CMOS integration needs process-specific thermal-budget and compatibility review.
*   **Coupling and layout:** Fast neighboring transitions can cause capacitive or inductive crosstalk and substrate coupling. These effects can disturb sensing margins; grounding and shielding can reduce coupling but do not capture charge at a transistor gate to stabilize a memory state. Eddy currents require conductive paths exposed to changing magnetic flux and are not a general explanation for on-chip RRAM state retention.
*   **Illustrative three-level read targets** ($V_{read}=0.1\text{ V}$): HRS $1.2\text{ M}\Omega$ ($0.08\ \mu\text{A}$) → `[-1]`; IRS $100\text{ k}\Omega$ ($1.00\ \mu\text{A}$) → `[0]`; LRS $8\text{ k}\Omega$ ($12.50\ \mu\text{A}$) → `[+1]`. These are nominal values derived from Ohm's law, not measured device results. Their separability, drift, read disturb, retention, endurance, and yield must be established experimentally.
*   **Performance claims:** Switching voltage, retention, energy, and any system-level efficiency improvement remain unverified until supported by measurements on a specified process and test setup. Do not infer them from parasitic pre-charge or ambient noise.

### Line B: Experimental device research

CNTFET and rare-earth/spintronic devices belong to separate research tracks, not to the standard CMOS/RRAM implementation above. They require their own fabrication flows and experimental evidence. Candidate materials or structures (for example, CNT channels or magnetic/oxide heterostructures) do not by themselves establish a working device, operating frequency, switching voltage, or thermal performance. No integration compatibility or numerical performance is claimed here.

---

## 3. Mathematical Modeling & Verification Protocols

### Power-Electronics Loss Budget

This section describes the source-reported 50 kHz power-electronics model. It is separate from the CMOS/RRAM and experimental spintronic device proposals in Section 2.

For a defined steady-state control volume, a useful power accounting identity is:

$$P_{\mathrm{in}} =
P_{\mathrm{out}} +
\sum_{i} P_{\mathrm{loss},i}$$

The source-reported budget for `REC-0010-CORR1` is:

$$
\begin{aligned}
P_{\mathrm{in}} &= 12.45\ \mathrm{W}, \\
P_{\mathrm{out3}} &= 4.22\ \mathrm{W}, \\
P_{\mathrm{ring,heat}} &= 2.92\ \mathrm{W}, \\
P_{\mathrm{winding}} &= 0.62\ \mathrm{W}, \\
P_{\mathrm{driver}} &= 2.10\ \mathrm{W}, \\
P_{\mathrm{Cu,L1-L3}} &= 1.40\ \mathrm{W}, \\
P_{\mathrm{diel,C1-C3}} &= 0.60\ \mathrm{W}, \\
P_{\mathrm{eddy,proximity}} &= 0.59\ \mathrm{W}.
\end{aligned}
$$

The values sum to:

$$
\begin{aligned}
P_{\mathrm{out3}}
&+ P_{\mathrm{ring,heat}}
+ P_{\mathrm{winding}}
+ P_{\mathrm{driver}}
+ P_{\mathrm{Cu,L1-L3}} \\
&+ P_{\mathrm{diel,C1-C3}}
+ P_{\mathrm{eddy,proximity}}
= 12.45\ \mathrm{W}.
\end{aligned}
$$

This arithmetic check verifies only the sum. It does not independently verify the physical completeness or experimental validity of the loss terms.

For copper conductors, skin and proximity losses depend on current distribution and geometry. For dielectrics, $\tan\delta$ is the loss tangent. $P_{\mathrm{driver}}$ denotes switching-device commutation and driver loss, with MOSFET or IGBT terminology used when the device topology is known.

### Experimental Thermal Calibration

For a defined thermal path in steady state:

$$R_{\mathrm{th}} =
\frac{\Delta T}{P_{\mathrm{heat}}}
\quad [\mathrm{K/W}],$$

and:

$$P_{\mathrm{heat}} =
\frac{\Delta T}{R_{\mathrm{th}}}.$$

With a known calibration input of $3.0\ \mathrm{W}$:

$$R_{\mathrm{th}} =
\frac{\Delta T_{\mathrm{cal}}}
{3.0\ \mathrm{W}}.$$

---

## 4. Simulation Checkpoints (`REC-0010`)
The entries below are source-reported checkpoints for the 50 kHz power-electronics model. They are not measurements of the CMOS/RRAM or experimental spintronic proposals in Section 2.

*   **`T0_cold_lcr`:** $L_1 = 24.5\ \mu\mathrm{H}$, $C_1 = 413\ \mathrm{nF}$; $L_3 = 31.0\ \mu\mathrm{H}$, $C_3 = 327\ \mathrm{nF}$. Ideal resonance is approximately 50 kHz for both LC pairs.
*   **`T1_low_power_20pct`:** $P_{\mathrm{in}} = 2.50\ \mathrm{W}$, $P_{\mathrm{out}} = 0.86\ \mathrm{W}$, $\eta = 34.4\%$.
*   **`T2_cold_start_10s`:** $P_{\mathrm{in}} = 12.25\ \mathrm{W}$, $P_{\mathrm{out}} = 4.18\ \mathrm{W}$, $U_{C1,\mathrm{peak}} = 18.8\ \mathrm{V}$, $U_{C3,\mathrm{peak}} = 9.5\ \mathrm{V}$.
*   **`T3_hot_steady_20m`:** $P_{\mathrm{in}} = 12.45\ \mathrm{W}$, $P_{\mathrm{out}} = 4.22\ \mathrm{W}$, $\eta = 33.9\%$, $\Delta T_2 = 20.0^\circ\mathrm{C}$, $I_1$ shift $= -3.6\%$.
*   **`T4_stress_open_5s`:** $U_{C3,\mathrm{clamped}} = 15.0\ \mathrm{V}$, $U_{C1,\mathrm{peak}} = 22.8\ \mathrm{V}$, $P_{\mathrm{in}} = 8.90\ \mathrm{W}$.
*   **`T5_stress_short_5s`:** $I_{1,\mathrm{limited}} = 2.60\ \mathrm{A}$, $P_{\mathrm{in}} = 13.40\ \mathrm{W}$, $\Delta T_{2,\mathrm{max}} = 24.8^\circ\mathrm{C}$.

*Simulator Engine Profile Identifier:* `TO_BE_FILLED_BY_OBSERVER`

---

## 5. Prior Art Immutability Manifest
This section retains the original prior-art notation for historical context. It does not independently establish patent validity, invalidity, or freedom to operate. Technical claims in Sections 2–4 require experimental evidence and are not established by publication, a fingerprint, or a Merkle root.

*   **Fingerprint Target Hash:** `sha256:8e2b5f8c1a4d7g0j3m6p9s2v5y8b1e4h7k0n3q6t9w2z5c8f1i4l7o0r3u6x9a2d`
*   **Parent Sequence:** `REC-0010` / Corrigendum Sheet `REC-0010-CORR1`
*   **Merkle Root Validation:** `138f68e670011ae22aeb09ab5476d7729cb7cc6ecd633482e9fe6b2e321ec1f2`

## Package usage

Configure the GitHub npm registry for the package scope, then install and load the bundled records:

```sh
npm config set @nablydatel8-cell:registry https://npm.pkg.github.com
npm install @nablydatel8-cell/sdpap-v3-tgp-v5-rec0010
```

```js
const packageData = require("@nablydatel8-cell/sdpap-v3-tgp-v5-rec0010");

const specification = packageData.getSpecification();
const record = packageData.getRecord();
const sourceEmail = packageData.getSourceEmail();
```
