/* Grade 11 Physical Sciences, Terms 1–4 (CAPS). */
const PS11C = "Chemistry", PS11P = "Physics";
topic11("g11-phys-vectors","phys",1,PS11P,"Vectors in two dimensions",
`<h2>Resultant vectors</h2>
<p>The <b>resultant</b> is the single vector with the same effect as all the vectors together.</p>
<ul><li>Vectors at right angles: R² = x² + y² (Pythagoras); direction from tan θ = opposite/adjacent.</li>
<li><b>Tail-to-head method</b>: draw vectors one after another; the resultant goes from the first tail to the last head.</li>
<li><b>Resolving</b>: a vector F at angle θ to the horizontal has components F<sub>x</sub> = F cos θ and F<sub>y</sub> = F sin θ.</li></ul>
<div class="ex"><b>Example</b>3 N east and 4 N north ⇒ R = 5 N at 53,1° north of east.</div>
<div class="key">If the vectors form a closed polygon (head to tail), the resultant is zero: the object is in equilibrium.</div>`,
[["Resultant of 6 N east and 8 N north.","10 N",["14 N","2 N","48 N"],"√(36 + 64).","Pythagoras."],
 ["Horizontal component of 10 N at 60° to the horizontal.","5 N",["8,66 N","10 N","6 N"],"10 cos 60°.","Cos for the side next to the angle."],
 ["A resultant of zero means the object is in …","equilibrium",["free fall","acceleration","motion only"],"Forces balance.","Net force."]],
[["Vertical component of 20 N at 30° above the horizontal.","10 N",["17,3 N","20 N","15 N"],"20 sin 30°."],
 ["Resultant of 5 N east and 5 N west.","0 N",["10 N","5 N","25 N"],"Opposite directions cancel."],
 ["In the tail-to-head method the resultant goes from …","the tail of the first to the head of the last",["the head of the first to the tail of the last","the middle","the longest vector"],"Construction."],
 ["Direction of 3 N east + 4 N north (from east).","53,1° north of east",["36,9° north of east","45°","90°"],"tan θ = 4/3."],
 ["A vector has …","magnitude and direction",["magnitude only","direction only","neither"],"Definition."],
 ["Three forces form a closed triangle head to tail. The resultant is …","zero",["the biggest force","the sum of magnitudes","undefined"],"Closed polygon."],
 ["Which is a scalar?","mass",["force","displacement","velocity"],"No direction."],
 ["Components of a 50 N force at 37° (cos 37° ≈ 0,8): horizontal ≈ …","40 N",["30 N","50 N","20 N"],"50 × 0,8."]],
[["Forces 12 N east and 5 N south act on a box. Resultant?","13 N at 22,6° south of east",["17 N east","7 N east","13 N north"],"√(144 + 25); tan θ = 5/12."],
 ["A 30 N force is pulled at 30° above the horizontal on a box. Which component moves it along the floor?","26 N horizontal",["15 N vertical","30 N","15 N horizontal"],"30 cos 30°."]]);

topic11("g11-phys-newton","phys",1,PS11P,"Newton's laws and gravitation",
`<h2>Forces</h2>
<p>Weight w = mg (g = 9,8 m·s⁻²), normal force N, friction (static f<sub>s</sub> ≤ μ<sub>s</sub>N; kinetic f<sub>k</sub> = μ<sub>k</sub>N), tension, applied force.</p>
<h2>Newton's laws</h2>
<ol><li><b>First law (inertia)</b>: an object stays at rest or moves at constant velocity unless a resultant force acts on it.</li>
<li><b>Second law</b>: F<sub>net</sub> = ma, in the direction of the resultant force.</li>
<li><b>Third law</b>: when A exerts a force on B, B exerts an equal and opposite force on A.</li></ol>
<h2>Newton's law of universal gravitation</h2>
<p>F = Gm₁m₂/r², G = 6,67 × 10⁻¹¹ N·m²·kg⁻². Double the distance ⇒ force ÷ 4.</p>
<div class="key">Draw a free-body diagram first, then write F<sub>net</sub> = ma for each object.</div>`,
[["Weight of a 5 kg mass (g = 9,8).","49 N",["5 N","9,8 N","0,51 N"],"5 × 9,8.","w = mg."],
 ["F_net = 20 N, m = 4 kg. a = …","5 m·s⁻²",["80 m·s⁻²","0,2 m·s⁻²","24 m·s⁻²"],"20 ÷ 4.","F = ma."],
 ["Passengers lurch forward when a taxi brakes because of …","inertia (Newton's first law)",["the third law","gravity","friction on the seat"],"They keep moving.","Resistance to change."]],
[["Newton's third law pairs act on …","different objects",["the same object","only moving objects","only the Earth"],"A on B, B on A."],
 ["Kinetic friction with μ_k = 0,3 and N = 100 N.","30 N",["300 N","3 N","0,3 N"],"μN."],
 ["Distance between two masses doubles. Gravitational force becomes …","¼ of the original",["½","double","4 times"],"Inverse square."],
 ["Both masses double, distance unchanged. Force becomes …","4 times",["2 times","the same","½"],"m₁m₂ × 4."],
 ["A box moves at constant velocity. The net force is …","zero",["equal to its weight","forward","backward"],"First law."],
 ["The normal force on a box on a flat floor equals …","its weight (if no other vertical forces)",["zero","the friction","the applied force"],"Balance."],
 ["Static friction is …","up to a maximum μ_sN",["always μ_sN","zero","bigger than kinetic always by 2"],"It adjusts."],
 ["A rocket pushes gases backwards; the gases push the rocket forwards. This is …","Newton's third law",["Newton's first law","inertia","gravitation"],"Action-reaction."]],
[["A 10 kg box is pulled with 50 N; friction is 20 N. Acceleration?","3 m·s⁻²",["5 m·s⁻²","7 m·s⁻²","2 m·s⁻²"],"(50 − 20)/10."],
 ["Two blocks (2 kg and 3 kg) are pushed together on a frictionless floor with 10 N. Force of the 2 kg block on the 3 kg block?","6 N",["10 N","4 N","2 N"],"a = 2 m·s⁻²; 3 × 2."]]);

topic11("g11-phys-molecules","phys",2,PS11C,"Atomic combinations: molecular structure",
`<h2>Covalent bonding</h2>
<p>Atoms share electron pairs. <b>Lewis diagrams</b> show valence electrons; lone pairs are unshared.</p>
<h2>Electronegativity (EN)</h2>
<div class="tbl"><table><tr><th>ΔEN</th><th>Bond</th></tr>
<tr><td>0</td><td>non-polar covalent</td></tr><tr><td>0 – 1</td><td>weak polar covalent</td></tr>
<tr><td>1 – 2,1</td><td>strong polar covalent</td></tr><tr><td>&gt; 2,1</td><td>ionic</td></tr></table></div>
<h2>Molecular shape (VSEPR)</h2>
<div class="tbl"><table><tr><th>Shape</th><th>Example</th></tr>
<tr><td>Linear</td><td>CO₂</td></tr><tr><td>Trigonal planar</td><td>BF₃</td></tr><tr><td>Tetrahedral</td><td>CH₄</td></tr>
<tr><td>Trigonal pyramidal</td><td>NH₃</td></tr><tr><td>Angular (bent)</td><td>H₂O</td></tr></table></div>
<p>A molecule with polar bonds can still be non-polar if it is symmetrical (CO₂, CH₄).</p>
<div class="key">Bond length decreases and bond energy increases as bonds go single → double → triple.</div>`,
[["Shape of a water molecule.","angular (bent)",["linear","tetrahedral","trigonal planar"],"2 bonds, 2 lone pairs.","Lone pairs push."],
 ["ΔEN = 0 means the bond is …","non-polar covalent",["ionic","strong polar","metallic"],"Equal sharing.","Same atoms."],
 ["Shape of CH₄.","tetrahedral",["trigonal planar","linear","pyramidal"],"4 bonding pairs.","109,5°."]],
[["Shape of NH₃.","trigonal pyramidal",["trigonal planar","tetrahedral","angular"],"3 bonds + 1 lone pair."],
 ["CO₂ is non-polar because …","it is linear and symmetrical",["C=O bonds are non-polar","it has lone pairs on C","it is ionic"],"Dipoles cancel."],
 ["ΔEN = 2,5 suggests …","ionic bonding",["non-polar covalent","weak polar","metallic"],"> 2,1."],
 ["A lone pair is …","a pair of valence electrons not used in bonding",["a shared pair","an ion","a proton pair"],"Definition."],
 ["Which bond is shortest?","C≡C",["C=C","C–C","they are equal"],"Triple bonds are shortest."],
 ["Which bond needs the most energy to break?","N≡N",["N=N","N–N","H–H"],"Triple bond."],
 ["Electronegativity is …","the tendency of an atom to attract a bonding pair",["the number of protons","the size of the atom","the charge on an ion"],"Definition."],
 ["Shape of BF₃.","trigonal planar",["trigonal pyramidal","tetrahedral","linear"],"3 bonds, no lone pairs on B."]],
[["Which molecule is polar?","H₂O",["CO₂","CH₄","CCl₄"],"Bent shape; dipoles don't cancel."],
 ["A dative (coordinate) covalent bond forms in NH₄⁺ when …","N donates its lone pair to H⁺",["H donates electrons to N","two N atoms share","an electron is transferred"],"Both electrons from one atom."]]);

topic11("g11-phys-imf","phys",2,PS11C,"Intermolecular forces",
`<h2>Types of intermolecular forces (Van der Waals forces)</h2>
<div class="tbl"><table><tr><th>Force</th><th>Between</th><th>Strength</th></tr>
<tr><td>London (dispersion) forces</td><td>non-polar molecules</td><td>weakest</td></tr>
<tr><td>Dipole–dipole</td><td>polar molecules</td><td>medium</td></tr>
<tr><td>Hydrogen bonds</td><td>H bonded to N, O or F</td><td>strongest IMF</td></tr></table></div>
<p>Ion–dipole forces act between ions and polar molecules (salt dissolving in water).</p>
<h2>Effects of stronger IMF</h2>
<p>Higher melting and boiling point, higher viscosity, higher surface tension, lower vapour pressure.</p>
<h2>Water's special properties</h2>
<p>High specific heat capacity, high heat of vaporisation, ice is less dense than water (floats) — all due to hydrogen bonding.</p>
<div class="key">Intermolecular forces are between molecules; intramolecular forces (bonds) are inside molecules and are much stronger.</div>`,
[["Strongest intermolecular force.","hydrogen bonding",["London forces","dipole–dipole","induced dipole"],"H with N, O or F.","Water has it."],
 ["Forces between non-polar molecules.","London (dispersion) forces",["hydrogen bonds","ion–dipole","ionic bonds"],"Temporary dipoles.","Weakest."],
 ["Stronger IMF ⇒ boiling point is …","higher",["lower","unchanged","zero"],"More energy needed.","Hold tighter."]],
[["Ice floats because …","hydrogen bonds give it an open structure, so it is less dense",["it contains air","it is heavier","it is non-polar"],"Open lattice."],
 ["Which has hydrogen bonding?","NH₃",["CH₄","HCl","CO₂"],"H on N."],
 ["Stronger IMF ⇒ vapour pressure is …","lower",["higher","unchanged","infinite"],"Fewer molecules escape."],
 ["HCl molecules are held by …","dipole–dipole forces",["hydrogen bonds","ionic bonds","no forces"],"Polar, but Cl is not N, O or F."],
 ["Salt dissolving in water involves …","ion–dipole forces",["London forces only","covalent bonds forming","metallic bonds"],"Ions and polar water."],
 ["Intramolecular forces are …","chemical bonds inside a molecule",["forces between molecules","always weak","only in gases"],"Within."],
 ["Water's high specific heat capacity helps …","moderate climate near oceans",["water boil quickly","ice sink","salt melt"],"Absorbs heat slowly."],
 ["Among the noble gases, the boiling point increases down the group because …","bigger atoms have stronger London forces",["they form hydrogen bonds","they become ionic","they become polar"],"More electrons."]],
[["Why does ethanol (C₂H₅OH) boil at 78 °C but dimethyl ether (same formula) at −24 °C?","ethanol has hydrogen bonds (O–H)",["ether is heavier","ether has hydrogen bonds","ethanol is non-polar"],"O–H group."],
 ["Arrange by boiling point (low → high): CH₄, HCl, H₂O.","CH₄, HCl, H₂O",["H₂O, HCl, CH₄","HCl, CH₄, H₂O","CH₄, H₂O, HCl"],"London < dipole–dipole < H-bonds."]]);

topic11("g11-phys-optics","phys",2,PS11P,"Geometrical optics: refraction",
`<h2>Refraction</h2>
<p>Light bends when it changes speed going into a medium with a different <b>refractive index</b> n = c/v (c = 3 × 10⁸ m·s⁻¹).</p>
<ul><li>Into a denser medium (higher n): slows down, bends <b>towards</b> the normal.</li>
<li>Into a less dense medium: speeds up, bends <b>away</b> from the normal.</li></ul>
<h2>Snell's law</h2><p>n₁ sin θ₁ = n₂ sin θ₂.</p>
<h2>Total internal reflection</h2>
<p>Happens when light goes from a denser to a less dense medium and the angle of incidence is greater than the <b>critical angle</b> (where the refracted angle = 90°). sin θ<sub>c</sub> = n₂/n₁. Used in optical fibres and endoscopes.</p>
<div class="key">Angles are always measured from the normal, not from the surface.</div>`,
[["Refractive index n = …","c/v",["v/c","c × v","λf"],"Speed in vacuum ÷ speed in medium.","c over v."],
 ["Light enters glass from air. It bends …","towards the normal",["away from the normal","not at all","back"],"Slows down.","Denser."],
 ["Total internal reflection needs light to go from …","a denser to a less dense medium",["less dense to denser","air to glass","vacuum to air"],"Condition.","Out of the glass."]],
[["n of a medium where light travels at 2 × 10⁸ m·s⁻¹.","1,5",["0,67","6","2"],"3/2."],
 ["Snell's law.","n₁ sin θ₁ = n₂ sin θ₂",["n₁θ₁ = n₂θ₂","sin θ₁ = sin θ₂","n₁/sin θ₁ = n₂ sin θ₂"],"Formula."],
 ["At the critical angle, the angle of refraction is …","90°",["0°","45°","180°"],"Grazes the surface."],
 ["Optical fibres work by …","total internal reflection",["refraction only","diffraction","absorption"],"Light bounces inside."],
 ["Angles of incidence are measured from the …","normal",["surface","horizon","lens"],"Perpendicular line."],
 ["Light from water (n = 1,33) into air (n = 1). Refracted angle is …","bigger than the incident angle",["smaller","equal","zero"],"Away from the normal."],
 ["Optical density is related to …","refractive index",["mass density","temperature","colour only"],"Higher n = optically denser."],
 ["Air n = 1, glass n = 1,5, incident angle 30°. sin θ₂ = …","1/3",["0,75","0,5","1,5"],"1 × 0,5 = 1,5 sin θ₂."]],
[["Critical angle for glass (n = 1,5) to air.","41,8°",["30°","48,6°","60°"],"sin θc = 1/1,5."],
 ["A pencil in water looks bent because …","light from it refracts at the water surface",["water magnifies","light reflects off the pencil","the pencil bends"],"Change of speed."]]);

topic11("g11-phys-waves2d","phys",3,PS11P,"2D and 3D wavefronts: diffraction",
`<h2>Huygens' principle</h2><p>Every point on a wavefront is a source of secondary wavelets; the new wavefront is the tangent to these wavelets.</p>
<h2>Diffraction</h2>
<p>The spreading of a wave as it passes through an opening or around an obstacle. Diffraction is greatest when the slit width is about the same as (or smaller than) the wavelength: degree of diffraction ∝ λ/w.</p>
<h2>Single-slit pattern</h2><p>A bright central band with dimmer bands on each side. Dark bands (destructive interference) where sin θ = mλ/a.</p>
<div class="key">Diffraction of light through a narrow slit is evidence that light behaves as a wave.</div>`,
[["Diffraction is …","the spreading of waves through an opening or around an obstacle",["bending at a boundary of two media","bouncing off a surface","absorption"],"Definition.","Spreading."],
 ["Diffraction is greatest when the slit is …","about the same size as the wavelength",["much wider than the wavelength","very long","coloured"],"λ/w large.","Narrow."],
 ["Huygens: every point on a wavefront acts as …","a source of secondary wavelets",["a mirror","a lens","a node"],"Principle.","New little waves."]],
[["Red light diffracts more than blue light because red has …","a longer wavelength",["a higher frequency","more energy","a shorter wavelength"],"λ/w."],
 ["The central band in a single-slit pattern is …","the brightest and widest",["dark","the narrowest","coloured blue"],"Pattern."],
 ["Diffraction is evidence for the …","wave nature of light",["particle nature only","speed of light","mass of light"],"Waves spread."],
 ["Making the slit narrower makes the central band …","wider",["narrower","disappear","brighter"],"More diffraction."],
 ["Dark bands are due to …","destructive interference",["constructive interference","reflection","refraction"],"Waves cancel."],
 ["Sound bends around buildings because …","its wavelength is similar to the size of the gaps",["it is a light wave","it travels slowly","it refracts in air"],"Long wavelengths."],
 ["Interference where crest meets crest is …","constructive",["destructive","total","none"],"Adds up."],
 ["Degree of diffraction is proportional to …","λ/w",["w/λ","λ × w","f/w"],"Formula idea."]],
[["Single slit of width a; first dark band at angle θ when …","sin θ = λ/a",["sin θ = a/λ","θ = λa","tan θ = a"],"m = 1."],
 ["Why can you hear someone around a corner but not see them?","sound's wavelength (~1 m) diffracts around doorways; light's (~500 nm) does not",["sound is faster","light is absorbed by walls","sound reflects"],"λ vs gap size."]]);

topic11("g11-phys-gases","phys",3,PS11C,"Ideal gases and the gas laws",
`<h2>The gas laws (T in kelvin: K = °C + 273)</h2>
<div class="tbl"><table><tr><th>Law</th><th>Constant</th><th>Relationship</th></tr>
<tr><td>Boyle</td><td>T</td><td>p₁V₁ = p₂V₂ (p ∝ 1/V)</td></tr>
<tr><td>Charles</td><td>p</td><td>V₁/T₁ = V₂/T₂ (V ∝ T)</td></tr>
<tr><td>Gay-Lussac (pressure–temperature)</td><td>V</td><td>p₁/T₁ = p₂/T₂</td></tr>
<tr><td>General gas law</td><td>—</td><td>p₁V₁/T₁ = p₂V₂/T₂</td></tr>
<tr><td>Ideal gas equation</td><td>—</td><td>pV = nRT, R = 8,31 J·K⁻¹·mol⁻¹</td></tr></table></div>
<p>In pV = nRT use SI units: p in Pa, V in m³ (1 dm³ = 10⁻³ m³), T in K.</p>
<h2>Kinetic theory</h2><p>Real gases behave ideally at low pressure and high temperature (molecules far apart, small IMF).</p>
<div class="key">Always convert °C to K before using a gas law.</div>`,
[["25 °C in kelvin.","298 K",["248 K","25 K","−248 K"],"25 + 273.","Add 273."],
 ["Boyle's law: temperature is kept …","constant",["rising","at 0 °C","at 273 K only"],"p and V vary.","Isothermal."],
 ["Pressure doubles at constant T. Volume …","halves",["doubles","stays the same","quadruples"],"Inverse.","Boyle."]],
[["Charles's law: at constant pressure, V is proportional to …","absolute temperature",["pressure","1/T","mass only"],"V ∝ T."],
 ["A gas at 300 K is heated to 600 K at constant volume. Pressure …","doubles",["halves","stays the same","quadruples"],"p ∝ T."],
 ["R in pV = nRT is …","8,31 J·K⁻¹·mol⁻¹",["6,02 × 10²³","9,8","22,4"],"Gas constant."],
 ["2 dm³ in m³.","2 × 10⁻³ m³",["2 × 10³ m³","0,2 m³","2000 m³"],"÷ 1000."],
 ["Real gases deviate from ideal behaviour at …","high pressure and low temperature",["low pressure and high temperature","room conditions only","all conditions"],"Molecules close, IMF matter."],
 ["At constant T, V = 4 dm³ at 100 kPa. At 200 kPa, V = …","2 dm³",["8 dm³","4 dm³","1 dm³"],"p₁V₁ = p₂V₂."],
 ["Absolute zero is …","0 K (−273 °C)",["0 °C","273 K","−100 °C"],"Lowest temperature."],
 ["Gas pressure is caused by …","molecules colliding with the container walls",["molecules attracting each other","gravity","the container's weight"],"Kinetic theory."]],
[["n for a gas: p = 100 kPa, V = 24,9 dm³, T = 300 K.","≈ 1 mol",["≈ 10 mol","≈ 0,1 mol","≈ 100 mol"],"(100000 × 0,0249)/(8,31 × 300)."],
 ["A gas at 27 °C and 200 kPa occupies 3 dm³. At 127 °C and 100 kPa, V = …","8 dm³",["6 dm³","4,5 dm³","2 dm³"],"V₂ = 200×3×400/(300×100)."]]);

topic11("g11-phys-stoich","phys",3,PS11C,"Quantitative aspects of chemical change",
`<h2>Key formulas</h2>
<div class="tbl"><table><tr><th>Quantity</th><th>Formula</th></tr>
<tr><td>Moles from mass</td><td>n = m/M</td></tr><tr><td>Concentration</td><td>c = n/V (mol·dm⁻³)</td></tr>
<tr><td>Gas at STP</td><td>n = V/22,4 dm³</td></tr><tr><td>Particles</td><td>N = n × 6,02 × 10²³</td></tr></table></div>
<h2>Stoichiometry</h2><p>Use the mole ratio from the balanced equation. The <b>limiting reagent</b> is used up first and decides how much product forms.</p>
<h2>Percentage yield and purity</h2><p>% yield = actual/theoretical × 100. % purity = mass of pure substance / mass of sample × 100.</p>
<h2>Empirical formula</h2><p>Convert % or mass to moles, divide by the smallest, round to whole-number ratio.</p>
<div class="key">Balance the equation first; the coefficients are mole ratios.</div>`,
[["Moles in 36 g of water (M = 18 g·mol⁻¹).","2 mol",["0,5 mol","648 mol","18 mol"],"36/18.","n = m/M."],
 ["Concentration of 0,5 mol in 250 cm³.","2 mol·dm⁻³",["0,125 mol·dm⁻³","125 mol·dm⁻³","0,5 mol·dm⁻³"],"0,5/0,25.","V in dm³."],
 ["Volume of 2 mol of gas at STP.","44,8 dm³",["22,4 dm³","11,2 dm³","2 dm³"],"2 × 22,4.","22,4 per mole."]],
[["The limiting reagent is …","the reactant that is used up first",["the one in excess","the product","the catalyst"],"Limits product."],
 ["2H₂ + O₂ → 2H₂O. Moles of O₂ needed for 4 mol H₂.","2 mol",["4 mol","1 mol","8 mol"],"Ratio 2:1."],
 ["Theoretical yield 20 g, actual 15 g. % yield = …","75%",["133%","25%","15%"],"15/20 × 100."],
 ["Empirical formula of a compound with C:H mole ratio 1:2.","CH₂",["C₂H","CH₄","C₂H₄ only"],"Simplest ratio."],
 ["Particles in 0,5 mol.","3,01 × 10²³",["6,02 × 10²³","1,2 × 10²⁴","0,5"],"0,5 × 6,02 × 10²³."],
 ["M of CO₂ (C = 12, O = 16).","44 g·mol⁻¹",["28 g·mol⁻¹","32 g·mol⁻¹","60 g·mol⁻¹"],"12 + 32."],
 ["A 50 g sample contains 40 g of pure CaCO₃. % purity = …","80%",["40%","125%","20%"],"40/50 × 100."],
 ["Mass of 0,25 mol NaCl (M = 58,5).","14,6 g",["234 g","58,5 g","0,004 g"],"0,25 × 58,5."]],
[["3 mol H₂ reacts with 2 mol N₂ (N₂ + 3H₂ → 2NH₃). Limiting reagent?","H₂",["N₂","NH₃","neither"],"2 mol N₂ needs 6 mol H₂."],
 ["A compound is 40% C, 6,7% H, 53,3% O. Empirical formula?","CH₂O",["C₂H₄O","CHO","CH₄O"],"3,33 : 6,7 : 3,33 = 1:2:1."]]);

topic11("g11-phys-electrostatics","phys",4,PS11P,"Electrostatics: Coulomb's law and electric fields",
`<h2>Coulomb's law</h2><p>F = kQ₁Q₂/r², k = 9 × 10⁹ N·m²·C⁻². Like charges repel; unlike charges attract.</p>
<h2>Electric field</h2>
<ul><li>A region where a charge experiences a force. E = F/q (N·C⁻¹).</li>
<li>Field of a point charge: E = kQ/r².</li>
<li>Field lines point away from positive and towards negative charges; they never cross.</li></ul>
<div class="ex"><b>Example</b>Two charges 1 m apart; move them to 2 m: force becomes ¼. Double one charge: force doubles.</div>
<div class="key">The direction of E is the direction of the force on a positive test charge.</div>`,
[["Coulomb's constant k = …","9 × 10⁹ N·m²·C⁻²",["6,67 × 10⁻¹¹","1,6 × 10⁻¹⁹","3 × 10⁸"],"Value.","Nine billion."],
 ["Like charges …","repel",["attract","have no force","cancel"],"Rule.","Same sign."],
 ["Field lines point … a positive charge.","away from",["towards","around","into"],"Convention.","Positive test charge pushed."]],
[["Distance is halved. Coulomb force becomes …","4 times bigger",["2 times bigger","half","¼"],"1/r²."],
 ["E = F/q. F = 6 N, q = 2 C. E = …","3 N·C⁻¹",["12 N·C⁻¹","8 N·C⁻¹","0,33 N·C⁻¹"],"6/2."],
 ["Electric field lines …","never cross",["always cross","form circles around charges","point to positive charges"],"Rule."],
 ["One charge triples. Force becomes …","3 times bigger",["9 times","⅓","the same"],"F ∝ Q₁Q₂."],
 ["Unit of electric field.","N·C⁻¹",["C","V·A","N·m"],"Force per charge."],
 ["Charge of an electron.","−1,6 × 10⁻¹⁹ C",["+1,6 × 10⁻¹⁹ C","9,11 × 10⁻³¹ C","−1 C"],"Elementary charge."],
 ["Field of a point charge E = …","kQ/r²",["kQ₁Q₂/r²","kQ/r","Q/r²"],"Single charge."],
 ["Field lines close together mean the field is …","strong",["weak","zero","negative"],"Density."]],
[["Charges +2 μC and −3 μC are 0,3 m apart. Force?","0,6 N attraction",["0,6 N repulsion","0,2 N","6 N attraction"],"9×10⁹ × 6×10⁻¹²/0,09."],
 ["E at 0,5 m from a +5 μC charge.","1,8 × 10⁵ N·C⁻¹ away from the charge",["9 × 10⁴ N·C⁻¹","1,8 × 10⁵ towards","4,5 × 10⁴"],"9×10⁹ × 5×10⁻⁶/0,25."]]);

topic11("g11-phys-em","phys",4,PS11P,"Electromagnetism and electric circuits",
`<h2>Magnetic effect of a current</h2><p>A current-carrying conductor has a magnetic field around it. Right-hand rule: thumb in the direction of current, fingers curl with the field.</p>
<h2>Faraday's law</h2>
<p>A changing magnetic flux induces an emf: emf = −N ΔΦ/Δt, with flux Φ = BA cos θ. The faster the change or the more turns, the bigger the emf.</p>
<h2>Ohm's law and circuits</h2>
<ul><li>V = IR at constant temperature.</li><li>Series: R = R₁ + R₂ + …; same current.</li>
<li>Parallel: 1/R = 1/R₁ + 1/R₂ + …; same voltage.</li>
<li>Power P = VI = I²R = V²/R; energy W = Pt.</li></ul>
<div class="key">Electrical energy costs: kWh = kW × hours; multiply by the price per kWh.</div>`,
[["Ohm's law.","V = IR",["V = I/R","P = IR","I = VR"],"Formula.","VIR."],
 ["Two 6 Ω resistors in series.","12 Ω",["3 Ω","6 Ω","36 Ω"],"Add.","Series adds."],
 ["Two 6 Ω resistors in parallel.","3 Ω",["12 Ω","6 Ω","1/3 Ω"],"Product over sum.","Less than the smallest."]],
[["Power of a device with V = 230 V, I = 2 A.","460 W",["115 W","232 W","0,87 W"],"VI."],
 ["Faraday's law: induced emf depends on the rate of change of …","magnetic flux",["resistance","charge","mass"],"ΔΦ/Δt."],
 ["More turns in the coil ⇒ induced emf …","increases",["decreases","stays the same","becomes zero"],"N."],
 ["Magnetic flux Φ = …","BA cos θ",["B/A","BIL","qvB"],"Formula."],
 ["A 2 kW heater for 3 hours uses …","6 kWh",["1,5 kWh","5 kWh","6000 kWh"],"2 × 3."],
 ["In parallel, each branch has the same …","potential difference",["current","resistance","power"],"Rule."],
 ["P = I²R: I = 2 A, R = 5 Ω.","20 W",["10 W","50 W","4 W"],"4 × 5."],
 ["A magnet held still inside a coil induces …","no emf",["a large emf","an AC current","a DC current"],"No change in flux."]],
[["Resistors 4 Ω in series with (6 Ω ∥ 3 Ω), battery 12 V. Total current?","2 A",["1 A","0,92 A","3 A"],"R = 4 + 2 = 6 Ω."],
 ["Cost of running a 1 500 W kettle for 20 minutes a day for 30 days at R3 per kWh.","R45",["R90","R4 500","R1,50"],"1,5 × ⅓ × 30 = 15 kWh."]]);

topic11("g11-phys-energychem","phys",4,PS11C,"Energy and chemical change",
`<h2>Endothermic and exothermic reactions</h2>
<div class="tbl"><table><tr><th></th><th>Exothermic</th><th>Endothermic</th></tr>
<tr><td>Energy</td><td>released</td><td>absorbed</td></tr><tr><td>ΔH</td><td>negative</td><td>positive</td></tr>
<tr><td>Examples</td><td>combustion, respiration</td><td>photosynthesis, melting ice packs</td></tr></table></div>
<h2>Activation energy</h2><p>The minimum energy needed to start a reaction. The <b>activated complex</b> is the high-energy temporary arrangement at the top of the energy curve. A catalyst lowers activation energy.</p>
<h2>Bond energy</h2><p>Breaking bonds absorbs energy; forming bonds releases energy. ΔH = energy absorbed − energy released.</p>
<div class="key">If products are lower in energy than reactants, the reaction is exothermic.</div>`,
[["Exothermic reactions have ΔH …","< 0",["> 0","= 0","undefined"],"Energy released.","Negative."],
 ["Photosynthesis is …","endothermic",["exothermic","neither","nuclear"],"Absorbs light energy.","Energy in."],
 ["A catalyst … the activation energy.","lowers",["raises","doesn't change","doubles"],"Alternative pathway.","Faster."]],
[["Breaking bonds …","absorbs energy",["releases energy","needs no energy","creates mass"],"Endothermic step."],
 ["Combustion of fuel is …","exothermic",["endothermic","neither","reversible only"],"Releases heat."],
 ["The activated complex is …","a temporary high-energy arrangement of atoms",["the final product","a catalyst","the reactant"],"Top of the curve."],
 ["Reactants 100 kJ, products 40 kJ. ΔH = …","−60 kJ",["+60 kJ","140 kJ","−140 kJ"],"40 − 100."],
 ["Activation energy is …","the minimum energy needed for a reaction to start",["the energy released","ΔH","the energy of products"],"Definition."],
 ["Cellular respiration is …","exothermic",["endothermic","photosynthesis","neutral"],"Releases energy."],
 ["In an endothermic reaction, products have … energy than reactants.","more",["less","the same","zero"],"Energy absorbed."],
 ["A cold pack gets cold because the reaction is …","endothermic",["exothermic","nuclear","catalysed"],"Absorbs heat from surroundings."]],
[["Energy to break bonds 900 kJ, energy released forming bonds 1 200 kJ. ΔH = …","−300 kJ (exothermic)",["+300 kJ","2 100 kJ","−2 100 kJ"],"900 − 1200."],
 ["Why does a match need to be struck to burn even though burning is exothermic?","to supply the activation energy",["to make it endothermic","to add oxygen","to remove the catalyst"],"Energy barrier."]]);

topic11("g11-phys-acids","phys",4,PS11C,"Acids, bases and redox reactions",
`<h2>Acid–base definitions</h2>
<ul><li><b>Arrhenius</b>: acids produce H⁺ (H₃O⁺) in water; bases produce OH⁻.</li>
<li><b>Lowry–Brønsted</b>: an acid is a proton (H⁺) donor; a base is a proton acceptor.</li>
<li><b>Conjugate pairs</b>: HCl / Cl⁻; NH₄⁺ / NH₃. An <b>ampholyte</b> (water, HCO₃⁻) can act as acid or base.</li></ul>
<h2>Neutralisation</h2><p>Acid + base → salt + water. Indicators: litmus, phenolphthalein (pink in base), bromothymol blue.</p>
<h2>Redox</h2><p><b>Oxidation</b> is loss of electrons (oxidation number increases); <b>reduction</b> is gain of electrons. OIL RIG. The oxidising agent is reduced; the reducing agent is oxidised.</p>
<div class="key">Oxidation numbers: elements = 0; O usually −2; H usually +1; the sum in a compound = 0.</div>`,
[["A Lowry–Brønsted acid is a …","proton donor",["proton acceptor","electron donor","hydroxide producer"],"Definition.","Gives H⁺."],
 ["Oxidation is …","loss of electrons",["gain of electrons","gain of oxygen only","gain of protons"],"OIL RIG.","OIL."],
 ["Acid + base → …","salt + water",["salt + hydrogen","water only","carbon dioxide"],"Neutralisation.","Typical products."]],
[["Conjugate base of HCl.","Cl⁻",["H₂O","H₃O⁺","OH⁻"],"Lost H⁺."],
 ["An ampholyte …","can act as an acid or a base",["is always acidic","is a salt","is a metal"],"Water."],
 ["Phenolphthalein in a base is …","pink",["colourless","yellow","blue"],"Indicator."],
 ["Oxidation number of Mn in KMnO₄.","+7",["+2","+4","−7"],"+1 + x − 8 = 0."],
 ["The oxidising agent is …","reduced",["oxidised","unchanged","a catalyst"],"It gains electrons."],
 ["In Zn + Cu²⁺ → Zn²⁺ + Cu, zinc is …","oxidised",["reduced","the oxidising agent","neutralised"],"Loses 2 electrons."],
 ["Arrhenius base produces … in water.","OH⁻",["H⁺","H₃O⁺","Cl⁻"],"Definition."],
 ["Conjugate acid of NH₃.","NH₄⁺",["NH₂⁻","H₂O","N₂"],"Gains H⁺."]],
[["In HCO₃⁻ + H₂O ⇌ CO₃²⁻ + H₃O⁺, which species is the base?","H₂O",["HCO₃⁻","CO₃²⁻ (on the left)","H₃O⁺"],"Water accepts the proton."],
 ["Oxidation number of Cr in Cr₂O₇²⁻.","+6",["+7","+3","+12"],"2x − 14 = −2."]]);

topic11("g11-phys-lithosphere","phys",4,PS11C,"The lithosphere: mining and mineral processing",
`<h2>The lithosphere</h2><p>The crust and upper mantle. It contains minerals; an <b>ore</b> is rock from which a mineral can be extracted profitably.</p>
<h2>Gold mining in South Africa</h2>
<ol><li>Mining (deep-level, Witwatersrand) and crushing the ore.</li>
<li>Gold extracted by <b>cyanidation</b>: gold dissolves in sodium cyanide solution with oxygen.</li>
<li>Zinc is added to precipitate the gold (redox).</li><li>Smelting and refining.</li></ol>
<h2>Iron</h2><p>Haematite (Fe₂O₃) is reduced in a blast furnace with carbon monoxide from coke. Limestone removes impurities as slag.</p>
<h2>Impact</h2><p>Jobs and exports, but also acid mine drainage, dust, mine dumps, loss of land, and health risks such as silicosis.</p>
<div class="key">Acid mine drainage: sulfide minerals react with water and air to form sulfuric acid that pollutes rivers.</div>`,
[["An ore is …","rock from which a mineral can be profitably extracted",["any rock","pure metal","a gemstone only"],"Definition.","Worth mining."],
 ["Gold is dissolved from ore using …","cyanide solution",["sulfuric acid","water only","mercury only"],"Cyanidation.","CN⁻."],
 ["The main SA gold field is the …","Witwatersrand",["Karoo","Kalahari","Drakensberg"],"Johannesburg region.","Ridge of white waters."]],
[["Haematite has the formula …","Fe₂O₃",["Fe₃O₄","FeS₂","FeCO₃"],"Iron(III) oxide."],
 ["In the blast furnace iron oxide is …","reduced",["oxidised","neutralised","dissolved"],"Loses oxygen."],
 ["Zinc is used in gold extraction to …","precipitate gold from solution",["dissolve gold","crush the ore","remove water"],"Redox."],
 ["Limestone in the blast furnace removes …","impurities as slag",["iron","carbon","oxygen"],"Flux."],
 ["Acid mine drainage forms when …","sulfide minerals react with water and oxygen",["gold reacts with cyanide","zinc dissolves","coal burns"],"Forms H₂SO₄."],
 ["A lung disease linked to mining dust.","silicosis",["malaria","diabetes","asthma only from pollen"],"Silica dust."],
 ["The lithosphere is …","the crust and upper mantle",["the atmosphere","the oceans","the core"],"Rock layer."],
 ["One economic benefit of mining for SA.","jobs and export income",["less pollution","more farmland","cleaner rivers"],"Economy."]],
[["Why is deep-level gold mining expensive in SA?","ore is very deep and low grade, needing cooling, ventilation and lots of rock moved",["gold is on the surface","cyanide is free","the rock is soft"],"Depth and grade."],
 ["Give one way to rehabilitate a mine dump.","plant vegetation to stabilise it",["add more cyanide","burn it","pour acid on it"],"Reduces dust and erosion."]]);
