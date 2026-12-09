/* Grade 12 Mathematics, Terms 1–4 (CAPS). */
topic12("g12-math-sequences","math",1,"Algebra","Sequences and series",
`<h2>Arithmetic sequences (constant difference d)</h2>
<p>T<sub>n</sub> = a + (n − 1)d. S<sub>n</sub> = n/2 [2a + (n − 1)d] = n/2 (a + l).</p>
<h2>Geometric sequences (constant ratio r)</h2>
<p>T<sub>n</sub> = ar<sup>n−1</sup>. S<sub>n</sub> = a(r<sup>n</sup> − 1)/(r − 1).</p>
<h2>Sum to infinity</h2><p>A geometric series converges if −1 &lt; r &lt; 1 (r ≠ 0). Then S<sub>∞</sub> = a/(1 − r).</p>
<h2>Sigma notation</h2><p>Σ from k = 1 to n of T<sub>k</sub>. Number of terms = top − bottom + 1.</p>
<div class="key">Test the pattern first: subtract consecutive terms (arithmetic) or divide them (geometric).</div>`,
[["T_n for 3; 7; 11; …","4n − 1",["3n + 4","4n + 3","n + 4"],"a = 3, d = 4.","a + (n − 1)d."],
 ["r for 2; 6; 18; …","3",["4","2","12"],"6 ÷ 2.","Divide."],
 ["S∞ for 8; 4; 2; …","16",["14","8","infinite"],"8/(1 − ½).","a/(1 − r)."]],
[["T₁₀ of 5; 8; 11; …","32",["35","30","50"],"5 + 9 × 3."],
 ["Sum of the first 20 terms of 1; 3; 5; …","400",["200","39","420"],"20/2 (2 + 38)."],
 ["T₆ of 3; 6; 12; …","96",["48","192","18"],"3 × 2⁵."],
 ["A geometric series converges when …","−1 < r < 1",["r > 1","r = 1","r < −1"],"Terms shrink."],
 ["Number of terms in Σ from k = 3 to 12.","10",["9","12","15"],"12 − 3 + 1."],
 ["Sum of the first 5 terms of 2; 4; 8; …","62",["32","64","30"],"2(2⁵ − 1)/1."],
 ["Which term of 4; 7; 10; … is 100?","T₃₃",["T₃₂","T₃₄","T₁₀₀"],"4 + 3(n − 1) = 100."],
 ["Is 1 + 2 + 4 + … convergent?","no, r = 2",["yes, S∞ = 2","yes, S∞ = 1","only for 10 terms"],"|r| > 1."]],
[["For which x does Σ (x − 1)^k converge?","0 < x < 2 (x ≠ 1)",["x > 1","−1 < x < 1","x < 2 only"],"−1 < x − 1 < 1."],
 ["The 2nd and 5th terms of an arithmetic sequence are 7 and 16. Find a and d.","a = 4, d = 3",["a = 7, d = 9","a = 3, d = 4","a = 1, d = 6"],"3d = 9."]]);

topic12("g12-math-inverses","math",1,"Functions","Functions, inverses and logarithms",
`<h2>Inverse functions</h2><p>Swap x and y and make y the subject. The graph of f<sup>−1</sup> is the reflection of f in the line y = x. A function's inverse is a function only if f is one-to-one (restrict the domain of a parabola, e.g. x ≥ 0).</p>
<div class="ex"><b>Example</b>f(x) = 2x + 4 ⇒ x = 2y + 4 ⇒ f<sup>−1</sup>(x) = (x − 4)/2.</div>
<h2>Logarithms</h2><p>y = b<sup>x</sup> ⇔ x = log<sub>b</sub>y. The inverse of y = b<sup>x</sup> is y = log<sub>b</sub>x.</p>
<ul><li>log(ab) = log a + log b; log(a/b) = log a − log b; log aⁿ = n log a.</li>
<li>log<sub>b</sub>b = 1; log<sub>b</sub>1 = 0.</li></ul>
<div class="key">Use logs to solve for an exponent: 2<sup>x</sup> = 10 ⇒ x = log 10 / log 2 ≈ 3,32.</div>`,
[["Inverse of f(x) = 3x.","x/3",["3/x","−3x","x − 3"],"Swap and solve.","Undo ×3."],
 ["log₂ 8 = …","3",["4","2","16"],"2³ = 8.","Power."],
 ["The graph of f⁻¹ is a reflection of f in …","y = x",["the x-axis","the y-axis","y = −x"],"Swap x and y.","Diagonal."]],
[["Inverse of f(x) = 2x + 4.","(x − 4)/2",["2x − 4","x/2 + 4","(x + 4)/2"],"x = 2y + 4."],
 ["Inverse of y = 2^x.","y = log₂ x",["y = x²","y = 2/x","y = √x"],"Log is inverse of exponential."],
 ["log 100 = …","2",["10","1","100"],"10² = 100."],
 ["log a + log b = …","log ab",["log(a + b)","log a/b","ab"],"Product law."],
 ["Solve 3^x = 20 (2 decimals).","x ≈ 2,73",["x ≈ 6,67","x ≈ 1,30","x ≈ 3,00"],"log 20 / log 3."],
 ["Restrict y = x² so its inverse is a function:","x ≥ 0",["x ∈ ℝ","y ≤ 0","x = 0"],"One-to-one."],
 ["log_b 1 = …","0",["1","b","undefined"],"b⁰ = 1."],
 ["Domain of y = log x.","x > 0",["x ≥ 0","x ∈ ℝ","x < 0"],"Positive only."]],
[["Inverse of f(x) = x², x ≥ 0.","f⁻¹(x) = √x",["−√x","x/2","1/x²"],"Positive root."],
 ["How long to double money at 8% p.a. compounded annually?","about 9 years",["about 12,5 years","8 years","about 5 years"],"n = log 2 / log 1,08 ≈ 9,0."]]);

topic12("g12-math-finance","math",1,"Finance","Finance: annuities and loans",
`<h2>Future value annuity</h2><p>Equal regular payments into savings: F = x[(1 + i)ⁿ − 1]/i.</p>
<h2>Present value annuity</h2><p>Loans repaid by equal instalments: P = x[1 − (1 + i)<sup>−n</sup>]/i.</p>
<h2>Uses</h2>
<ul><li>Sinking funds (save to replace equipment).</li><li>Bond (home loan) repayments and the outstanding balance.</li>
<li>Number of payments: solve for n with logarithms.</li></ul>
<div class="ex"><b>Example</b>A R200 000 loan at 12% p.a. compounded monthly over 20 years: i = 0,01, n = 240.<br>x = 200 000 × 0,01 ÷ [1 − (1,01)<sup>−240</sup>] ≈ R2 202 per month.</div>
<h2>Deferred payments and balloon payments</h2><p>If the first payment is delayed, first grow the loan to the month before payments start, then use the PV formula.</p>
<div class="key">Use F for saving towards a future amount; P for a loan taken now.</div>`,
[["The formula for a loan repaid in equal instalments is the …","present value annuity",["future value annuity","simple interest","depreciation"],"Loan now.","PV."],
 ["Saving R500 a month for 5 years uses …","future value annuity",["present value","simple interest","straight-line"],"Future amount.","FV."],
 ["Monthly rate for 12% p.a. compounded monthly.","0,01",["0,12","1,2","0,1"],"12% ÷ 12.","Per month."]],
[["A sinking fund is used to …","save for replacing an asset",["repay a home loan","pay tax","calculate VAT"],"Future replacement."],
 ["n for monthly payments over 20 years.","240",["20","12","2400"],"20 × 12."],
 ["In P = x[1 − (1 + i)^−n]/i, x is …","the regular payment",["the loan","the interest rate","the time"],"Instalment."],
 ["Saving R1 000 at the end of each year for 3 years at 10%. F = …","R3 310",["R3 000","R3 300","R3 641"],"1 000 × (1,331 − 1)/0,1."],
 ["Paying a loan off faster …","reduces total interest",["increases total interest","has no effect","is illegal"],"Less time."],
 ["The outstanding balance of a loan = …","PV of the remaining payments",["FV of all payments","original loan","interest paid"],"Remaining."],
 ["To find n in an annuity you use …","logarithms",["Pythagoras","the sine rule","quadratic formula"],"Exponent."],
 ["A bond is a …","home loan",["savings account","tax","insurance policy"],"SA term."]],
[["Loan R200 000 at 12% p.a. compounded monthly over 20 years. Monthly payment ≈ …","R2 202",["R833","R2 000","R3 400"],"x = 200 000 × 0,01 / (1 − 1,01^−240)."],
 ["Total interest on that loan ≈ …","R328 500",["R200 000","R28 000","R528 500"],"2 202 × 240 − 200 000."]]);

topic12("g12-math-trig","math",2,"Trigonometry","Compound and double angles",
`<h2>Compound angles</h2>
<ul><li>sin(α ± β) = sin α cos β ± cos α sin β</li>
<li>cos(α ± β) = cos α cos β ∓ sin α sin β</li></ul>
<h2>Double angles</h2>
<ul><li>sin 2θ = 2 sin θ cos θ</li>
<li>cos 2θ = cos²θ − sin²θ = 1 − 2sin²θ = 2cos²θ − 1</li></ul>
<h2>Using them</h2><p>Expand special angles: cos 15° = cos(45° − 30°) = (√6 + √2)/4. Prove identities; solve equations by factorising.</p>
<div class="key">Choose the form of cos 2θ that matches the rest of the expression (only sin, only cos, or both).</div>`,
[["sin 2θ = …","2 sin θ cos θ",["2 sin θ","sin²θ","2 cos θ"],"Double angle.","Two × sin × cos."],
 ["cos(α + β) = …","cos α cos β − sin α sin β",["cos α + cos β","sin α cos β + cos α sin β","cos α cos β + sin α sin β"],"Sign changes.","Minus for plus."],
 ["cos 2θ in terms of sin only:","1 − 2 sin²θ",["2 sin²θ − 1","1 + 2 sin²θ","sin²θ − 1"],"Identity.","One minus."]],
[["sin(α − β) = …","sin α cos β − cos α sin β",["sin α − sin β","cos α cos β − sin α sin β","sin α cos β + cos α sin β"],"Compound."],
 ["sin 75° = sin(45° + 30°) = …","(√6 + √2)/4",["(√6 − √2)/4","√3/2","1"],"Expand."],
 ["2 sin 15° cos 15° = …","½",["√3/2","1","¼"],"sin 30°."],
 ["cos²22,5° − sin²22,5° = …","√2/2",["½","1","0"],"cos 45°."],
 ["cos 2θ in terms of cos only:","2cos²θ − 1",["1 − 2cos²θ","cos²θ + 1","2cos θ"],"Identity."],
 ["If sin θ = 3/5 (θ acute), sin 2θ = …","24/25",["6/5","12/25","7/25"],"2 × 3/5 × 4/5."],
 ["If sin θ = 3/5 (θ acute), cos 2θ = …","7/25",["24/25","1/5","−7/25"],"1 − 2(9/25)."],
 ["cos(90° − θ) using expansion = …","sin θ",["cos θ","−sin θ","1"],"0·cos + 1·sin."]],
[["Solve sin 2x = sin x for x ∈ [0°; 360°].","0°, 60°, 180°, 300°, 360°",["0°, 90°, 180°","60°, 120°","30°, 150°"],"sin x(2cos x − 1) = 0."],
 ["Simplify (sin 2x)/(1 + cos 2x).","tan x",["sin x","cot x","2 tan x"],"2 sin x cos x / 2cos²x."]]);

topic12("g12-math-polynomials","math",2,"Algebra","Polynomials: remainder and factor theorems",
`<h2>Remainder theorem</h2><p>When p(x) is divided by (x − a), the remainder is p(a).</p>
<h2>Factor theorem</h2><p>(x − a) is a factor of p(x) if p(a) = 0.</p>
<h2>Factorising a cubic</h2>
<ol><li>Try factors of the constant term until p(a) = 0.</li>
<li>Divide (long or synthetic division, or inspection) to get a quadratic.</li>
<li>Factorise the quadratic.</li></ol>
<div class="ex"><b>Example</b>x³ − 6x² + 11x − 6: p(1) = 0 ⇒ (x − 1)(x² − 5x + 6) = (x − 1)(x − 2)(x − 3).</div>
<div class="key">For (2x − 1), substitute x = ½.</div>`,
[["Remainder when x² + 3 is divided by x − 1.","4",["3","2","1"],"1 + 3.","p(1)."],
 ["(x − 2) is a factor of p(x) if …","p(2) = 0",["p(−2) = 0","p(0) = 2","p(2) = 2"],"Factor theorem.","Zero."],
 ["To test (2x − 1), substitute …","x = ½",["x = 2","x = −½","x = 1"],"Root.","2x = 1."]],
[["Factorise x³ − 6x² + 11x − 6.","(x − 1)(x − 2)(x − 3)",["(x + 1)(x + 2)(x + 3)","(x − 1)(x² − 6)","(x − 6)(x² + 1)"],"p(1) = 0."],
 ["Remainder: x³ + 2x − 5 ÷ (x + 1).","−8",["−2","−4","0"],"−1 − 2 − 5."],
 ["Is (x + 2) a factor of x³ + 8?","yes",["no","only if x = 2","cannot tell"],"(−2)³ + 8 = 0."],
 ["A cubic has at most … real roots.","3",["2","1","4"],"Degree."],
 ["Find k if (x − 1) is a factor of x³ + kx − 3.","k = 2",["k = 3","k = −2","k = 1"],"1 + k − 3 = 0."],
 ["The possible rational roots of x³ − 2x² − 5x + 6 include …","±1, ±2, ±3, ±6",["±5 only","±4","0 only"],"Factors of 6."],
 ["Degree of 4x³ − x + 7.","3",["4","1","7"],"Highest power."],
 ["Remainder when x³ − 1 is divided by x − 1.","0",["1","−1","2"],"Factor."]],
[["Solve x³ − 7x − 6 = 0.","x = −1, −2 or 3",["x = 1, 2, −3","x = 6","x = 0, 7"],"(x + 1)(x² − x − 6)."],
 ["p(x) = 2x³ + ax² − 7x − 6 has factor (x − 2). Find a.","a = 1",["a = −1","a = 2","a = −3"],"16 + 4a − 14 − 6 = 0."]]);

topic12("g12-math-calculus","math",2,"Differential calculus","Differential calculus",
`<h2>The derivative</h2>
<p>From first principles: f′(x) = lim<sub>h→0</sub> [f(x + h) − f(x)]/h. It gives the gradient of the tangent (instantaneous rate of change).</p>
<h2>Rules</h2><ul><li>d/dx(xⁿ) = nxⁿ⁻¹; d/dx(k) = 0; d/dx(kxⁿ) = knxⁿ⁻¹.</li></ul>
<h2>Applications</h2>
<ul><li>Equation of a tangent: find f′(a) for the gradient and f(a) for the point.</li>
<li><b>Cubic graphs</b>: stationary points where f′(x) = 0; point of inflection where f″(x) = 0. Concave up if f″ &gt; 0.</li>
<li><b>Optimisation</b>: maximum or minimum where the derivative = 0 (max area, min cost).</li>
<li>Rates of change: velocity = derivative of displacement.</li></ul>
<div class="key">Rewrite roots and fractions as powers before differentiating: √x = x<sup>½</sup>, 1/x = x<sup>−1</sup>.</div>`,
[["d/dx(x³) = …","3x²",["x²","3x³","x⁴/4"],"Power rule.","Bring the power down."],
 ["d/dx(7) = …","0",["7","1","7x"],"Constant.","No change."],
 ["The derivative gives the …","gradient of the tangent",["area under the curve","y-intercept","average value"],"Slope.","Rate."]],
[["d/dx(4x² − 3x).","8x − 3",["8x","4x − 3","2x − 3"],"Term by term."],
 ["d/dx(1/x).","−1/x²",["1/x²","ln x","−1/x"],"x⁻¹ → −x⁻²."],
 ["d/dx(√x).","1/(2√x)",["2√x","√x/2","1/√x"],"½x^(−½)."],
 ["Stationary points occur where …","f′(x) = 0",["f(x) = 0","f″(x) = 0 only","x = 0"],"Flat tangent."],
 ["Gradient of y = x² at x = 3.","6",["9","3","2"],"2x."],
 ["f″(x) > 0 means the graph is …","concave up",["concave down","decreasing","at a maximum"],"Smile."],
 ["Point of inflection of f(x) = x³ − 3x².","x = 1",["x = 0","x = 2","x = 3"],"f″(x) = 6x − 6."],
 ["If s(t) = t² + 2t, velocity at t = 3 is …","8",["15","6","2"],"s′ = 2t + 2."]],
[["Tangent to y = x² + 1 at x = 2.","y = 4x − 3",["y = 4x + 5","y = 2x + 1","y = x + 3"],"m = 4, point (2;5)."],
 ["A farmer has 40 m of fencing for a rectangle against a wall (3 sides fenced). Maximum area?","200 m²",["400 m²","100 m²","160 m²"],"A = x(40 − 2x); x = 10."]]);

topic12("g12-math-analytical","math",3,"Analytical geometry","Analytical geometry: the circle",
`<h2>Equation of a circle</h2>
<ul><li>Centre at the origin: x² + y² = r².</li>
<li>Centre (a ; b): (x − a)² + (y − b)² = r².</li></ul>
<p>From general form x² + y² + Dx + Ey + F = 0, complete the square to find the centre and radius.</p>
<h2>Tangent to a circle</h2>
<p>The tangent is perpendicular to the radius at the point of contact: m<sub>tangent</sub> × m<sub>radius</sub> = −1.</p>
<div class="ex"><b>Example</b>x² + y² − 6x + 4y − 3 = 0 ⇒ (x − 3)² + (y + 2)² = 16. Centre (3; −2), r = 4.</div>
<div class="key">A point is inside, on or outside a circle if its distance from the centre is less than, equal to or greater than r.</div>`,
[["Radius of x² + y² = 25.","5",["25","12,5","√5"],"r² = 25.","Square root."],
 ["Centre of (x − 2)² + (y + 3)² = 9.","(2;−3)",["(−2;3)","(2;3)","(3;−2)"],"Opposite signs.","(a;b)."],
 ["The tangent at a point is … to the radius.","perpendicular",["parallel","equal","opposite"],"90°.","Tan ⊥ radius."]],
[["Equation of a circle, centre (1;4), r = 3.","(x − 1)² + (y − 4)² = 9",["(x + 1)² + (y + 4)² = 9","(x − 1)² + (y − 4)² = 3","x² + y² = 9"],"Formula."],
 ["Centre and radius of x² + y² − 6x + 4y − 3 = 0.","(3;−2), r = 4",["(−3;2), r = 4","(3;−2), r = 16","(6;−4), r = 3"],"Complete the square."],
 ["Is (3;4) on x² + y² = 25?","yes",["no, inside","no, outside","cannot tell"],"9 + 16 = 25."],
 ["Radius to (3;4) on x² + y² = 25 has gradient 4/3. Tangent gradient?","−3/4",["4/3","3/4","−4/3"],"Product −1."],
 ["Tangent to x² + y² = 25 at (3;4).","y = −¾x + 25/4",["y = ¾x","y = −¾x + 4","y = 4/3 x"],"Through (3;4)."],
 ["Is (1;1) inside x² + y² = 4?","yes",["no","on the circle","cannot tell"],"Distance √2 < 2."],
 ["A circle centred at the origin through (0;−6) has equation …","x² + y² = 36",["x² + y² = 6","x² + y² = −36","(x − 6)² + y² = 0"],"r = 6."],
 ["Diameter endpoints (−2;0) and (4;0). Centre?","(1;0)",["(2;0)","(3;0)","(0;1)"],"Midpoint."]],
[["Find the equation of the circle with diameter AB, A(0;0), B(6;8).","(x − 3)² + (y − 4)² = 25",["x² + y² = 100","(x − 6)² + (y − 8)² = 25","(x − 3)² + (y − 4)² = 100"],"Centre (3;4), r = 5."],
 ["Does the line y = 5 touch x² + y² = 25?","yes, it is a tangent at (0;5)",["no","it cuts twice","only at (5;5)"],"One point."]]);

topic12("g12-math-geometry","math",3,"Geometry","Euclidean geometry: proportionality and similarity",
`<h2>Proportionality theorem</h2><p>A line drawn parallel to one side of a triangle divides the other two sides proportionally. Converse: if the sides are divided proportionally, the line is parallel.</p>
<h2>Midpoint theorem</h2><p>The line joining the midpoints of two sides is parallel to the third side and half its length.</p>
<h2>Similar triangles</h2>
<p>Equiangular triangles have proportional sides (and vice versa). Notation: △ABC ||| △DEF. Reasons: (∠∠∠) or (sides in proportion).</p>
<h2>Pythagoras via similarity</h2><p>In a right-angled triangle with an altitude to the hypotenuse, three similar triangles form: e.g. AD² = BD × DC.</p>
<div class="key">Always match corresponding vertices in the correct order when writing similar triangles.</div>`,
[["A line parallel to one side of a triangle divides the other sides …","proportionally",["equally","at right angles","in half always"],"Prop theorem.","Ratio."],
 ["The midpoint theorem says the joining line is … the third side.","parallel to and half",["equal to","double","perpendicular to"],"Midpoints.","Half."],
 ["Equiangular triangles are …","similar",["congruent always","isosceles","right-angled"],"Same shape.","Angles equal."]],
[["In △ABC, DE ∥ BC with AD = 2, DB = 4, AE = 3. EC = …","6",["4","8","1,5"],"2/4 = 3/EC."],
 ["Similar triangles have …","proportional sides",["equal sides always","equal areas","no common angles"],"Ratio."],
 ["Midpoints joined; third side 10 cm. Joining line = …","5 cm",["10 cm","20 cm","2,5 cm"],"Half."],
 ["Triangles ABC and DEF are similar with AB = 4, DE = 8. Ratio of sides?","1 : 2",["1 : 4","2 : 1","4 : 8 squared"],"Scale."],
 ["The converse of the proportionality theorem proves lines are …","parallel",["equal","perpendicular","tangent"],"Converse."],
 ["Reason for similarity with three equal angles.","(∠∠∠)",["(SSS)","(RHS)","(SAS)"],"Equiangular."],
 ["Altitude AD in right-angled △ABC (∠A = 90°): AD² = …","BD × DC",["AB × AC","BC²","BD + DC"],"Similar triangles."],
 ["Similar triangles with side ratio 1 : 3 have area ratio …","1 : 9",["1 : 3","1 : 6","3 : 1"],"Square of the ratio."]],
[["In △PQR, ST ∥ QR with PS = 3, SQ = x, PT = 4, TR = 8. x = …","6",["4","12","2"],"3/x = 4/8."],
 ["Why must the vertices be in order when writing △ABC ||| △PQR?","the order shows which sides correspond in the ratios",["it is only neatness","it doesn't matter","to make it alphabetical"],"Correspondence."]]);

topic12("g12-math-stats","math",3,"Statistics","Statistics: regression and correlation",
`<h2>Bivariate data</h2><p>Two variables plotted on a scatter plot. The <b>least squares regression line</b> ŷ = a + bx is the line of best fit (use a calculator).</p>
<h2>Correlation coefficient r</h2>
<div class="tbl"><table><tr><th>r</th><th>Meaning</th></tr>
<tr><td>close to +1</td><td>strong positive</td></tr><tr><td>close to −1</td><td>strong negative</td></tr>
<tr><td>close to 0</td><td>no linear relationship</td></tr></table></div>
<h2>Predictions</h2><p>Interpolation (within the data range) is reliable; extrapolation (outside) is risky.</p>
<div class="key">Correlation does not prove causation.</div>`,
[["r = −0,92 indicates …","a strong negative correlation",["a weak positive","no correlation","a perfect positive"],"Near −1.","Down and strong."],
 ["The line of best fit is called the …","least squares regression line",["axis of symmetry","median line","tangent"],"Regression.","Least squares."],
 ["Predicting within the data range is …","interpolation",["extrapolation","regression","correlation"],"Inside.","Inter."]],
[["Predicting outside the data range is …","extrapolation",["interpolation","median","mode"],"Risky."],
 ["r = 0,05 means …","almost no linear relationship",["strong positive","strong negative","perfect fit"],"Near 0."],
 ["Correlation …","does not prove causation",["always proves cause","is the mean","is a graph"],"Third factors."],
 ["In ŷ = 12 + 3x, predict y when x = 5.","27",["15","60","17"],"12 + 15."],
 ["A scatter plot of hours studied vs marks that rises from left to right shows …","positive correlation",["negative correlation","no correlation","an outlier only"],"Both increase."],
 ["The b in ŷ = a + bx is the …","gradient",["y-intercept","correlation","mean"],"Slope."],
 ["Which r shows the strongest relationship?","−0,95",["0,6","0,1","−0,3"],"Closest to ±1."],
 ["An outlier can … the regression line.","pull/distort",["never affect","improve","delete"],"Influence."]],
[["Ice-cream sales and drownings are positively correlated. Why is it wrong to say ice cream causes drowning?","both increase in hot weather (a third factor)",["ice cream is dangerous","correlation always means causation","the data is fake"],"Confounding."],
 ["ŷ = 30 + 5x was found for x from 2 to 10 hours. Why is predicting for x = 40 unreliable?","it is extrapolation far outside the data",["the formula is wrong","40 is even","r is unknown"],"Out of range."]]);

topic12("g12-math-probability","math",4,"Probability","Probability and the counting principle",
`<h2>Fundamental counting principle</h2><p>If one task can be done in m ways and another in n ways, together they can be done in m × n ways.</p>
<h2>Factorial</h2><p>n! = n × (n − 1) × … × 1. Number of ways to arrange n different objects in a row = n!. 0! = 1.</p>
<h2>Arrangements with conditions</h2>
<ul><li>Letters together: treat them as one unit, then multiply by their internal arrangements.</li>
<li>Repeated letters: divide by the factorial of each repeat. "BOOK" ⇒ 4!/2! = 12.</li></ul>
<h2>Probability</h2><p>P = favourable arrangements ÷ total arrangements. Also use Venn diagrams, tree diagrams and contingency tables; independence test P(A and B) = P(A) × P(B).</p>
<div class="key">Codes where digits can repeat: 10 × 10 × 10 × 10; without repetition: 10 × 9 × 8 × 7.</div>`,
[["5! = …","120",["25","60","20"],"5 × 4 × 3 × 2 × 1.","Factorial."],
 ["3 shirts and 4 pants make … outfits.","12",["7","34","1"],"3 × 4.","Multiply."],
 ["0! = …","1",["0","undefined","10"],"Definition.","Special."]],
[["Arrangements of the letters of MATHS.","120",["5","25","60"],"5!."],
 ["Arrangements of BOOK.","12",["24","6","4"],"4!/2!."],
 ["4-digit PINs with repetition.","10 000",["5 040","40","9 999"],"10⁴."],
 ["4-digit codes without repetition.","5 040",["10 000","24","210"],"10 × 9 × 8 × 7."],
 ["Ways to arrange 6 books on a shelf.","720",["36","120","6"],"6!."],
 ["Arrangements of LEVEL.","30",["120","60","20"],"5!/(2!2!)."],
 ["A and B independent: P(A) = 0,5, P(B) = 0,2. P(A and B)?","0,1",["0,7","0,3","0,25"],"Multiply."],
 ["Number plates: 3 letters (26) then 3 digits, repetition allowed.","17 576 000",["15 600 000","1 757 600","17 576"],"26³ × 10³."]],
[["5 people sit in a row. How many ways if two friends must sit together?","48",["24","120","96"],"4! × 2!."],
 ["Letters of NUMBER arranged randomly. P(word starts with N)?","1/6",["1/5","1/120","5/6"],"5!/6!."]]);
