/* Grade 12 Physical Sciences, Terms 1–4 (CAPS). */
const PS12C = "Chemistry", PS12P = "Physics";
topic12("g12-phys-momentum","phys",1,PS12P,"Momentum and impulse",
`<h2>Momentum</h2><p>p = mv (kg·m·s⁻¹), a vector in the direction of the velocity.</p>
<h2>Newton's second law in terms of momentum</h2><p>F<sub>net</sub> = Δp/Δt: the net force equals the rate of change of momentum.</p>
<h2>Impulse</h2><p>Impulse = F<sub>net</sub>Δt = Δp. Airbags, crumple zones and seat belts increase the contact time, so the force is smaller.</p>
<h2>Conservation of momentum</h2><p>In an <b>isolated system</b> (no external net force), total momentum before = total momentum after.</p>
<ul><li><b>Elastic</b> collision: kinetic energy conserved.</li><li><b>Inelastic</b>: kinetic energy not conserved (some becomes heat and sound).</li></ul>
<div class="key">Choose a positive direction first; velocities in the opposite direction are negative.</div>`,
[["Momentum of a 2 kg ball at 3 m·s⁻¹.","6 kg·m·s⁻¹",["1,5 kg·m·s⁻¹","5 kg·m·s⁻¹","9 kg·m·s⁻¹"],"p = mv.","m × v."],
 ["Impulse equals …","change in momentum",["force × distance","mass × acceleration × distance","kinetic energy"],"FΔt = Δp.","Δp."],
 ["Airbags reduce injury by …","increasing the time of impact",["increasing the force","reducing mass","increasing speed"],"Longer Δt.","Time."]],
[["Momentum is conserved in …","an isolated system",["every system","only elastic collisions","only at rest"],"No external force."],
 ["In an elastic collision, … is also conserved.","kinetic energy",["heat","friction","sound"],"No energy lost."],
 ["A 1 000 kg car changes velocity from 20 to 0 m·s⁻¹. Δp = …","−20 000 kg·m·s⁻¹",["20 000 kg·m·s⁻¹","−2 000 kg·m·s⁻¹","0"],"m(v_f − v_i)."],
 ["That change happens in 0,5 s. Net force?","40 000 N opposite to motion",["10 000 N","20 000 N","400 N"],"Δp/Δt."],
 ["Unit of momentum.","kg·m·s⁻¹",["N","J","kg·m·s⁻²"],"Mass × velocity."],
 ["A 3 kg trolley at 4 m·s⁻¹ hits and sticks to a stationary 1 kg trolley. Common velocity?","3 m·s⁻¹",["4 m·s⁻¹","12 m·s⁻¹","1 m·s⁻¹"],"12 = 4v."],
 ["Momentum is a …","vector",["scalar","form of energy","force"],"Has direction."],
 ["Crumple zones work by …","increasing collision time to reduce force",["making cars heavier","increasing speed","reducing friction"],"Impulse."]],
[["A 0,15 kg ball arrives at 20 m·s⁻¹ and leaves the bat at 30 m·s⁻¹ in the opposite direction. Impulse magnitude?","7,5 N·s",["1,5 N·s","4,5 N·s","3 N·s"],"0,15 × (30 − (−20))."],
 ["A 60 kg girl jumps off a 40 kg stationary boat at 2 m·s⁻¹. Boat's velocity?","3 m·s⁻¹ in the opposite direction",["2 m·s⁻¹ same direction","1,3 m·s⁻¹","0"],"0 = 60(2) + 40v."]]);

topic12("g12-phys-projectile","phys",1,PS12P,"Vertical projectile motion",
`<h2>Free fall</h2><p>Motion where gravity is the only force. Acceleration = g = 9,8 m·s⁻² downwards, going up or down.</p>
<h2>Equations of motion</h2>
<ul><li>v<sub>f</sub> = v<sub>i</sub> + aΔt</li><li>Δy = v<sub>i</sub>Δt + ½aΔt²</li><li>v<sub>f</sub>² = v<sub>i</sub>² + 2aΔy</li><li>Δy = (v<sub>i</sub> + v<sub>f</sub>)/2 × Δt</li></ul>
<h2>Key facts</h2><p>At maximum height v = 0 but a = 9,8 m·s⁻². Time up = time down (same level). Graphs: position–time (parabola), velocity–time (straight line, gradient = g), acceleration–time (horizontal).</p>
<div class="key">Choose up or down as positive and stay consistent for v, a and Δy.</div>`,
[["Acceleration of a ball at its highest point.","9,8 m·s⁻² downwards",["0","9,8 m·s⁻² upwards","infinite"],"Gravity still acts.","Not zero!"],
 ["Velocity at maximum height.","0",["9,8 m·s⁻¹","maximum","negative"],"Momentarily at rest.","Turning point."],
 ["The gradient of a velocity–time graph is …","acceleration",["displacement","speed","mass"],"Slope.","Δv/Δt."]],
[["A ball is thrown up at 19,6 m·s⁻¹. Time to the top?","2 s",["1 s","4 s","19,6 s"],"0 = 19,6 − 9,8t."],
 ["Total time to return to the same level.","4 s",["2 s","3 s","8 s"],"Up = down."],
 ["Maximum height for 19,6 m·s⁻¹ upward.","19,6 m",["9,8 m","39,2 m","4 m"],"v² = 2gΔy."],
 ["A stone dropped from rest falls for 3 s. Speed?","29,4 m·s⁻¹",["9,8 m·s⁻¹","44,1 m·s⁻¹","3 m·s⁻¹"],"9,8 × 3."],
 ["Distance fallen from rest in 2 s.","19,6 m",["9,8 m","39,2 m","4,9 m"],"½ × 9,8 × 4."],
 ["Free fall means …","only gravity acts",["no forces act","air resistance only","constant velocity"],"Definition."],
 ["A position–time graph for a ball thrown up is a …","parabola",["straight line","horizontal line","circle"],"Quadratic."],
 ["An acceleration–time graph for free fall is …","a horizontal line at g",["a parabola","zero","increasing"],"Constant."]],
[["A ball is dropped from 45 m. How long to hit the ground?","≈ 3,03 s",["≈ 4,6 s","≈ 9,2 s","≈ 2 s"],"45 = ½(9,8)t²."],
 ["A ball bounces and loses speed. On the v–t graph the lines after the bounce are …","parallel to the first (same gradient) but shorter",["steeper","horizontal","curved"],"Same g."]]);

topic12("g12-phys-organic","phys",1,PS12C,"Organic molecules: names, properties and reactions",
`<h2>Functional groups</h2>
<div class="tbl"><table><tr><th>Homologous series</th><th>Functional group</th><th>Example</th></tr>
<tr><td>Alkanes</td><td>C–C single bonds</td><td>ethane</td></tr><tr><td>Alkenes</td><td>C=C</td><td>ethene</td></tr>
<tr><td>Alkynes</td><td>C≡C</td><td>ethyne</td></tr><tr><td>Haloalkanes</td><td>–X (F, Cl, Br, I)</td><td>chloromethane</td></tr>
<tr><td>Alcohols</td><td>–OH</td><td>ethanol</td></tr><tr><td>Carboxylic acids</td><td>–COOH</td><td>ethanoic acid</td></tr>
<tr><td>Esters</td><td>–COO–</td><td>methyl ethanoate</td></tr><tr><td>Aldehydes / ketones</td><td>–CHO / C=O</td><td>propanal / propanone</td></tr></table></div>
<h2>Physical properties</h2><p>Longer chains ⇒ stronger London forces ⇒ higher boiling point. Branching lowers boiling point. Alcohols and acids have hydrogen bonds.</p>
<h2>Reactions</h2><p>Combustion, substitution (alkanes → haloalkanes), addition (alkenes: hydrogenation, hydration, halogenation), elimination (dehydration, dehydrohalogenation), esterification (alcohol + carboxylic acid → ester + water, conc. H₂SO₄ catalyst). Polymers: addition (polythene) and condensation (polyester).</p>
<div class="key">Saturated = only single C–C bonds (alkanes); unsaturated = double or triple bonds.</div>`,
[["The functional group of alcohols.","–OH",["–COOH","C=C","–CHO"],"Hydroxyl.","OH."],
 ["Alkenes contain …","a C=C double bond",["only single bonds","a triple bond","–OH"],"Unsaturated.","-ene."],
 ["Alcohol + carboxylic acid → …","ester + water",["alkane","alkene + water","aldehyde"],"Esterification.","Smells fruity."]],
[["Hydrocarbons with only single bonds are …","saturated",["unsaturated","esters","polymers"],"Alkanes."],
 ["Adding H₂ to an alkene is …","hydrogenation",["hydration","substitution","combustion"],"Addition."],
 ["Adding H₂O to ethene makes …","ethanol",["ethane","ethanoic acid","ethyne"],"Hydration."],
 ["Butane vs 2-methylpropane: higher boiling point?","butane",["2-methylpropane","equal","neither boils"],"Less branching, more contact."],
 ["Polythene is made by …","addition polymerisation",["condensation","esterification","cracking only"],"Monomer ethene."],
 ["Ethanoic acid has the functional group …","–COOH",["–OH","–CHO","C=O ketone"],"Carboxyl."],
 ["Alkane + halogen (in light) undergoes …","substitution",["addition","elimination","esterification"],"Replace H."],
 ["Complete combustion of a hydrocarbon produces …","CO₂ and H₂O",["CO and C","H₂ only","alcohol"],"Plenty of O₂."]],
[["Name CH₃CH₂CH₂OH.","propan-1-ol",["propanal","propanoic acid","propan-2-ol"],"3 C, OH on C1."],
 ["Why does ethanol have a higher boiling point than propane (similar mass)?","ethanol has hydrogen bonds between molecules",["ethanol is heavier by far","propane has hydrogen bonds","ethanol is ionic"],"IMF."]]);

topic12("g12-phys-work","phys",2,PS12P,"Work, energy and power",
`<h2>Work</h2><p>W = FΔx cos θ (joules). Work is done when a force causes displacement.</p>
<h2>Work–energy theorem</h2><p>W<sub>net</sub> = ΔE<sub>k</sub>: the net work done on an object equals its change in kinetic energy.</p>
<h2>Conservation of mechanical energy</h2><p>E<sub>M</sub> = E<sub>p</sub> + E<sub>k</sub> = mgh + ½mv². Conserved when only gravity (a conservative force) does work. With friction: W<sub>nc</sub> = ΔE<sub>k</sub> + ΔE<sub>p</sub>.</p>
<h2>Power</h2><p>P = W/Δt (watts). Average power P = Fv<sub>avg</sub>.</p>
<div class="key">Friction is a non-conservative force: it converts mechanical energy into heat.</div>`,
[["Work = …","FΔx cos θ",["F/Δx","mgh only","½mv²"],"Force × displacement.","Joules."],
 ["Unit of power.","watt",["joule","newton","kg·m·s⁻¹"],"J/s.","W."],
 ["Kinetic energy of a 2 kg object at 3 m·s⁻¹.","9 J",["6 J","18 J","3 J"],"½ × 2 × 9.","½mv²."]],
[["The work–energy theorem: W_net = …","ΔE_k",["ΔE_p","F × m","P × t"],"Change in kinetic energy."],
 ["Pushing at 90° to the motion does … work.","zero",["maximum","negative","double"],"cos 90° = 0."],
 ["Friction is a … force.","non-conservative",["conservative","gravitational","nuclear"],"Energy lost."],
 ["E_p of 5 kg at 10 m (g = 9,8).","490 J",["50 J","98 J","4 900 J"],"mgh."],
 ["A motor does 6 000 J in 20 s. Power?","300 W",["120 000 W","6 000 W","30 W"],"W/t."],
 ["Ball dropped from 5 m (no friction). Speed at the bottom ≈ …","9,9 m·s⁻¹",["5 m·s⁻¹","49 m·s⁻¹","98 m·s⁻¹"],"v = √(2gh)."],
 ["Friction does … work on a sliding box.","negative",["positive","zero","infinite"],"Opposes motion."],
 ["Mechanical energy is conserved when …","only conservative forces do work",["friction acts","an engine pushes","there is air resistance"],"Isolated."]],
[["A 1 000 kg car accelerates from 0 to 20 m·s⁻¹ in 10 s. Average power output (no friction)?","20 000 W",["2 000 W","200 000 W","40 000 W"],"ΔE_k = 200 000 J ÷ 10 s."],
 ["A 2 kg box slides 5 m on a rough floor (friction 4 N) after being pushed with 10 N. Net work?","30 J",["50 J","20 J","70 J"],"(10 − 4) × 5."]]);

topic12("g12-phys-doppler","phys",2,PS12P,"The Doppler effect",
`<h2>The Doppler effect</h2><p>The change in observed frequency (or pitch) when a source and listener move relative to each other.</p>
<ul><li>Source approaching: waves compressed ⇒ higher frequency.</li><li>Source moving away: waves stretched ⇒ lower frequency.</li></ul>
<h2>Formula</h2><p>f<sub>L</sub> = (v ± v<sub>L</sub>)/(v ± v<sub>s</sub>) × f<sub>s</sub>. Use + for v<sub>L</sub> when the listener moves towards the source; − for v<sub>s</sub> when the source moves towards the listener.</p>
<h2>Applications</h2><p>Ultrasound blood-flow meters, speed traps (radar), and the <b>red shift</b> of light from galaxies (evidence the universe is expanding).</p>
<div class="key">Red shift: light from galaxies moving away has a longer wavelength (towards red).</div>`,
[["An ambulance approaching sounds …","higher in pitch",["lower in pitch","the same","silent"],"Compressed waves.","Coming closer."],
 ["Red shift shows galaxies are …","moving away",["moving closer","stationary","shrinking"],"Expanding universe.","Longer λ."],
 ["The Doppler effect is a change in …","observed frequency",["the source's actual frequency","speed of sound","amplitude only"],"Perceived.","Pitch."]],
[["Source moving away from a listener: observed wavelength is …","longer",["shorter","the same","zero"],"Stretched."],
 ["Doctors use the Doppler effect to measure …","blood flow speed",["bone density","temperature","weight"],"Ultrasound."],
 ["v = 340 m·s⁻¹, source at 20 m·s⁻¹ towards a stationary listener, f_s = 640 Hz. f_L = …","680 Hz",["600 Hz","640 Hz","720 Hz"],"340/320 × 640."],
 ["Same source moving away at 20 m·s⁻¹. f_L ≈ …","604 Hz",["680 Hz","640 Hz","660 Hz"],"340/360 × 640."],
 ["In the formula, v is …","the speed of sound in the medium",["the speed of the source","frequency","wavelength"],"Medium."],
 ["Blue shift means a star is …","moving towards us",["moving away","not moving","exploding"],"Shorter λ."],
 ["Police radar uses the Doppler effect to measure …","the speed of cars",["fuel use","tyre pressure","noise"],"Reflected waves."],
 ["If source and listener move together at the same velocity, f_L …","equals f_s",["is higher","is lower","is zero"],"No relative motion."]],
[["A listener hears 900 Hz as a train approaches at 30 m·s⁻¹ (v = 340 m·s⁻¹). The whistle's actual frequency ≈ …","821 Hz",["900 Hz","979 Hz","870 Hz"],"f_s = 900 × 310/340."],
 ["Why is the red shift evidence for the Big Bang?","galaxies moving away imply the universe is expanding from an earlier, denser state",["it proves the Sun is red","stars are cooling","light slows down"],"Expansion."]]);

topic12("g12-phys-rates","phys",2,PS12C,"Rates of reaction",
`<h2>Reaction rate</h2><p>The change in amount (concentration, mass, volume of gas) of reactant or product per unit time.</p>
<h2>Factors</h2>
<div class="tbl"><table><tr><th>Factor</th><th>Effect</th><th>Explanation (collision theory)</th></tr>
<tr><td>Concentration / pressure</td><td>↑ rate</td><td>more particles per volume ⇒ more effective collisions</td></tr>
<tr><td>Temperature</td><td>↑ rate</td><td>more particles with E ≥ activation energy</td></tr>
<tr><td>Surface area</td><td>↑ rate</td><td>more exposed particles</td></tr>
<tr><td>Catalyst</td><td>↑ rate</td><td>lowers activation energy (alternative pathway)</td></tr></table></div>
<h2>Maxwell–Boltzmann distribution</h2><p>Shows the number of particles vs kinetic energy. At higher temperature the curve flattens and shifts right: more particles exceed E<sub>a</sub>.</p>
<div class="key">Effective collisions need enough energy AND the correct orientation.</div>`,
[["A catalyst increases the rate by …","lowering activation energy",["raising temperature","adding reactants","increasing products only"],"Alternative pathway.","Lower barrier."],
 ["Powder reacts faster than a lump because of greater …","surface area",["mass","temperature","density"],"Exposed particles.","More area."],
 ["Effective collisions need enough energy and the correct …","orientation",["colour","pressure","mass"],"Angle.","Direction."]],
[["Increasing temperature increases rate mainly because …","more particles have energy ≥ Ea",["Ea decreases","particles get bigger","the catalyst works"],"Distribution."],
 ["Rate can be measured by …","volume of gas produced per unit time",["the colour of the beaker","the mass of the catalyst","time only"],"Change per time."],
 ["Increasing concentration increases …","the frequency of collisions",["activation energy","particle size","temperature"],"More particles."],
 ["A catalyst is … at the end of the reaction.","unchanged",["used up","doubled","converted to product"],"Not consumed."],
 ["On a Maxwell–Boltzmann graph at higher T the peak …","moves right and gets lower",["moves left and higher","stays the same","disappears"],"Spread out."],
 ["For gases, increasing pressure …","increases the rate",["decreases the rate","has no effect","stops the reaction"],"Concentration."],
 ["Rate of a reaction usually … as reactants are used up.","decreases",["increases","stays constant","doubles"],"Fewer particles."],
 ["Units for rate when measuring gas volume.","cm³·s⁻¹",["mol","g","s"],"Volume per time."]],
[["Mg ribbon reacts with HCl. Which change will NOT increase the rate?","using a larger volume of the same acid concentration",["heating the acid","using Mg powder","using more concentrated acid"],"Concentration same."],
 ["Why do foods last longer in a fridge?","lower temperature slows down the reactions that spoil food",["cold adds catalysts","cold increases surface area","fridges remove oxygen"],"Rate."]]);

topic12("g12-phys-equilibrium","phys",3,PS12C,"Chemical equilibrium",
`<h2>Dynamic equilibrium</h2><p>In a closed system, the forward and reverse reactions occur at the <b>same rate</b>; concentrations stay constant.</p>
<h2>Equilibrium constant</h2><p>For aA + bB ⇌ cC + dD: K<sub>c</sub> = [C]<sup>c</sup>[D]<sup>d</sup> / [A]<sup>a</sup>[B]<sup>b</sup>. Leave out solids and liquids. K<sub>c</sub> only changes with temperature.</p>
<h2>Le Chatelier's principle</h2><p>When an equilibrium is disturbed, the system shifts to oppose the change.</p>
<ul><li>Add reactant ⇒ shifts forward. Increase pressure ⇒ favours fewer gas moles.</li>
<li>Increase temperature ⇒ favours the endothermic direction.</li><li>A catalyst does not shift equilibrium; it only reaches it faster.</li></ul>
<div class="key">Large K<sub>c</sub> (&gt; 1): products favoured. Small K<sub>c</sub>: reactants favoured.</div>`,
[["At equilibrium the forward and reverse rates are …","equal",["zero","different","doubled"],"Dynamic.","Same rate."],
 ["A catalyst … the position of equilibrium.","does not change",["shifts forward","shifts back","doubles"],"Only speed.","No shift."],
 ["Le Chatelier: the system shifts to … a change.","oppose",["increase","ignore","double"],"Counteract.","Resist."]],
[["Kc changes only with …","temperature",["pressure","concentration","catalyst"],"Constant otherwise."],
 ["N₂ + 3H₂ ⇌ 2NH₃. Increasing pressure favours …","the forward reaction",["the reverse reaction","neither","only catalysts"],"4 mol → 2 mol."],
 ["Forward reaction exothermic. Increasing T …","favours the reverse reaction",["favours forward","no effect","doubles Kc"],"Endothermic direction."],
 ["Kc = 0,001 means …","reactants are favoured",["products are favoured","the reaction is fast","equilibrium is impossible"],"Small K."],
 ["Adding more reactant shifts equilibrium …","to the right (forward)",["to the left","nowhere","to zero"],"Use it up."],
 ["Pure solids are … from Kc expressions.","left out",["included squared","included once","doubled"],"Constant concentration."],
 ["Equilibrium can only be reached in a …","closed system",["open beaker","vacuum only","solid"],"Nothing escapes."],
 ["Removing product shifts equilibrium …","forward",["backward","nowhere","to stop"],"Replace it."]],
[["H₂ + I₂ ⇌ 2HI; at equilibrium [H₂] = [I₂] = 0,1 and [HI] = 0,8 mol·dm⁻³. Kc = …","64",["80","8","0,64"],"0,64/0,01."],
 ["In the Haber process, why use 450 °C even though low temperature gives a better yield?","to get a reasonable rate (a compromise)",["high T increases yield","the catalyst needs to melt","to make it exothermic"],"Rate vs yield."]]);

topic12("g12-phys-acids","phys",3,PS12C,"Acids and bases: pH, Ka and titrations",
`<h2>Strong and weak</h2><p><b>Strong</b> acids ionise completely (HCl, H₂SO₄, HNO₃); <b>weak</b> acids ionise partly (CH₃COOH). Concentrated/dilute refers to the amount dissolved — not the same as strong/weak.</p>
<h2>pH</h2><p>pH = −log[H₃O⁺]. Kw = [H₃O⁺][OH⁻] = 1 × 10⁻¹⁴ at 25 °C. pH 7 neutral; &lt; 7 acidic; &gt; 7 basic.</p>
<h2>Hydrolysis of salts</h2><p>Salt of strong acid + weak base ⇒ acidic (NH₄Cl); weak acid + strong base ⇒ basic (CH₃COONa).</p>
<h2>Titrations</h2><p>c<sub>a</sub>V<sub>a</sub>/c<sub>b</sub>V<sub>b</sub> = n<sub>a</sub>/n<sub>b</sub>. Indicator choice: methyl orange (strong acid–weak base), phenolphthalein (weak acid–strong base), bromothymol blue (strong–strong).</p>
<div class="key">Ka (acid dissociation constant): larger Ka = stronger acid.</div>`,
[["pH of a solution with [H₃O⁺] = 1 × 10⁻³ mol·dm⁻³.","3",["−3","11","10"],"−log 10⁻³.","−log."],
 ["A strong acid …","ionises completely in water",["is always concentrated","ionises partly","has pH 7"],"Full ionisation.","Strong ≠ concentrated."],
 ["Kw at 25 °C = …","1 × 10⁻¹⁴",["1 × 10⁻⁷","7","14"],"Water.","Ion product."]],
[["Ethanoic acid is a …","weak acid",["strong acid","strong base","salt"],"Partial ionisation."],
 ["pH of 0,01 mol·dm⁻³ NaOH.","12",["2","10","7"],"pOH 2."],
 ["Indicator for a weak acid–strong base titration.","phenolphthalein",["methyl orange","litmus only","universal only"],"Endpoint above 7."],
 ["NH₄Cl dissolved in water is …","acidic",["basic","neutral","a strong base"],"Hydrolysis of NH₄⁺."],
 ["Larger Ka means …","a stronger acid",["a weaker acid","a base","pH = 7"],"More ionisation."],
 ["25 cm³ of 0,1 M HCl is neutralised by 20 cm³ NaOH (1:1). c(NaOH) = …","0,125 mol·dm⁻³",["0,08 mol·dm⁻³","0,1 mol·dm⁻³","0,25 mol·dm⁻³"],"0,0025/0,02."],
 ["A dilute strong acid …","is fully ionised but low concentration",["is weak","is a base","has pH 7"],"Different ideas."],
 ["Sodium ethanoate in water is …","basic",["acidic","neutral","explosive"],"CH₃COO⁻ hydrolyses."]],
[["Mixing 0,1 mol HCl with 0,05 mol NaOH leaves … in excess.","0,05 mol H₃O⁺ (acid)",["0,05 mol OH⁻","nothing","0,15 mol H₃O⁺"],"Subtract."],
 ["H₂SO₄ titrated with NaOH: mole ratio acid : base = …","1 : 2",["1 : 1","2 : 1","1 : 3"],"H₂SO₄ + 2NaOH."]]);

topic12("g12-phys-circuits","phys",3,PS12P,"Electric circuits: internal resistance",
`<h2>emf and internal resistance</h2>
<p>A real battery has <b>internal resistance r</b>. emf (ε) = the energy per coulomb supplied by the battery. Terminal potential difference V = ε − Ir (the "lost volts" are Ir).</p>
<h2>Circuit rules</h2><ul><li>ε = I(R + r).</li><li>Series: R = R₁ + R₂; parallel: 1/R = 1/R₁ + 1/R₂.</li><li>P = VI = I²R = V²/R; W = Pt.</li></ul>
<p>Adding resistors in parallel lowers total external resistance, so current increases and terminal voltage drops.</p>
<div class="key">With the switch open (no current), the voltmeter across the battery reads the emf.</div>`,
[["Terminal pd = …","ε − Ir",["ε + Ir","IR + r","ε/r"],"Lost volts.","Minus."],
 ["A voltmeter across a battery with no current reads the …","emf",["internal resistance","current","power"],"No lost volts.","Open circuit."],
 ["ε = 12 V, R = 5 Ω, r = 1 Ω. I = …","2 A",["2,4 A","12 A","1 A"],"12 ÷ 6.","ε/(R + r)."]],
[["In that circuit the terminal pd = …","10 V",["12 V","2 V","6 V"],"12 − 2 × 1."],
 ["Lost volts = …","Ir",["IR","ε","V/I"],"Inside the battery."],
 ["Adding another resistor in parallel externally makes the terminal pd …","decrease",["increase","stay the same","double"],"More current, more Ir."],
 ["Power dissipated in a 4 Ω resistor with 3 A.","36 W",["12 W","48 W","7 W"],"I²R."],
 ["emf is …","the energy supplied per coulomb by the battery",["the current","the resistance","the power"],"Definition."],
 ["Two 6 Ω resistors in parallel with a 2 Ω in series = …","5 Ω",["14 Ω","3 Ω","8 Ω"],"3 + 2."],
 ["A battery reads 9 V open and 8 V delivering 0,5 A. r = …","2 Ω",["1 Ω","0,5 Ω","16 Ω"],"1 V ÷ 0,5 A."],
 ["Energy used by a 60 W bulb in 2 minutes.","7 200 J",["120 J","30 J","3 600 J"],"60 × 120."]],
[["ε = 6 V, r = 0,5 Ω, external 2,5 Ω. Power in the external resistor?","10 W",["12 W","2 W","6 W"],"I = 2 A; 4 × 2,5."],
 ["Why does a car's headlights dim when the starter motor runs?","large current through the battery's internal resistance increases lost volts",["the bulbs break","the emf increases","resistance drops to zero"],"Ir."]]);

topic12("g12-phys-electrochem","phys",4,PS12C,"Electrochemical reactions: galvanic and electrolytic cells",
`<h2>Galvanic (voltaic) cells</h2><p>Chemical energy → electrical energy (spontaneous). Anode: oxidation (negative); cathode: reduction (positive). Salt bridge completes the circuit.</p>
<p>Cell notation: Zn | Zn²⁺ ‖ Cu²⁺ | Cu. E°<sub>cell</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub>. Positive E° ⇒ spontaneous.</p>
<h2>Electrolytic cells</h2><p>Electrical energy → chemical (non-spontaneous). Uses: electroplating, refining copper, extracting aluminium, chlor-alkali industry (NaCl → Cl₂, H₂, NaOH).</p>
<div class="key">AN OX and RED CAT: oxidation at the anode, reduction at the cathode — in both types of cell.</div>`,
[["Oxidation always happens at the …","anode",["cathode","salt bridge","voltmeter"],"AN OX.","A and O."],
 ["A galvanic cell converts …","chemical energy to electrical energy",["electrical to chemical","heat to light","light to chemical"],"Battery.","Spontaneous."],
 ["The salt bridge …","completes the circuit and keeps solutions neutral",["stores electrons","is the anode","produces gas"],"Ions move.","Balance."]],
[["E°cell = …","E°cathode − E°anode",["E°anode − E°cathode","E°anode + E°cathode","0"],"Formula."],
 ["E°(Cu²⁺/Cu) = +0,34 V, E°(Zn²⁺/Zn) = −0,76 V. E°cell = …","1,10 V",["0,42 V","−1,10 V","0,34 V"],"0,34 − (−0,76)."],
 ["In a Zn–Cu cell, which electrode loses mass?","zinc",["copper","both","neither"],"Oxidised."],
 ["Electroplating is done in an …","electrolytic cell",["galvanic cell","salt bridge","fuel tank"],"Non-spontaneous."],
 ["In the galvanic cell the cathode is …","positive",["negative","neutral","the salt bridge"],"Reduction."],
 ["Products of the chlor-alkali process.","Cl₂, H₂ and NaOH",["O₂ only","Na metal only","HCl and water"],"Brine electrolysis."],
 ["Electrons flow in the external circuit from …","anode to cathode",["cathode to anode","through the salt bridge","nowhere"],"Wire."],
 ["A positive E°cell means the reaction is …","spontaneous",["non-spontaneous","impossible","at equilibrium"],"Galvanic."]],
[["In refining copper, the impure copper is the …","anode",["cathode","electrolyte","salt bridge"],"It dissolves."],
 ["Ag⁺/Ag = +0,80 V and Cu²⁺/Cu = +0,34 V. Which is the cathode in a cell?","silver",["copper","both","neither"],"Higher E° is reduced."]]);

topic12("g12-phys-electrodynamics","phys",4,PS12P,"Electrodynamics: motors, generators and AC",
`<h2>Motors</h2><p>Electrical energy → mechanical. A current-carrying coil in a magnetic field experiences a force (left-hand motor rule). A <b>split-ring commutator</b> reverses the current every half turn (DC motor).</p>
<h2>Generators</h2><p>Mechanical → electrical by electromagnetic induction. AC generators use <b>slip rings</b>; DC generators use a split ring.</p>
<h2>Alternating current</h2><p>V<sub>rms</sub> = V<sub>max</sub>/√2; I<sub>rms</sub> = I<sub>max</sub>/√2. P<sub>ave</sub> = V<sub>rms</sub>I<sub>rms</sub>. AC is used for transmission because transformers can step voltage up and down.</p>
<div class="key">SA mains: 230 V rms at 50 Hz.</div>`,
[["A motor converts …","electrical to mechanical energy",["mechanical to electrical","heat to electrical","light to sound"],"Moves.","Spins."],
 ["AC generators use …","slip rings",["split rings","no rings","commutators only"],"Continuous contact.","Slip."],
 ["V_rms = …","V_max/√2",["V_max × √2","V_max/2","V_max²"],"Effective value.","Root mean square."]],
[["A DC motor uses a … to reverse current every half turn.","split-ring commutator",["slip ring","transformer","diode only"],"Keeps rotation."],
 ["Generators work by …","electromagnetic induction",["electrolysis","friction","chemical reactions"],"Faraday."],
 ["V_max = 325 V. V_rms ≈ …","230 V",["325 V","460 V","163 V"],"325/1,414."],
 ["SA mains frequency.","50 Hz",["60 Hz","230 Hz","100 Hz"],"Cycles per second."],
 ["Why transmit electricity as AC?","transformers can change the voltage to reduce losses",["AC can't be stepped up","DC is dangerous only","AC has no current"],"High V, low I."],
 ["Average power for V_rms = 230 V and I_rms = 5 A.","1 150 W",["46 W","2 300 W","575 W"],"230 × 5."],
 ["Increasing the number of turns in a generator coil … the emf.","increases",["decreases","does not change","reverses"],"N."],
 ["The rule used for the force on a conductor in a motor.","left-hand (motor) rule",["right-hand grip rule","Ohm's law","Lenz only"],"FBI."]],
[["A heater draws I_max = 14,1 A from 230 V rms mains. Average power?","≈ 2 300 W",["≈ 3 250 W","≈ 1 150 W","≈ 4 600 W"],"I_rms = 10 A."],
 ["Why do power lines use very high voltages?","lower current reduces I²R heat losses",["higher voltage is safer","it increases resistance","it makes current larger"],"Efficiency."]]);

topic12("g12-phys-photoelectric","phys",4,PS12P,"Optical phenomena: the photoelectric effect and spectra",
`<h2>The photoelectric effect</h2><p>Light of high enough frequency ejects electrons from a metal surface. Evidence for the <b>particle nature of light</b> (photons).</p>
<ul><li>Photon energy E = hf = hc/λ (h = 6,63 × 10⁻³⁴ J·s).</li>
<li>Work function W₀ = hf₀ (minimum energy to free an electron; f₀ = threshold frequency).</li>
<li>Einstein: hf = W₀ + E<sub>k(max)</sub>.</li>
<li>Higher intensity ⇒ more electrons (if f ≥ f₀) but not more energy per electron.</li></ul>
<h2>Spectra</h2><p>Emission spectra (bright lines) when excited electrons drop energy levels; absorption spectra (dark lines) when light is absorbed. Each element has a unique "fingerprint".</p>
<div class="key">Below the threshold frequency, no electrons are emitted no matter how bright the light.</div>`,
[["The photoelectric effect is evidence for the … nature of light.","particle",["wave","sound","magnetic"],"Photons.","Quanta."],
 ["Photon energy E = …","hf",["mc²","½mv²","mgh"],"Planck.","h × f."],
 ["The minimum energy to remove an electron from a metal is the …","work function",["threshold wavelength","kinetic energy","emf"],"W₀.","Binding."]],
[["Increasing light intensity (above f₀) increases …","the number of electrons emitted",["the energy of each electron","the threshold frequency","the work function"],"More photons."],
 ["Light below the threshold frequency …","emits no electrons",["emits slow electrons","emits many electrons","doubles W₀"],"Not enough energy per photon."],
 ["Einstein's equation.","hf = W₀ + E_k(max)",["E = mc²","hf = W₀ − E_k","W₀ = E_k/f"],"Energy balance."],
 ["E of a photon with f = 1 × 10¹⁵ Hz.","6,63 × 10⁻¹⁹ J",["6,63 × 10⁻³⁴ J","1 × 10¹⁵ J","3 × 10⁸ J"],"hf."],
 ["Emission line spectra are produced when electrons …","drop to lower energy levels",["leave the atom completely","gain mass","collide with nuclei"],"Release photons."],
 ["Absorption spectra appear as …","dark lines on a continuous spectrum",["bright lines on black","only white light","sound"],"Missing colours."],
 ["Each element's line spectrum is …","unique",["the same as hydrogen","continuous","random each time"],"Fingerprint."],
 ["Blue light has … energy per photon than red light.","more",["less","the same","no"],"Higher frequency."]],
[["W₀ = 3,0 × 10⁻¹⁹ J; photon energy 5,0 × 10⁻¹⁹ J. E_k(max) = …","2,0 × 10⁻¹⁹ J",["8,0 × 10⁻¹⁹ J","5,0 × 10⁻¹⁹ J","0"],"5 − 3."],
 ["How do astronomers know what elements are in a distant star?","by matching absorption lines in its spectrum",["by sending probes","by its brightness only","by its size"],"Spectroscopy."]]);

topic12("g12-phys-fertilisers","phys",4,PS12C,"The chemical industry: fertilisers",
`<h2>Plant nutrients</h2><p>Primary: <b>N</b> (leaf growth), <b>P</b> (roots, flowers), <b>K</b> (overall health). NPK ratio on a bag, e.g. 3 : 2 : 1 (30).</p>
<h2>Industrial processes</h2>
<div class="tbl"><table><tr><th>Process</th><th>Product</th></tr>
<tr><td>Haber process</td><td>ammonia (N₂ + 3H₂ ⇌ 2NH₃, iron catalyst)</td></tr>
<tr><td>Ostwald process</td><td>nitric acid (from ammonia, platinum catalyst)</td></tr>
<tr><td>Contact process</td><td>sulfuric acid (SO₂ → SO₃ with V₂O₅ catalyst)</td></tr></table></div>
<p>Fertilisers: ammonium nitrate, ammonium sulfate, superphosphates.</p>
<h2>Environmental impact</h2><p>Runoff causes <b>eutrophication</b> (algal blooms, oxygen depletion, fish deaths).</p>
<div class="key">In "3 : 2 : 1 (30)", the 30 is the total percentage of nutrients in the bag.</div>`,
[["The Haber process makes …","ammonia",["nitric acid","sulfuric acid","phosphate"],"N₂ + H₂.","NH₃."],
 ["The Ostwald process makes …","nitric acid",["ammonia","sulfuric acid","urea"],"From NH₃.","HNO₃."],
 ["NPK: K stands for …","potassium",["krypton","calcium","carbon"],"Kalium.","K."]],
[["The Contact process catalyst.","vanadium pentoxide (V₂O₅)",["iron","platinum","nickel"],"SO₂ → SO₃."],
 ["The catalyst in the Haber process.","iron",["platinum","V₂O₅","copper"],"Fe."],
 ["Nitrogen helps plants with …","leaf growth",["root growth only","fruit colour only","nothing"],"Green leaves."],
 ["Phosphorus promotes …","root and flower development",["leaf colour","water uptake only","photosynthesis directly"],"Roots."],
 ["A 50 kg bag labelled 3 : 2 : 1 (30) contains … kg of nutrients.","15",["30","6","50"],"30% of 50."],
 ["Ammonium nitrate is made from …","ammonia and nitric acid",["sulfur and oxygen","water and salt","carbon and hydrogen"],"Neutralisation."],
 ["Fertiliser runoff can cause …","eutrophication",["acid rain only","ozone depletion","earthquakes"],"Algal bloom."],
 ["The Contact process produces …","sulfuric acid",["nitric acid","ammonia","chlorine"],"H₂SO₄."]],
[["In a 20 kg bag of 2 : 3 : 2 (21), mass of phosphorus?","1,8 kg",["4,2 kg","3 kg","1,2 kg"],"21% of 20 = 4,2; 3/7 × 4,2."],
 ["Suggest one way farmers can reduce eutrophication.","apply fertiliser in correct amounts and avoid heavy rain",["use more fertiliser","spray it into rivers","stop all farming"],"Management."]]);
