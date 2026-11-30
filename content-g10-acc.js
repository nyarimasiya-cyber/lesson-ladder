/* Grade 10 Accounting, Terms 1–4 (CAPS). */
/* Term 1 */
topic10("g10-acc-concepts","acc",1,"Financial accounting","Accounting concepts and the accounting equation",
`<h2>Key concepts</h2>
<ul><li><b>Assets</b>: what the business owns (equipment, vehicles, trading stock, debtors, bank). <b>Liabilities</b>: what it owes (loans, creditors, bank overdraft).</li>
<li><b>Owner's equity</b>: the owner's interest = capital + net profit − drawings.</li>
<li><b>Income</b> (sales, rent income, interest income) increases equity. <b>Expenses</b> (wages, water and electricity, telephone) decrease equity.</li>
<li><b>Drawings</b>: what the owner takes for personal use; decreases equity.</li></ul>
<h2>GAAP principles</h2>
<ul><li><b>Business entity</b>: the business is separate from the owner. <b>Historical cost</b>: record assets at what they cost. <b>Prudence</b>: don't overstate income or assets. <b>Matching</b>: match income and expenses to the same period. <b>Going concern</b>: the business will keep operating.</li></ul>
<h2>The accounting equation</h2>
<p><b>A = OE + L</b>. Every transaction has a double effect, and the equation always balances.</p>
<div class="ex"><b>Example</b>Owner deposits R50 000 capital: A (bank) +50 000; OE (capital) +50 000.</div>
<div class="ex"><b>Example</b>Buy equipment R8 000 by EFT: A (equipment) +8 000; A (bank) −8 000. No change to OE or L.</div>
<div class="ex"><b>Example</b>Pay wages R3 000: A (bank) −3 000; OE −3 000 (expense).</div>`,
[["What is the accounting equation?","A = OE + L",["A = OE − L","L = A + OE","OE = A + L"],"Assets equal owner's equity plus liabilities.","What the business owns = what it owes the owner + others."],
 ["Which is an asset?","vehicles",["a bank loan","creditors","capital"],"Owned by the business.","Something the business owns."],
 ["Drawings …","decrease owner's equity",["increase owner's equity","increase liabilities","are income"],"The owner takes value out.","The owner takes something."]],
[["Which is a liability?","a loan from a bank",["equipment","trading stock","debtors"],"Owed to outsiders."],
 ["Rent income …","increases owner's equity",["decreases owner's equity","increases liabilities","is an asset"],"Income increases equity."],
 ["Which GAAP principle says the business is separate from its owner?","business entity",["prudence","matching","historical cost"],"Separate entity."],
 ["Assets R120 000, liabilities R30 000. What is owner's equity?","R90 000",["R150 000","R30 000","R120 000"],"OE = A − L."],
 ["Paying the telephone account by EFT: effect on the equation?","A − ; OE −",["A + ; OE +","A − ; L −","no effect"],"Expense reduces equity and bank."],
 ["Buying equipment for cash: effect on total assets?","no change",["increase","decrease","assets and liabilities both increase"],"One asset up, one down."],
 ["Taking a loan of R40 000 from the bank: effect?","A + R40 000; L + R40 000",["A + ; OE +","L − ; A −","OE − ; L +"],"Bank up, loan up."],
 ["Which principle says assets are recorded at what they cost?","historical cost",["going concern","prudence","matching"],"Cost price."],
 ["Prudence means …","not overstating income or assets",["spending carefully","paying all debts at once","recording assets at market value"],"Be cautious."],
 ["Owner's equity = …","capital + net profit − drawings",["assets + liabilities","income − assets","capital − profit"],"The owner's interest."]],
[["Goods costing R600 are sold for cash for R1 000. What is the effect on assets?","+R400",["+R1 000","−R600","no effect"],"Bank +1 000, trading stock −600: net +400 (profit)."],
 ["The owner takes R500 of stock for personal use. Which accounts are affected?","Drawings and Trading stock",["Sales and Bank","Capital and Bank","Wages and Trading stock"],"Drawings at cost price."]]);

topic10("g10-acc-cashjournals","acc",1,"Financial accounting","Source documents and cash journals",
`<h2>Source documents</h2>
<div class="tbl"><table><tr><th>Document</th><th>Used for</th><th>Journal</th></tr>
<tr><td>Receipt (duplicate)</td><td>money received</td><td>CRJ</td></tr>
<tr><td>Cash register roll</td><td>cash sales</td><td>CRJ</td></tr>
<tr><td>Cheque counterfoil / EFT proof</td><td>payments</td><td>CPJ</td></tr>
<tr><td>Bank statement</td><td>bank charges, interest</td><td>CPJ / CRJ</td></tr>
<tr><td>Deposit slip</td><td>money deposited</td><td>CRJ</td></tr></table></div>
<h2>Cash Receipts Journal (CRJ)</h2>
<p>Columns: Doc no, Day, Details, Fol, Analysis of receipts, Bank, Sales, Cost of sales, Sundry accounts. The bank total is <b>debited</b> to the Bank account.</p>
<h2>Cash Payments Journal (CPJ)</h2>
<p>Columns: Doc no, Day, Name of payee, Fol, Bank, Trading stock, Wages, Stationery, Sundry accounts. The bank total is <b>credited</b> to the Bank account.</p>
<div class="ex"><b>Example</b>Cash sales R6 000 (cost price R4 000): CRJ: Bank 6 000, Sales 6 000, Cost of sales 4 000.</div>
<div class="key">Trading business: when goods are sold, record Sales at selling price AND Cost of sales at cost price.</div>`,
[["Money received is recorded in the …","Cash Receipts Journal (CRJ)",["Cash Payments Journal (CPJ)","Debtors Journal","Creditors Journal"],"Receipts.","Money in."],
 ["The source document for an EFT payment is …","the EFT proof of payment",["a duplicate receipt","a cash register roll","an invoice received"],"Proof of payment.","It shows money left the account."],
 ["Cash sales are recorded from the …","cash register roll",["cheque counterfoil","credit note","deposit slip only"],"Till slip.","The till records them."]],
[["The bank column total of the CRJ is posted to the …","debit side of the Bank account",["credit side of the Bank account","Sales account debit","Capital account debit"],"Money in."],
 ["The bank column total of the CPJ is posted to the …","credit side of the Bank account",["debit side of the Bank account","debit side of Sales","credit side of Capital"],"Money out."],
 ["Cash sales of R9 000 at a mark-up of 50% on cost. What is the cost of sales?","R6 000",["R4 500","R9 000","R3 000"],"9 000 ÷ 1,5."],
 ["Paying wages by EFT is recorded in the …","CPJ, Wages column",["CRJ, Sundry column","Debtors Journal","General Journal only"],"Money out."],
 ["The owner deposits additional capital. Journal and column?","CRJ, Sundry accounts (Capital)",["CPJ, Wages","CRJ, Sales","CPJ, Trading stock"],"No special column for capital."],
 ["Bank charges on the bank statement are recorded in the …","CPJ",["CRJ","Debtors Journal","Creditors Journal"],"An expense paid."],
 ["Interest on a current account (from the bank statement) is recorded in the …","CRJ",["CPJ","Creditors Journal","Debtors Journal"],"Income received."],
 ["Which column in the CPJ is used for buying trading stock?","Trading stock",["Sales","Cost of sales","Sundry accounts only"],"Stock purchases."],
 ["Which document proves money was paid into the bank?","a deposit slip",["an invoice","a credit note","a cash register roll"],"Deposit."],
 ["Why is cost of sales recorded with each sale?","to show the cost of the goods sold and calculate gross profit",["to record VAT","to show what the customer owes","it is not needed"],"Perpetual inventory."]],
[["Cash sales R12 000 with a mark-up of 60% on cost. What is the gross profit?","R4 500",["R7 200","R7 500","R4 800"],"Cost = 12 000 ÷ 1,6 = 7 500; profit 4 500."],
 ["Why should cash be deposited daily?","to reduce the risk of theft (internal control)",["to earn a discount","because the bank requires it by law","to increase sales"],"Safety of cash."]]);

topic10("g10-acc-ledger","acc",1,"Financial accounting","The General Ledger and trial balance",
`<h2>The General Ledger</h2>
<p>All accounts are kept in the General Ledger, divided into:</p>
<ul><li><b>Balance Sheet accounts</b>: assets, liabilities, owner's equity (capital, drawings).</li>
<li><b>Nominal accounts</b>: income and expenses.</li></ul>
<h2>Debit and credit rules</h2>
<div class="tbl"><table><tr><th>Account</th><th>Increase</th><th>Decrease</th></tr>
<tr><td>Assets</td><td>Debit</td><td>Credit</td></tr><tr><td>Liabilities</td><td>Credit</td><td>Debit</td></tr>
<tr><td>Owner's equity (capital)</td><td>Credit</td><td>Debit</td></tr><tr><td>Income</td><td>Credit</td><td>Debit</td></tr>
<tr><td>Expenses and drawings</td><td>Debit</td><td>Credit</td></tr></table></div>
<p>Posting: totals from the journals go to the ledger. Each entry shows the date, contra account (the other account), folio and amount.</p>
<h2>Balancing and the trial balance</h2>
<p>Balance each account (balance c/d and b/d). The <b>trial balance</b> lists all balances: debits must equal credits. If they don't, there's an error. Some errors (e.g. posting to the wrong account on the correct side) won't show.</p>`,
[["Assets increase on the …","debit side",["credit side","either side","total line"],"Assets: debit.","Debit = left side."],
 ["Income increases on the …","credit side",["debit side","either side","bank column"],"Income increases equity.","Same side as capital."],
 ["A trial balance checks that …","total debits equal total credits",["the business made a profit","the bank balance is correct","stock is counted"],"Arithmetic check.","Balance of both sides."]],
[["Expenses increase on the …","debit side",["credit side","folio","date column"],"They decrease equity."],
 ["Capital is a …","Balance Sheet account (owner's equity)",["nominal account","expense","asset"],"Owner's equity."],
 ["Which is a nominal account?","Rent income",["Equipment","Bank","Creditors control"],"Income and expense accounts."],
 ["A loan increases on the …","credit side",["debit side","either side","contra side"],"Liability."],
 ["Drawings appear in the trial balance on the …","debit side",["credit side","income side","not at all"],"They reduce equity."],
 ["In a ledger entry, the 'contra account' is …","the other account affected by the transaction",["the same account","the journal name","the date"],"Double entry."],
 ["The CPJ bank total of R30 000 is posted where?","Credit Bank R30 000",["Debit Bank R30 000","Credit Capital","Debit Sales"],"Money out."],
 ["Which error would NOT be shown by the trial balance?","Posting rent to Wages on the debit side",["Posting only the debit side","Adding a column wrongly","Posting different amounts on each side"],"Error of commission still balances."],
 ["'Balance b/d' means …","balance brought down",["balance before deposit","bad debt","bank balance doubled"],"Opening balance."],
 ["Which account normally has a credit balance?","Sales",["Wages","Equipment","Drawings"],"Income."]],
[["Bank: opening debit balance R5 000, CRJ total R20 000, CPJ total R18 000. What is the closing balance?","R7 000 debit",["R7 000 credit","R43 000 debit","R3 000 debit"],"5 000 + 20 000 − 18 000."],
 ["A trial balance has debits of R80 000 and credits of R78 000. What does this show?","There is an error of R2 000 somewhere.",["The business made a profit of R2 000.","The bank has R2 000.","Everything is correct."],"Totals must agree."]]);

/* Term 2 */
topic10("g10-acc-credit","acc",2,"Financial accounting","Debtors and Creditors Journals",
`<h2>Credit transactions</h2>
<ul><li><b>Debtors Journal (DJ)</b>: credit sales. Source document: duplicate invoice. Columns: Sales, Cost of sales.</li>
<li><b>Debtors Allowances Journal (DAJ)</b>: goods returned by debtors. Source document: duplicate credit note.</li>
<li><b>Creditors Journal (CJ)</b>: credit purchases. Source document: original invoice received.</li>
<li><b>Creditors Allowances Journal (CAJ)</b>: goods returned to creditors. Source document: duplicate debit note.</li></ul>
<h2>Posting</h2>
<p>DJ total: debit Debtors control, credit Sales; also debit Cost of sales, credit Trading stock. CJ total: debit Trading stock (or other), credit Creditors control.</p>
<h2>Debtors and creditors lists</h2>
<p>The Debtors Ledger has an account per customer. The total of the Debtors list must equal the balance of the Debtors control account.</p>
<p>Debtors' payments go in the CRJ (Debtors control column); payments to creditors in the CPJ (Creditors control column). Discounts received are income; discounts allowed are expenses.</p>
<div class="ex"><b>Example</b>Sold goods on credit to T. Moyo for R3 000 (cost R2 000): DJ: Sales 3 000, Cost of sales 2 000.</div>`,
[["Credit sales are recorded in the …","Debtors Journal",["Creditors Journal","CRJ","CPJ"],"Customers owe the business.","Debtors owe us."],
 ["The source document for credit purchases is …","the original invoice received",["a duplicate invoice","a receipt","a credit note issued"],"From the supplier.","We receive it."],
 ["Goods returned by a debtor are recorded in the …","Debtors Allowances Journal",["Creditors Allowances Journal","CRJ","Debtors Journal"],"Allowance to the customer.","Credit note issued."]],
[["Goods returned to a supplier are recorded in the …","Creditors Allowances Journal",["Debtors Allowances Journal","CPJ","Debtors Journal"],"Debit note issued."],
 ["The DJ sales total is posted to the …","debit of Debtors control and credit of Sales",["credit of Debtors control","debit of Sales","debit of Bank"],"Debtors increase, sales increase."],
 ["The CJ total for trading stock is posted to …","debit Trading stock, credit Creditors control",["debit Creditors control","credit Trading stock","debit Bank"],"Stock up, creditors up."],
 ["A debtor pays his account. Which journal?","CRJ",["CPJ","DJ","CJ"],"Money received."],
 ["Debtors control balance R18 000. The debtors list totals R17 500. This means …","there is an error to find",["everything is correct","profit is R500","stock is missing"],"They must agree."],
 ["Discount received from a creditor is …","income",["an expense","an asset","a liability"],"We pay less."],
 ["Discount allowed to a debtor is …","an expense",["income","an asset","capital"],"We receive less."],
 ["The source document for goods returned by a debtor is …","a duplicate credit note",["a debit note","a receipt","an invoice received"],"We issue the credit note."],
 ["Paying a creditor by EFT is recorded in the CPJ in the …","Creditors control column",["Sales column","Wages column","Debtors control column"],"Reduce what we owe."],
 ["Credit sales R5 000 at cost R3 500. DJ columns: …","Sales R5 000; Cost of sales R3 500",["Sales R3 500; Cost of sales R5 000","Bank R5 000","Sales R1 500"],"Selling and cost price."]],
[["Debtors control: opening R10 000, credit sales R25 000, returns R2 000, receipts R15 000. Closing balance?","R18 000",["R22 000","R52 000","R8 000"],"10 + 25 − 2 − 15."],
 ["Why do businesses keep a separate account for each debtor?","to know exactly how much each customer owes",["because VAT requires it","to calculate wages","to record capital"],"Control of credit."]]);

topic10("g10-acc-salaries","acc",2,"Financial accounting","Salaries and wages",
`<h2>Salaries vs wages</h2>
<p><b>Salaries</b>: a fixed monthly amount. <b>Wages</b>: paid per hour or day, usually weekly.</p>
<h2>Calculating pay</h2>
<ul><li><b>Gross pay</b> = basic pay + overtime + bonuses or commission.</li>
<li>Overtime is usually paid at 1,5 × the normal rate (time-and-a-half), or 2 × on Sundays and public holidays.</li>
<li><b>Deductions</b> (from the employee): PAYE (income tax), UIF (1% employee), pension fund, medical aid.</li>
<li><b>Net pay</b> = gross pay − deductions.</li>
<li><b>Employer contributions</b> (extra cost to the employer): UIF 1%, SDL (skills development levy), employer's share of pension and medical aid.</li></ul>
<div class="ex"><b>Example</b>40 hours at R60 = R2 400; 5 overtime hours at R90 = R450. Gross = R2 850. UIF 1% = R28,50.</div>
<p>Records: the Salaries Journal or Wages Journal, and the payroll. Bookkeeping: debit Salaries/Wages (gross); credit the creditors for deductions (SARS-PAYE, UIF, Pension fund) and Bank for net pay.</p>`,
[["Net pay = …","gross pay − deductions",["gross pay + deductions","basic pay + overtime","deductions − gross pay"],"Take-home pay.","What's left after deductions."],
 ["PAYE is …","income tax deducted from pay",["a pension fund","a bonus","medical aid"],"Pay As You Earn.","Tax."],
 ["Overtime at time-and-a-half for a normal rate of R40 per hour is …","R60 per hour",["R80 per hour","R40 per hour","R50 per hour"],"40 × 1,5.","Multiply by 1,5."]],
[["A salary is …","a fixed monthly amount",["paid per hour","paid only in cash","a tax"],"Monthly."],
 ["Gross pay includes …","basic pay, overtime and bonuses",["only deductions","PAYE","only net pay"],"Before deductions."],
 ["UIF contribution by the employee is …","1% of gross pay",["10% of gross pay","5% of net pay","nothing"],"Employer also pays 1%."],
 ["A worker earns R50 per hour for 40 hours and 4 hours overtime at time-and-a-half. Gross pay?","R2 300",["R2 200","R2 400","R2 000"],"2 000 + 4 × 75 = 2 300."],
 ["Which is an employer's contribution?","Skills Development Levy (SDL)",["PAYE","the employee's medical aid","net pay"],"Paid by the employer."],
 ["Gross salary R15 000, deductions R3 200. Net salary?","R11 800",["R18 200","R3 200","R15 000"],"15 000 − 3 200."],
 ["PAYE deducted is owed to …","SARS",["the employee","the bank","the pension fund"],"Paid over monthly."],
 ["Overtime on a Sunday is often paid at …","double time",["half time","normal time","no pay"],"2 × the normal rate."],
 ["Which is a deduction from the employee's pay?","pension fund contribution",["SDL","employer's UIF","overtime"],"Deducted from gross."],
 ["Wages are usually paid …","weekly",["yearly","once","never"],"Weekly or fortnightly."]],
[["Gross wage R4 000. UIF 1%, PAYE R300, pension 7,5%. What is the net wage?","R3 360",["R3 700","R3 960","R3 400"],"4 000 − 40 − 300 − 300 = 3 360."],
 ["What is the total cost to the employer for an employee earning R10 000 gross, with employer UIF 1% and SDL 1%?","R10 200",["R10 000","R9 800","R12 000"],"10 000 + 100 + 100."]]);

topic10("g10-acc-vat","acc",2,"Financial accounting","Value-Added Tax (VAT)",
`<h2>How VAT works</h2>
<ul><li>VAT is an indirect tax on goods and services, at <b>15%</b> in South Africa.</li>
<li>Registered vendors charge <b>output VAT</b> on sales and pay <b>input VAT</b> on purchases.</li>
<li>VAT payable to SARS = output VAT − input VAT. If input is more, SARS refunds the difference.</li>
<li>A business must register if its taxable turnover is more than R1 million in 12 months.</li></ul>
<h2>Calculations</h2>
<ul><li>Add VAT: excl × 1,15. Example: R200 excl → R230 incl.</li>
<li>VAT included in a price: incl × 15/115. Example: R230 incl → VAT R30.</li>
<li>Price excluding VAT: incl ÷ 1,15.</li></ul>
<h2>Zero-rated and exempt</h2>
<p><b>Zero-rated</b> (0% VAT): basic foods like brown bread, maize meal, milk, eggs, fresh fruit and vegetables. <b>Exempt</b>: e.g. public transport, residential rent, some financial services.</p>`,
[["What is the VAT rate in South Africa?","15%",["14%","10%","20%"],"Since 2018.","Fifteen."],
 ["An item costs R100 excluding VAT. What is the price including VAT?","R115",["R100","R85","R150"],"100 × 1,15.","Add 15%."],
 ["VAT charged on sales is called …","output VAT",["input VAT","exempt VAT","zero VAT"],"Goes out to customers.","Output = sales."]],
[["VAT paid on purchases is …","input VAT",["output VAT","zero-rated VAT","exempt"],"Comes in with purchases."],
 ["How much VAT is included in a price of R575?","R75",["R86,25","R50","R500"],"575 × 15/115."],
 ["What is the price excluding VAT of an item costing R1 150 including VAT?","R1 000",["R977,50","R1 322,50","R150"],"1 150 ÷ 1,15."],
 ["Output VAT R12 000, input VAT R8 000. The business …","pays R4 000 to SARS",["receives R4 000 from SARS","pays R20 000","pays nothing"],"12 000 − 8 000."],
 ["Output VAT R5 000, input VAT R7 000. The business …","claims a refund of R2 000",["pays R2 000","pays R12 000","pays R5 000"],"Input exceeds output."],
 ["Which is zero-rated?","brown bread",["cooldrinks","furniture","petrol"],"Basic food."],
 ["A business must register for VAT when its turnover exceeds …","R1 million in 12 months",["R100 000","R10 million","R50 000"],"Compulsory registration."],
 ["VAT is an example of …","an indirect tax",["income tax","a wage","capital"],"Charged on goods and services."],
 ["Who collects VAT for the government?","registered vendors (businesses)",["the Reserve Bank","customers","banks"],"They pay it over to SARS."],
 ["Zero-rated means …","VAT is charged at 0%",["no VAT registration","VAT is 15%","the item is free"],"Vendor can still claim input VAT."]],
[["A shop sells goods for R2 300 including VAT. The cost price was R1 200 excluding VAT. What is the profit excluding VAT?","R800",["R1 100","R1 000","R920"],"2 300 ÷ 1,15 = 2 000; 2 000 − 1 200."],
 ["Why can a zero-rated vendor still claim input VAT?","Zero-rated supplies are taxable at 0%, so the vendor is still registered.",["They don't pay VAT on anything.","Because SARS forgets.","Exempt vendors can claim too."],"Exempt suppliers cannot claim input VAT."]]);

/* Term 3 */
topic10("g10-acc-adjustments","acc",3,"Financial accounting","Year-end adjustments",
`<h2>Why adjust?</h2>
<p>The <b>matching principle</b>: income and expenses must belong to the financial year they relate to, not when cash changes hands.</p>
<h2>Common adjustments</h2>
<div class="tbl"><table><tr><th>Adjustment</th><th>Meaning</th><th>Effect</th></tr>
<tr><td>Accrued expense (expense payable)</td><td>expense used but not yet paid</td><td>add to expense; current liability</td></tr>
<tr><td>Prepaid expense</td><td>paid in advance for next year</td><td>subtract from expense; current asset</td></tr>
<tr><td>Accrued income (income receivable)</td><td>earned but not yet received</td><td>add to income; current asset</td></tr>
<tr><td>Income received in advance</td><td>received for next year</td><td>subtract from income; current liability</td></tr>
<tr><td>Consumable stores on hand</td><td>stationery or packing material not used</td><td>subtract from expense; current asset</td></tr>
<tr><td>Trading stock deficit/surplus</td><td>stock count differs from records</td><td>deficit is an expense</td></tr></table></div>
<div class="ex"><b>Example</b>Rent expense R33 000 paid for 11 months; December still owed. Monthly rent R3 000 → Rent expense R36 000; Expense payable R3 000.</div>
<div class="ex"><b>Example</b>Insurance of R7 200 was paid on 1 October for 12 months. The year ends on 28 February, so 5 months (R3 000) are this year's expense and 7 months (<b>R4 200</b>) are prepaid.</div>`,
[["An expense used this year but not yet paid is …","an accrued expense (expense payable)",["a prepaid expense","income received in advance","accrued income"],"Owed at year-end.","We still owe it."],
 ["A prepaid expense is shown as a …","current asset",["current liability","non-current liability","income"],"Paid in advance.","Future benefit."],
 ["Which principle requires year-end adjustments?","matching",["historical cost","business entity","going concern"],"Match to the period.","Same period."]],
[["Income received in advance is a …","current liability",["current asset","expense","fixed asset"],"We owe the service."],
 ["Income earned but not received is …","accrued income (receivable), a current asset",["a liability","an expense","capital"],"Owed to us."],
 ["Rent income received R26 000 includes R2 000 for next year. What is rent income for this year?","R24 000",["R28 000","R26 000","R2 000"],"Subtract the advance."],
 ["Wages R48 000 paid; R4 000 still owed at year-end. What is the wages expense?","R52 000",["R44 000","R48 000","R4 000"],"Add the accrued expense."],
 ["Stationery bought R5 000; R800 on hand at year-end. Stationery expense?","R4 200",["R5 800","R5 000","R800"],"Subtract stores on hand."],
 ["Insurance R9 000 includes R1 500 prepaid. Insurance expense?","R7 500",["R10 500","R9 000","R1 500"],"Subtract the prepayment."],
 ["A trading stock deficit is …","an expense (loss)",["income","a liability","capital"],"Stock missing."],
 ["Interest on a fixed deposit earned but not received is …","accrued income",["income received in advance","an expense","drawings"],"Receivable."],
 ["Expenses payable appear on the Balance Sheet under …","current liabilities",["current assets","non-current assets","owner's equity"],"Owed within a year."],
 ["Consumable stores on hand are …","a current asset",["an expense","a liability","income"],"Still usable."]],
[["Telephone R9 400 paid for 11 months; December's account R900 not yet paid. Telephone expense?","R10 300",["R9 400","R8 500","R10 200"],"9 400 + 900."],
 ["Rent income R39 000 received for 13 months at R3 000 per month. What is rent income for the year, and what is the adjustment?","R36 000; R3 000 income received in advance",["R39 000; no adjustment","R42 000; R3 000 accrued income","R36 000; R3 000 expense payable"],"One month is for next year."]]);

topic10("g10-acc-statements","acc",3,"Financial accounting","Financial statements of a sole trader",
`<h2>Income Statement</h2>
<p>Shows performance over a period:</p>
<ul><li>Sales − Cost of sales = <b>Gross profit</b>.</li><li>+ Other operating income (rent income, discount received).</li>
<li>= Gross operating income − Operating expenses = <b>Operating profit</b>.</li><li>+ Interest income − Interest expense = <b>Net profit</b>.</li></ul>
<h2>Balance Sheet (Statement of Financial Position)</h2>
<p>Shows the position on one date:</p>
<ul><li><b>Assets</b>: non-current assets (fixed assets, fixed deposits) + current assets (inventories, trade and other receivables, cash and cash equivalents).</li>
<li><b>Equity and liabilities</b>: owner's equity + non-current liabilities (long-term loan) + current liabilities (trade and other payables, bank overdraft).</li></ul>
<p>Owner's equity: capital at the start + net profit − drawings.</p>
<div class="ex"><b>Example</b>Sales R200 000, cost of sales R120 000 → gross profit R80 000. Other income R5 000, expenses R45 000 → net profit R40 000.</div>`,
[["Gross profit = …","sales − cost of sales",["sales − all expenses","income − assets","net profit − expenses"],"Profit on trading.","Before other expenses."],
 ["The Income Statement shows …","income, expenses and profit for a period",["assets and liabilities on one date","only the bank balance","only debtors"],"Performance.","Profit or loss."],
 ["Trading stock appears on the Balance Sheet as …","inventories (current asset)",["a non-current asset","a liability","an expense"],"Stock.","Current asset."]],
[["The Balance Sheet shows …","assets, owner's equity and liabilities on a certain date",["income over a year","only expenses","sales only"],"Financial position."],
 ["Sales R150 000; cost of sales R90 000. Gross profit?","R60 000",["R240 000","R90 000","R150 000"],"150 − 90."],
 ["Gross profit R60 000; other income R4 000; operating expenses R35 000. Operating profit?","R29 000",["R31 000","R99 000","R21 000"],"60 + 4 − 35."],
 ["Which is a non-current asset?","vehicles",["trading stock","debtors","cash"],"Long-term use."],
 ["A bank overdraft is a …","current liability",["current asset","non-current liability","expense"],"Owed to the bank."],
 ["A loan repayable over 5 years is a …","non-current liability",["current liability","current asset","capital"],"Long term."],
 ["Capital R100 000, net profit R40 000, drawings R25 000. Closing capital?","R115 000",["R165 000","R85 000","R140 000"],"100 + 40 − 25."],
 ["Debtors appear on the Balance Sheet under …","trade and other receivables",["trade and other payables","inventories","non-current assets"],"Owed to us."],
 ["Creditors appear under …","trade and other payables",["trade and other receivables","owner's equity","cash"],"We owe them."],
 ["Interest on a loan is shown in the Income Statement as …","interest expense",["interest income","gross profit","capital"],"Cost of borrowing."]],
[["Total assets R300 000; total liabilities R80 000. What is owner's equity?","R220 000",["R380 000","R80 000","R300 000"],"A − L."],
 ["Why is net profit added to capital in the owner's equity note?","Profit belongs to the owner and increases their interest in the business.",["It is a liability.","It reduces equity.","It is an asset."],"Equity grows."]]);

/* Term 4 */
topic10("g10-acc-analysis","acc",4,"Financial accounting","Analysis and interpretation",
`<h2>Why analyse?</h2>
<p>Owners, banks and investors use financial statements to judge <b>profitability</b>, <b>liquidity</b> and <b>solvency</b>.</p>
<h2>Key ratios</h2>
<ul><li><b>Gross profit on sales</b> = gross profit ÷ sales × 100.</li>
<li><b>Gross profit on cost of sales (mark-up)</b> = gross profit ÷ cost of sales × 100.</li>
<li><b>Net profit on sales</b> = net profit ÷ sales × 100.</li>
<li><b>Operating expenses on sales</b> = operating expenses ÷ sales × 100.</li>
<li><b>Current ratio</b> = current assets : current liabilities (2 : 1 is often seen as healthy).</li>
<li><b>Acid-test ratio</b> = (current assets − inventories) : current liabilities.</li>
<li><b>Solvency ratio</b> = total assets : total liabilities (above 1 : 1 means solvent).</li></ul>
<div class="ex"><b>Example</b>Sales R100 000, cost of sales R60 000: GP = R40 000. GP on sales = 40%; mark-up on cost = 66,7%.</div>
<p><b>Liquidity</b>: can the business pay its short-term debts? <b>Solvency</b>: are total assets more than total liabilities?</p>`,
[["Gross profit R30 000 on sales of R100 000. What is the gross profit on sales?","30%",["70%","42,9%","3%"],"30 ÷ 100 × 100.","Divide by sales."],
 ["Liquidity means …","the ability to pay short-term debts",["total profit","the owner's capital","long-term solvency only"],"Short-term.","Can it pay its current debts?"],
 ["The current ratio compares …","current assets to current liabilities",["sales to profit","assets to capital","stock to sales"],"Liquidity measure.","Current vs current."]],
[["Current assets R60 000, current liabilities R30 000. Current ratio?","2 : 1",["1 : 2","30 : 1","3 : 1"],"60 : 30."],
 ["Cost of sales R80 000, gross profit R40 000. Mark-up on cost?","50%",["33,3%","40%","200%"],"40 ÷ 80 × 100."],
 ["Total assets R500 000, total liabilities R200 000. Solvency ratio?","2,5 : 1",["0,4 : 1","2 : 1","300 000"],"500 : 200."],
 ["The acid-test ratio leaves out …","inventories (trading stock)",["cash","debtors","creditors"],"Stock is hardest to turn into cash."],
 ["A business is solvent when …","total assets exceed total liabilities",["it has cash","sales are high","it has no debtors"],"Assets > liabilities."],
 ["Net profit R15 000 on sales R150 000. Net profit on sales?","10%",["15%","1%","90%"],"15 ÷ 150 × 100."],
 ["Operating expenses on sales increased from 20% to 30%. This shows …","expenses are rising faster than sales (less control)",["better control of expenses","higher gross profit","more stock"],"Expenses up relative to sales."],
 ["Current assets R40 000 (inventories R25 000), current liabilities R20 000. Acid-test ratio?","0,75 : 1",["2 : 1","1,25 : 1","0,5 : 1"],"(40 − 25) : 20."],
 ["Who would be most interested in solvency?","a bank considering a loan",["a customer buying bread","a cleaner","a competitor's staff"],"Can debts be repaid?"],
 ["A very high current ratio (e.g. 6 : 1) may mean …","too much money is tied up in current assets",["the business can't pay debts","excellent profit","no stock"],"Idle resources."]],
[["Sales R240 000, mark-up 60% on cost. What is the gross profit?","R90 000",["R144 000","R96 000","R150 000"],"Cost = 240 000 ÷ 1,6 = 150 000; GP = 90 000."],
 ["Gross profit on sales dropped from 40% to 30%, but sales increased. A likely reason is …","the business reduced its selling prices or mark-up",["fewer expenses","more capital","higher drawings"],"Lower margin."]]);

topic10("g10-acc-control","acc",4,"Managerial accounting and ethics","Internal control and ethics",
`<h2>Internal control</h2>
<p>Systems that protect assets and make records reliable:</p>
<ul><li><b>Division of duties</b>: different people handle cash, record it and check it.</li>
<li>Deposit cash daily; use pre-numbered documents; regular stock counts; passwords on systems.</li>
<li><b>Bank reconciliation</b>: compare the business's records with the bank statement every month.</li>
<li>Monitor debtors (age analysis) and pay creditors on time to get discounts.</li></ul>
<h2>Ethics</h2>
<ul><li>Honesty, integrity, transparency, accountability.</li>
<li>Unethical practices: fraud, theft of stock, bribery, "cooking the books", tax evasion, using company assets for personal use.</li>
<li>Professional bodies (e.g. SAICA, SAIPA) have codes of conduct. Auditors check that financial statements are fair.</li></ul>
<div class="key">Tax avoidance (legally reducing tax) is legal; tax evasion (hiding income) is illegal.</div>`,
[["Division of duties means …","different people do different parts of a task",["one person does everything","the owner does no work","duties are shared equally by all"],"Prevents fraud.","No one person controls everything."],
 ["Why should cash and cheques be kept in a locked safe until they are banked?","to protect them from theft",["to pay less tax","to increase sales","because it is a GAAP rule"],"Safety of assets.","What could happen to cash left lying around?"],
 ["Tax evasion is …","illegal",["legal","encouraged","the same as tax avoidance"],"Hiding income.","Evasion = evading the law."]],
[["A bank reconciliation compares …","the business's bank records with the bank statement",["sales and purchases","debtors and creditors","income and expenses"],"Find differences."],
 ["Pre-numbered documents help to …","detect missing documents",["increase sales","pay wages","calculate VAT"],"Gaps show up."],
 ["Which is unethical?","recording personal expenses as business expenses",["paying suppliers on time","issuing receipts","doing stock counts"],"Misuse of funds."],
 ["Who checks that financial statements are fair?","auditors",["debtors","customers","cashiers"],"Independent check."],
 ["Regular stock counts help to …","find stock losses or theft",["increase prices","reduce VAT","pay wages"],"Compare to records."],
 ["Legally reducing tax is called …","tax avoidance",["tax evasion","fraud","bribery"],"Within the law."],
 ["Integrity means …","being honest and having strong moral principles",["earning a big profit","being fast","keeping secrets from auditors"],"Core value."],
 ["A debtors age analysis shows …","how long debtors have owed money",["how old the debtors are","the age of the business","stock age"],"Credit control."],
 ["Which professional body is for chartered accountants in SA?","SAICA",["SARS","SABS","SAPS"],"South African Institute of Chartered Accountants."],
 ["'Cooking the books' means …","falsifying financial records",["recording cash sales","preparing a budget","paying bills"],"Fraud."]],
[["A cashier both receives cash and records it in the CRJ. What is the risk?","She could steal cash and hide it in the records.",["None.","She will work too slowly.","The bank will close the account."],"No division of duties."],
 ["Why might a business offer a discount for early payment?","to encourage debtors to pay sooner and improve cash flow",["to increase VAT","to reduce stock","because it is required"],"Liquidity."]]);
