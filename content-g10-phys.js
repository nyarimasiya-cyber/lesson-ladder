/* Grade 10 Physical Sciences, Terms 1–4 (CAPS). */
const PSC = "Chemistry (matter and materials)", PSP = "Physics";
/* Term 1 */
topic10("g10-phys-matter","phys",1,PSC,"Matter, classification and states of matter",
`<h2>Classifying matter</h2>
<ul><li><b>Pure substances</b>: elements (one kind of atom, e.g. Fe, O₂) and compounds (two or more elements chemically bonded in a fixed ratio, e.g. H₂O, NaCl).</li>
<li><b>Mixtures</b>: substances mixed but not bonded. <b>Homogeneous</b> (same throughout, e.g. salt water, air) or <b>heterogeneous</b> (you can see the parts, e.g. sand and water).</li></ul>
<p>Mixtures can be separated physically: filtration, evaporation, distillation, chromatography, magnets.</p>
<h2>Properties of materials</h2>
<p>Metals: shiny, malleable, ductile, good conductors of heat and electricity. Non-metals: dull, brittle, mostly insulators. Metalloids (e.g. Si) are in between, and are used as semiconductors.</p>
<h2>The kinetic molecular theory (KMT)</h2>
<ul><li>All matter is made of tiny particles that are always moving.</li><li>There are spaces between the particles, and forces between them.</li><li>Higher temperature means faster particles (more kinetic energy).</li></ul>
<div class="tbl"><table><tr><th>State</th><th>Particles</th></tr><tr><td>Solid</td><td>close together, vibrate in fixed positions, strong forces</td></tr><tr><td>Liquid</td><td>close but can move past each other</td></tr><tr><td>Gas</td><td>far apart, move fast and randomly, very weak forces</td></tr></table></div>
<p>Changes of state: melting, freezing, evaporation/boiling, condensation, sublimation. During a change of state the temperature stays constant (the energy breaks or forms intermolecular forces).</p>`,
[["Which is a compound?","water (H₂O)",["oxygen (O₂)","air","iron (Fe)"],"Two elements chemically bonded.","Look for two different elements bonded together."],
 ["Salt dissolved in water is a …","homogeneous mixture",["compound","element","heterogeneous mixture"],"It looks the same throughout.","Can you see the salt?"],
 ["In which state are particles furthest apart?","gas",["solid","liquid","all the same"],"Gas particles are far apart.","Think of steam."]],
[["Which is an element?","copper",["salt","water","brass"],"One kind of atom."],
 ["Sand and water is a …","heterogeneous mixture",["homogeneous mixture","compound","solution"],"You can see the separate parts."],
 ["Which method separates salt from salt water?","evaporation",["filtration","a magnet","sieving"],"The water evaporates and leaves the salt."],
 ["Which property is typical of metals?","good conductors of electricity",["brittle","dull","insulators"],"Free electrons carry charge."],
 ["Silicon is a …","metalloid used as a semiconductor",["metal","noble gas","halogen"],"It has properties of both metals and non-metals."],
 ["According to the KMT, increasing the temperature makes particles …","move faster",["move slower","get bigger","stop moving"],"More kinetic energy."],
 ["What happens to the temperature of water while it is boiling?","it stays the same",["it keeps rising","it falls","it rises then falls"],"The energy breaks the forces between particles."],
 ["A solid changing directly into a gas is called …","sublimation",["evaporation","condensation","melting"],"For example iodine or dry ice."],
 ["Which technique separates the dyes in ink?","chromatography",["filtration","distillation","decanting"],"The dyes move at different speeds."],
 ["The particles in a solid …","vibrate in fixed positions",["move freely past each other","are far apart","do not move at all"],"Strong forces hold them in place."]],
[["Which is a mixture, not a compound?","air",["carbon dioxide","sodium chloride","glucose"],"Air is a mixture of gases in no fixed ratio."],
 ["Why does a gas fill its whole container?","Its particles move fast and randomly and the forces between them are very weak.",["Its particles are bigger.","Its particles stick to the walls.","It has no particles."],"KMT."]]);

topic10("g10-phys-atom","phys",1,PSC,"The atom: structure and isotopes",
`<h2>Models of the atom</h2>
<ul><li>Dalton: tiny solid indivisible spheres. Thomson: "plum pudding", electrons in a positive sphere.</li>
<li>Rutherford (gold foil): a tiny, dense, positive <b>nucleus</b> with mostly empty space around it.</li>
<li>Bohr: electrons in fixed energy levels. Chadwick discovered the neutron.</li></ul>
<h2>Particles in the atom</h2>
<div class="tbl"><table><tr><th>Particle</th><th>Charge</th><th>Where</th></tr><tr><td>Proton</td><td>+1</td><td>nucleus</td></tr><tr><td>Neutron</td><td>0</td><td>nucleus</td></tr><tr><td>Electron</td><td>−1</td><td>around the nucleus</td></tr></table></div>
<p>Atomic number Z = number of protons. Mass number A = protons + neutrons. Neutrons = A − Z. In a neutral atom, electrons = protons.</p>
<div class="ex"><b>Example</b>²³₁₁Na: 11 protons, 11 electrons, 23 − 11 = <b>12 neutrons</b>.</div>
<h2>Isotopes</h2>
<p>Atoms of the same element with the <b>same number of protons</b> but a <b>different number of neutrons</b>, e.g. ¹²C and ¹⁴C. The relative atomic mass is a weighted average of the isotopes.</p>
<div class="ex"><b>Example</b>Chlorine: 75% ³⁵Cl and 25% ³⁷Cl → 0,75(35) + 0,25(37) = <b>35,5</b>.</div>
<h2>Electron configuration</h2>
<p>Electrons fill orbitals from lowest energy: 1s 2s 2p 3s 3p. s holds 2, p holds 6. Aufbau principle, Hund's rule (fill singly first) and Pauli (2 electrons per orbital, opposite spins).</p>
<div class="ex"><b>Example</b>Oxygen (8 e⁻): 1s² 2s² 2p⁴. Valence electrons = electrons in the outer energy level = 6.</div>`,
[["What is the charge of a neutron?","0",["+1","−1","+2"],"Neutrons are neutral.","Neutral → neutron."],
 ["The atomic number tells you the number of …","protons",["neutrons","protons + neutrons","energy levels"],"Z = protons.","Z identifies the element."],
 ["How many neutrons does ¹⁶₈O have?","8",["16","24","6"],"16 − 8.","A − Z."]],
[["Who discovered the nucleus with the gold foil experiment?","Rutherford",["Dalton","Thomson","Bohr"],"Most alpha particles passed straight through."],
 ["Isotopes of an element have different numbers of …","neutrons",["protons","electrons in a neutral atom","atomic numbers"],"Same Z, different A."],
 ["How many electrons does a neutral atom of ²⁷₁₃Al have?","13",["27","14","40"],"Electrons = protons."],
 ["What is the mass number of an atom with 17 protons and 18 neutrons?","35",["17","18","1"],"17 + 18."],
 ["Write the electron configuration of sodium (11 e⁻).","1s² 2s² 2p⁶ 3s¹",["1s² 2s² 2p⁷","1s² 2s⁸ 3s¹","1s² 2s² 2p⁶ 3p¹"],"Fill 1s, 2s, 2p, then 3s."],
 ["How many valence electrons does oxygen have?","6",["8","2","4"],"2s² 2p⁴."],
 ["A p sublevel can hold up to …","6 electrons",["2 electrons","8 electrons","10 electrons"],"3 orbitals × 2."],
 ["Hund's rule says electrons …","fill orbitals of the same energy singly first",["pair up immediately","fill the highest level first","never pair up"],"Spread out before pairing."],
 ["Which particle has the smallest mass?","electron",["proton","neutron","nucleus"],"About 1/1 840 of a proton."],
 ["Thomson's model of the atom is called the …","plum pudding model",["planetary model","nuclear model","solid sphere model"],"Electrons in a positive 'pudding'."]],
[["Boron has two isotopes: 20% ¹⁰B and 80% ¹¹B. What is its relative atomic mass?","10,8",["10,5","10,2","11"],"0,2(10) + 0,8(11)."],
 ["An ion has 12 protons and 10 electrons. What is its charge?","2+",["2−","12+","neutral"],"It lost 2 electrons."]]);

topic10("g10-phys-periodic","phys",1,PSC,"The periodic table and chemical bonding",
`<h2>The periodic table</h2>
<ul><li>Elements are arranged by increasing <b>atomic number</b>. Rows = <b>periods</b>, columns = <b>groups</b>.</li>
<li>Elements in a group have the same number of valence electrons, so they react similarly.</li>
<li>Group 1 alkali metals (very reactive), Group 2 alkaline earth metals, Group 17 halogens, Group 18 noble gases (stable, full outer shell).</li></ul>
<h2>Trends</h2>
<ul><li>Across a period: atomic radius <b>decreases</b>, ionisation energy and electronegativity <b>increase</b>.</li>
<li>Down a group: atomic radius <b>increases</b>, ionisation energy <b>decreases</b>.</li>
<li>Ionisation energy: energy needed to remove an electron. Electronegativity: how strongly an atom pulls bonding electrons.</li></ul>
<h2>Chemical bonding</h2>
<div class="tbl"><table><tr><th>Bond</th><th>Between</th><th>How</th></tr>
<tr><td>Covalent</td><td>non-metal + non-metal</td><td>electrons shared (e.g. H₂O, CO₂)</td></tr>
<tr><td>Ionic</td><td>metal + non-metal</td><td>electrons transferred, forming + and − ions (e.g. NaCl)</td></tr>
<tr><td>Metallic</td><td>metal atoms</td><td>positive ions in a "sea" of delocalised electrons</td></tr></table></div>
<p>Lewis diagrams show valence electrons as dots. Valency = number of bonds an atom forms (e.g. O = 2, N = 3, C = 4).</p>
<div class="ex"><b>Example</b>Mg²⁺ and Cl⁻ form MgCl₂. Al³⁺ and O²⁻ form Al₂O₃.</div>`,
[["Columns in the periodic table are called …","groups",["periods","rows","series"],"Vertical columns.","Rows are periods."],
 ["Which group contains the noble gases?","18",["1","17","2"],"Full outer shells.","The last column."],
 ["Electrons are shared in a …","covalent bond",["ionic bond","metallic bond","hydrogen ion"],"Non-metal + non-metal.","Co- = together."]],
[["Sodium and chlorine form a(n) …","ionic bond",["covalent bond","metallic bond","no bond"],"A metal gives an electron to a non-metal."],
 ["Down a group, atomic radius …","increases",["decreases","stays the same","becomes zero"],"More energy levels."],
 ["Across a period from left to right, electronegativity …","increases",["decreases","stays the same","becomes zero"],"Bigger nuclear charge pulls harder."],
 ["Which element is most electronegative?","fluorine",["sodium","oxygen","caesium"],"Top right (excluding noble gases)."],
 ["Group 1 elements are called …","alkali metals",["halogens","noble gases","transition metals"],"Very reactive metals."],
 ["What is the formula of the compound formed by Ca²⁺ and Cl⁻?","CaCl₂",["CaCl","Ca₂Cl","Ca₂Cl₃"],"Two Cl⁻ balance one Ca²⁺."],
 ["What is the formula of aluminium oxide?","Al₂O₃",["AlO","Al₃O₂","AlO₃"],"2 × (+3) = 3 × (−2)."],
 ["Metallic bonding is described as …","positive ions in a sea of delocalised electrons",["shared pairs of electrons","transfer of electrons","attraction between molecules"],"This is why metals conduct."],
 ["What is the valency of carbon?","4",["2","6","1"],"It forms four bonds."],
 ["Ionisation energy is the energy needed to …","remove an electron from an atom",["add a proton","break a molecule","melt a solid"],"Definition."]],
[["Why are Group 1 metals so reactive?","They have one valence electron that is easily lost.",["They have a full outer shell.","They have no electrons.","They are gases."],"Low ionisation energy."],
 ["How many covalent bonds does nitrogen form in NH₃?","3",["1","5","4"],"N has 5 valence electrons and needs 3 more."]]);

topic10("g10-phys-waves","phys",1,PSP,"Pulses, waves and sound",
`<h2>Pulses and waves</h2>
<ul><li>A <b>pulse</b> is a single disturbance. A <b>wave</b> is a series of pulses.</li>
<li><b>Transverse</b>: particles move perpendicular to the direction of the wave (e.g. waves on a rope, light).</li>
<li><b>Longitudinal</b>: particles move parallel to the wave, forming compressions and rarefactions (e.g. sound).</li>
<li>Superposition: when pulses meet, they add. Constructive interference (crest + crest) and destructive interference (crest + trough).</li></ul>
<h2>Wave terms</h2>
<ul><li><b>Amplitude</b>: maximum displacement from rest. <b>Wavelength</b> λ: distance of one full wave (m).</li>
<li><b>Frequency</b> f: waves per second (Hz). <b>Period</b> T = 1/f (s).</li>
<li><b>Wave equation</b>: v = f λ.</li></ul>
<div class="ex"><b>Example</b>f = 50 Hz, λ = 2 m → v = 50 × 2 = <b>100 m·s⁻¹</b>. T = 1/50 = 0,02 s.</div>
<h2>Sound</h2>
<ul><li>Sound is a longitudinal wave that needs a medium. It can't travel through a vacuum.</li>
<li>Faster in solids than liquids than gases (about 340 m·s⁻¹ in air).</li>
<li>Pitch depends on frequency. Loudness depends on amplitude. Humans hear about 20 Hz to 20 000 Hz. Ultrasound is above 20 000 Hz (used in medical scans and echolocation).</li></ul>`,
[["What is the formula for wave speed?","v = f λ",["v = f/λ","v = λ/T²","v = A × f"],"Speed = frequency × wavelength.","Frequency times wavelength."],
 ["Sound is a …","longitudinal wave",["transverse wave","electromagnetic wave","pulse only"],"Compressions and rarefactions.","Particles move back and forth along the wave."],
 ["What is the period of a wave with frequency 10 Hz?","0,1 s",["10 s","1 s","0,01 s"],"T = 1/f.","Period is the inverse of frequency."]],
[["In a transverse wave, particles move …","perpendicular to the wave direction",["parallel to the wave direction","in circles only","not at all"],"Like a rope."],
 ["The distance of one complete wave is the …","wavelength",["amplitude","frequency","period"],"Symbol λ."],
 ["A wave has f = 20 Hz and λ = 3 m. What is its speed?","60 m·s⁻¹",["6,67 m·s⁻¹","23 m·s⁻¹","0,15 m·s⁻¹"],"20 × 3."],
 ["A sound wave travels at 340 m·s⁻¹ with frequency 680 Hz. What is its wavelength?","0,5 m",["2 m","1 020 m","231 200 m"],"λ = v/f."],
 ["When a crest meets a crest, the result is …","constructive interference",["destructive interference","a rarefaction","no change"],"The amplitudes add."],
 ["Why can't sound travel through space?","There is no medium (no particles) to vibrate.",["Space is too cold.","Sound is too slow.","Light blocks it."],"Sound needs a medium."],
 ["The loudness of a sound depends on its …","amplitude",["frequency","wavelength","speed"],"Bigger amplitude, louder."],
 ["The pitch of a sound depends on its …","frequency",["amplitude","medium only","period of silence"],"Higher frequency, higher pitch."],
 ["Ultrasound has frequencies …","above 20 000 Hz",["below 20 Hz","between 20 and 200 Hz","exactly 340 Hz"],"Too high for humans to hear."],
 ["In which medium does sound travel fastest?","steel",["air","water","a vacuum"],"Particles are closest in solids."]],
[["A bat hears its echo 0,02 s after sending a sound (v = 340 m·s⁻¹). How far away is the object?","3,4 m",["6,8 m","17 m","0,68 m"],"Distance there and back = 6,8 m, so 3,4 m."],
 ["Two pulses with amplitudes 3 cm and −2 cm meet. What is the resulting amplitude?","1 cm",["5 cm","−5 cm","6 cm"],"3 + (−2)."]]);

/* Term 2 */
topic10("g10-phys-em","phys",2,PSP,"Electromagnetic radiation",
`<h2>What is EM radiation?</h2>
<p>Electromagnetic waves are made of electric and magnetic fields vibrating at right angles to each other. They are transverse, and they travel through a vacuum at c = 3 × 10⁸ m·s⁻¹.</p>
<h2>Wave–particle duality</h2>
<p>Light behaves like a wave (diffraction, interference) and like particles called <b>photons</b>. Energy of a photon: <b>E = hf</b>, with h = 6,63 × 10⁻³⁴ J·s. Higher frequency means more energy.</p>
<h2>The EM spectrum (low to high frequency)</h2>
<p><b>Radio → microwaves → infrared → visible light → ultraviolet → X-rays → gamma rays</b></p>
<ul><li>Radio: TV and radio. Microwaves: cooking, cellphones. Infrared: heat, remote controls.</li>
<li>Visible: red (longest λ) to violet (shortest λ). UV: sunburn, sterilising. X-rays: medical images. Gamma: cancer treatment.</li>
<li>UV, X-rays and gamma rays are <b>penetrating</b> and can damage cells.</li></ul>
<div class="ex"><b>Example</b>A photon has f = 5 × 10¹⁴ Hz. E = 6,63 × 10⁻³⁴ × 5 × 10¹⁴ = <b>3,3 × 10⁻¹⁹ J</b>.</div>`,
[["What is the speed of light in a vacuum?","3 × 10⁸ m·s⁻¹",["340 m·s⁻¹","3 × 10⁶ m·s⁻¹","1 500 m·s⁻¹"],"c.","It is the fastest speed there is."],
 ["Which EM waves have the highest frequency?","gamma rays",["radio waves","visible light","microwaves"],"End of the spectrum.","Most energetic."],
 ["Which formula gives the energy of a photon?","E = hf",["E = mc","E = f/λ","E = ½mv²"],"Planck's constant × frequency.","h is Planck's constant."]],
[["Which list is in order of increasing frequency?","radio, microwave, infrared, visible",["visible, infrared, radio, microwave","gamma, X-ray, UV, visible","microwave, radio, visible, infrared"],"Low to high."],
 ["Which colour of visible light has the longest wavelength?","red",["violet","blue","green"],"Red has the lowest frequency."],
 ["Which radiation causes sunburn?","ultraviolet",["infrared","radio","microwaves"],"UV damages skin cells."],
 ["Which EM waves are used for medical images of bones?","X-rays",["radio waves","infrared","microwaves"],"They pass through soft tissue."],
 ["EM waves are …","transverse and can travel through a vacuum",["longitudinal","only able to travel in air","sound waves"],"They need no medium."],
 ["As frequency increases, photon energy …","increases",["decreases","stays the same","becomes zero"],"E = hf."],
 ["Remote controls and heat lamps use …","infrared",["ultraviolet","gamma rays","X-rays"],"Infrared is felt as heat."],
 ["Light behaves as a wave and a particle. This is called …","wave–particle duality",["refraction","superposition","interference"],"Photons and waves."],
 ["What is the wavelength of radio waves with f = 1 × 10⁸ Hz?","3 m",["0,3 m","30 m","3 × 10¹⁶ m"],"λ = c/f."],
 ["Which radiation is most penetrating and dangerous?","gamma rays",["radio waves","visible light","infrared"],"Highest energy."]],
[["Calculate the energy of a photon with f = 6 × 10¹⁴ Hz (h = 6,63 × 10⁻³⁴ J·s).","3,98 × 10⁻¹⁹ J",["3,98 × 10⁻²⁰ J","1,1 × 10⁻⁴⁸ J","9,05 × 10⁴⁷ J"],"6,63 × 10⁻³⁴ × 6 × 10¹⁴."],
 ["Photon A has twice the frequency of photon B. Photon A has …","twice the energy",["half the energy","the same energy","four times the energy"],"E is proportional to f."]]);

topic10("g10-phys-change","phys",2,PSC,"Physical and chemical change, and chemical equations",
`<h2>Physical vs chemical change</h2>
<ul><li><b>Physical change</b>: no new substance forms; the particles just rearrange. Usually easy to reverse. E.g. melting ice, dissolving sugar.</li>
<li><b>Chemical change</b>: new substances form; bonds break and new bonds form. E.g. burning, rusting, decomposition of H₂O₂.</li></ul>
<p>Signs of a chemical change: gas given off, colour change, precipitate forms, heat or light given off.</p>
<h2>Conservation laws</h2>
<ul><li><b>Conservation of mass</b>: the total mass of reactants = total mass of products.</li>
<li><b>Constant composition</b>: a compound always contains the same elements in the same ratio by mass.</li></ul>
<h2>Balancing equations</h2>
<p>Atoms are not created or destroyed, so the number of each type of atom must be equal on both sides. Only change the numbers in front (coefficients), never the small numbers in formulas.</p>
<div class="ex"><b>Example</b>H₂ + O₂ → H₂O becomes <b>2H₂ + O₂ → 2H₂O</b> (4 H and 2 O on each side).</div>
<div class="ex"><b>Example</b>CH₄ + 2O₂ → CO₂ + 2H₂O</div>
<p>States: (s) solid, (ℓ) liquid, (g) gas, (aq) dissolved in water.</p>`,
[["Melting ice is a …","physical change",["chemical change","nuclear change","decomposition"],"No new substance forms.","Is it still water?"],
 ["Which is a sign of a chemical change?","a gas is given off",["the shape changes","it is cut in half","it dissolves"],"A new substance forms.","Look for a new substance."],
 ["In a balanced equation, the number of each type of atom on both sides is …","equal",["always doubled","different","zero"],"Conservation of atoms.","Atoms can't be created or destroyed."]],
[["Rusting of iron is a …","chemical change",["physical change","change of state","mixture"],"Iron oxide forms."],
 ["Dissolving sugar in water is a …","physical change",["chemical change","decomposition","combustion"],"The sugar can be recovered."],
 ["The law of conservation of mass says that in a reaction …","total mass of reactants = total mass of products",["mass is lost as gas always","products are heavier","mass is created"],"Atoms are rearranged."],
 ["Balance: N₂ + H₂ → NH₃","N₂ + 3H₂ → 2NH₃",["N₂ + H₂ → 2NH₃","2N₂ + 3H₂ → 2NH₃","N₂ + 2H₂ → NH₃"],"2 N and 6 H on each side."],
 ["Balance: Mg + O₂ → MgO","2Mg + O₂ → 2MgO",["Mg + O₂ → MgO₂","Mg + 2O₂ → 2MgO","2Mg + 2O₂ → MgO"],"2 Mg and 2 O on each side."],
 ["What does (aq) mean?","dissolved in water",["a gas","a solid","a liquid on its own"],"Aqueous."],
 ["When you balance an equation, you may only change …","the coefficients in front of formulas",["the small numbers in formulas","the elements","the arrow"],"Changing formulas changes the substances."],
 ["10 g of reactants react completely. What is the mass of the products?","10 g",["less than 10 g","more than 10 g","0 g"],"Conservation of mass."],
 ["Burning methane: CH₄ + 2O₂ → CO₂ + 2H₂O. How many O atoms are on the right?","4",["2","3","6"],"2 in CO₂ + 2 in 2H₂O."],
 ["Which is a chemical change?","baking a cake",["boiling water","crushing a can","melting wax"],"New substances form."]],
[["Balance: Al + O₂ → Al₂O₃","4Al + 3O₂ → 2Al₂O₃",["2Al + O₂ → Al₂O₃","4Al + 2O₂ → 2Al₂O₃","Al + 3O₂ → Al₂O₃"],"4 Al and 6 O on each side."],
 ["Why does a burning candle seem to lose mass?","Gases (CO₂ and water vapour) escape into the air.",["Mass is destroyed.","The flame has no mass.","Wax turns into energy only."],"In a closed system the mass is conserved."]]);

topic10("g10-phys-magnetism","phys",2,PSP,"Magnetism",
`<h2>Magnets and magnetic fields</h2>
<ul><li>Every magnet has a north (N) and south (S) pole. <b>Like poles repel, unlike poles attract.</b></li>
<li>A <b>magnetic field</b> is the region where a magnetic force is felt. Field lines go from N to S outside the magnet. Close lines mean a strong field.</li>
<li>Ferromagnetic materials (iron, nickel, cobalt) are strongly attracted to magnets.</li></ul>
<h2>Earth's magnetic field</h2>
<ul><li>The Earth behaves like a giant bar magnet. A compass needle's north pole points to geographic north, which is actually a magnetic <b>south</b> pole.</li>
<li>The magnetic field protects us from the <b>solar wind</b> (charged particles from the Sun). Particles trapped near the poles cause the <b>aurora</b>.</li>
<li>Animals such as birds and turtles use the field to navigate.</li></ul>
<div class="key">Magnetic domains: in a magnetised material, tiny regions (domains) all point the same way. Heating or hammering a magnet scrambles them and weakens it.</div>`,
[["Like magnetic poles …","repel",["attract","have no effect","cancel out"],"N–N or S–S push apart.","Same poles…"],
 ["Outside a magnet, field lines run from …","north to south",["south to north","the middle outwards","nowhere"],"By convention.","Think of a compass needle near the N pole."],
 ["Which is ferromagnetic?","iron",["copper","aluminium","plastic"],"Iron, nickel and cobalt.","It sticks to a fridge magnet."]],
[["Where is a magnetic field strongest around a bar magnet?","at the poles",["in the middle","far away","it is the same everywhere"],"Field lines are closest there."],
 ["A compass needle's north pole points towards …","the Earth's geographic north (a magnetic south pole)",["the Sun","the equator","the geographic south pole"],"Unlike poles attract."],
 ["Earth's magnetic field protects us from …","the solar wind",["gravity","rain","sound waves"],"It deflects charged particles."],
 ["The aurora (southern and northern lights) is caused by …","charged particles from the Sun interacting near the poles",["reflected moonlight","lightning","volcanoes"],"The particles excite gases in the atmosphere."],
 ["Magnetic domains in a magnetised material are …","lined up in the same direction",["randomly arranged","removed","made of copper"],"That gives the magnet its strength."],
 ["How can you demagnetise a magnet?","heat it strongly or hammer it",["cool it","paint it","put it in water"],"The domains get scrambled."],
 ["Close field lines show …","a strong field",["a weak field","no field","a south pole only"],"Density shows strength."],
 ["What is between two attracting magnets (N facing S)?","field lines going from N to S",["no field","lines that bend away","only electric field lines"],"Unlike poles attract."],
 ["Which animals use Earth's magnetic field to navigate?","birds and sea turtles",["fish in aquariums only","dogs only","no animals"],"Magnetoreception."],
 ["A magnet is cut in half. Each half has …","its own N and S pole",["only a north pole","only a south pole","no poles"],"Poles always come in pairs."]],
[["Why doesn't a magnet attract a copper coin?","Copper isn't ferromagnetic.",["The coin is too heavy.","Copper is a non-metal.","Coins have no atoms."],"Only some metals are magnetic."],
 ["What happens near Earth's poles that does not happen at the equator?","Charged particles from the Sun can enter the atmosphere and cause auroras.",["There is no magnetic field.","Compasses don't work at all.","Gravity is switched off."],"Field lines enter the Earth at the poles."]]);

topic10("g10-phys-electrostatics","phys",2,PSP,"Electrostatics",
`<h2>Charge</h2>
<ul><li>There are two kinds of charge: positive and negative. <b>Like charges repel, unlike charges attract.</b></li>
<li>Objects become charged by gaining or losing <b>electrons</b> (by friction/rubbing).</li>
<li>Charge is measured in coulombs (C). The charge of one electron is −1,6 × 10⁻¹⁹ C.</li>
<li>Charge is <b>quantised</b>: Q = n × e, a whole number of electron charges.</li>
<li><b>Conservation of charge</b>: charge is never created or destroyed, only transferred.</li></ul>
<h2>Sharing charge</h2>
<p>When two identical conducting spheres touch, the total charge is shared equally:</p>
<div class="ex"><b>Example</b>Q₁ = +6 nC and Q₂ = −2 nC touch. New charge on each = (6 − 2)/2 = <b>+2 nC</b>.</div>
<h2>Polarisation</h2>
<p>A charged object attracts a neutral object by polarising it: the charges in the neutral object shift, so the near side gets the opposite charge. That's why a charged balloon sticks to a wall.</p>`,
[["Unlike charges …","attract",["repel","cancel and disappear","have no effect"],"+ and − attract.","Opposites…"],
 ["A rod becomes negatively charged when it …","gains electrons",["loses electrons","gains protons","loses protons"],"Electrons are negative.","Which particles move?"],
 ["Charge is measured in …","coulombs (C)",["volts","amperes","newtons"],"Symbol Q.","Named after Coulomb."]],
[["Which particles move when objects are charged by rubbing?","electrons",["protons","neutrons","nuclei"],"Protons are fixed in the nucleus."],
 ["Two identical spheres have +8 C and +2 C. They touch and separate. What is the charge on each?","+5 C",["+10 C","+6 C","+4 C"],"(8 + 2) ÷ 2."],
 ["Spheres of +4 nC and −6 nC touch and separate. What is the charge on each?","−1 nC",["−2 nC","+5 nC","−10 nC"],"(4 − 6) ÷ 2."],
 ["The principle of conservation of charge says …","charge can't be created or destroyed",["charge is always positive","charge disappears when objects touch","charge doubles when shared"],"It is only transferred."],
 ["How many electrons make a charge of −3,2 × 10⁻¹⁹ C?","2",["3,2","20","0,5"],"Q ÷ e."],
 ["A charged balloon sticks to a neutral wall because of …","polarisation",["magnetism","gravity","conduction of heat"],"Charges in the wall shift."],
 ["An object has a charge of +4,8 × 10⁻¹⁹ C. It has …","lost 3 electrons",["gained 3 electrons","lost 3 protons","gained 3 protons"],"4,8 ÷ 1,6 = 3."],
 ["Glass rubbed with silk becomes positive. The silk becomes …","negative",["positive","neutral","magnetic"],"Electrons moved from glass to silk."],
 ["Charge is quantised. This means …","charge comes in whole-number multiples of the electron's charge",["charge can be any value","charge is always zero","only protons carry charge"],"Q = ne."],
 ["Which material is a conductor?","copper",["rubber","glass","dry wood"],"Electrons move freely."]],
[["Three identical spheres have +6 nC, −3 nC and +9 nC. All touch at once and separate. What is the charge on each?","+4 nC",["+6 nC","+12 nC","+3 nC"],"Total 12 ÷ 3."],
 ["A sphere with −8 nC touches an identical neutral sphere. How many electrons move to the neutral sphere?","2,5 × 10¹⁰",["5 × 10¹⁰","4","8 × 10⁹"],"4 nC moves: 4 × 10⁻⁹ ÷ 1,6 × 10⁻¹⁹."]]);

/* Term 3 */
topic10("g10-phys-circuits","phys",3,PSP,"Electric circuits",
`<h2>Quantities</h2>
<div class="tbl"><table><tr><th>Quantity</th><th>Unit</th><th>Formula</th></tr>
<tr><td>Current I (rate of flow of charge)</td><td>ampere (A)</td><td>I = Q/Δt</td></tr>
<tr><td>Potential difference V (energy per charge)</td><td>volt (V)</td><td>V = W/Q</td></tr>
<tr><td>Resistance R</td><td>ohm (Ω)</td><td>R = V/I</td></tr></table></div>
<p>emf: the potential difference across a battery when no current flows. Ammeters go in <b>series</b>, voltmeters in <b>parallel</b>.</p>
<h2>Series and parallel</h2>
<ul><li><b>Series</b>: same current everywhere; voltages add; R = R₁ + R₂ + …</li>
<li><b>Parallel</b>: same voltage across each branch; currents add; 1/R = 1/R₁ + 1/R₂ + …</li></ul>
<div class="ex"><b>Example</b>4 Ω and 6 Ω in series: R = 10 Ω. In parallel: 1/R = ¼ + ⅙ = 5/12, so R = <b>2,4 Ω</b>.</div>
<div class="ex"><b>Example</b>A 12 V battery across 10 Ω: I = V/R = 1,2 A.</div>
<div class="key">Adding resistors in parallel DECREASES the total resistance and increases the total current.</div>`,
[["Current is measured in …","amperes (A)",["volts (V)","ohms (Ω)","coulombs (C)"],"I in A.","Ammeter."],
 ["How is a voltmeter connected?","in parallel",["in series","either way","it is not connected"],"Across the component.","It compares two points."],
 ["Resistors of 3 Ω and 5 Ω are in series. What is the total resistance?","8 Ω",["1,875 Ω","15 Ω","2 Ω"],"3 + 5.","Series: just add."]],
[["What is the formula for current?","I = Q/Δt",["I = QΔt","I = V × R","I = W/Q"],"Charge per second."],
 ["A charge of 30 C passes a point in 10 s. What is the current?","3 A",["300 A","0,33 A","40 A"],"30 ÷ 10."],
 ["Two 6 Ω resistors in parallel have a total resistance of …","3 Ω",["12 Ω","6 Ω","36 Ω"],"Equal resistors: half."],
 ["What is the resistance of a resistor with 6 V across it and 2 A through it?","3 Ω",["12 Ω","0,33 Ω","8 Ω"],"R = V/I."],
 ["In a series circuit, the current is …","the same through every component",["different in each component","zero","only in the battery"],"One path."],
 ["In a parallel circuit, the voltage across each branch is …","the same",["different","zero","halved"],"Each branch connects across the same two points."],
 ["Potential difference is the …","energy transferred per unit of charge",["charge per second","flow of protons","opposition to current"],"V = W/Q."],
 ["Resistors of 2 Ω and 3 Ω are in parallel. What is the total resistance?","1,2 Ω",["5 Ω","6 Ω","0,83 Ω"],"(2 × 3)/(2 + 3)."],
 ["Adding another bulb in parallel makes the total current from the battery …","increase",["decrease","stay the same","become zero"],"Total resistance drops."],
 ["A 9 V battery is connected to 3 Ω and 6 Ω in series. What is the current?","1 A",["3 A","1,5 A","4,5 A"],"9 ÷ 9."]],
[["A 12 V battery is connected to 4 Ω in series with a parallel pair of 6 Ω and 6 Ω. What is the total current?","1,71 A",["1 A","0,75 A","2 A"],"Parallel pair = 3 Ω, total 7 Ω, I = 12/7."],
 ["How much energy does 5 C of charge transfer through a 12 V potential difference?","60 J",["2,4 J","17 J","0,42 J"],"W = VQ."]]);

topic10("g10-phys-aqueous","phys",3,PSC,"Reactions in aqueous solution",
`<h2>Ions in water</h2>
<p>Water is a <b>polar</b> molecule, so it dissolves ionic compounds by surrounding the ions (<b>hydration</b>). Solutions of ions conduct electricity, and they are called <b>electrolytes</b>.</p>
<div class="ex"><b>Example</b>NaCl(s) → Na⁺(aq) + Cl⁻(aq)</div>
<h2>Three types of reaction</h2>
<ul><li><b>Precipitation</b>: two solutions form an insoluble solid (precipitate). AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq). AgCl is a white precipitate.</li>
<li><b>Acid–base</b>: an acid and a base react to form a salt and water (neutralisation). HCl + NaOH → NaCl + H₂O.</li>
<li><b>Redox</b>: electrons are transferred. Oxidation is loss of electrons; reduction is gain (OIL RIG).</li></ul>
<h2>Tests for ions</h2>
<ul><li>Cl⁻: add AgNO₃, white precipitate. SO₄²⁻: add BaCl₂, white precipitate that doesn't dissolve in nitric acid.</li>
<li>CO₃²⁻: add acid, CO₂ bubbles that turn limewater milky.</li></ul>
<p>Conductivity depends on the number of ions: strong electrolytes have many ions; sugar water has none and doesn't conduct.</p>`,
[["Why does water dissolve salt?","Water is polar and surrounds the ions.",["Water is a metal.","Salt is a gas.","Water is non-polar."],"Hydration of ions.","Water molecules have + and − ends."],
 ["An insoluble solid formed in a reaction is a …","precipitate",["solvent","electrolyte","catalyst"],"It falls out of solution.","It looks cloudy."],
 ["OIL RIG means oxidation is …","loss of electrons",["gain of electrons","loss of protons","gain of oxygen only"],"Oxidation Is Loss.","OIL…"]],
[["Which solution conducts electricity?","salt water",["sugar water","pure water","alcohol"],"It contains ions."],
 ["Acid + base → …","salt + water",["salt + hydrogen","oxygen + water","only water"],"Neutralisation."],
 ["Which ion gives a white precipitate with silver nitrate?","Cl⁻",["Na⁺","NO₃⁻","K⁺"],"AgCl is insoluble."],
 ["Which test identifies carbonate ions?","Add acid; the gas turns limewater milky.",["Add silver nitrate","Add a magnet","Burn it"],"CO₂ is released."],
 ["Dissolving NaCl in water gives …","Na⁺(aq) and Cl⁻(aq)",["Na(s) and Cl₂(g)","NaCl molecules","H⁺ and OH⁻ only"],"Ionic dissociation."],
 ["Reduction is …","gain of electrons",["loss of electrons","loss of hydrogen","gain of protons"],"RIG."],
 ["Which reaction is a precipitation reaction?","AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq)",["HCl + NaOH → NaCl + H₂O","Mg + O₂ → MgO","H₂O(ℓ) → H₂O(g)"],"A solid forms."],
 ["Substances that conduct electricity when dissolved are called …","electrolytes",["insulators","precipitates","catalysts"],"They form ions."],
 ["Which ion is tested with barium chloride?","SO₄²⁻",["Cl⁻","CO₃²⁻","Na⁺"],"BaSO₄ precipitates."],
 ["In Zn + Cu²⁺ → Zn²⁺ + Cu, zinc is …","oxidised",["reduced","neutralised","precipitated"],"Zinc loses 2 electrons."]],
[["Why does a strong electrolyte conduct better than a weak one at the same concentration?","It forms more ions.",["It has fewer ions.","Its ions are heavier.","It contains no water."],"More charge carriers."],
 ["Which ions are spectator ions in NaCl(aq) + AgNO₃(aq) → AgCl(s) + NaNO₃(aq)?","Na⁺ and NO₃⁻",["Ag⁺ and Cl⁻","Na⁺ and Cl⁻","Ag⁺ and NO₃⁻"],"They stay in solution unchanged."]]);

topic10("g10-phys-mole","phys",3,PSC,"Quantitative aspects: the mole",
`<h2>The mole</h2>
<p>One <b>mole</b> (mol) contains 6,02 × 10²³ particles (Avogadro's number, N_A).</p>
<ul><li><b>Molar mass</b> M (g·mol⁻¹): the mass of one mole, from the periodic table. M(H₂O) = 2(1) + 16 = 18 g·mol⁻¹.</li>
<li><b>n = m/M</b> (moles = mass ÷ molar mass).</li>
<li><b>N = n × N_A</b> (number of particles).</li>
<li><b>c = n/V</b> (concentration in mol·dm⁻³; V in dm³; 1 dm³ = 1 L = 1 000 cm³).</li>
<li>Gases at STP: 1 mol occupies 22,4 dm³.</li></ul>
<div class="ex"><b>Example</b>How many moles in 36 g of water? n = 36 ÷ 18 = <b>2 mol</b>.</div>
<div class="ex"><b>Example</b>0,5 mol NaCl in 250 cm³: c = 0,5 ÷ 0,25 = <b>2 mol·dm⁻³</b>.</div>
<h2>Percentage composition and formulas</h2>
<p>% of an element = (mass of the element in 1 mol ÷ M) × 100. Water: H = 2/18 × 100 = 11,1%.</p>
<p><b>Empirical formula</b>: the simplest whole-number ratio of atoms (e.g. CH₂O for glucose C₆H₁₂O₆).</p>
<h2>Stoichiometry</h2>
<p>Use the mole ratio from the balanced equation. 2H₂ + O₂ → 2H₂O: 4 mol H₂ makes 4 mol H₂O.</p>`,
[["How many particles are in one mole?","6,02 × 10²³",["1 000","6,02 × 10⁻²³","22,4"],"Avogadro's number.","N_A."],
 ["What is the molar mass of CO₂ (C = 12, O = 16)?","44 g·mol⁻¹",["28 g·mol⁻¹","40 g·mol⁻¹","32 g·mol⁻¹"],"12 + 2(16).","Add the atomic masses."],
 ["Which formula links moles, mass and molar mass?","n = m/M",["n = M/m","n = m × M","n = c × M"],"Mass ÷ molar mass.","How many grams in one mole?"]],
[["How many moles are in 64 g of oxygen gas O₂ (O = 16)?","2 mol",["4 mol","1 mol","0,5 mol"],"M(O₂) = 32; 64 ÷ 32."],
 ["What is the molar mass of NaCl (Na = 23, Cl = 35,5)?","58,5 g·mol⁻¹",["35,5 g·mol⁻¹","23 g·mol⁻¹","12,5 g·mol⁻¹"],"23 + 35,5."],
 ["What mass is 3 mol of water (H₂O = 18 g·mol⁻¹)?","54 g",["6 g","21 g","18 g"],"3 × 18."],
 ["How many molecules are in 2 mol of CO₂?","1,204 × 10²⁴",["6,02 × 10²³","2","3,01 × 10²³"],"2 × 6,02 × 10²³."],
 ["0,2 mol of glucose is dissolved to make 500 cm³ of solution. What is the concentration?","0,4 mol·dm⁻³",["0,1 mol·dm⁻³","100 mol·dm⁻³","2,5 mol·dm⁻³"],"0,2 ÷ 0,5."],
 ["What volume does 2 mol of gas occupy at STP?","44,8 dm³",["22,4 dm³","11,2 dm³","2 dm³"],"2 × 22,4."],
 ["What is the empirical formula of C₆H₁₂O₆?","CH₂O",["C₆H₁₂O₆","C₂H₄O₂","CHO"],"Divide by 6."],
 ["What percentage of CO₂ is carbon (C = 12, O = 16)?","27,3%",["50%","12%","72,7%"],"12/44 × 100."],
 ["In 2H₂ + O₂ → 2H₂O, how many mol of O₂ react with 6 mol of H₂?","3 mol",["6 mol","12 mol","2 mol"],"Ratio 2 : 1."],
 ["How many cm³ are in 1 dm³?","1 000",["100","10","10 000"],"1 dm³ = 1 L."]],
[["How many grams of NaOH (M = 40 g·mol⁻¹) are needed for 250 cm³ of a 0,1 mol·dm⁻³ solution?","1 g",["4 g","10 g","0,025 g"],"n = 0,1 × 0,25 = 0,025 mol; m = 0,025 × 40."],
 ["A compound is 40% C, 6,7% H and 53,3% O by mass. What is its empirical formula?","CH₂O",["CHO","C₂H₄O","CH₃O"],"Mol ratio 3,33 : 6,7 : 3,33 = 1 : 2 : 1."]]);

/* Term 4 */
topic10("g10-phys-motion","phys",4,PSP,"Vectors, scalars and motion in one dimension",
`<h2>Vectors and scalars</h2>
<p>A <b>scalar</b> has size only (mass, distance, speed, time). A <b>vector</b> has size and direction (displacement, velocity, acceleration, force).</p>
<h2>Describing motion</h2>
<ul><li><b>Distance</b>: total path length. <b>Displacement</b>: change in position, in a straight line from start to end, with a direction.</li>
<li><b>Speed</b> = distance ÷ time. <b>Velocity</b> = displacement ÷ time.</li>
<li><b>Acceleration</b> a = Δv/Δt (m·s⁻²).</li></ul>
<div class="ex"><b>Example</b>Walk 30 m east then 10 m west in 20 s. Distance 40 m, speed 2 m·s⁻¹. Displacement 20 m east, velocity 1 m·s⁻¹ east.</div>
<h2>Equations of motion (constant acceleration)</h2>
<ul><li>v_f = v_i + aΔt</li><li>Δx = v_iΔt + ½aΔt²</li><li>v_f² = v_i² + 2aΔx</li><li>Δx = ½(v_i + v_f)Δt</li></ul>
<div class="ex"><b>Example</b>A car starts from rest and accelerates at 2 m·s⁻² for 5 s: v_f = 0 + 2(5) = <b>10 m·s⁻¹</b>; Δx = ½(2)(25) = <b>25 m</b>.</div>
<h2>Graphs</h2>
<ul><li>Position–time: the gradient is the velocity.</li><li>Velocity–time: the gradient is the acceleration, and the area under the graph is the displacement.</li></ul>`,
[["Which quantity is a vector?","velocity",["speed","mass","time"],"It has a direction.","Does it need a direction?"],
 ["Acceleration is measured in …","m·s⁻²",["m·s⁻¹","m","N"],"Change in velocity per second.","Velocity per second."],
 ["The gradient of a velocity–time graph gives the …","acceleration",["displacement","speed","distance"],"Δv/Δt.","Rise over run."]],
[["A runner goes 400 m around a track and ends where she started. What is her displacement?","0 m",["400 m","200 m","800 m"],"Start = end."],
 ["A car travels 120 km in 2 h. What is its average speed?","60 km·h⁻¹",["240 km·h⁻¹","120 km·h⁻¹","30 km·h⁻¹"],"120 ÷ 2."],
 ["A car goes from 10 m·s⁻¹ to 30 m·s⁻¹ in 4 s. What is its acceleration?","5 m·s⁻²",["10 m·s⁻²","20 m·s⁻²","2,5 m·s⁻²"],"20 ÷ 4."],
 ["A bike starts from rest and accelerates at 3 m·s⁻² for 4 s. What is its final velocity?","12 m·s⁻¹",["7 m·s⁻¹","24 m·s⁻¹","0,75 m·s⁻¹"],"0 + 3 × 4."],
 ["How far does an object travel from rest with a = 2 m·s⁻² in 3 s?","9 m",["6 m","18 m","3 m"],"½ × 2 × 9."],
 ["The area under a velocity–time graph gives the …","displacement",["acceleration","speed","force"],"v × t."],
 ["Which is a scalar?","distance",["displacement","acceleration","force"],"Size only."],
 ["The gradient of a position–time graph gives the …","velocity",["acceleration","displacement","mass"],"Δx/Δt."],
 ["A car moving at 20 m·s⁻¹ brakes at −4 m·s⁻². How long does it take to stop?","5 s",["80 s","4 s","16 s"],"0 = 20 − 4t."],
 ["Walk 50 m north then 20 m south. What is your displacement?","30 m north",["70 m north","30 m south","70 m"],"50 − 20 north."]],
[["A car moving at 20 m·s⁻¹ brakes at −4 m·s⁻². How far does it travel before stopping?","50 m",["100 m","25 m","80 m"],"v_f² = v_i² + 2aΔx: 0 = 400 − 8Δx."],
 ["A ball rolls from 2 m·s⁻¹ to 8 m·s⁻¹ in 3 s with constant acceleration. How far does it roll?","15 m",["30 m","18 m","10 m"],"½(2 + 8) × 3."]]);

topic10("g10-phys-energy","phys",4,PSP,"Energy",
`<h2>Kinds of mechanical energy</h2>
<ul><li><b>Gravitational potential energy</b>: E_p = mgh (g = 9,8 m·s⁻²).</li>
<li><b>Kinetic energy</b>: E_k = ½mv².</li>
<li><b>Mechanical energy</b>: E_M = E_p + E_k.</li></ul>
<p>Energy is measured in joules (J).</p>
<h2>Conservation of mechanical energy</h2>
<p>If there is no friction or air resistance, mechanical energy stays constant: E_p at the top = E_k at the bottom.</p>
<div class="ex"><b>Example</b>A 2 kg ball is dropped from 5 m. E_p = 2 × 9,8 × 5 = 98 J. Just before the ground, E_k = 98 J, so ½(2)v² = 98 and v = <b>9,9 m·s⁻¹</b>.</div>
<div class="key">The speed at the bottom does not depend on the mass: mgh = ½mv² gives v = √(2gh).</div>`,
[["Which formula gives kinetic energy?","E_k = ½mv²",["E_k = mgh","E_k = mv","E_k = ½mg"],"Energy of motion.","Depends on speed squared."],
 ["Energy is measured in …","joules (J)",["watts (W)","newtons (N)","kilograms (kg)"],"Unit of energy.","Named after James Joule."],
 ["As a ball falls, its potential energy …","decreases",["increases","stays the same","becomes kinetic and then disappears"],"It loses height.","h gets smaller."]],
[["What is the potential energy of a 10 kg box on a 2 m shelf (g = 9,8 m·s⁻²)?","196 J",["20 J","98 J","392 J"],"10 × 9,8 × 2."],
 ["What is the kinetic energy of a 4 kg object moving at 3 m·s⁻¹?","18 J",["12 J","36 J","6 J"],"½ × 4 × 9."],
 ["Mechanical energy is …","E_p + E_k",["E_p − E_k","E_p × E_k","only E_k"],"Total of both."],
 ["If speed doubles, kinetic energy is multiplied by …","4",["2","8","½"],"v²."],
 ["Mechanical energy is conserved when there is …","no friction or air resistance",["a lot of friction","a heavy object","no gravity"],"No energy lost as heat."],
 ["A 1 kg ball is dropped from 20 m. What is its kinetic energy just before it hits the ground (g = 9,8)?","196 J",["20 J","98 J","9,8 J"],"E_p at the top = 196 J."],
 ["At the top of its swing, a pendulum has maximum …","potential energy",["kinetic energy","speed","momentum"],"It stops briefly."],
 ["A 0,5 kg ball moves at 10 m·s⁻¹. What is its kinetic energy?","25 J",["5 J","50 J","2,5 J"],"½ × 0,5 × 100."],
 ["A 60 kg learner climbs 3 m of stairs. How much potential energy does she gain (g = 9,8)?","1 764 J",["180 J","588 J","20 J"],"60 × 9,8 × 3."],
 ["Which falls faster without air resistance: a heavy or a light ball dropped from the same height?","They land at the same speed.",["the heavy ball","the light ball","it depends on colour"],"v = √(2gh)."]],
[["A ball is dropped from 5 m. What is its speed just before it lands (g = 9,8)?","9,9 m·s⁻¹",["98 m·s⁻¹","49 m·s⁻¹","7 m·s⁻¹"],"v = √(2 × 9,8 × 5)."],
 ["A 2 kg trolley at 6 m·s⁻¹ rolls up a frictionless ramp. How high does it go (g = 9,8)?","1,84 m",["3,6 m","0,6 m","36 m"],"h = v²/2g = 36/19,6."]]);

topic10("g10-phys-hydrosphere","phys",4,PSC,"The hydrosphere",
`<h2>What is the hydrosphere?</h2>
<p>All the water on Earth: oceans, rivers, lakes, ice, groundwater and water vapour. About 97% is salt water; only about 3% is fresh, and most of that is frozen.</p>
<h2>The water cycle</h2>
<p>Evaporation → condensation (clouds) → precipitation → run-off, infiltration into groundwater → back to the sea. Transpiration from plants adds water vapour.</p>
<h2>Interactions</h2>
<ul><li>With the <b>atmosphere</b>: evaporation, rain, dissolving gases (CO₂ makes rain slightly acidic).</li>
<li>With the <b>lithosphere</b>: weathering and erosion of rocks; water dissolves minerals, making it "hard".</li>
<li>With the <b>biosphere</b>: all living things need water.</li></ul>
<h2>Water quality and pollution</h2>
<ul><li>Pollutants: sewage, fertilisers (cause algal blooms and eutrophication), factory waste, acid mine drainage, plastics.</li>
<li>Water is tested for pH, dissolved oxygen, conductivity (dissolved ions) and bacteria such as E. coli.</li>
<li>South Africa is a water-scarce country, so water conservation matters.</li></ul>`,
[["About what percentage of Earth's water is fresh water?","3%",["50%","97%","30%"],"Most water is salty.","Most water is in the oceans."],
 ["Water vapour cooling to form clouds is called …","condensation",["evaporation","precipitation","infiltration"],"Gas to liquid.","The opposite of evaporation."],
 ["Water lost from plant leaves is called …","transpiration",["respiration","precipitation","condensation"],"Plants 'breathe out' water vapour.","Through the stomata."]],
[["The hydrosphere includes …","oceans, rivers, ice and groundwater",["only the oceans","only rain","only the air"],"All water on Earth."],
 ["Why is rain slightly acidic?","CO₂ from the air dissolves in it.",["It contains salt.","It contains oxygen only.","It comes from the sea."],"Carbonic acid forms."],
 ["Fertiliser run-off can cause …","algal blooms (eutrophication)",["more oxygen in water","cleaner rivers","acid rain"],"Nutrients feed algae."],
 ["Water that soaks into the ground is called …","infiltration",["run-off","evaporation","condensation"],"It becomes groundwater."],
 ["Hard water contains many dissolved …","calcium and magnesium ions",["oxygen molecules","plastic particles","sugars"],"Minerals from rocks."],
 ["High conductivity of a water sample shows …","many dissolved ions",["pure water","no bacteria","low temperature"],"Ions carry current."],
 ["Which bacteria show that water is contaminated with sewage?","E. coli",["Lactobacillus","yeast","algae"],"From human and animal waste."],
 ["Low dissolved oxygen in a river is harmful because …","fish and other animals can't breathe",["the water gets too cold","plants grow too fast","it stops evaporation"],"Aquatic life needs oxygen."],
 ["Acid mine drainage is caused by …","water reacting with minerals in old mines",["too much rain only","fish waste","ocean salt"],"Sulfide minerals form acid."],
 ["South Africa is described as …","water-scarce",["water-rich","covered in lakes","mostly ice"],"Low and uneven rainfall."]],
[["Explain how the hydrosphere interacts with the lithosphere.","Water weathers and erodes rocks and dissolves minerals from them.",["Water makes oxygen.","Water creates gravity.","Water forms the ozone layer."],"Weathering and erosion."],
 ["Which is the best way to reduce eutrophication of a dam?","Use less fertiliser near rivers and treat sewage properly.",["Add more fertiliser.","Remove all fish.","Build more factories nearby."],"Reduce nutrient run-off."]]);
