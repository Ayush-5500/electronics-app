// Formula sheet: name | formula | what the letters mean | calculator to open
const FORM = Object.entries({
  Basics: `Ohm's law|V = I × R|V volts, I amps, R ohms|ohm
Power|P = V × I = I²R = V²/R|P watts|ohm
Energy|E = P × t|E joules when t is in seconds
Charge|Q = I × t|Q coulombs
Resistors in series|R = R1 + R2 + R3|The total is always bigger|spr
Resistors in parallel|1/R = 1/R1 + 1/R2|The total is smaller than the smallest|spr
Two in parallel|R = R1 × R2 ÷ (R1 + R2)|Product over sum|spr
Capacitors in parallel|C = C1 + C2|The opposite of resistors|spc
Capacitors in series|1/C = 1/C1 + 1/C2|The total is smaller than the smallest|spc
Voltage divider|Vout = Vin × R2 ÷ (R1 + R2)|R2 is the one going to ground|div
Current divider|I1 = I × R2 ÷ (R1 + R2)|More current takes the easier path|cdiv
LED resistor|R = (Vs − Vled) ÷ I|Usually 5 to 20 mA|led
Kirchhoff's current law|Σ I in = Σ I out|At any joint
Kirchhoff's voltage law|Σ V = 0|Around any loop
Resistance of a wire|R = ρ × L ÷ A|ρ resistivity, L length, A area|wire
Resistance and heat|R = R0 × (1 + α × ΔT)|Copper α = 0.0039 per °C
Capacitor|I = C × dV/dt|Current flows only while voltage changes
Inductor|V = L × dI/dt|Voltage appears only while current changes
Energy in a capacitor|E = ½ × C × V²|E joules|cape
Energy in an inductor|E = ½ × L × I²|E joules|rl
RC time constant|τ = R × C|63% charged after τ, full after 5τ|rc
RL time constant|τ = L ÷ R|63% of final current after τ|rl
Charging|V = Vs × (1 − e^(−t/τ))|Vs supply|rc
Discharging|V = V0 × e^(−t/τ)|V0 starting voltage|rc
Maximum power|P = Vth² ÷ (4 × Rth)|When the load equals Rth|maxp
Delta to star|R1 = Rb × Rc ÷ (Ra + Rb + Rc)|R1 is opposite Ra|delta`,
  'AC and networks': `RMS of a sine|Vrms = Vp ÷ √2|Vp peak voltage|rms
Average of a rectified sine|Vavg = 2Vp ÷ π|0.637 × peak|rms
Angular frequency|ω = 2πf|In radians per second
Inductive reactance|XL = 2πfL|Grows with frequency|react
Capacitive reactance|XC = 1 ÷ (2πfC)|Falls with frequency|react
Series impedance|Z = √(R² + (XL − XC)²)|Z in ohms|rlc
Phase angle|φ = atan((XL − XC) ÷ R)|Positive: current lags|rlc
Resonance|f0 = 1 ÷ (2π√(LC))|XL equals XC here|reson
Series Q|Q = ω0L ÷ R|Sharpness of the peak|reson
Parallel Q|Q = R ÷ (ω0L)|R across the coil|reson
Bandwidth|BW = f0 ÷ Q|Between the −3 dB points|reson
Real power|P = V × I × cos φ|In watts|rlc
Reactive power|Q = V × I × sin φ|In var|pf
Apparent power|S = V × I = √(P² + Q²)|In VA|three
Three-phase power|P = √3 × VL × IL × cos φ|Line values|three
Star connection|VL = √3 × Vph,  IL = Iph|Star|three
Delta connection|VL = Vph,  IL = √3 × Iph|Delta|three
Transformer|V1/V2 = N1/N2 = I2/I1|Ideal|xfmr
Reflected load|R' = R × (N1/N2)²|Seen from the primary|xfmr
Z parameters|V1 = Z11 I1 + Z12 I2|Two-port network
h parameters|V1 = h11 I1 + h12 V2|Used for transistors
ABCD parameters|V1 = A V2 − B I2|Used for cascaded networks`,
  Devices: `Thermal voltage|VT = kT ÷ q|25.85 mV at 300 K|diode
Diode equation|I = Is × (e^(V/nVT) − 1)|n is 1 to 2|diode
Diode resistance|rd = nVT ÷ I|For small signals|diode
Mass action law|n × p = ni²|ni about 10¹⁰ per cm³ in silicon
Conductivity|σ = q(nμn + pμp)|μ mobility|semi
Drift current density|J = σ × E|E electric field
Einstein relation|D ÷ μ = kT ÷ q|D diffusion constant
Built-in voltage|Vbi = VT × ln(NaNd ÷ ni²)|PN junction|bi
Depletion width|W = √(2ε(Vbi + VR)(1/Na + 1/Nd) ÷ q)|VR reverse voltage|bi
BJT currents|IC = β × IB,  IE = IC + IB|β is also called hFE|bjtbias
Alpha and beta|α = β ÷ (β + 1)|α is just below 1
MOSFET, triode|ID = k × ((VGS − Vt)VDS − VDS²/2)|When VDS is below VGS − Vt|mosid
MOSFET, saturation|ID = ½ × k × (VGS − Vt)²|k = μCox × W/L|mosid
JFET|ID = IDSS × (1 − VGS/VP)²|VP pinch-off|jfet
Photon energy|E = hc ÷ λ = 1240 ÷ λ(nm)|E in eV
Solar cell efficiency|η = Voc × Isc × FF ÷ Pin|FF fill factor|solar`,
  Analog: `Inverting amplifier|Av = −Rf ÷ R1|Op-amp|inv
Non-inverting amplifier|Av = 1 + Rf ÷ R1|Op-amp|noninv
Summing amplifier|Vo = −Rf × (V1/R1 + V2/R2)|Op-amp|sum
Difference amplifier|Vo = (V2 − V1) × Rf ÷ R1|Op-amp|diffa
Integrator|Vo = −(1/RC) × ∫Vin dt|Op-amp|integ
Differentiator|Vo = −RC × dVin/dt|Op-amp|differ
Instrumentation amplifier|G = (1 + 2R1/Rg) × R3/R2|Three op-amps|ina
Schmitt trigger|VT = ±Vsat × R1 ÷ R2|Non-inverting type|schmitt
Slew rate limit|fmax = SR ÷ (2π × Vp)|SR in volts per second
Transconductance, BJT|gm = IC ÷ VT|IC collector current|ce
Transconductance, MOSFET|gm = 2ID ÷ Vov|Vov = VGS − Vt|cs
Base input resistance|rπ = β ÷ gm|BJT|ce
Common emitter gain|Av = −gm × (RC ∥ RL)|Emitter bypassed|ce
Common source gain|Av = −gm × (RD ∥ ro)|Source bypassed|cs
Output resistance|ro = VA ÷ IC = 1 ÷ (λID)|Early effect|mirror
CMRR|CMRR = 20 × log10(Ad ÷ Acm)|In dB|diffpair
Negative feedback|Af = A ÷ (1 + Aβ)|A open-loop gain|fb
Barkhausen rule|Aβ = 1 at 0°|For steady oscillation|osc
Wien bridge|f = 1 ÷ (2πRC)|Gain must be 3|osc
RC phase shift|f = 1 ÷ (2πRC√6)|Gain must be 29|osc
Colpitts|f = 1 ÷ (2π√(L × C1C2/(C1 + C2)))|Two capacitors|lcosc
Hartley|f = 1 ÷ (2π√((L1 + L2)C))|Two coils|hart
555 blinking|f = 1.44 ÷ ((R1 + 2R2) × C)|Astable|a555
555 one pulse|T = 1.1 × R × C|Monostable|m555
RC filter cutoff|fc = 1 ÷ (2πRC)|−3 dB point|filt1
Ripple, full wave|Vr = I ÷ (2f × C)|f mains frequency|rect
Ripple factor|r = Vac,rms ÷ Vdc|0.48 full wave, 1.21 half wave|rect
Zener resistor|R = (Vin − Vz) ÷ (IL + Iz)|Iz about 5 mA|zener
LM317|Vo = 1.25 × (1 + R2/R1)|R1 usually 240 Ω|lm317
Class B efficiency|η = (π/4) × Vp ÷ Vcc|At most 78.5%|classab
Chip temperature|Tj = Ta + P × θja|θ in °C per watt|heat`,
  Digital: `De Morgan 1|(A·B)' = A' + B'|NAND is OR with inverted inputs|expr
De Morgan 2|(A + B)' = A' · B'|NOR is AND with inverted inputs|expr
XOR|A ⊕ B = A'B + AB'|1 when the inputs differ|gates
Half adder|S = A ⊕ B,  C = A · B|Sum and carry|adder
Full adder|S = A ⊕ B ⊕ Cin|Cout = AB + Cin(A ⊕ B)|adder
D flip-flop|Q⁺ = D|Q⁺ is the next state|ff
JK flip-flop|Q⁺ = JQ' + K'Q|Toggles when J = K = 1|ff
T flip-flop|Q⁺ = T ⊕ Q|Toggles when T = 1|ff
SR flip-flop|Q⁺ = S + R'Q|S and R never both 1|ff
Counter size|Modulus ≤ 2ⁿ|n flip-flops
Highest clock|fmax = 1 ÷ (tcq + tlogic + tsetup)|Register to register
Two's complement|−N = invert N, then add 1|Signed range −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1|num
Binary to Gray|G = B ⊕ (B >> 1)|Only one bit changes each step|codes
Hamming code|2ᵖ ≥ m + p + 1|m data bits, p parity bits|hamming
Noise margin|NMH = VOH − VIH,  NML = VIL − VOL|Bigger is safer
ADC resolution|Step = Vref ÷ 2ⁿ|n bits|adc
R-2R DAC|Vo = Vref × D ÷ 2ⁿ|D the number|dac`,
  Microcontrollers: `Baud register, AVR|UBRR = F ÷ (16 × baud) − 1|F clock|baud
Timer compare, AVR|OCR = F × t ÷ prescaler − 1|CTC mode|timer
8051 machine cycle|T = 12 ÷ F|F crystal|t8051
8051 reload|Count = 65536 − t × F ÷ 12|Mode 1|t8051
8051 baud rate|Baud = F ÷ (384 × (256 − TH1))|SMOD = 0, timer 1 mode 2
PWM average|Vavg = duty × V|Duty from 0 to 1|pwm
ESP32 PWM limit|f × 2ⁿ ≤ 80 MHz|n bits of resolution
Amdahl's law|S = 1 ÷ ((1 − p) + p/s)|p improved part, s its speed-up
CPU time|T = instructions × CPI ÷ f|CPI cycles per instruction
Memory access time|AMAT = hit time + miss rate × penalty|Cache`,
  Communication: `AM signal|s = Ac(1 + m cos ωmt) cos ωct|m modulation index|am
AM total power|Pt = Pc × (1 + m²/2)|Pc carrier power|am
AM efficiency|η = m² ÷ (2 + m²)|33% at most|am
AM index|m = (Vmax − Vmin) ÷ (Vmax + Vmin)|From a scope|amidx
FM index|β = Δf ÷ fm|Δf deviation|fm
Carson's rule|BW = 2(Δf + fm)|FM bandwidth|fm
Nyquist rate|fs ≥ 2 × fmax|Sampling|pcm
PCM bit rate|R = n × fs|n bits per sample|pcm
Quantisation SNR|SQNR = 6.02n + 1.76 dB|Full-scale sine|pcm
Shannon capacity|C = B × log2(1 + S/N)|S/N as a ratio|shannon
Nyquist bandwidth|B = Rs ÷ 2|Rs symbols per second
Raised cosine|B = Rs(1 + α) ÷ 2|Baseband|mary
Entropy|H = −Σ p log2 p|Bits per symbol|entropy
Thermal noise|N = kTB|−174 dBm per Hz at 290 K|noise
Friis noise formula|F = F1 + (F2 − 1)/G1 + …|Ratios, not dB|friisn
BPSK error rate|Pe = Q(√(2Eb/N0))|Also QPSK|ber
FSK error rate|Pe = Q(√(Eb/N0))|Coherent|ber
Image frequency|fi = fs + 2 × IF|Superhet receiver|image
Decibels, power|dB = 10 × log10(P2/P1)|3 dB is double
Decibels, voltage|dB = 20 × log10(V2/V1)|6 dB is double`,
  'Signals and DSP': `Convolution|y(t) = ∫ x(τ) h(t − τ) dτ|Output of an LTI system|conv
Fourier transform|X(ω) = ∫ x(t) e^(−jωt) dt|Time to frequency
Fourier series|x(t) = Σ ck e^(jkω0t)|Periodic signals
Laplace transform|X(s) = ∫ x(t) e^(−st) dt|From 0 to ∞
Z transform|X(z) = Σ x[n] z⁻ⁿ|Discrete signals
DFT|X[k] = Σ x[n] e^(−j2πkn/N)|N points|dft
FFT cost|(N/2) × log2 N|Complex multiplies|fft
Bin width|Δf = fs ÷ N|Resolution|fft
Alias|fa = ¦f − N × fs¦|N nearest whole number|alias
Parseval|Σ¦x¦² = (1/N) Σ¦X¦²|Energy is the same
Bilinear transform|s = (2/T)(z − 1) ÷ (z + 1)|Analog to digital filter
Pre-warping|Ω = (2/T) tan(ω/2)|Before the bilinear transform
Butterworth|¦H¦² = 1 ÷ (1 + (ω/ωc)²ⁿ)|Flattest passband|butter
Bayes' rule|P(A¦B) = P(B¦A) P(A) ÷ P(B)|Probability
Mean and variance|σ² = E[X²] − (E[X])²|Random variables`,
  'EM waves': `Wavelength|λ = c ÷ (f√εr)|c = 3 × 10⁸ m/s|wave
Coulomb's law|F = q1q2 ÷ (4πεr²)|Force between charges
Gauss's law|∇·D = ρ|Maxwell 1
No magnetic charge|∇·B = 0|Maxwell 2
Faraday's law|∇×E = −∂B/∂t|Maxwell 3
Ampere's law|∇×H = J + ∂D/∂t|Maxwell 4
Force on a charge|F = q(E + v × B)|Lorentz
Poynting vector|S = E × H|Power per area
Wave impedance|η = √(μ/ε)|377 Ω in air|wave
Skin depth|δ = 1 ÷ √(πfμσ)|Current stays near the surface|skin
Line impedance|Z0 = √((R + jωL) ÷ (G + jωC))|√(L/C) without losses
Reflection|Γ = (ZL − Z0) ÷ (ZL + Z0)|0 is a perfect match|vswr
VSWR|(1 + ¦Γ¦) ÷ (1 − ¦Γ¦)|1 is best|vswr
Return loss|RL = −20 log10 ¦Γ¦|Bigger is better|vswr
Quarter-wave match|Zt = √(Z0 × ZL)|Real loads only|zin
Coax|Z0 = (60/√εr) ln(D/d)|D shield, d core|coax
Waveguide cutoff|fc = c ÷ 2a|TE10 mode|guide
Guide wavelength|λg = λ ÷ √(1 − (fc/f)²)|Longer than in air|guide
Snell's law|n1 sin θ1 = n2 sin θ2|Refraction|snell`,
  Control: `Closed loop|T = G ÷ (1 + GH)|Negative feedback|fb
Second-order system|ωn² ÷ (s² + 2ζωns + ωn²)|ζ damping, ωn frequency|second
Overshoot|Mp = e^(−πζ/√(1−ζ²))|As a fraction|second
Peak time|tp = π ÷ ωd|ωd = ωn√(1 − ζ²)|second
Settling time|ts = 4 ÷ (ζωn)|Within 2%|second
Rise time|tr = (π − acos ζ) ÷ ωd|0 to 100%|second
Position constant|Kp = lim G(s), s→0|Step error 1/(1 + Kp)|sse
Velocity constant|Kv = lim sG(s), s→0|Ramp error 1/Kv|sse
Acceleration constant|Ka = lim s²G(s), s→0|Parabola error 1/Ka|sse
PID|u = Kp e + Ki ∫e dt + Kd de/dt|e is the error|pid
Phase margin|PM = 180° + ∠G at gain 1|Aim for 45° or more
Gain margin|GM = −20 log ¦G¦ at −180°|Aim for 6 dB or more
Root locus centre|σ = (Σ poles − Σ zeros) ÷ (n − m)|Asymptotes meet here
State space|ẋ = Ax + Bu,  y = Cx + Du|G = C(sI − A)⁻¹B + D
Lead angle|sin φ = (1 − α) ÷ (1 + α)|Compensator|lead`,
  VLSI: `Switching power|P = α × C × V² × f|α activity|cmosp
Elmore delay|t = Σ Ri × Ci|Downstream resistance rule|elmore
Inverter threshold|VM = (Vdd − ¦Vtp¦ + rVtn) ÷ (1 + r)|r = √(kn/kp)|inverter
Gate oxide capacitance|Cox = εox ÷ tox|Per area
Logical effort|d = g × h + p|Delay in units of τ|effort
Best fan-out|F^(1/N), about 4|Per stage|effort
Body effect|Vt = Vt0 + γ(√(2φ + VSB) − √(2φ))|Threshold rises with VSB
Subthreshold slope|S = n × 60 mV per decade|At room temperature`,
  Wireless: `Cluster size|N = i² + ij + j²|Cells per cluster|cell
Reuse distance|D = R × √(3N)|R cell radius|cell
Signal to interference|S/I = (√(3N))ⁿ ÷ 6|n path loss exponent|cell
Free-space loss|L = 20 log d + 20 log f + 32.44|d in km, f in MHz|link
Friis equation|Pr = PtGtGr(λ/4πd)²|Line of sight|link
Two-ray model|Pr = PtGtGr ht²hr² ÷ d⁴|Far away|tworay
Doppler shift|fd = v ÷ λ|v speed|dopp
Coherence time|Tc = 0.423 ÷ fd|Channel is steady for this long|dopp
Coherence bandwidth|Bc = 1 ÷ (5στ)|στ delay spread|spread
Traffic|A = λ × H|Calls per hour × hours per call|erlang`,
  'Power and antennas': `Buck converter|Vo = D × Vin|D duty|buck
Boost converter|Vo = Vin ÷ (1 − D)|Steps up|boost
Buck-boost|Vo = −Vin × D ÷ (1 − D)|Inverted output|bb
SCR half wave|Vdc = (Vm/2π)(1 + cos α)|Resistor load|scr
SCR full bridge|Vdc = (2Vm/π) cos α|Steady current|scr
Three-phase bridge|Vdc = (3Vm/π) cos α|Line-to-line peak|scr
Motor back EMF|E = V − I × R|DC motor|dcm
Motor power|P = T × ω|T torque, ω in rad/s|dcm
Synchronous speed|Ns = 120f ÷ P|P poles|slip
Slip|s = (Ns − N) ÷ Ns|Induction motor|slip
Half-wave dipole|L = 0.95 × λ ÷ 2|About 143 ÷ f(MHz) metres|dipole
Dish gain|G = η(πD/λ)²|η about 0.6|dish
Effective aperture|Ae = Gλ² ÷ 4π|Any antenna
Far field|R > 2D² ÷ λ|D antenna size|dish
Radar range|R⁴ = PtG²λ²σ ÷ ((4π)³Pmin)|σ target size|radar
Orbit time|T = 2π√(r³/GM)|r from the centre of Earth|orbit
Numerical aperture|NA = √(n1² − n2²)|Optical fibre|fibre
V number|V = πd × NA ÷ λ|Single mode below 2.405|fibre`
}).map(([s, t]) => [s, t.split('\n').map(l => { const [name, f, note, calc] = l.split('|').map(x => x.replace(/¦/g, '|')); return { name, f, note, calc } })])

// Units: [symbol, name, how many base units]. Special ones carry [to base, from base].
const LG = { p: 1e-12, n: 1e-9, 'µ': 1e-6, m: 1e-3, '': 1, k: 1e3, M: 1e6, G: 1e9, T: 1e12 }, PN = { p: 'pico', n: 'nano', 'µ': 'micro', m: 'milli', '': '', k: 'kilo', M: 'mega', G: 'giga', T: 'tera' }
const si = (u, name, ps) => ps.split(',').map(p => [p + u, PN[p] + name, LG[p]])
const UNITS = {
  Length: [...si('m', 'metres', 'n,µ,m,,k'), ['cm', 'centimetres', .01], ['in', 'inches', .0254], ['mil', 'mil, used in PCB design', 2.54e-5], ['ft', 'feet', .3048], ['yd', 'yards', .9144], ['mi', 'miles', 1609.344], ['nmi', 'nautical miles', 1852]],
  Area: [['mm²', 'square millimetres', 1e-6], ['cm²', 'square centimetres', 1e-4], ['m²', 'square metres', 1], ['in²', 'square inches', 6.4516e-4], ['ft²', 'square feet', .09290304], ['cmil', 'circular mils, for wires', 5.067074790975e-10], ['acre', 'acres', 4046.8564224], ['ha', 'hectares', 1e4], ['km²', 'square kilometres', 1e6]],
  Volume: [['ml', 'millilitres', 1e-6], ['L', 'litres', 1e-3], ['m³', 'cubic metres', 1], ['cm³', 'cubic centimetres', 1e-6], ['in³', 'cubic inches', 1.6387064e-5], ['ft³', 'cubic feet', .028316846592], ['gal', 'US gallons', .003785411784], ['fl oz', 'US fluid ounces', 2.95735295625e-5]],
  Mass: [['mg', 'milligrams', 1e-6], ['g', 'grams', 1e-3], ['kg', 'kilograms', 1], ['t', 'tonnes', 1000], ['oz', 'ounces', .028349523125], ['lb', 'pounds', .45359237]],
  Temperature: [['°C', 'Celsius', [x => x + 273.15, x => x - 273.15]], ['°F', 'Fahrenheit', [x => (x + 459.67) * 5 / 9, x => x * 9 / 5 - 459.67]], ['K', 'kelvin', 1], ['°R', 'Rankine', 5 / 9]],
  Time: [...si('s', 'seconds', 'n,µ,m,'), ['min', 'minutes', 60], ['h', 'hours', 3600], ['day', 'days', 86400], ['week', 'weeks', 604800], ['year', 'years of 365.25 days', 31557600]],
  Speed: [['m/s', 'metres per second', 1], ['km/h', 'kilometres per hour', 1 / 3.6], ['mph', 'miles per hour', .44704], ['ft/s', 'feet per second', .3048], ['knot', 'knots', 1852 / 3600], ['c', 'speed of light', 299792458]],
  Acceleration: [['m/s²', 'metres per second squared', 1], ['g', 'gravity', 9.80665], ['ft/s²', 'feet per second squared', .3048]],
  Angle: [['°', 'degrees', Math.PI / 180], ['rad', 'radians', 1], ['turn', 'full turns', 2 * Math.PI], ['grad', 'gradians', Math.PI / 200], ['′', 'arc minutes', Math.PI / 10800], ['″', 'arc seconds', Math.PI / 648000]],
  Rotation: [['rpm', 'turns per minute', Math.PI / 30], ['rad/s', 'radians per second', 1], ['°/s', 'degrees per second', Math.PI / 180], ['rev/s', 'turns per second', 2 * Math.PI]],
  Force: [['N', 'newtons', 1], ['kN', 'kilonewtons', 1000], ['kgf', 'kilograms of force', 9.80665], ['gf', 'grams of force', .00980665], ['lbf', 'pounds of force', 4.4482216152605]],
  Pressure: [['Pa', 'pascals', 1], ['hPa', 'hectopascals, or millibar', 100], ['kPa', 'kilopascals', 1000], ['bar', 'bar', 1e5], ['atm', 'atmospheres', 101325], ['psi', 'pounds per square inch', 6894.757293168], ['mmHg', 'millimetres of mercury', 133.322387415]],
  Torque: [['N·m', 'newton metres', 1], ['mN·m', 'millinewton metres', .001], ['kg·cm', 'kilogram centimetres, for servos', .0980665], ['g·cm', 'gram centimetres', 9.80665e-5], ['oz·in', 'ounce inches', .00706155181422604], ['lb·ft', 'pound feet', 1.3558179483314]],
  Energy: [...si('J', 'joules', 'µ,m,,k,M'), ['Wh', 'watt hours', 3600], ['kWh', 'kilowatt hours, one unit on the bill', 3.6e6], ['cal', 'calories', 4.184], ['kcal', 'kilocalories', 4184], ['eV', 'electronvolts', 1.602176634e-19], ['BTU', 'British thermal units', 1055.05585262]],
  Power: [...si('W', 'watts', 'n,µ,m,,k,M'), ['hp', 'horsepower', 745.69987158227], ['PS', 'metric horsepower', 735.49875], ['BTU/h', 'BTU per hour', .29307107017]],
  'RF power': [['dBm', 'dB over 1 milliwatt', [x => 10 ** (x / 10 - 3), w => 10 * Math.log10(w) + 30]], ['dBW', 'dB over 1 watt', [x => 10 ** (x / 10), w => 10 * Math.log10(w)]], ['dBµV', 'dB over 1 microvolt, in 50 Ω', [x => (10 ** (x / 20) * 1e-6) ** 2 / 50, w => 20 * Math.log10(Math.sqrt(w * 50) * 1e6)]], ['Vrms', 'volts RMS, in 50 Ω', [x => x * x / 50, w => Math.sqrt(w * 50)]], ['Vpp', 'volts peak to peak, in 50 Ω', [x => x * x / 400, w => Math.sqrt(w * 400)]], ['mW', 'milliwatts', .001], ['W', 'watts', 1]],
  Decibels: [['dB (power)', 'power gain', [x => 10 ** (x / 10), r => 10 * Math.log10(r)]], ['× power', 'power ratio', 1], ['× voltage', 'voltage ratio', [x => x * x, r => Math.sqrt(r)]], ['Np', 'nepers', [x => Math.exp(2 * x), r => Math.log(r) / 2]]],
  Voltage: si('V', 'volts', 'n,µ,m,,k,M'), Current: [...si('A', 'amps', 'p,n,µ,m,,k')], Resistance: si('Ω', 'ohms', 'µ,m,,k,M,G'), Capacitance: si('F', 'farads', 'p,n,µ,m,'), Inductance: si('H', 'henries', 'p,n,µ,m,'),
  Charge: [...si('C', 'coulombs', 'p,n,µ,m,'), ['mAh', 'milliamp hours', 3.6], ['Ah', 'amp hours', 3600], ['e', 'electron charges', 1.602176634e-19]],
  Frequency: [...si('Hz', 'hertz', 'm,,k,M,G,T'), ['rpm', 'turns per minute', 1 / 60], ['rad/s', 'radians per second', 1 / (2 * Math.PI)]],
  'Data size': [['bit', 'bits', 1], ['B', 'bytes', 8], ['kB', 'kilobytes (1000)', 8e3], ['MB', 'megabytes', 8e6], ['GB', 'gigabytes', 8e9], ['TB', 'terabytes', 8e12], ['KiB', 'kibibytes (1024)', 8192], ['MiB', 'mebibytes', 8388608], ['GiB', 'gibibytes', 8589934592]],
  'Data speed': [...si('bit/s', 'bits per second', ',k,M,G'), ['B/s', 'bytes per second', 8], ['kB/s', 'kilobytes per second', 8e3], ['MB/s', 'megabytes per second', 8e6], ['GB/s', 'gigabytes per second', 8e9]],
  Magnetic: [...si('T', 'tesla', 'n,µ,m,'), ['G', 'gauss', 1e-4], ['mG', 'milligauss', 1e-7]],
  Conductance: si('S', 'siemens', 'n,µ,m,'),
  Illumination: [['lx', 'lux', 1], ['fc', 'foot-candles', 10.7639104167], ['klx', 'kilolux', 1000]]
}
const convert = (cat, x, from, to) => { const u = s => UNITS[cat].find(r => r[0] === s)[2], a = u(from), b = u(to), y = Array.isArray(a) ? a[0](x) : x * a; return Array.isArray(b) ? b[1](y) : y / b }

// Look-up tables: id, name, what it is, column titles, rows
const awg = n => { const d = .127 * 92 ** ((36 - n) / 39), a = Math.PI * d * d / 4; return [String(n), d.toFixed(3), a.toFixed(a < .1 ? 4 : 3), (1.68e-8 / a * 1e6 * 1000).toPrecision(3), (a * 4).toPrecision(2)] }
const TABLES = [
  ['const', 'Constants', 'Speed of light, charge and more', ['Name', 'Value'], [['Speed of light, c', '2.998 × 10⁸ m/s'], ['Electron charge, q', '1.602 × 10⁻¹⁹ C'], ['Planck, h', '6.626 × 10⁻³⁴ J·s'], ['Boltzmann, k', '1.381 × 10⁻²³ J/K'], ['Permittivity, ε0', '8.854 × 10⁻¹² F/m'], ['Permeability, μ0', '4π × 10⁻⁷ H/m'], ['Impedance of space', '376.7 Ω'], ['Electron mass', '9.109 × 10⁻³¹ kg'], ['Avogadro', '6.022 × 10²³ /mol'], ['Gravity, g', '9.807 m/s²'], ['Thermal voltage, 300 K', '25.85 mV'], ['Silicon band gap', '1.12 eV'], ['Germanium band gap', '0.66 eV'], ['GaAs band gap', '1.42 eV'], ['Silicon ni, 300 K', 'about 10¹⁰ /cm³'], ['Silicon εr', '11.7'], ['SiO₂ εr', '3.9']]],
  ['prefix', 'Prefixes', 'pico to tera', ['Name', 'Letter', 'Times'], [['tera', 'T', '10¹²'], ['giga', 'G', '10⁹'], ['mega', 'M', '10⁶'], ['kilo', 'k', '10³'], ['milli', 'm', '10⁻³'], ['micro', 'µ', '10⁻⁶'], ['nano', 'n', '10⁻⁹'], ['pico', 'p', '10⁻¹²'], ['femto', 'f', '10⁻¹⁵']]],
  ['awg', 'Wire sizes', 'AWG, mm and resistance', ['AWG', 'mm', 'mm²', 'Ω/km', 'Amps*'], [8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32].map(awg), '*A careful guide of 4 A per mm² of copper. Long or bundled wires need less.'],
  ['led', 'LED voltages', 'By colour', ['Colour', 'Voltage', 'Wavelength'], [['Infrared', '1.2 to 1.6 V', '940 nm'], ['Red', '1.8 to 2.2 V', '620 to 750 nm'], ['Yellow', '2.0 to 2.2 V', '590 nm'], ['Green', '2.0 to 3.4 V', '525 to 565 nm'], ['Blue', '3.0 to 3.5 V', '470 nm'], ['White', '3.0 to 3.5 V', 'mixed'], ['UV', '3.1 to 4.0 V', '395 nm']]],
  ['batt', 'Batteries', 'Voltages of common cells', ['Type', 'Normal', 'Full', 'Empty'], [['Alkaline AA/AAA', '1.5', '1.6', '0.9'], ['NiMH AA', '1.2', '1.45', '1.0'], ['Li-ion 18650', '3.7', '4.2', '3.0'], ['LiPo', '3.7', '4.2', '3.3'], ['LiFePO4', '3.2', '3.65', '2.5'], ['CR2032', '3.0', '3.2', '2.0'], ['Lead acid, 12 V', '12', '12.7', '11.8'], ['9 V block', '9', '9.6', '5.4']], 'In volts, for one cell. Never charge a lithium cell above its full voltage.'],
  ['logic', 'Logic levels', 'What counts as 0 and 1', ['Family', 'Low below', 'High above', 'Supply'], [['TTL', '0.8 V', '2.0 V', '5 V'], ['CMOS, 5 V', '1.5 V', '3.5 V', '5 V'], ['74HCT', '0.8 V', '2.0 V', '5 V'], ['LVCMOS, 3.3 V', '0.8 V', '2.0 V', '3.3 V'], ['ATmega328P', '1.5 V', '3.0 V', '5 V'], ['ESP32', '0.8 V', '2.5 V', '3.3 V']], 'A 3.3 V output can drive TTL and 74HCT inputs directly.'],
  ['bool', 'Boolean laws', 'For simplifying logic', ['Law', 'AND form', 'OR form'], [['Identity', 'A·1 = A', 'A+0 = A'], ['Null', 'A·0 = 0', 'A+1 = 1'], ['Same', 'A·A = A', 'A+A = A'], ['Opposite', "A·A' = 0", "A+A' = 1"], ['Swap', 'A·B = B·A', 'A+B = B+A'], ['Spread', 'A(B+C) = AB+AC', 'A+BC = (A+B)(A+C)'], ['Absorb', 'A(A+B) = A', 'A+AB = A'], ['De Morgan', "(AB)' = A'+B'", "(A+B)' = A'B'"], ['Double NOT', "(A')' = A", "(A')' = A"]]],
  ['ffx', 'Flip-flop excitation', 'Inputs needed for each change', ['Q → Q⁺', 'SR', 'JK', 'D', 'T'], [['0 → 0', '0 X', '0 X', '0', '0'], ['0 → 1', '1 0', '1 X', '1', '1'], ['1 → 0', '0 1', 'X 1', '0', '1'], ['1 → 1', 'X 0', 'X 0', '1', '0']], 'X means it does not matter.'],
  ['laplace', 'Laplace transforms', 'Common pairs', ['f(t)', 'F(s)'], [['δ(t)', '1'], ['1 (step)', '1/s'], ['t', '1/s²'], ['tⁿ', 'n!/sⁿ⁺¹'], ['e^(−at)', '1/(s + a)'], ['t e^(−at)', '1/(s + a)²'], ['sin ωt', 'ω/(s² + ω²)'], ['cos ωt', 's/(s² + ω²)'], ['e^(−at) sin ωt', 'ω/((s + a)² + ω²)'], ['e^(−at) cos ωt', '(s + a)/((s + a)² + ω²)'], ["f'(t)", 'sF(s) − f(0)'], ['∫ f dt', 'F(s)/s'], ['f(t − a)', 'e^(−as) F(s)']]],
  ['ztrans', 'Z transforms', 'Common pairs', ['x[n]', 'X(z)'], [['δ[n]', '1'], ['u[n]', 'z/(z − 1)'], ['n u[n]', 'z/(z − 1)²'], ['aⁿ u[n]', 'z/(z − a)'], ['n aⁿ u[n]', 'az/(z − a)²'], ['x[n − k]', 'z⁻ᵏ X(z)'], ['sin(ωn)', 'z sin ω/(z² − 2z cos ω + 1)'], ['cos(ωn)', 'z(z − cos ω)/(z² − 2z cos ω + 1)']]],
  ['fourier', 'Fourier transforms', 'Common pairs', ['x(t)', 'X(ω)'], [['δ(t)', '1'], ['1', '2πδ(ω)'], ['e^(−at) u(t)', '1/(a + jω)'], ['e^(−a|t|)', '2a/(a² + ω²)'], ['Pulse, width T', 'T sinc(ωT/2)'], ['cos ω0t', 'π[δ(ω − ω0) + δ(ω + ω0)]'], ['x(t − t0)', 'e^(−jωt0) X(ω)'], ['x(t)e^(jω0t)', 'X(ω − ω0)'], ['dx/dt', 'jω X(ω)'], ['x * h', 'X(ω) H(ω)']]],
  ['bands', 'Radio bands', 'Frequency names and uses', ['Band', 'Frequency', 'Used for'], [['LF', '30 to 300 kHz', 'Time signals'], ['MF', '0.3 to 3 MHz', 'AM radio'], ['HF', '3 to 30 MHz', 'Shortwave'], ['VHF', '30 to 300 MHz', 'FM radio, aircraft'], ['UHF', '0.3 to 3 GHz', 'Phones, Wi-Fi, GPS'], ['L', '1 to 2 GHz', 'GPS'], ['S', '2 to 4 GHz', 'Wi-Fi 2.4, Bluetooth'], ['C', '4 to 8 GHz', 'Wi-Fi 5, satellite TV'], ['X', '8 to 12 GHz', 'Radar'], ['Ku', '12 to 18 GHz', 'Dish TV'], ['K', '18 to 27 GHz', 'Radar'], ['Ka', '27 to 40 GHz', '5G, satellites']]],
  ['mat', 'Resistivity', 'How well materials conduct', ['Material', 'ρ at 20 °C (Ω·m)'], [['Silver', '1.59 × 10⁻⁸'], ['Copper', '1.68 × 10⁻⁸'], ['Gold', '2.44 × 10⁻⁸'], ['Aluminium', '2.65 × 10⁻⁸'], ['Iron', '9.7 × 10⁻⁸'], ['Solder', 'about 1.5 × 10⁻⁷'], ['Nichrome', '1.1 × 10⁻⁶'], ['Silicon, pure', 'about 2.3 × 10³'], ['Glass', '10¹⁰ to 10¹⁴']]],
  ['trig', 'Trigonometry', 'Useful identities', ['Identity', 'Equals'], [['sin²x + cos²x', '1'], ['sin 2x', '2 sin x cos x'], ['cos 2x', '1 − 2 sin²x'], ['sin(a ± b)', 'sin a cos b ± cos a sin b'], ['cos(a ± b)', 'cos a cos b ∓ sin a sin b'], ['2 cos a cos b', 'cos(a−b) + cos(a+b)'], ['2 sin a sin b', 'cos(a−b) − cos(a+b)'], ['e^(jx)', 'cos x + j sin x']]],
  ['greek', 'Greek letters', 'And what they stand for', ['Letter', 'Name', 'Often means'], [['α', 'alpha', 'Current gain, firing angle'], ['β', 'beta', 'Transistor gain, feedback'], ['Γ', 'gamma', 'Reflection'], ['δ', 'delta', 'Skin depth, impulse'], ['ε', 'epsilon', 'Permittivity'], ['ζ', 'zeta', 'Damping'], ['η', 'eta', 'Efficiency'], ['θ', 'theta', 'Angle, thermal resistance'], ['λ', 'lambda', 'Wavelength'], ['μ', 'mu', 'Mobility, permeability'], ['ρ', 'rho', 'Resistivity'], ['σ', 'sigma', 'Conductivity'], ['τ', 'tau', 'Time constant'], ['φ', 'phi', 'Phase, flux'], ['ω', 'omega', 'Angular frequency'], ['Ω', 'omega', 'Ohms']]],
  ['i2c', 'I2C addresses', 'Common modules', ['Module', 'Address'], [['OLED screen, SSD1306', '0x3C or 0x3D'], ['LCD backpack, PCF8574', '0x27 or 0x3F'], ['MPU6050 motion', '0x68 or 0x69'], ['BMP280, BME280', '0x76 or 0x77'], ['BMP180', '0x77'], ['DS3231 clock', '0x68'], ['ADS1115 ADC', '0x48 to 0x4B'], ['PCA9685 servo driver', '0x40'], ['INA219 current', '0x40'], ['BH1750 light', '0x23 or 0x5C'], ['VL53L0X distance', '0x29'], ['AHT20 humidity', '0x38']], 'MPU6050 and DS3231 clash at 0x68. Join AD0 on the MPU6050 to 3.3 V to move it.'],
  ['uart', 'Baud rates', 'Common serial speeds', ['Baud', 'One byte takes'], [9600, 19200, 38400, 57600, 115200, 230400, 460800, 921600].map(b => [String(b), (1e7 / b).toPrecision(3) + ' µs']), '10 bits for each byte: 1 start, 8 data, 1 stop.']
].map(([id, name, desc, head, rows, note]) => ({ id, name, desc, head, rows, note }))
if (typeof module !== 'undefined') module.exports = { FORM, UNITS, convert, TABLES }
