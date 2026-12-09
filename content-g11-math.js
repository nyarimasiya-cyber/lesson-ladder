/* Grade 11 Mathematics, Terms 1–4 (CAPS). */
topic11("g11-math-exponents","math",1,"Algebra","Exponents and surds",
`<h2>Rational exponents</h2>
<div class="tbl"><table><tr><th>Law</th><th>Example</th></tr>
<tr><td>a<sup>m/n</sup> = ⁿ√(a<sup>m</sup>)</td><td>8<sup>2/3</sup> = (∛8)² = 2² = 4</td></tr>
<tr><td>a<sup>−n</sup> = 1/a<sup>n</sup></td><td>27<sup>−1/3</sup> = 1/3</td></tr>
<tr><td>a<sup>m</sup> × a<sup>n</sup> = a<sup>m+n</sup></td><td>x<sup>1/2</sup> × x<sup>3/2</sup> = x²</td></tr></table></div>
<h2>Surds</h2>
<ul><li>√a × √b = √(ab); simplify by taking out square factors: √50 = √25×√2 = 5√2.</li>
<li>Only like surds can be added: 3√2 + 5√2 = 8√2.</li>
<li><b>Rationalise the denominator</b>: multiply top and bottom by the surd (or the conjugate): 6/√3 = 6√3/3 = 2√3.</li></ul>
<h2>Exponential equations</h2>
<p>Write both sides with the same base, then equate exponents: 2<sup>x+1</sup> = 32 = 2⁵ ⇒ x = 4. Equations like x<sup>2/3</sup> = 9: raise both sides to the power 3/2 ⇒ x = 27.</p>
<div class="key">With a surd equation, square both sides, then check every answer in the original equation: squaring can create false roots.</div>`,
[["Simplify 16^(3/4).","8",["12","4","64"],"⁴√16 = 2, 2³ = 8.","Root first, then power."],
 ["Simplify √72.","6√2",["8√3","36√2","3√8"],"√36 × √2.","Biggest square factor."],
 ["Rationalise 4/√2.","2√2",["4√2","2","√2/4"],"4√2/2.","Multiply by √2/√2."]],
[["Simplify 27^(−2/3).","1/9",["−9","9","−1/9"],"∛27 = 3, 3² = 9, negative exponent ⇒ 1/9."],
 ["Solve 3^(x−1) = 81.","x = 5",["x = 4","x = 3","x = 27"],"81 = 3⁴ so x − 1 = 4."],
 ["Simplify 2√3 + 5√12.","12√3",["7√15","7√3","10√36"],"5√12 = 10√3, plus 2√3."],
 ["Solve x^(3/2) = 8.","x = 4",["x = 2","x = 16","x = 12"],"x = 8^(2/3) = 4."],
 ["(√5 + 1)(√5 − 1) = …","4",["6","5","√5"],"Difference of squares: 5 − 1."],
 ["Solve √(x + 3) = x − 3.","x = 6",["x = 1 and x = 6","x = 1","x = 3"],"Squaring gives x = 1 or 6; x = 1 fails the check."],
 ["Simplify (x^(1/3))⁶.","x²",["x^(1/18)","x³","x^6.33"],"Multiply exponents: 6/3 = 2."],
 ["Which is a surd?","√7",["√9","∛8","√(4/9)"],"√7 is irrational."]],
[["Solve 2^(2x) − 5·2^x + 4 = 0.","x = 0 or x = 2",["x = 1 or x = 4","x = 2 only","no solution"],"Let k = 2^x: (k−1)(k−4) = 0 ⇒ 2^x = 1 or 4."],
 ["Rationalise 1/(√3 − 1).","(√3 + 1)/2",["√3 + 1","(√3 − 1)/2","1/2"],"Multiply by the conjugate: (√3+1)/(3−1)."]]);

topic11("g11-math-equations","math",1,"Algebra","Equations and inequalities",
`<h2>Solving quadratic equations</h2>
<ul><li><b>Factorise</b>: x² − 5x + 6 = 0 ⇒ (x − 2)(x − 3) = 0 ⇒ x = 2 or 3.</li>
<li><b>Complete the square</b>: x² + 6x − 1 = 0 ⇒ (x + 3)² = 10 ⇒ x = −3 ± √10.</li>
<li><b>Quadratic formula</b>: x = [−b ± √(b² − 4ac)] / 2a.</li></ul>
<h2>Nature of the roots: Δ = b² − 4ac</h2>
<div class="tbl"><table><tr><th>Δ</th><th>Roots</th></tr>
<tr><td>Δ &lt; 0</td><td>non-real</td></tr><tr><td>Δ = 0</td><td>real and equal</td></tr>
<tr><td>Δ &gt; 0 and a perfect square</td><td>real, unequal, rational</td></tr>
<tr><td>Δ &gt; 0, not a perfect square</td><td>real, unequal, irrational</td></tr></table></div>
<h2>Quadratic inequalities</h2>
<p>Find the critical values, sketch or use a number line. (x − 1)(x − 4) &lt; 0 ⇒ 1 &lt; x &lt; 4; (x − 1)(x − 4) ≥ 0 ⇒ x ≤ 1 or x ≥ 4.</p>
<h2>Simultaneous equations</h2>
<p>One linear and one quadratic: make x or y the subject of the linear equation, substitute into the quadratic, solve, then find the other variable.</p>
<div class="key">Always get the quadratic into standard form (= 0) before factorising or using the formula.</div>`,
[["Solve x² − 7x + 12 = 0.","x = 3 or x = 4",["x = −3 or x = −4","x = 2 or x = 6","x = 12"],"(x−3)(x−4).","Factors of 12 adding to −7."],
 ["Find Δ for x² + 4x + 4 = 0.","0",["32","8","−8"],"16 − 16.","b² − 4ac."],
 ["Solve x² < 9.","−3 < x < 3",["x < 3","x < −3 or x > 3","x < ±3"],"Between the roots.","Sketch y = x² − 9."]],
[["If Δ = −5, the roots are …","non-real",["real and equal","rational","irrational"],"Negative Δ."],
 ["If Δ = 49, the roots are …","real, unequal and rational",["real and equal","irrational","non-real"],"Perfect square."],
 ["Solve 2x² − x − 3 = 0.","x = 3/2 or x = −1",["x = −3/2 or x = 1","x = 3 or x = −1","x = 1/2"],"(2x − 3)(x + 1)."],
 ["Solve (x − 2)(x + 5) ≥ 0.","x ≤ −5 or x ≥ 2",["−5 ≤ x ≤ 2","x ≥ 2","x ≤ 2"],"Outside the roots."],
 ["Use the formula: x² − 2x − 4 = 0.","x = 1 ± √5",["x = 2 ± √5","x = −1 ± √5","x = 1 ± √20"],"(2 ± √20)/2 = 1 ± √5."],
 ["For which k are the roots of x² + kx + 9 = 0 equal?","k = ±6",["k = 9","k = ±3","k = 36"],"k² − 36 = 0."],
 ["Solve y = x + 1 and y = x² − 1.","(2;3) and (−1;0)",["(1;2) and (0;1)","(2;3) only","(−2;−1) and (1;2)"],"x² − x − 2 = 0."],
 ["Complete the square: x² + 8x = …","(x + 4)² − 16",["(x + 8)² − 64","(x + 4)² + 16","(x − 4)² − 16"],"Half of 8 is 4."]],
[["Solve x − 3/x = 2 (x ≠ 0).","x = 3 or x = −1",["x = −3 or x = 1","x = 2","x = 3 only"],"Multiply by x: x² − 2x − 3 = 0."],
 ["Show the roots of x² − kx − 1 = 0 are always real.","Δ = k² + 4 > 0 for all k",["Δ = k² − 4 is always positive","Δ = 0","the roots are never real"],"k² ≥ 0, so k² + 4 is positive."]]);

topic11("g11-math-patterns","math",1,"Algebra","Number patterns: quadratic sequences",
`<h2>Quadratic sequences</h2>
<p>When the <b>second difference</b> is constant, the general term is T<sub>n</sub> = an² + bn + c.</p>
<div class="ex"><b>Example</b>3; 8; 15; 24; … First differences 5; 7; 9. Second difference 2.<br>
2a = 2 ⇒ a = 1. 3a + b = 5 ⇒ b = 2. a + b + c = 3 ⇒ c = 0. So T<sub>n</sub> = n² + 2n.</div>
<h2>The three equations</h2>
<ul><li>2a = second difference</li><li>3a + b = first first-difference (T₂ − T₁)</li><li>a + b + c = T₁</li></ul>
<div class="key">To check: substitute n = 3 into your formula and compare with the third term.</div>`,
[["Second difference of 2; 5; 10; 17; …","2",["3","5","7"],"First diffs 3; 5; 7.","Differences of differences."],
 ["If the second difference is 6, a = …","3",["6","12","2"],"2a = 6.","2a = second difference."],
 ["Next term: 1; 4; 9; 16; …","25",["20","24","32"],"Squares.","n²."]],
[["T_n for 2; 5; 10; 17; …","n² + 1",["n² + 2","2n + 1","n² + n"],"a = 1, b = 0, c = 1."],
 ["T_n = 2n² − n. T₅ = …","45",["50","40","9"],"50 − 5."],
 ["Which term of T_n = n² + 3 equals 103?","n = 10",["n = 100","n = 11","n = 9"],"n² = 100."],
 ["A sequence is quadratic when …","the second difference is constant",["the first difference is constant","the ratio is constant","terms double"],"Definition."],
 ["4; 7; 12; 19; … T_n = …","n² + 3",["3n + 1","n² + 4","2n² + 2"],"Second diff 2 ⇒ a = 1; b = 0; c = 3."],
 ["For 3; 8; 15; 24; …, T₁₀ = …","120",["100","99","110"],"10² + 20."],
 ["First differences of a quadratic sequence form a …","linear (arithmetic) sequence",["constant","geometric sequence","quadratic sequence"],"Constant second difference."],
 ["T_n = −n² + 10n. Largest term?","25 (n = 5)",["10","24","100"],"Maximum at n = 5."]],
[["Find T_n: 6; 15; 28; 45; …","2n² + 3n + 1",["n² + 9n","2n² + 4","3n² + 3"],"2a = 4, 3a + b = 9, a + b + c = 6."],
 ["Between which two terms of 2; 5; 10; 17; … is the first difference 21?","T₁₀ and T₁₁",["T₁₁ and T₁₂","T₉ and T₁₀","T₂₁ and T₂₂"],"First diff = 2n + 1 = 21 ⇒ n = 10."]]);

topic11("g11-math-analytical","math",2,"Analytical geometry","Analytical geometry",
`<h2>Formulas from Grade 10</h2>
<p>Distance √[(x₂−x₁)² + (y₂−y₁)²]; midpoint ((x₁+x₂)/2 ; (y₁+y₂)/2); gradient m = (y₂−y₁)/(x₂−x₁).</p>
<h2>New in Grade 11</h2>
<ul><li>Equation of a line: y − y₁ = m(x − x₁) or y = mx + c.</li>
<li>Parallel lines: m₁ = m₂. Perpendicular lines: m₁ × m₂ = −1.</li>
<li><b>Inclination</b> θ: tan θ = m. If m is negative, θ = 180° + tan⁻¹(m).</li>
<li>Collinear points have equal gradients between each pair.</li></ul>
<div class="ex"><b>Example</b>Line through (2;3) perpendicular to y = 2x + 1: m = −½. y − 3 = −½(x − 2) ⇒ y = −½x + 4.</div>
<div class="key">The angle between two lines = difference of their inclinations.</div>`,
[["Gradient between (1;2) and (3;8).","3",["1/3","6","2"],"6/2.","Rise over run."],
 ["Gradient perpendicular to m = 2/3.","−3/2",["3/2","−2/3","2/3"],"Product −1.","Flip and change sign."],
 ["Midpoint of (−2;4) and (6;0).","(2;2)",["(4;4)","(2;4)","(−4;2)"],"Average coordinates.","Add and halve."]],
[["Inclination of a line with m = 1.","45°",["30°","60°","90°"],"tan 45° = 1."],
 ["Inclination of a line with m = −1.","135°",["−45°","45°","225°"],"180° − 45°."],
 ["Equation through (0;−2) with m = 4.","y = 4x − 2",["y = −2x + 4","y = 4x + 2","y = x − 2"],"c = −2."],
 ["Distance between (0;0) and (6;8).","10",["14","100","7"],"√(36 + 64)."],
 ["Lines y = 3x + 1 and y = 3x − 5 are …","parallel",["perpendicular","the same line","intersecting at 90°"],"Same gradient."],
 ["A(1;1), B(3;5), C(5;k) are collinear. k = …","9",["7","5","11"],"m = 2 for each pair."],
 ["Gradient of a horizontal line.","0",["undefined","1","−1"],"No rise."],
 ["Line through (2;3) perpendicular to y = 2x + 1.","y = −½x + 4",["y = 2x − 1","y = −2x + 7","y = ½x + 2"],"m = −½."]],
[["θ is the inclination of y = −√3 x. θ = …","120°",["60°","−60°","150°"],"tan⁻¹(√3) = 60°, so 180° − 60°."],
 ["Lines with inclinations 30° and 75° meet. The acute angle between them is …","45°",["105°","30°","75°"],"75° − 30°."]]);

topic11("g11-math-functions","math",2,"Functions","Functions: parabola, hyperbola and exponential",
`<h2>The parabola: y = a(x + p)² + q</h2>
<ul><li>Turning point (−p ; q); axis of symmetry x = −p.</li>
<li>a &gt; 0: minimum (smile); a &lt; 0: maximum.</li>
<li>Standard form y = ax² + bx + c: axis x = −b/2a.</li></ul>
<h2>The hyperbola: y = a/(x + p) + q</h2>
<ul><li>Asymptotes x = −p and y = q.</li><li>a &gt; 0: graph in 1st and 3rd quadrants relative to the asymptotes.</li>
<li>Axes of symmetry y = x + p + q and y = −x − p + q.</li></ul>
<h2>The exponential: y = a·b<sup>x+p</sup> + q</h2>
<ul><li>Horizontal asymptote y = q. b &gt; 1 increasing; 0 &lt; b &lt; 1 decreasing.</li></ul>
<h2>Average gradient</h2><p>Between x = a and x = b: [f(b) − f(a)] / (b − a).</p>
<div class="key">p shifts the graph horizontally (opposite sign!), q shifts it vertically.</div>`,
[["Turning point of y = (x − 3)² + 2.","(3;2)",["(−3;2)","(3;−2)","(2;3)"],"p = −3 ⇒ x = 3.","Opposite sign inside."],
 ["Asymptotes of y = 2/(x + 1) − 3.","x = −1 and y = −3",["x = 1 and y = 3","x = −1 and y = 3","x = 2, y = −3"],"x = −p, y = q.","Opposite sign for x."],
 ["Horizontal asymptote of y = 2^x + 5.","y = 5",["y = 2","x = 5","y = 0"],"y = q.","Vertical shift."]],
[["Axis of symmetry of y = x² − 6x + 1.","x = 3",["x = −3","x = 6","x = 1"],"−b/2a = 6/2."],
 ["y = −2(x + 1)² + 4 has a …","maximum value of 4",["minimum value of 4","maximum of −1","minimum of −2"],"a < 0."],
 ["Range of y = x² − 4.","y ≥ −4",["y ≤ −4","y ∈ ℝ","y ≥ 4"],"Minimum at −4."],
 ["Range of y = 3^x − 1.","y > −1",["y ≥ −1","y > 0","y ∈ ℝ"],"Asymptote y = −1."],
 ["Average gradient of y = x² between x = 1 and x = 3.","4",["8","2","9"],"(9 − 1)/2."],
 ["y = 1/x shifted 2 units right gives …","y = 1/(x − 2)",["y = 1/x + 2","y = 1/(x + 2)","y = 1/x − 2"],"Replace x by x − 2."],
 ["y = (½)^x is …","decreasing",["increasing","constant","a parabola"],"0 < b < 1."],
 ["x-intercepts of y = x² − x − 6.","x = 3 and x = −2",["x = −3 and x = 2","x = 6","x = 1 and x = −6"],"(x − 3)(x + 2)."]],
[["A hyperbola y = a/(x + p) + q has asymptotes x = 2 and y = 1 and passes through (3;4). a = …","3",["4","1","−3"],"4 = a/(3 − 2) + 1."],
 ["Write y = x² + 4x + 7 in turning-point form.","y = (x + 2)² + 3",["y = (x + 4)² − 9","y = (x − 2)² + 3","y = (x + 2)² + 7"],"Complete the square: (x+2)² − 4 + 7."]]);

topic11("g11-math-trig","math",2,"Trigonometry","Trigonometry: identities, reduction and equations",
`<h2>Identities</h2><ul><li>tan θ = sin θ / cos θ</li><li>sin²θ + cos²θ = 1</li></ul>
<h2>Reduction formulae (CAST)</h2>
<div class="tbl"><table><tr><th>Angle</th><th>sin</th><th>cos</th><th>tan</th></tr>
<tr><td>180° − θ</td><td>sin θ</td><td>−cos θ</td><td>−tan θ</td></tr>
<tr><td>180° + θ</td><td>−sin θ</td><td>−cos θ</td><td>tan θ</td></tr>
<tr><td>360° − θ or −θ</td><td>−sin θ</td><td>cos θ</td><td>−tan θ</td></tr>
<tr><td>90° − θ</td><td>cos θ</td><td>sin θ</td><td>—</td></tr></table></div>
<h2>Special angles</h2><p>sin 30° = ½, cos 60° = ½, sin 45° = cos 45° = √2/2, tan 45° = 1, sin 60° = √3/2, tan 60° = √3.</p>
<h2>General solution</h2>
<p>sin θ = k: θ = ref + k·360° or θ = (180° − ref) + k·360°. cos θ = k: θ = ±ref + k·360°. tan θ = k: θ = ref + k·180°, k ∈ ℤ.</p>
<h2>Trig graphs</h2><p>y = a sin bx: amplitude |a|, period 360°/b. y = tan bx: period 180°/b.</p>
<div class="key">CAST: All positive in Q1, Sin in Q2, Tan in Q3, Cos in Q4.</div>`,
[["sin(180° − θ) = …","sin θ",["−sin θ","cos θ","−cos θ"],"Q2: sin positive.","CAST."],
 ["cos 60° = …","½",["√3/2","√2/2","1"],"Special angle.","Equilateral triangle."],
 ["Simplify sin²x + cos²x.","1",["0","tan²x","2"],"Square identity.","Pythagoras."]],
[["cos(180° + θ) = …","−cos θ",["cos θ","sin θ","−sin θ"],"Q3: only tan positive."],
 ["tan(360° − θ) = …","−tan θ",["tan θ","−sin θ","cot θ"],"Q4: only cos positive."],
 ["sin(90° − θ) = …","cos θ",["sin θ","−cos θ","tan θ"],"Co-function."],
 ["Period of y = sin 2x.","180°",["360°","90°","720°"],"360°/2."],
 ["Amplitude of y = −3 cos x.","3",["−3","1","6"],"|a|."],
 ["General solution of tan θ = 1.","θ = 45° + k·180°",["θ = 45° + k·360°","θ = ±45° + k·360°","θ = 135° + k·360°"],"Tan period 180°."],
 ["Simplify sin θ / cos θ.","tan θ",["cot θ","1","sin²θ"],"Quotient identity."],
 ["sin 210° = …","−½",["½","−√3/2","√3/2"],"sin(180° + 30°) = −sin 30°."]],
[["General solution of cos θ = ½.","θ = ±60° + k·360°",["θ = 60° + k·180°","θ = 30° + k·360°","θ = 60° only"],"Ref 60°, cos positive in Q1 and Q4."],
 ["Simplify (1 − cos²x)/sin x.","sin x",["cos x","tan x","1"],"1 − cos²x = sin²x."]]);

topic11("g11-math-geometry","math",3,"Geometry","Euclidean geometry: circle theorems",
`<h2>Circle theorems</h2>
<ol><li>A line from the centre ⊥ to a chord bisects the chord (and the converse).</li>
<li>The angle at the centre = 2 × the angle at the circumference subtended by the same arc.</li>
<li>Angle in a semicircle = 90°.</li>
<li>Angles in the same segment are equal.</li>
<li>Opposite angles of a cyclic quadrilateral are supplementary (add to 180°).</li>
<li>Exterior angle of a cyclic quad = interior opposite angle.</li>
<li>Tangent ⊥ radius at the point of contact.</li>
<li>Two tangents from the same external point are equal.</li>
<li><b>Tan-chord theorem</b>: the angle between a tangent and a chord = the angle in the alternate segment.</li></ol>
<div class="key">Always give the reason in brackets, e.g. (∠ at centre = 2 ∠ at circum), (opp ∠s of cyclic quad), (tan-chord thm).</div>`,
[["Angle at the circumference is 35°. The angle at the centre on the same arc is …","70°",["35°","17,5°","145°"],"Double.","Centre = 2 × circumference."],
 ["The angle in a semicircle is …","90°",["180°","45°","60°"],"Theorem.","Diameter."],
 ["One angle of a cyclic quad is 110°. The opposite angle is …","70°",["110°","250°","90°"],"Supplementary.","Add to 180°."]],
[["A radius and a tangent meet at …","90°",["180°","45°","any angle"],"Tan ⊥ radius."],
 ["Two tangents from point P are 7 cm and x cm. x = …","7",["14","3,5","49"],"Equal tangents."],
 ["Angles subtended by the same chord in the same segment are …","equal",["supplementary","complementary","double"],"Same segment."],
 ["The line from the centre to the midpoint of a chord is …","perpendicular to the chord",["parallel to the chord","equal to the radius","a tangent"],"Converse."],
 ["The exterior angle of a cyclic quadrilateral equals …","the interior opposite angle",["the adjacent interior angle","90°","180°"],"Theorem."],
 ["Angle between a tangent and chord is 50°. The angle in the alternate segment is …","50°",["130°","40°","100°"],"Tan-chord."],
 ["A chord is 8 cm; the radius is 5 cm. Distance from centre to chord?","3 cm",["4 cm","6 cm","√41 cm"],"5² = 4² + d²."],
 ["To prove a quad is cyclic you can show …","opposite angles are supplementary",["opposite sides are equal","diagonals bisect","it has a right angle"],"Converse."]],
[["O is the centre; ∠AOB = 140° (reflex side away from C). ∠ACB at the circumference on the major arc = …","70°",["140°","110°","40°"],"Half of 140°."],
 ["In cyclic quad ABCD, ∠A = 2x and ∠C = x + 30°. x = …","50°",["60°","30°","75°"],"2x + x + 30° = 180°."]]);

topic11("g11-math-trigrules","math",3,"Trigonometry","Sine, cosine and area rules",
`<h2>For any triangle ABC</h2>
<div class="tbl"><table><tr><th>Rule</th><th>Formula</th><th>Use when you know</th></tr>
<tr><td>Sine rule</td><td>a/sin A = b/sin B = c/sin C</td><td>two angles and a side, or two sides and a non-included angle</td></tr>
<tr><td>Cosine rule</td><td>a² = b² + c² − 2bc·cos A</td><td>two sides and the included angle, or three sides</td></tr>
<tr><td>Area rule</td><td>Area = ½ab·sin C</td><td>two sides and the included angle</td></tr></table></div>
<div class="ex"><b>Example</b>b = 5, c = 7, A = 60°: a² = 25 + 49 − 70 × ½ = 39 ⇒ a ≈ 6,24.</div>
<div class="key">The ambiguous case: with the sine rule, an angle found from sin could be acute or obtuse (sin θ = sin(180° − θ)).</div>`,
[["Area of a triangle with sides 6 and 8 and included angle 30°.","12",["24","48","6"],"½ × 6 × 8 × ½.","½ab sin C."],
 ["Which rule for three sides, find an angle?","cosine rule",["sine rule","area rule","Pythagoras only"],"SSS.","No angle known."],
 ["Which rule with two angles and one side?","sine rule",["cosine rule","area rule","tan rule"],"AAS.","Ratios."]],
[["Cosine rule for a:","a² = b² + c² − 2bc cos A",["a² = b² + c² + 2bc cos A","a = b sin A","a² = b² − c²"],"Formula."],
 ["Sides 5 and 7, included 60°. Third side² = …","39",["74","109","35"],"25 + 49 − 35."],
 ["a = 10, A = 30°, B = 45°. b = …","10√2 ≈ 14,1",["5","20","7,07"],"b = 10 sin 45°/sin 30°."],
 ["sin θ = 0,5 in a triangle: θ could be …","30° or 150°",["30° only","60°","150° only"],"Ambiguous."],
 ["The area rule needs …","two sides and the included angle",["three angles","one side","two angles"],"Formula."],
 ["Sides 3, 4, 5: the angle opposite 5 is …","90°",["60°","45°","53°"],"cos C = 0."],
 ["Area of an equilateral triangle with side 2.","√3",["2","4","2√3"],"½ × 2 × 2 × sin 60°."],
 ["The sine rule can be written …","sin A/a = sin B/b",["a sin A = b sin B","a/b = sin B/sin A","a + b = sin C"],"Reciprocal form."]],
[["From a 20 m tower, the angle of depression to a car is 30°. How far is the car from the foot of the tower?","20√3 ≈ 34,6 m",["10 m","40 m","20 m"],"tan 30° = 20/d."],
 ["Triangle with sides 7, 8, 13: largest angle.","120°",["90°","60°","150°"],"cos C = (49 + 64 − 169)/112 = −½."]]);

topic11("g11-math-measurement","math",3,"Measurement","Measurement: volume and surface area",
`<h2>Formulas</h2>
<div class="tbl"><table><tr><th>Solid</th><th>Volume</th><th>Surface area</th></tr>
<tr><td>Right prism</td><td>area of base × height</td><td>2 × base + perimeter × height</td></tr>
<tr><td>Cylinder</td><td>πr²h</td><td>2πr² + 2πrh</td></tr>
<tr><td>Cone</td><td>⅓πr²h</td><td>πr² + πrs (s = slant height)</td></tr>
<tr><td>Square pyramid</td><td>⅓ × base × h</td><td>base + 4 triangles</td></tr>
<tr><td>Sphere</td><td>4/3 πr³</td><td>4πr²</td></tr></table></div>
<h2>Effect of scaling</h2><p>Multiply every dimension by k: area × k², volume × k³.</p>
<div class="key">For a cone, slant height s = √(r² + h²).</div>`,
[["Volume of a cylinder, r = 2, h = 5 (leave π).","20π",["10π","40π","4π"],"π × 4 × 5.","πr²h."],
 ["Surface area of a sphere, r = 3.","36π",["9π","12π","108π"],"4π × 9.","4πr²."],
 ["Slant height of a cone with r = 3, h = 4.","5",["7","25","1"],"√(9 + 16).","Pythagoras."]],
[["Volume of a cone, r = 3, h = 4 (leave π).","12π",["36π","48π","4π"],"⅓ × π × 9 × 4."],
 ["Volume of a sphere, r = 3.","36π",["27π","108π","12π"],"4/3 × π × 27."],
 ["All dimensions doubled: volume is multiplied by …","8",["2","4","6"],"2³."],
 ["All dimensions tripled: surface area is multiplied by …","9",["3","27","6"],"3²."],
 ["Volume of a square pyramid, base 6, height 5.","60",["180","30","90"],"⅓ × 36 × 5."],
 ["Volume of a cube with side 4.","64",["16","48","96"],"4³."],
 ["A hemisphere's volume is …","2/3 πr³",["4/3 πr³","πr³","1/3 πr³"],"Half a sphere."],
 ["Curved surface area of a cylinder.","2πrh",["πr²h","2πr²","πrh"],"Rectangle wrapped."]],
[["A cone (r = 6, s = 10) total surface area.","96π",["60π","36π","120π"],"36π + 60π."],
 ["Water from a full cylinder (r = 3, h = 4) is poured into a cone of r = 3. How high must the cone be to hold it all?","12",["4","8","6"],"⅓ × 9π × h = 36π."]]);

topic11("g11-math-finance","math",4,"Finance","Finance, growth and decay",
`<h2>Formulas</h2>
<div class="tbl"><table><tr><th></th><th>Formula</th></tr>
<tr><td>Simple interest</td><td>A = P(1 + in)</td></tr><tr><td>Compound interest</td><td>A = P(1 + i)ⁿ</td></tr>
<tr><td>Straight-line depreciation</td><td>A = P(1 − in)</td></tr><tr><td>Reducing-balance depreciation</td><td>A = P(1 − i)ⁿ</td></tr></table></div>
<h2>Nominal and effective rates</h2>
<p>A nominal rate compounded m times a year: i<sub>eff</sub> = (1 + i<sub>nom</sub>/m)<sup>m</sup> − 1. E.g. 12% p.a. compounded monthly ⇒ effective 12,68% p.a.</p>
<h2>Timelines</h2><p>When rates change, or money is added or withdrawn, draw a timeline and move each amount forward step by step.</p>
<div class="key">i is always a decimal (8% = 0,08) and n must match the compounding period (months if monthly).</div>`,
[["R1 000 at 10% simple interest for 3 years.","R1 300",["R1 331","R1 030","R1 100"],"1000(1 + 0,3).","A = P(1 + in)."],
 ["R1 000 at 10% compound interest for 2 years.","R1 210",["R1 200","R1 100","R1 331"],"1000 × 1,1².","A = P(1 + i)ⁿ."],
 ["A car worth R100 000 depreciates 20% p.a. reducing balance. Value after 1 year?","R80 000",["R120 000","R20 000","R64 000"],"100000 × 0,8.","(1 − i)."]],
[["12% p.a. compounded monthly: i per month = …","0,01",["0,12","0,1","1"],"12% ÷ 12."],
 ["Effective rate for 12% p.a. compounded monthly.","≈ 12,68%",["12%","13%","144%"],"(1,01)¹² − 1."],
 ["Straight-line depreciation of R50 000 at 10% for 4 years.","R30 000",["R32 805","R45 000","R20 000"],"50000(1 − 0,4)."],
 ["Reducing balance of R50 000 at 10% for 2 years.","R40 500",["R40 000","R45 000","R60 500"],"50000 × 0,81."],
 ["Which grows faster over 5 years at the same rate?","compound interest",["simple interest","they are equal","depends on P"],"Interest on interest."],
 ["n for 3 years compounded quarterly.","12",["3","4","36"],"3 × 4."],
 ["Population 10 000 grows at 2% p.a. In 3 years ≈ …","10 612",["10 600","10 200","16 000"],"10000 × 1,02³."],
 ["To find P, rearrange A = P(1 + i)ⁿ to …","P = A/(1 + i)ⁿ",["P = A(1 + i)ⁿ","P = A − i n","P = A(1 − i)ⁿ"],"Divide."]],
[["R10 000 invested at 8% p.a. compounded annually; after 2 years the rate changes to 6% for 1 more year. Final amount ≈ …","R12 363,84",["R12 597,12","R12 400,00","R11 664,00"],"10000 × 1,08² × 1,06."],
 ["Which is better: 9% p.a. compounded monthly or 9,3% compounded annually?","9,38% effective (monthly) is better",["9,3% annually","they are equal","cannot tell"],"(1 + 0,0075)¹² − 1 ≈ 9,38%."]]);

topic11("g11-math-probability","math",4,"Probability","Probability",
`<h2>Rules</h2>
<ul><li>P(A or B) = P(A) + P(B) − P(A and B).</li>
<li><b>Mutually exclusive</b>: cannot happen together, P(A and B) = 0.</li>
<li><b>Complementary</b>: P(not A) = 1 − P(A).</li>
<li><b>Independent</b>: P(A and B) = P(A) × P(B).</li></ul>
<h2>Tools</h2><p>Venn diagrams, tree diagrams (multiply along branches, add the ends) and two-way contingency tables.</p>
<div class="ex"><b>Example</b>P(A) = 0,4; P(B) = 0,5; independent ⇒ P(A and B) = 0,2 and P(A or B) = 0,7.</div>
<div class="key">"Independent" is about multiplying; "mutually exclusive" is about adding. Don't mix them up.</div>`,
[["P(A) = 0,3. P(not A) = …","0,7",["0,3","1,3","0"],"1 − 0,3.","Complement."],
 ["Mutually exclusive: P(A) = 0,2, P(B) = 0,5. P(A or B) = …","0,7",["0,1","0,3","1"],"Add.","No overlap."],
 ["Independent: P(A) = 0,5, P(B) = 0,4. P(A and B) = …","0,2",["0,9","0,1","0,45"],"Multiply.","×."]],
[["P(A or B) = P(A) + P(B) − …","P(A and B)",["P(A)·P(B) always","1","P(not A)"],"Addition rule."],
 ["Two coins are tossed. P(two heads) = …","¼",["½","⅓","¾"],"½ × ½."],
 ["If P(A and B) = P(A) × P(B), A and B are …","independent",["mutually exclusive","complementary","impossible"],"Definition."],
 ["P(A) = 0,6, P(B) = 0,5, P(A or B) = 0,8. P(A and B) = …","0,3",["0,1","0,2","0,4"],"0,6 + 0,5 − 0,8."],
 ["Can mutually exclusive events with non-zero probabilities be independent?","no",["yes","always","only for coins"],"P(A and B) = 0 ≠ P(A)P(B)."],
 ["A bag has 3 red, 2 blue. Draw two without replacement. P(both red) = …","3/10",["9/25","6/25","1/2"],"3/5 × 2/4."],
 ["In a tree diagram you … along branches.","multiply",["add","subtract","divide"],"And."],
 ["A die is rolled. P(even or more than 4) = …","2/3",["5/6","1/2","1/3"],"{2,4,5,6}."]],
[["In a class, 18 do maths, 12 do science, 5 do both, 3 do neither. How many learners?","28",["30","38","33"],"18 + 12 − 5 + 3."],
 ["P(A) = 0,4, P(B) = 0,3, independent. P(neither A nor B) = …","0,42",["0,3","0,58","0,12"],"0,6 × 0,7."]]);

topic11("g11-math-stats","math",4,"Statistics","Statistics",
`<h2>Measures</h2>
<ul><li><b>Five-number summary</b>: minimum, Q1, median, Q3, maximum, shown on a box-and-whisker plot.</li>
<li><b>Variance</b> σ² = Σ(x − x̄)²/n; <b>standard deviation</b> σ = √variance.</li>
<li>About 68% of data lies within one standard deviation of the mean in a normal distribution.</li></ul>
<h2>Skewness</h2>
<div class="tbl"><table><tr><th>Shape</th><th>Mean vs median</th></tr>
<tr><td>Symmetric</td><td>mean = median</td></tr><tr><td>Positively skewed (tail right)</td><td>mean &gt; median</td></tr>
<tr><td>Negatively skewed (tail left)</td><td>mean &lt; median</td></tr></table></div>
<h2>Ogives and scatter plots</h2><p>An ogive (cumulative frequency curve) is used to read the median and quartiles. Scatter plots show linear, quadratic, exponential or no trend; outliers lie far from the rest.</p>
<div class="key">Standard deviation measures spread: a small σ means data clusters near the mean.</div>`,
[["Median of 2; 5; 7; 9; 12.","7",["5","9","7,5"],"Middle value.","Order first."],
 ["Range of 3; 8; 15; 20.","17",["12","20","23"],"20 − 3.","Max − min."],
 ["Mean of 4; 6; 8.","6",["8","4","18"],"18 ÷ 3.","Sum ÷ n."]],
[["IQR = …","Q3 − Q1",["max − min","Q2 − Q1","mean − median"],"Middle 50%."],
 ["Mean > median indicates the data is …","positively skewed",["negatively skewed","symmetric","bimodal"],"Tail to the right."],
 ["Standard deviation is the square root of the …","variance",["mean","range","median"],"Definition."],
 ["Data 2; 4; 4; 4; 5; 5; 7; 9 has mean 5. Standard deviation = …","2",["4","5","1"],"Variance 32/8 = 4."],
 ["An ogive is used to estimate …","median and quartiles",["the mean exactly","standard deviation","the mode only"],"Cumulative frequency."],
 ["A box-and-whisker plot shows the …","five-number summary",["mean and σ","frequencies","scatter"],"Min, Q1, median, Q3, max."],
 ["About what % of data lies within one σ of the mean (normal distribution)?","68%",["50%","95%","99%"],"Empirical rule."],
 ["An outlier is …","a value far from the rest",["the median","the most common value","the mean"],"Definition."]],
[["Adding 10 to every value changes the standard deviation by …","nothing",["+10","×10","+√10"],"Spread unchanged."],
 ["Two classes have mean 60%. Class A σ = 5, class B σ = 15. Which statement is true?","Class A's marks are closer together",["Class B did better","Class A has more learners","They are identical"],"Smaller σ = less spread."]]);
