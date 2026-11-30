/* Grade 10 Mathematics, Term 1 (CAPS). */
topic10("g10-math-algebra","math",1,"Algebra","Algebraic expressions",
`<h2>The real number system</h2>
<ul><li><b>Natural</b> ℕ: 1; 2; 3 … · <b>Whole</b> ℕ₀: 0; 1; 2 … · <b>Integers</b> ℤ: … −1; 0; 1 …</li>
<li><b>Rational</b> ℚ: can be written as a/b with a, b integers and b ≠ 0. All terminating and recurring decimals are rational, e.g. 0,25 = ¼ and 0,333… = ⅓.</li>
<li><b>Irrational</b>: can't be written as a fraction. Non-recurring, non-terminating decimals: √2, √5, π.</li>
<li><b>Real</b> ℝ: all rational and irrational numbers. <b>Non-real</b>: the square root of a negative number, e.g. √−4.</li></ul>
<h2>Estimating surds and rounding</h2>
<div class="ex"><b>Example</b>√30 lies between √25 = 5 and √36 = 6, and closer to 5. So √30 ≈ 5,5.</div>
<p>To round off, look at the next digit: 3,1472 rounded to 2 decimal places is <b>3,15</b>.</p>
<h2>Products</h2>
<ul><li>(a + b)² = a² + 2ab + b² · (a − b)² = a² − 2ab + b² · (a + b)(a − b) = a² − b²</li>
<li>(x + 2)(x² − 3x + 4): multiply each term in the first bracket by every term in the second.</li></ul>
<div class="ex"><b>Example</b>(2x − 3)² = 4x² − 12x + 9</div>
<h2>Factorising: always check in this order</h2>
<ol><li><b>Common factor</b>: 6x² − 9x = 3x(2x − 3)</li>
<li><b>Difference of two squares</b>: 9a² − 16 = (3a − 4)(3a + 4)</li>
<li><b>Trinomial</b>: x² − 5x + 6 = (x − 2)(x − 3) and 2x² + 7x + 3 = (2x + 1)(x + 3)</li>
<li><b>Grouping</b> (4 terms): ax + ay + 2x + 2y = a(x + y) + 2(x + y) = (x + y)(a + 2)</li>
<li><b>Sum or difference of cubes</b>: a³ + b³ = (a + b)(a² − ab + b²) and a³ − b³ = (a − b)(a² + ab + b²)</li></ol>
<h2>Algebraic fractions</h2>
<p>Factorise first, then cancel factors (never terms). To add or subtract, find the LCD.</p>
<div class="ex"><b>Example</b>(x² − 9)/(x + 3) = (x − 3)(x + 3)/(x + 3) = <b>x − 3</b>, with x ≠ −3.</div>
<div class="key">Restrictions: the denominator can never be 0, so state the values that x can't be.</div>`,
[["Which number is irrational?","√7",["√16","0,25","⅔"],"7 is not a perfect square, so √7 never ends or repeats.","Which one can't be written as a fraction?"],
 ["Expand: (x + 5)²","x² + 10x + 25",["x² + 25","x² + 5x + 25","2x + 10"],"(a + b)² = a² + 2ab + b².","Don't forget the middle term 2ab."],
 ["Factorise: x² − 49","(x − 7)(x + 7)",["(x − 7)²","(x − 49)(x + 1)","x(x − 49)"],"Difference of two squares.","Is it something squared minus something squared?"],
 ["Factorise: x² + 7x + 12","(x + 3)(x + 4)",["(x + 2)(x + 6)","(x + 12)(x + 1)","(x − 3)(x − 4)"],"3 × 4 = 12 and 3 + 4 = 7.","Find two numbers that multiply to 12 and add to 7."],
 ["Between which two whole numbers does √50 lie?","7 and 8",["6 and 7","8 and 9","24 and 25"],"7² = 49 and 8² = 64.","Which perfect squares are just below and above 50?"]],
[["Which of these is NOT a real number?","√−9",["−√9","π","0"],"The square root of a negative number is non-real."],
 ["0,454545… (recurring) is …","rational",["irrational","non-real","an integer"],"Recurring decimals can be written as fractions (5/11)."],
 ["Round 2,6457 to two decimal places.","2,65",["2,64","2,6","2,646"],"The third decimal is 5, so round up."],
 ["Expand: (3x − 2)(3x + 2)","9x² − 4",["9x² + 4","9x² − 12x − 4","6x − 4"],"(a − b)(a + b) = a² − b²."],
 ["Expand: (x − 4)²","x² − 8x + 16",["x² − 16","x² + 16","x² − 4x + 16"],"(a − b)² = a² − 2ab + b²."],
 ["Factorise fully: 2x² − 18","2(x − 3)(x + 3)",["(2x − 3)(x + 6)","2(x² − 9)","(2x − 6)(x + 3)"],"Common factor 2 first, then difference of squares. 2(x² − 9) is not fully factorised."],
 ["Factorise: 2x² + 5x − 3","(2x − 1)(x + 3)",["(2x + 1)(x − 3)","(2x + 3)(x − 1)","(x − 1)(x + 3)"],"Check: 2x² + 6x − x − 3 = 2x² + 5x − 3."],
 ["Factorise by grouping: ax − ay + 3x − 3y","(x − y)(a + 3)",["(x + y)(a − 3)","a(x − y) + 3","(a − 3)(x − y)"],"a(x − y) + 3(x − y) = (x − y)(a + 3)."],
 ["Factorise: x³ − 8","(x − 2)(x² + 2x + 4)",["(x − 2)³","(x − 2)(x² − 2x + 4)","(x + 2)(x² − 2x + 4)"],"a³ − b³ = (a − b)(a² + ab + b²) with b = 2."],
 ["Simplify: (x² − 25)/(x − 5)","x + 5",["x − 5","x² − 5","5"],"(x − 5)(x + 5) ÷ (x − 5) = x + 5, with x ≠ 5."]],
[["Simplify: (x² + 3x − 10)/(x² − 4)","(x + 5)/(x + 2)",["(x − 5)/(x − 2)","(x + 5)/(x − 2)","3x − 10"],"(x + 5)(x − 2) ÷ (x − 2)(x + 2)."],
 ["Factorise: 27a³ + 1","(3a + 1)(9a² − 3a + 1)",["(3a + 1)³","(3a + 1)(9a² + 3a + 1)","(3a − 1)(9a² + 3a + 1)"],"a³ + b³ = (a + b)(a² − ab + b²)."],
 ["Simplify: 2/x + 3/(2x)","7/(2x)",["5/(3x)","5/(2x)","6/(2x²)"],"LCD 2x: 4/(2x) + 3/(2x) = 7/(2x)."],
 ["Which value can x NOT take in 5/(x² − 4)?","x = 2 or x = −2",["x = 4 only","x = 0","x = 5"],"x² − 4 = 0 when x = ±2."],
 ["Expand and simplify: (x + 1)(x² − x + 1)","x³ + 1",["x³ − 1","x³ + 2x² + 1","x² + 1"],"This is the sum of cubes product."]]);

topic10("g10-math-exponents","math",1,"Algebra","Exponents",
`<h2>The exponent laws</h2>
<div class="tbl"><table><tr><th>Law</th><th>Example</th></tr>
<tr><td>aᵐ × aⁿ = aᵐ⁺ⁿ</td><td>2³ × 2⁴ = 2⁷</td></tr>
<tr><td>aᵐ ÷ aⁿ = aᵐ⁻ⁿ</td><td>x⁹ ÷ x³ = x⁶</td></tr>
<tr><td>(aᵐ)ⁿ = aᵐⁿ</td><td>(y²)⁵ = y¹⁰</td></tr>
<tr><td>(ab)ⁿ = aⁿbⁿ</td><td>(3x)² = 9x²</td></tr>
<tr><td>a⁰ = 1 (a ≠ 0)</td><td>7⁰ = 1</td></tr>
<tr><td>a⁻ⁿ = 1/aⁿ</td><td>2⁻³ = 1/8</td></tr>
<tr><td>a^(m/n) = ⁿ√(aᵐ)</td><td>8^(2/3) = (∛8)² = 4</td></tr></table></div>
<h2>Simplifying with prime bases</h2>
<p>Write every number as a power of a prime: 4 = 2², 8 = 2³, 9 = 3², 27 = 3³, 25 = 5².</p>
<div class="ex"><b>Example</b>(4ˣ × 2ˣ⁺¹)/8ˣ = (2²ˣ × 2ˣ⁺¹)/2³ˣ = 2²ˣ⁺ˣ⁺¹⁻³ˣ = <b>2¹ = 2</b></div>
<h2>Exponential equations</h2>
<p>Make the bases the same, then make the exponents equal.</p>
<div class="ex"><b>Example</b>3ˣ⁺¹ = 27 → 3ˣ⁺¹ = 3³ → x + 1 = 3 → <b>x = 2</b></div>
<div class="ex"><b>Example</b>2ˣ = 1/16 → 2ˣ = 2⁻⁴ → <b>x = −4</b></div>
<h2>Factorising with exponents</h2>
<div class="ex"><b>Example</b>(2ˣ⁺² − 2ˣ)/(3 · 2ˣ) = 2ˣ(2² − 1)/(3 · 2ˣ) = 2ˣ · 3/(3 · 2ˣ) = <b>1</b></div>
<div class="key">Common mistakes: 2³ × 3² is NOT 6⁵ (different bases), and (a + b)² is NOT a² + b².</div>`,
[["Simplify: x⁴ × x³","x⁷",["x¹²","2x⁷","x¹"],"Same base, multiply: add the exponents.","Multiplying the same base means adding exponents."],
 ["What is 5⁰?","1",["0","5","50"],"Any non-zero number to the power 0 is 1.","Think of 5³ ÷ 5³."],
 ["Write 2⁻² as a fraction.","¼",["−4","−¼","4"],"2⁻² = 1/2² = ¼.","A negative exponent means 'one over'."],
 ["Simplify: (a³)⁴","a¹²",["a⁷","a⁶⁴","4a³"],"Power of a power: multiply the exponents.","(a³)⁴ = a³ × a³ × a³ × a³."],
 ["Solve: 2ˣ = 32","x = 5",["x = 16","x = 4","x = 6"],"32 = 2⁵.","Write 32 as a power of 2."]],
[["Simplify: 12x⁸ ÷ 4x²","3x⁶",["3x⁴","8x⁶","3x¹⁰"],"12 ÷ 4 = 3 and 8 − 2 = 6."],
 ["Simplify: (2x³)³","8x⁹",["6x⁹","2x⁹","8x⁶"],"2³ = 8 and (x³)³ = x⁹."],
 ["Calculate: 27^(1/3)","3",["9","81","1/27"],"The cube root of 27 is 3."],
 ["Calculate: 16^(3/4)","8",["12","64","4"],"⁴√16 = 2 and 2³ = 8."],
 ["Simplify: 9ˣ ÷ 3ˣ","3ˣ",["3","1","3²ˣ"],"9ˣ = 3²ˣ, so 3²ˣ⁻ˣ = 3ˣ."],
 ["Solve: 3ˣ = 1/9","x = −2",["x = 2","x = −3","x = ½"],"1/9 = 3⁻²."],
 ["Solve: 5ˣ⁻¹ = 125","x = 4",["x = 3","x = 2","x = 25"],"125 = 5³, so x − 1 = 3."],
 ["Solve: 4ˣ = 8","x = 3/2",["x = 2","x = 1","x = 4/3"],"2²ˣ = 2³, so 2x = 3."],
 ["Simplify: (2⁵ × 2⁻³)²","16",["4","2⁻³⁰","64"],"2⁵⁻³ = 2², and (2²)² = 2⁴ = 16."],
 ["Which statement is TRUE?","(3a)² = 9a²",["2³ × 3² = 6⁵","(a + b)² = a² + b²","a⁻¹ = −a"],"(3a)² = 3²a² = 9a²."]],
[["Simplify: (2ˣ⁺¹ + 2ˣ)/2ˣ","3",["2","2ˣ","3 · 2ˣ"],"2ˣ(2 + 1)/2ˣ = 3."],
 ["Simplify: (25ˣ × 5)/5²ˣ⁺¹","1",["5","25","5ˣ"],"25ˣ = 5²ˣ, so 5²ˣ⁺¹ ÷ 5²ˣ⁺¹ = 1."],
 ["Solve: 2ˣ⁺² = 2ˣ + 24","x = 3",["x = 2","x = 4","x = 8"],"2ˣ(4 − 1) = 24, so 2ˣ = 8."],
 ["Solve: 9ˣ = 27","x = 3/2",["x = 3","x = 2/3","x = 1/3"],"3²ˣ = 3³, so x = 3/2."],
 ["Simplify: 8^(2/3) + 9^(1/2)","7",["5","11","13"],"8^(2/3) = 4 and 9^(1/2) = 3."]]);

topic10("g10-math-patterns","math",1,"Algebra","Number patterns",
`<h2>Linear number patterns</h2>
<p>In a <b>linear</b> pattern, the difference between consecutive terms stays the same. This is the <b>common difference</b>.</p>
<div class="ex"><b>Example</b>5; 8; 11; 14 … The common difference is 3.</div>
<h2>The general term Tₙ = an + b</h2>
<ul><li><b>a</b> = the common difference.</li>
<li>Find <b>b</b> by substituting n = 1 and the first term.</li></ul>
<div class="ex"><b>Example</b>5; 8; 11; 14 …: a = 3. T₁ = 3(1) + b = 5, so b = 2. <b>Tₙ = 3n + 2</b></div>
<h2>Using the general term</h2>
<ul><li>Find any term: T₂₀ = 3(20) + 2 = 62.</li>
<li>Find which term has a given value: 3n + 2 = 95 → 3n = 93 → n = 31. So 95 is the 31st term.</li>
<li>If n is not a whole number, the value is <b>not</b> in the pattern.</li></ul>
<h2>Decreasing patterns</h2>
<div class="ex"><b>Example</b>20; 16; 12; 8 …: a = −4, T₁ = −4 + b = 20, so b = 24. <b>Tₙ = −4n + 24</b></div>
<h2>Patterns in pictures</h2>
<p>Count the objects in diagrams 1, 2 and 3, look for the common difference, then write Tₙ.</p>
<div class="key">n is the position of the term (1st, 2nd, 3rd…), so n must be a natural number.</div>`,
[["What is the common difference of 7; 12; 17; 22 …?","5",["7","12","−5"],"12 − 7 = 5.","Subtract a term from the next one."],
 ["What is the next term: 3; 7; 11; 15; …?","19",["18","20","22"],"Add 4.","Find the common difference first."],
 ["The general term is Tₙ = 2n + 1. What is T₅?","11",["10","7","12"],"2(5) + 1 = 11.","Substitute n = 5."],
 ["What is the common difference of 10; 7; 4; 1 …?","−3",["3","−4","7"],"7 − 10 = −3.","The pattern is getting smaller."],
 ["In Tₙ = an + b, what does a stand for?","the common difference",["the first term","the number of terms","the last term"],"a is the constant difference.","What stays the same between terms?"]],
[["Find the general term of 4; 7; 10; 13 …","Tₙ = 3n + 1",["Tₙ = 4n + 3","Tₙ = 3n + 4","Tₙ = n + 3"],"a = 3; 3 + b = 4, so b = 1."],
 ["Find the general term of 2; 8; 14; 20 …","Tₙ = 6n − 4",["Tₙ = 6n + 2","Tₙ = 2n + 6","Tₙ = 4n − 2"],"a = 6; 6 + b = 2, so b = −4."],
 ["Find the general term of 15; 11; 7; 3 …","Tₙ = −4n + 19",["Tₙ = 4n + 11","Tₙ = −4n + 15","Tₙ = 19n − 4"],"a = −4; −4 + b = 15, so b = 19."],
 ["Tₙ = 5n − 2. What is T₂₀?","98",["100","102","18"],"5(20) − 2 = 98."],
 ["Tₙ = 3n + 2. Which term equals 62?","T₂₀",["T₂₁","T₆₀","T₁₉"],"3n + 2 = 62, so n = 20."],
 ["Is 100 a term of Tₙ = 3n + 2?","No, because n would not be a whole number",["Yes, it is T₃₃","Yes, it is T₃₄","Yes, it is T₁₀₀"],"3n = 98 gives n = 32,67."],
 ["The 1st term is 6 and the common difference is 4. What is T₁₀?","42",["46","40","64"],"Tₙ = 4n + 2, so T₁₀ = 42."],
 ["Matchstick squares in a row use 4; 7; 10; … sticks. How many sticks for 15 squares?","46",["45","60","49"],"Tₙ = 3n + 1, so T₁₅ = 46."],
 ["What is the 50th term of 1; 3; 5; 7 …?","99",["100","101","49"],"Tₙ = 2n − 1, so T₅₀ = 99."],
 ["The 3rd term of a linear pattern is 11 and the 5th term is 17. What is the common difference?","3",["6","2","4"],"Two jumps add 6, so each jump is 3."]],
[["The 2nd term of a linear pattern is 9 and the 6th term is 25. Find Tₙ.","Tₙ = 4n + 1",["Tₙ = 4n + 9","Tₙ = 16n − 7","Tₙ = 3n + 3"],"4 jumps add 16, so a = 4. 8 + b = 9, so b = 1."],
 ["Which term of 2; 9; 16; 23 … is 268?","T₃₉",["T₃₈","T₄₀","T₂₆₈"],"Tₙ = 7n − 5. 7n = 273, so n = 39."],
 ["Patterns A: Tₙ = 3n + 4 and B: Tₙ = 5n − 6. For which n are the terms equal?","n = 5",["n = 2","n = 10","n = 4"],"3n + 4 = 5n − 6, so 2n = 10."],
 ["What is the first term of Tₙ = −2n + 30 that is negative?","T₁₆",["T₁₅","T₁₄","T₃₀"],"−2n + 30 < 0 when n > 15."],
 ["A taxi charges R15 plus R8 per km. Which formula gives the cost for n km?","C = 8n + 15",["C = 15n + 8","C = 23n","C = 8n − 15"],"R8 for each km, plus the fixed R15."]]);

topic10("g10-math-equations","math",1,"Algebra","Equations and inequalities",
`<h2>Linear equations</h2>
<div class="ex"><b>Example</b>3(x − 2) = x + 8 → 3x − 6 = x + 8 → 2x = 14 → <b>x = 7</b></div>
<p>With fractions, multiply every term by the LCD first.</p>
<div class="ex"><b>Example</b>x/2 + x/3 = 5 → multiply by 6: 3x + 2x = 30 → <b>x = 6</b></div>
<h2>Quadratic equations (solve by factorising)</h2>
<ol><li>Make one side 0.</li><li>Factorise.</li><li>Set each factor equal to 0.</li></ol>
<div class="ex"><b>Example</b>x² − x = 12 → x² − x − 12 = 0 → (x − 4)(x + 3) = 0 → <b>x = 4 or x = −3</b></div>
<div class="key">Never divide both sides by x: you lose the solution x = 0. Factorise x² = 3x as x(x − 3) = 0.</div>
<h2>Simultaneous equations</h2>
<p>Two equations, two unknowns. Use <b>substitution</b> or <b>elimination</b>.</p>
<div class="ex"><b>Example</b>x + y = 10 and x − y = 4. Add them: 2x = 14, so x = 7 and y = 3.</div>
<h2>Literal equations</h2>
<p>Make a given letter the subject. Treat the other letters like numbers.</p>
<div class="ex"><b>Example</b>Make r the subject of A = πr²: r² = A/π, so r = √(A/π).</div>
<h2>Linear inequalities</h2>
<p>Solve like an equation, but <b>flip the sign when you multiply or divide by a negative number</b>.</p>
<div class="ex"><b>Example</b>−2x + 3 > 11 → −2x > 8 → <b>x < −4</b></div>
<p>Show the answer on a number line: an open dot for &lt; or &gt;, a closed dot for ≤ or ≥.</p>`,
[["Solve: 2x + 5 = 17","x = 6",["x = 11","x = 22","x = 8,5"],"2x = 12.","Subtract 5 first."],
 ["Solve: x(x − 4) = 0","x = 0 or x = 4",["x = 4 only","x = −4 or x = 0","x = 0 only"],"One of the factors must be 0.","If a product is 0, which factors can be 0?"],
 ["Solve: −3x > 12","x < −4",["x > −4","x < 4","x > 4"],"Divide by −3 and flip the sign.","What happens when you divide by a negative?"],
 ["Make t the subject: v = u + at","t = (v − u)/a",["t = v − u − a","t = a/(v − u)","t = (v + u)/a"],"Subtract u, then divide by a.","Undo the + u first."],
 ["Solve: x + y = 9 and x − y = 3","x = 6 and y = 3",["x = 3 and y = 6","x = 12 and y = 3","x = 6 and y = 6"],"Add: 2x = 12.","Add the two equations."]],
[["Solve: 4(x + 1) = 2x + 10","x = 3",["x = 7","x = 2","x = 1,5"],"4x + 4 = 2x + 10, so 2x = 6."],
 ["Solve: x/3 − 2 = 4","x = 18",["x = 6","x = 2","x = 14"],"x/3 = 6."],
 ["Solve: x² − 9 = 0","x = 3 or x = −3",["x = 3 only","x = 9","x = −9 or x = 9"],"(x − 3)(x + 3) = 0."],
 ["Solve: x² + 5x + 6 = 0","x = −2 or x = −3",["x = 2 or x = 3","x = −1 or x = −6","x = 6 or x = −1"],"(x + 2)(x + 3) = 0."],
 ["Solve: x² = 5x","x = 0 or x = 5",["x = 5 only","x = 0 only","x = √5"],"x² − 5x = 0, so x(x − 5) = 0."],
 ["Solve: 2x² − x − 6 = 0","x = 2 or x = −3/2",["x = −2 or x = 3/2","x = 3 or x = −2","x = 6 or x = −1"],"(2x + 3)(x − 2) = 0."],
 ["Solve: 2x + y = 7 and x − y = 2","x = 3 and y = 1",["x = 1 and y = 3","x = 2 and y = 3","x = 3 and y = −1"],"Add: 3x = 9."],
 ["Solve: 5 − 2x ≤ 11","x ≥ −3",["x ≤ −3","x ≥ 3","x ≤ 3"],"−2x ≤ 6. Divide by −2 and flip: x ≥ −3."],
 ["Make r the subject: C = 2πr","r = C/(2π)",["r = 2πC","r = C − 2π","r = 2π/C"],"Divide both sides by 2π."],
 ["Solve: −1 < 2x + 3 ≤ 9","−2 < x ≤ 3",["−1 < x ≤ 6","−2 ≤ x < 3","1 < x ≤ 3"],"Subtract 3 from all parts, then divide by 2."]],
[["Solve: (x + 1)/2 − (x − 2)/3 = 2","x = 5",["x = 7","x = 1","x = 11"],"Multiply by 6: 3x + 3 − 2x + 4 = 12, so x = 5."],
 ["Solve: (x − 3)(x + 2) = 6","x = 4 or x = −3",["x = 3 or x = −2","x = 9 or x = 4","x = −4 or x = 3"],"x² − x − 12 = 0 = (x − 4)(x + 3)."],
 ["Two numbers add to 30 and differ by 8. What is the larger number?","19",["11","22","15"],"x + y = 30 and x − y = 8, so x = 19."],
 ["Make b the subject: A = ½h(a + b)","b = 2A/h − a",["b = 2Ah − a","b = A/(2h) − a","b = 2A − h − a"],"2A = h(a + b), so a + b = 2A/h."],
 ["How many whole numbers satisfy 3 ≤ 2x − 1 < 11?","4",["5","6","3"],"2 ≤ x < 6, so x = 2; 3; 4; 5."]]);

/* ---------- Term 2 ---------- */
topic10("g10-math-functions","math",2,"Functions","Functions and graphs",
`<h2>Four graphs you must know</h2>
<div class="tbl"><table><tr><th>Function</th><th>Shape</th><th>Key features</th></tr>
<tr><td>Straight line y = ax + q</td><td>line</td><td>a = gradient, q = y-intercept</td></tr>
<tr><td>Parabola y = ax² + q</td><td>∪ if a &gt; 0, ∩ if a &lt; 0</td><td>turning point (0; q), axis of symmetry x = 0</td></tr>
<tr><td>Hyperbola y = a/x + q</td><td>two curves</td><td>asymptotes x = 0 and y = q</td></tr>
<tr><td>Exponential y = a·bˣ + q</td><td>growth (b &gt; 1) or decay (0 &lt; b &lt; 1)</td><td>asymptote y = q</td></tr></table></div>
<h2>Intercepts</h2>
<ul><li><b>y-intercept</b>: let x = 0.</li><li><b>x-intercept(s)</b>: let y = 0.</li></ul>
<div class="ex"><b>Example</b>y = x² − 4: y-intercept (0; −4). x² − 4 = 0, so x = ±2: x-intercepts (−2; 0) and (2; 0).</div>
<h2>Domain and range</h2>
<ul><li><b>Domain</b>: all the x-values the graph uses. <b>Range</b>: all the y-values.</li>
<li>y = 2x² − 3 has range y ≥ −3. y = −x² + 5 has range y ≤ 5.</li>
<li>y = 2/x + 1 has domain x ≠ 0 and range y ≠ 1.</li></ul>
<h2>The effect of q</h2>
<p>q moves the whole graph up (q &gt; 0) or down (q &lt; 0).</p>
<div class="key">Asymptote: a line the graph gets closer and closer to but never touches.</div>`,
[["What is the y-intercept of y = 3x − 6?","−6",["3","2","6"],"Let x = 0: y = −6.","Put x = 0."],
 ["Which way does y = −2x² + 1 open?","downwards (∩)",["upwards (∪)","sideways","it is a straight line"],"a = −2 is negative.","Look at the sign of a."],
 ["What is the horizontal asymptote of y = 3/x + 2?","y = 2",["y = 3","x = 2","y = 0"],"q = 2.","The asymptote is y = q."]],
[["What is the gradient of y = −4x + 7?","−4",["7","4","−7"],"y = ax + q, a = −4."],
 ["What is the x-intercept of y = 2x − 8?","(4; 0)",["(0; −8)","(−4; 0)","(8; 0)"],"0 = 2x − 8, so x = 4."],
 ["What is the turning point of y = x² − 9?","(0; −9)",["(0; 9)","(3; 0)","(−9; 0)"],"y = ax² + q has turning point (0; q)."],
 ["What are the x-intercepts of y = x² − 16?","(−4; 0) and (4; 0)",["(16; 0) only","(0; −16)","(−16; 0) and (16; 0)"],"x² = 16, so x = ±4."],
 ["What is the range of y = −x² + 3?","y ≤ 3",["y ≥ 3","all real numbers","y ≤ −3"],"It opens downwards with maximum 3."],
 ["What is the domain of y = 4/x?","x ≠ 0",["x > 0","all real numbers","y ≠ 0"],"You can't divide by 0."],
 ["What is the horizontal asymptote of y = 2ˣ − 3?","y = −3",["y = 3","y = 0","x = −3"],"y = a·bˣ + q has asymptote y = q."],
 ["What is the y-intercept of y = 2ˣ + 1?","(0; 2)",["(0; 1)","(0; 3)","(1; 0)"],"2⁰ + 1 = 2."],
 ["The graph y = x² is moved 5 units down. What is its new equation?","y = x² − 5",["y = x² + 5","y = (x − 5)²","y = 5x²"],"q = −5 shifts the graph down."],
 ["Is y = (½)ˣ an increasing or decreasing function?","decreasing",["increasing","constant","neither"],"0 < b < 1 gives decay."]],
[["Where does y = 2x + 1 cut y = x² − 2 when x is positive?","(3; 7)",["(1; 3)","(−1; −1)","(2; 5)"],"2x + 1 = x² − 2, so x² − 2x − 3 = 0, x = 3 or −1. At x = 3, y = 7."],
 ["A hyperbola y = a/x passes through (2; 3). What is a?","6",["1,5","5","2/3"],"3 = a/2, so a = 6."]]);

topic10("g10-math-trig","math",2,"Trigonometry","Trigonometry",
`<h2>The three ratios (right-angled triangles)</h2>
<p><b>SOH CAH TOA</b>: sin θ = opposite/hypotenuse · cos θ = adjacent/hypotenuse · tan θ = opposite/adjacent.</p>
<div class="ex"><b>Example</b>In a right-angled triangle, opposite = 3 and hypotenuse = 5. sin θ = 3/5 = 0,6.</div>
<h2>Special angles</h2>
<div class="tbl"><table><tr><th></th><th>30°</th><th>45°</th><th>60°</th></tr>
<tr><td>sin</td><td>½</td><td>1/√2</td><td>√3/2</td></tr><tr><td>cos</td><td>√3/2</td><td>1/√2</td><td>½</td></tr><tr><td>tan</td><td>1/√3</td><td>1</td><td>√3</td></tr></table></div>
<h2>Solving triangles</h2>
<div class="ex"><b>Example</b>Find x if the hypotenuse is 10 and the angle is 30°, with x opposite the angle: x = 10 sin 30° = 5.</div>
<div class="ex"><b>Example</b>Find θ if tan θ = 1,2: θ = tan⁻¹(1,2) = 50,2°.</div>
<h2>Angles of elevation and depression</h2>
<p>Elevation: looking <b>up</b> from the horizontal. Depression: looking <b>down</b> from the horizontal. They are equal (alternate angles).</p>
<h2>Trig graphs (0° to 360°)</h2>
<ul><li>y = sin θ and y = cos θ: amplitude 1, period 360°, range −1 ≤ y ≤ 1.</li><li>y = tan θ: asymptotes at 90° and 270°, period 180°.</li>
<li>y = a sin θ + q: a changes the amplitude, q moves it up or down.</li></ul>
<h2>The Cartesian plane</h2>
<p>For a point P(x; y) with r = √(x² + y²): sin θ = y/r, cos θ = x/r, tan θ = y/x. CAST shows where each ratio is positive.</p>`,
[["sin θ = …","opposite ÷ hypotenuse",["adjacent ÷ hypotenuse","opposite ÷ adjacent","hypotenuse ÷ opposite"],"SOH.","Remember SOH CAH TOA."],
 ["What is tan 45°?","1",["0","√3","½"],"Opposite and adjacent are equal.","Think of an isosceles right-angled triangle."],
 ["What is the amplitude of y = 3 sin θ?","3",["1","6","360°"],"a = 3.","a stretches the graph."]],
[["What is sin 30°?","½",["√3/2","1","1/√2"],"Special angle."],
 ["What is cos 60°?","½",["√3/2","0","1"],"Special angle."],
 ["In a right-angled triangle, adjacent = 4 and hypotenuse = 5. What is cos θ?","0,8",["0,6","1,25","0,75"],"4 ÷ 5."],
 ["Calculate x: the hypotenuse is 12 and x is opposite a 30° angle.","6",["10,4","24","12"],"x = 12 sin 30° = 6."],
 ["tan θ = 1. What is θ (acute)?","45°",["30°","60°","90°"],"tan 45° = 1."],
 ["What is the period of y = cos θ?","360°",["180°","90°","720°"],"It repeats every 360°."],
 ["What is the range of y = sin θ + 2?","1 ≤ y ≤ 3",["−1 ≤ y ≤ 1","−3 ≤ y ≤ 3","2 ≤ y ≤ 3"],"Shift the range −1 to 1 up by 2."],
 ["Where does y = tan θ have asymptotes (0° ≤ θ ≤ 360°)?","90° and 270°",["0° and 180°","180° and 360°","45° and 225°"],"tan θ is undefined there."],
 ["P(3; 4) is on the terminal arm of θ. What is sin θ?","4/5",["3/5","4/3","3/4"],"r = 5, sin θ = y/r."],
 ["A ladder makes 60° with the ground and reaches 4 m up a wall. How long is the ladder? (sin 60° ≈ 0,866)","about 4,62 m",["about 3,46 m","about 8 m","about 2 m"],"L = 4 ÷ sin 60°."]],
[["Simplify without a calculator: sin 30° + cos 60°","1",["½","√3","0"],"½ + ½ = 1."],
 ["From the top of a 50 m cliff the angle of depression to a boat is 30°. How far is the boat from the foot of the cliff? (tan 30° ≈ 0,577)","about 86,6 m",["about 28,9 m","about 25 m","about 100 m"],"tan 30° = 50/d, so d = 50 ÷ 0,577."]]);

topic10("g10-math-geometry","math",2,"Geometry","Euclidean geometry",
`<h2>Lines and triangles (revision)</h2>
<ul><li>Angles on a straight line = 180°; vertically opposite angles are equal.</li>
<li>Parallel lines: corresponding angles equal, alternate angles equal, co-interior angles add to 180°.</li>
<li>Angles of a triangle add to 180°. Exterior angle = sum of the two opposite interior angles.</li></ul>
<h2>The midpoint theorem</h2>
<p>The line joining the midpoints of two sides of a triangle is <b>parallel to the third side</b> and <b>half its length</b>.</p>
<div class="ex"><b>Example</b>In ΔABC, D and E are midpoints of AB and AC. If BC = 14 cm, then DE = 7 cm and DE ∥ BC.</div>
<p>Converse: a line through the midpoint of one side, parallel to a second side, bisects the third side.</p>
<h2>Quadrilaterals</h2>
<div class="tbl"><table><tr><th>Shape</th><th>Properties</th></tr>
<tr><td>Parallelogram</td><td>opposite sides equal and parallel; opposite angles equal; diagonals bisect each other</td></tr>
<tr><td>Rectangle</td><td>parallelogram with right angles; diagonals equal</td></tr>
<tr><td>Rhombus</td><td>parallelogram with equal sides; diagonals bisect at 90° and bisect the angles</td></tr>
<tr><td>Square</td><td>rectangle + rhombus</td></tr>
<tr><td>Kite</td><td>two pairs of adjacent sides equal; diagonals perpendicular</td></tr>
<tr><td>Trapezium</td><td>one pair of opposite sides parallel</td></tr></table></div>
<div class="key">To prove a parallelogram: show ONE of these: both pairs of opposite sides parallel or equal, both pairs of opposite angles equal, diagonals bisect each other, or one pair of opposite sides equal and parallel.</div>`,
[["Co-interior angles between parallel lines add up to …","180°",["90°","360°","they are equal"],"They are supplementary.","Think of the C shape."],
 ["D and E are midpoints of AB and AC. BC = 10 cm. What is DE?","5 cm",["10 cm","20 cm","2,5 cm"],"Midpoint theorem: half of BC.","The midpoint line is half the third side."],
 ["Which quadrilateral has diagonals that bisect each other at 90°?","rhombus",["rectangle (not a square)","trapezium","any parallelogram"],"A rhombus has perpendicular diagonals.","Equal sides…"]],
[["In a parallelogram, opposite angles are …","equal",["supplementary","complementary","always 90°"],"Property of a parallelogram."],
 ["The diagonals of a rectangle are …","equal and bisect each other",["perpendicular","unequal","parallel"],"Property of a rectangle."],
 ["Two angles of a triangle are 50° and 65°. The third angle is …","65°",["115°","75°","50°"],"180 − 50 − 65."],
 ["An exterior angle of a triangle is 130°. One opposite interior angle is 70°. What is the other?","60°",["50°","110°","130°"],"130 − 70."],
 ["Which is NOT enough to prove a quadrilateral is a parallelogram?","one pair of opposite sides parallel",["both pairs of opposite sides equal","diagonals bisect each other","both pairs of opposite angles equal"],"That gives a trapezium."],
 ["In ΔPQR, S is the midpoint of PQ and ST ∥ QR meets PR at T. PR = 12. What is PT?","6",["12","3","4"],"Converse of the midpoint theorem: T is the midpoint."],
 ["A kite has …","two pairs of adjacent sides equal",["two pairs of opposite sides parallel","four equal sides","four right angles"],"Definition."],
 ["Each interior angle of a regular hexagon is …","120°",["108°","135°","60°"],"(6 − 2) × 180 ÷ 6."],
 ["In parallelogram ABCD, Â = 70°. What is B̂?","110°",["70°","20°","90°"],"Co-interior angles AD ∥ BC."],
 ["The sum of the interior angles of a quadrilateral is …","360°",["180°","540°","270°"],"Two triangles."]],
[["In ΔABC, D, E and F are midpoints of AB, BC and CA. The perimeter of ΔABC is 30 cm. What is the perimeter of ΔDEF?","15 cm",["10 cm","30 cm","7,5 cm"],"Each side of ΔDEF is half a side of ΔABC."],
 ["A rhombus has diagonals 10 cm and 24 cm. What is the length of a side?","13 cm",["17 cm","12 cm","26 cm"],"Half-diagonals 5 and 12 meet at 90°: √(25 + 144) = 13."]]);

/* ---------- Term 3 ---------- */
topic10("g10-math-analytical","math",3,"Analytical geometry","Analytical geometry",
`<h2>Three formulas</h2>
<ul><li><b>Distance</b>: d = √[(x₂ − x₁)² + (y₂ − y₁)²]</li>
<li><b>Midpoint</b>: M = ((x₁ + x₂)/2 ; (y₁ + y₂)/2)</li>
<li><b>Gradient</b>: m = (y₂ − y₁)/(x₂ − x₁)</li></ul>
<div class="ex"><b>Example</b>A(1; 2) and B(4; 6): AB = √(9 + 16) = <b>5</b>. Midpoint (2,5; 4). Gradient 4/3.</div>
<h2>Parallel and perpendicular lines</h2>
<ul><li>Parallel lines: <b>equal gradients</b> (m₁ = m₂).</li>
<li>Perpendicular lines: <b>m₁ × m₂ = −1</b>. If one gradient is 2, the other is −½.</li>
<li>Collinear points: the gradients between them are equal.</li></ul>
<h2>Equation of a straight line</h2>
<p>y − y₁ = m(x − x₁), or y = mx + c and substitute a point to find c.</p>
<div class="ex"><b>Example</b>Gradient 3 through (2; 1): 1 = 3(2) + c, so c = −5: <b>y = 3x − 5</b>.</div>
<div class="key">Use analytical geometry to prove shapes: equal sides (distance), parallel sides (gradient), right angles (m₁ × m₂ = −1).</div>`,
[["What is the distance between (0; 0) and (3; 4)?","5",["7","25","1"],"√(9 + 16).","Use the distance formula."],
 ["What is the midpoint of (2; 4) and (6; 8)?","(4; 6)",["(8; 12)","(2; 2)","(3; 4)"],"Average the x's and the y's.","Add and halve."],
 ["A line has gradient 3. What is the gradient of a line perpendicular to it?","−⅓",["3","−3","⅓"],"m₁ × m₂ = −1.","Flip and change the sign."]],
[["What is the gradient of the line through (1; 1) and (3; 7)?","3",["⅓","6","2"],"(7 − 1)/(3 − 1)."],
 ["What is the distance between (−1; 2) and (5; 10)?","10",["14","8","√28"],"√(36 + 64)."],
 ["What is the midpoint of (−4; 3) and (2; −5)?","(−1; −1)",["(−3; 4)","(−2; −2)","(3; −4)"],"(−2/2 ; −2/2)."],
 ["Two lines with gradients 2/3 and −3/2 are …","perpendicular",["parallel","the same line","neither"],"(2/3)(−3/2) = −1."],
 ["What is the equation of the line with gradient 2 through (0; −3)?","y = 2x − 3",["y = −3x + 2","y = 2x + 3","y = 3x − 2"],"c = −3."],
 ["What is the equation of the line through (1; 4) with gradient −2?","y = −2x + 6",["y = −2x + 4","y = 2x + 2","y = −2x − 6"],"4 = −2 + c, so c = 6."],
 ["The gradient of a horizontal line is …","0",["undefined","1","−1"],"No rise."],
 ["M(3; 5) is the midpoint of A(1; 2) and B. What is B?","(5; 8)",["(4; 7)","(2; 3,5)","(5; 7)"],"(1 + x)/2 = 3 and (2 + y)/2 = 5."],
 ["Are A(0; 1), B(1; 3) and C(3; 7) collinear?","Yes, all gradients are 2",["No","Only A and B","Only if C is (3; 6)"],"m_AB = 2 and m_BC = 2."],
 ["Which line is parallel to y = −x + 4?","y = −x − 2",["y = x + 4","y = 4x − 1","y = −4x"],"Same gradient −1."]],
[["Find k if the line through (2; k) and (5; 9) has gradient 2.","3",["5","1","7"],"(9 − k)/3 = 2, so k = 3."],
 ["ABCD has A(0; 0), B(4; 0), C(5; 3), D(1; 3). What type of quadrilateral is it?","parallelogram",["rectangle","square","kite"],"AB ∥ DC and AD ∥ BC, but the angles aren't 90°."]]);

topic10("g10-math-finance","math",3,"Finance","Finance and growth",
`<h2>Simple and compound interest</h2>
<ul><li><b>Simple</b>: interest only on the original amount. A = P(1 + in)</li>
<li><b>Compound</b>: interest on interest. A = P(1 + i)ⁿ</li></ul>
<p>P = principal, A = final amount, i = interest rate as a decimal (12% = 0,12), n = number of years.</p>
<div class="ex"><b>Example</b>R5 000 at 8% simple for 3 years: A = 5 000(1 + 0,08 × 3) = <b>R6 200</b>.</div>
<div class="ex"><b>Example</b>R5 000 at 8% compound for 3 years: A = 5 000(1,08)³ = <b>R6 298,56</b>.</div>
<h2>Hire purchase</h2>
<p>You pay a deposit and the rest in monthly instalments, with <b>simple interest</b> on the loan.</p>
<div class="ex"><b>Example</b>TV R6 000, 10% deposit, 15% p.a. simple interest over 2 years. Loan R5 400. A = 5 400(1 + 0,15 × 2) = R7 020. Monthly = R7 020 ÷ 24 = <b>R292,50</b>.</div>
<h2>Inflation and population growth</h2>
<p>Use the compound formula. Bread costs R20; with 6% inflation, in 2 years: 20(1,06)² = R22,47.</p>
<h2>Exchange rates</h2>
<p>If $1 = R18,50, then $200 = R3 700, and R1 000 = $54,05.</p>`,
[["Write 7,5% as a decimal.","0,075",["0,75","7,5","0,0075"],"Divide by 100.","Move the comma two places left."],
 ["Which formula is for compound interest?","A = P(1 + i)ⁿ",["A = P(1 + in)","A = P + i","A = Pin"],"Interest on interest.","The exponent shows the repeated growth."],
 ["If $1 = R18, how many rand is $50?","R900",["R68","R2,78","R180"],"50 × 18.","Multiply by the rate."]],
[["R2 000 is invested at 10% simple interest for 3 years. What is the final amount?","R2 600",["R2 662","R2 300","R600"],"2 000(1 + 0,3)."],
 ["R2 000 is invested at 10% compound interest for 3 years. What is the final amount?","R2 662",["R2 600","R2 300","R2 331"],"2 000 × 1,1³."],
 ["How much interest is earned on R4 000 at 5% simple interest for 2 years?","R400",["R410","R4 400","R200"],"4 000 × 0,05 × 2."],
 ["Which earns more over 5 years at the same rate?","compound interest",["simple interest","they earn the same","it depends on the bank's name"],"Compound earns interest on interest."],
 ["A car costs R100 000 and inflation is 5% per year. What will a similar car cost in 2 years?","R110 250",["R110 000","R105 000","R102 500"],"100 000 × 1,05²."],
 ["Hire purchase uses …","simple interest on the loan amount",["compound interest monthly","no interest","only a deposit"],"Hire purchase interest is simple."],
 ["A R3 000 fridge needs a 10% deposit. What is the loan amount?","R2 700",["R300","R3 300","R2 970"],"3 000 − 300."],
 ["If €1 = R20, how many euros is R500?","€25",["€10 000","€50","€20"],"500 ÷ 20."],
 ["What simple interest rate turns R1 000 into R1 300 in 3 years?","10%",["30%","3%","13%"],"300 = 1 000 × i × 3."],
 ["A town of 20 000 people grows by 2% per year (compound). About how many people after 3 years?","21 224",["21 200","26 000","20 600"],"20 000 × 1,02³ ≈ 21 224."]],
[["A phone costs R4 800 on hire purchase: no deposit, 12% p.a. simple interest over 2 years. What is the monthly instalment?","R248",["R200","R224","R5 952"],"A = 4 800 × 1,24 = 5 952; ÷ 24 = R248."],
 ["Thandi needs R10 000 in 3 years. How much must she invest now at 8% compound interest?","about R7 938",["R7 600","about R8 065","R9 200"],"P = 10 000 ÷ 1,08³."]]);

topic10("g10-math-stats","math",3,"Statistics","Statistics",
`<h2>Measures of central tendency</h2>
<ul><li><b>Mean</b>: total ÷ number of values.</li><li><b>Median</b>: the middle value when the data is in order.</li><li><b>Mode</b>: the most common value.</li></ul>
<div class="ex"><b>Example</b>3; 5; 5; 8; 9: mean = 30 ÷ 5 = 6; median = 5; mode = 5.</div>
<h2>Measures of dispersion (spread)</h2>
<ul><li><b>Range</b> = maximum − minimum.</li>
<li><b>Quartiles</b>: Q1 (25%), Q2 = median (50%), Q3 (75%).</li>
<li><b>Interquartile range</b> IQR = Q3 − Q1. <b>Semi-IQR</b> = ½(Q3 − Q1).</li>
<li><b>Five-number summary</b>: minimum, Q1, median, Q3, maximum. It is drawn as a <b>box-and-whisker plot</b>.</li></ul>
<div class="ex"><b>Example</b>2; 4; 5; 7; 8; 9; 12: median 7, Q1 = 4, Q3 = 9, IQR = 5.</div>
<h2>Grouped data</h2>
<p>Estimate the mean with midpoints: multiply each class midpoint by its frequency, add them, and divide by the total frequency. The <b>modal class</b> has the highest frequency.</p>
<div class="key">An outlier (a very big or very small value) changes the mean much more than the median.</div>`,
[["What is the mode of 2; 3; 3; 5; 7?","3",["2","4","5"],"3 appears most.","Which value appears most?"],
 ["What is the range of 4; 9; 12; 1; 7?","11",["12","8","7"],"12 − 1.","Biggest minus smallest."],
 ["What is the median of 1; 4; 6; 8; 10?","6",["5,8","4","8"],"It is the middle value.","Put them in order first."]],
[["What is the mean of 4; 6; 8; 10?","7",["28","6","8"],"28 ÷ 4."],
 ["What is the median of 3; 9; 5; 1?","4",["5","9","4,5"],"Ordered: 1; 3; 5; 9. Mean of 3 and 5."],
 ["IQR stands for …","interquartile range",["inner quarter ratio","interval quick range","integer quartile ratio"],"Q3 − Q1."],
 ["Q1 = 12 and Q3 = 20. What is the IQR?","8",["32","4","16"],"20 − 12."],
 ["Which measure is most affected by an outlier?","the mean",["the median","the mode","the IQR"],"Every value is in the total."],
 ["The five-number summary includes …","minimum, Q1, median, Q3, maximum",["mean, mode, median, range, IQR","Q1, Q2, Q3, Q4, Q5","the five biggest values"],"It is drawn as a box-and-whisker plot."],
 ["Class 10 ≤ x < 20 has frequency 6. What is its midpoint?","15",["10","20","6"],"(10 + 20) ÷ 2."],
 ["Marks 60; 70; 80 have frequencies 2; 5; 3. What is the mean?","71",["70","210","73"],"(120 + 350 + 240) ÷ 10."],
 ["The modal class is the class with …","the highest frequency",["the biggest values","the middle position","the smallest range"],"Mode means most common."],
 ["Find Q1 of 2; 4; 6; 8; 10; 12; 14.","4",["6","3","2"],"Median 8; lower half 2; 4; 6 has median 4."]],
[["The mean of 5 numbers is 8. Four of them are 6; 7; 9; 10. What is the fifth?","8",["7","40","32"],"Total 40 − 32 = 8."],
 ["A box-and-whisker plot has a long right whisker. The data is …","skewed to the right (positively skewed)",["skewed to the left","symmetrical","impossible to describe"],"The tail is on the right."]]);

/* ---------- Term 4 ---------- */
topic10("g10-math-probability","math",4,"Probability","Probability",
`<h2>Basics</h2>
<p>P(event) = number of favourable outcomes ÷ total number of outcomes. 0 ≤ P ≤ 1.</p>
<div class="ex"><b>Example</b>A die is rolled: P(even) = 3/6 = ½.</div>
<ul><li><b>Sample space</b> S: all possible outcomes. n(S) = the number of outcomes.</li>
<li><b>Relative frequency</b> = number of times it happened ÷ number of trials. With many trials it gets close to the theoretical probability.</li></ul>
<h2>Venn diagrams and the addition rule</h2>
<p>P(A or B) = P(A) + P(B) − P(A and B).</p>
<ul><li><b>Mutually exclusive</b> events can't happen together: P(A and B) = 0, so P(A or B) = P(A) + P(B).</li>
<li><b>Complementary</b> events: P(not A) = 1 − P(A).</li>
<li><b>Exhaustive</b> events together cover the whole sample space.</li></ul>
<div class="ex"><b>Example</b>In a class of 30, 18 play soccer, 12 play netball and 5 play both. P(soccer or netball) = (18 + 12 − 5)/30 = 25/30 = 5/6. Neither: 5 learners.</div>`,
[["A coin is tossed. What is P(heads)?","½",["1","0","¼"],"1 of 2 outcomes.","How many sides are there?"],
 ["If P(A) = 0,3, what is P(not A)?","0,7",["0,3","1,3","0"],"1 − 0,3.","The complement adds up to 1."],
 ["A die is rolled. What is P(a number less than 3)?","⅓",["½","⅙","⅔"],"1 or 2: 2 out of 6.","Count the outcomes."]],
[["Mutually exclusive events …","cannot happen at the same time",["always happen together","have a probability of 1","are complementary"],"P(A and B) = 0."],
 ["P(A) = 0,4, P(B) = 0,3 and A and B are mutually exclusive. What is P(A or B)?","0,7",["0,12","0,1","1"],"0,4 + 0,3."],
 ["P(A) = 0,5, P(B) = 0,4 and P(A and B) = 0,2. What is P(A or B)?","0,7",["0,9","0,2","0,5"],"0,5 + 0,4 − 0,2."],
 ["A bag has 3 red, 5 blue and 2 green balls. What is P(blue)?","½",["⅕","3/10","5/7"],"5 out of 10."],
 ["What is the probability of an impossible event?","0",["1","½","−1"],"It never happens."],
 ["A coin lands heads 46 times in 100 tosses. What is the relative frequency of heads?","0,46",["0,5","46","0,54"],"46 ÷ 100."],
 ["Two coins are tossed. What is n(S)?","4",["2","3","6"],"HH, HT, TH, TT."],
 ["Two dice are rolled. What is P(a total of 12)?","1/36",["1/12","1/6","2/36"],"Only 6 and 6."],
 ["In a class of 25, 15 like rugby, 12 like cricket and 4 like both. How many like neither?","2",["4","0","6"],"15 + 12 − 4 = 23 like at least one."],
 ["Events A and B are complementary. P(A) = 0,65. What is P(B)?","0,35",["0,65","1,65","0,3"],"They add to 1."]],
[["P(A) = 0,6, P(B) = 0,5 and P(A or B) = 0,8. What is P(A and B)?","0,3",["0,1","1,1","0,2"],"0,8 = 0,6 + 0,5 − P(A and B)."],
 ["A card is drawn from the digits 1 to 20. What is P(a multiple of 3 or a multiple of 5)?","9/20",["10/20","8/20","11/20"],"6 multiples of 3, 4 of 5, 1 of both (15): 6 + 4 − 1 = 9."]]);

topic10("g10-math-measurement","math",4,"Measurement","Measurement: surface area and volume",
`<h2>Formulas</h2>
<div class="tbl"><table><tr><th>Solid</th><th>Surface area</th><th>Volume</th></tr>
<tr><td>Rectangular prism</td><td>2(lb + lh + bh)</td><td>l × b × h</td></tr>
<tr><td>Cube</td><td>6s²</td><td>s³</td></tr>
<tr><td>Cylinder</td><td>2πr² + 2πrh</td><td>πr²h</td></tr>
<tr><td>Cone</td><td>πr² + πr·s (s = slant height)</td><td>⅓πr²h</td></tr>
<tr><td>Sphere</td><td>4πr²</td><td>4/3 πr³</td></tr>
<tr><td>Pyramid</td><td>base + triangles</td><td>⅓ × base area × h</td></tr></table></div>
<div class="ex"><b>Example</b>Cylinder r = 3 cm, h = 10 cm: V = π(9)(10) = 90π ≈ <b>282,7 cm³</b>.</div>
<h2>The effect of multiplying dimensions</h2>
<ul><li>Multiply every length by k: surface area × k², volume × k³.</li>
<li>Double the radius of a sphere: volume × 8.</li></ul>
<div class="key">A cone or pyramid is ⅓ of the prism or cylinder with the same base and height.</div>`,
[["What is the volume of a cube with sides of 4 cm?","64 cm³",["16 cm³","96 cm³","48 cm³"],"4³.","s³."],
 ["Which formula gives the volume of a cylinder?","πr²h",["2πrh","⅓πr²h","4πr²"],"Base area × height.","Area of the circle times height."],
 ["All lengths of a box are doubled. Its volume is multiplied by …","8",["2","4","6"],"2³.","Volume has three dimensions."]],
[["What is the volume of a box 5 cm × 4 cm × 3 cm?","60 cm³",["47 cm³","94 cm³","12 cm³"],"5 × 4 × 3."],
 ["What is the surface area of a box 5 cm × 4 cm × 3 cm?","94 cm²",["60 cm²","47 cm²","120 cm²"],"2(20 + 15 + 12)."],
 ["What is the surface area of a cube with sides of 3 cm?","54 cm²",["27 cm²","36 cm²","18 cm²"],"6 × 9."],
 ["A cylinder has r = 2 cm and h = 5 cm. What is its volume (in terms of π)?","20π cm³",["10π cm³","40π cm³","4π cm³"],"π × 4 × 5."],
 ["A cone has r = 3 cm and h = 4 cm. What is its volume (in terms of π)?","12π cm³",["36π cm³","4π cm³","15π cm³"],"⅓ × π × 9 × 4."],
 ["What is the surface area of a sphere with r = 5 cm (in terms of π)?","100π cm²",["25π cm²","500π/3 cm²","20π cm²"],"4π × 25."],
 ["What is the volume of a sphere with r = 3 cm (in terms of π)?","36π cm³",["12π cm³","27π cm³","108π cm³"],"4/3 × π × 27."],
 ["A square-based pyramid has base 6 cm × 6 cm and height 10 cm. What is its volume?","120 cm³",["360 cm³","60 cm³","180 cm³"],"⅓ × 36 × 10."],
 ["All lengths of a solid are tripled. Its surface area is multiplied by …","9",["3","27","6"],"3²."],
 ["A cone has r = 6 and h = 8. What is its slant height?","10",["14","√28","7"],"√(36 + 64)."]],
[["A cylinder and a cone have the same base and height. The cylinder's volume is 90 cm³. What is the cone's volume?","30 cm³",["90 cm³","45 cm³","270 cm³"],"A cone is ⅓ of the cylinder."],
 ["A sphere's radius is halved. Its volume is multiplied by …","⅛",["½","¼","2"],"(½)³."]]);
