"""What the guide on each project page says. Run .github/learn.py after a change.

Every number here was read off the page it describes. If an app's data changes, check them again.
Beginner: problem, words, steps, take. Intermediate: question, steps, read, yes, no. Advanced: how, limits, again.
"""
C = {}

C["gym-staffing.html"] = dict(
 aim="See how a shared line forms, and how many staff it takes to keep every wait short.",
 b=dict(problem="Four jobs at this gym all need the front desk. Each one is quick. When they pile up together, one person can’t keep up and the line never clears.",
  words=[("Average wait","how long a typical person stands in line before anyone helps them."),("Capacity","how much work your staff can finish in a day."),("Simulation","a pretend day the page plays out with made-up arrivals.")],
  steps=["Look at the front desk. With one person, the average wait is 161 minutes.","Press <b>Add a second person</b>. The wait drops to 6.4 minutes.","Now look at the manager. That wait went up, from 12.0 to 20.7 minutes, because work reaches the manager faster."],
  take="Fixing the slowest step moves the problem to the next one, so check the whole line after every change."),
 i=dict(question="What’s the smallest crew that keeps every wait under 5 minutes, and does it hold up on a busier day?",
  steps=["Add staff one at a time until all three waits are under 5 minutes.","Then raise <b>Class bookings an hour</b> and watch which wait breaks first."],
  read="Seven people is the fewest that works: three at the desk, two managers and two trainers. Read the average with the “9 in 10 finish within” bars, because an average can look fine while some people wait far longer.",
  yes="In this model, the desk needs about 1.8 people just to keep up, so one can never be enough.",
  no="It can’t tell you how to staff a real gym. The service times are sample values that nobody measured."),
 a=dict(how="Each process is a set of steps with a shortest, usual and longest time. Arrivals are random, and all four processes share one pool of staff, first come, first served. The page simulates 60 days every time you move a slider. A Python copy of the model is tested against the page for the same answers.",
  limits=["Every day starts empty, and anyone inside at closing gets finished.","Staff take no breaks and work at one speed.","Arrivals keep the same average pace all day, with no lunch rush."],
  again="Set two people at the desk and raise class bookings from 30 to 45 an hour. The page says the work needs 2.1 people, so the line keeps growing. That’s the rule to test: waits run away once the work needs more people than you have."))

C["privacy-explorer.html"] = dict(
 aim="Learn why removing names doesn’t make a record private, and what each extra safeguard costs.",
 b=dict(problem="A hospital wants to share records for research without giving patients away. Taking out names helps, but ordinary details can still point to one child.",
  words=[("Identifier","something that points straight to a person, like a name or phone number."),("Re-identification","working out who a record belongs to from the details left in it."),("One of a kind","a record that no other record matches on the details you know.")],
  steps=["Open <b>Re-identification risk</b>. With the usual details, 8 children are one of a kind.","Press <b>Add the year</b> to reveal one more detail, the year of diagnosis.","Count again: 176 children now stand out."],
  take="Privacy depends on how details combine. One harmless-looking detail can undo the rest."),
 i=dict(question="How many records can you share while nobody can be narrowed down past 5 people?",
  steps=["In <b>Re-identification risk</b>, start with the usual details: 419 of 476 records can go out.","Add the year of diagnosis and compare: only 58 can.","Try leaving out location or age to win records back."],
  read="A held-back record isn’t a mistake. It’s the price of the rule. The chart of records held back shows how quickly that price rises as the rule gets stricter.",
  yes="For these details, every released record looks like at least 4 others.",
  no="It doesn’t prove a file is safe. Someone who knows a detail you didn’t count could still find a match."),
 a=dict(how="The Python pipeline follows the spirit of HIPAA’s Safe Harbor method. It swaps record numbers for study IDs made with a secret key (HMAC-SHA256), then holds back any record in a group smaller than five, a rule called k-anonymity. Each release is logged in a hash chain, so an edited entry shows. The Fairness tab compares a simple risk model across groups.",
  limits=["All 600 patients are made up, and one lab was given a fault on purpose.","The model is trained and checked on the same 270 or so records, so its scores are likely too good.","Groups are small, so one missed child can move a rate by several points."],
  again="In <b>Fairness</b>, the gap between groups starts at 16.1%. Tick <b>Fix the faulty lab first</b> and it falls to 8.7%. Untick it and choose a cutoff for each group instead: 2.3%, but 10 high-risk children are missed instead of 6. Compare treating the cause with treating the symptom."))

C["web-attack-replay.html"] = dict(
 aim="Recognize four common website mistakes, and match each one to the fix that stops it.",
 b=dict(problem="Websites get broken into through ordinary mistakes. This page plays back four of them on a practice shop, next to a repaired copy of the same shop.",
  words=[("Request","a message your browser sends to a website."),("Cookie","a small note the site gives your browser so it remembers you."),("HTTPS","the locked version of a web connection. Others on the network can’t read it.")],
  steps=["Stay on <b>Credentials in the clear</b> and read the first line for the vulnerable shop. The password is right there.","Look at the fixed shop. It refuses to take the login until the connection is locked.","Read <b>What stops it</b> below."],
  take="The attack isn’t clever. The shop trusted a connection that anyone could listen to."),
 i=dict(question="In each attack, what did the shop trust that it shouldn’t have?",
  steps=["Open <b>Price changed in the browser</b> and show every step. Two hoodies sell for $0.02.","Compare the two shops’ answers to the same request.","Do the same for the other two tabs, and name the misplaced trust in a few words."],
  read="Look for the first step where the two shops answer differently. That’s where the fix sits.",
  yes="Each fix shown here stops the recorded attack against this shop.",
  no="It doesn’t show that a site with these four fixes is secure. There are many other kinds of flaw."),
 a=dict(how="I wrote a small shop with four flaws and a corrected copy, then scripted each attack against both on my own machine. The page only holds the recorded requests and answers. Tests check that every attack works on the first shop and is refused by the second.",
  limits=["This is a recording, so nothing on this page can be attacked.","The password list is short and contains the right answer on purpose.","Lockout after 5 wrong tries slows guessing, but it can also lock out the real owner."],
  again="Read the four fixes as design rules: lock the connection, limit guesses, look prices up on the server, and check who’s asking on every admin request. For each, find the status code that proves it in the fixed shop: 301, 429 and 401 are all here. Only test sites that you own or have permission to test."))

C["key-player-explorer.html"] = dict(
 aim="See that the people who hold a network together aren’t always the ones with the most contacts.",
 b=dict(problem="In a network, some people link groups that would otherwise never meet. Take them away and the network falls into pieces. The question is who they are.",
  words=[("Tie","a link between two people who deal with each other."),("Group","people who can all reach each other through someone they know."),("Key player","a person whose removal breaks the network apart.")],
  steps=["Press <b>Show the best three</b>. The network splits into 8 groups.","Look at who’s gone: Boss1, Broker1 and Broker3.","Choose <b>Most contacts</b> instead, and see how much stays connected."],
  take="Being well connected and being hard to replace are different things."),
 i=dict(question="Does choosing the people with the most contacts work as well as searching for the best group?",
  steps=["Compare the three bars for removing 3 people: 87%, 79% and 72%.","Move the slider from 1 person to 6 and watch the gap between the bars."],
  read="Each bar is the share of remaining pairs who can no longer reach each other. Higher means more broken up. With 1 person, the most-contacts choice cuts off 39% while the best choice cuts off 67%.",
  yes="In this network, the searched group does at least as well as both shortcuts at every size.",
  no="It doesn’t show that anyone did anything. A key player is a lead to check, and a missing tie in the records would change the answer."),
 a=dict(how="The score is Borgatti’s fragmentation measure: the share of pairs with no path between them. The search builds a group from every possible starting person, then swaps people in and out until nothing improves. On this network it matches a check of every possible group from one to six people.",
  limits=["The 28 people and 30 ties are made up. No real case data is on this page.","Every tie counts the same, with no strength or direction.","The network is frozen. Real groups reorganize after someone leaves."],
  again="Take the challenge and try to reach 87% by hand. Then set the slider to 4: 91%, 88% and 86%. The shortcuts catch up as you remove more people, so the careful search matters most when you can only pick a few."))

C["auto-retail-dashboard.html"] = dict(
 aim="Read two measures side by side before deciding which product is best.",
 b=dict(problem="A used-car seller wants to stock what earns the most. But a car that sits on the lot ties up money that could have bought something else.",
  words=[("Gross profit","the sale price minus what the car cost to buy and fix up."),("Days on the lot","how long a car waits before it sells."),("Filter","a choice that narrows every number on the page to one group.")],
  steps=["Find the electric cars (EV) in the first chart. They earn $3,090 each, the most of any type.","Read across to the wait: 43.2 days, also the most.","Press <b>Show only electric cars</b> and watch the totals change to match."],
  take="A “best seller” depends on which number you look at. Look at the cost next to the gain."),
 i=dict(question="Is the extra profit on electric cars worth the extra time they sit?",
  steps=["Note the average for all cars: $2,149 profit and 31.6 days.","Filter to electric cars. 22.7% of them sit more than 60 days, against 10.4% overall.","Read what a slow car costs: an aged electric car earns $1,726 less."],
  read="Profit per car and days on the lot answer different questions. To compare types fairly, think about profit for each day a car takes up space.",
  yes="In this data, electric cars earn more on average and wait longer.",
  no="It doesn’t show why. Price, supply and demand aren’t separated here, and all the sales are made up."),
 a=dict(how="About 44,000 made-up sales sit in a small SQLite warehouse. One table holds a row for each sale, and others describe the date, store, car, channel and customer. That layout is called a star schema. The page carries about 3,000 rows of totals and works averages out from them, so a filtered average is always the true one.",
  limits=["The patterns were built into the sample data, so finding them tests the dashboard, not the market.","Gross profit leaves out rent, staff and the cost of money tied up in stock.","None of it is any company’s real results."],
  again="Divide profit by days for two types: $3,090 ÷ 43.2 is about $72 a day for electric cars, and $2,808 ÷ 30.6 is about $92 for trucks. On that measure the order flips. Then filter by region and see whether it still holds."))

C["rsa-playground.html"] = dict(
 aim="Understand how a public key can lock a message that only a private key can open, and why careless use breaks it.",
 b=dict(problem="How can a stranger send you a secret without the two of you agreeing on a password first? RSA does it with two keys: one you share and one you keep.",
  words=[("Public key","the numbers anyone can use to lock a message for you."),("Private key","the number only you have, which opens it."),("Prime","a number that divides only by 1 and itself, like 53 or 61.")],
  steps=["Stay on <b>Small numbers</b>. The public number 3233 is just 61 × 53.","Follow the message, 65. Locking it gives 2790.","Follow it back. The private number 2753 turns 2790 into 65 again."],
  take="Anyone can lock and only the key holder can open. It works because splitting a huge number back into its two primes is very hard."),
 i=dict(question="If the math is sound, how does the attack still read the secret?",
  steps=["Press <b>Steal a secret</b>. The attacker never learns the private key.","Read the middle step: a disguised message gets opened by the key holder.","Switch to <b>With padding</b> and run it again."],
  read="Without padding, multiplying two locked messages gives the locked version of their product. That regular pattern is what the attacker uses. Random padding takes the pattern away.",
  yes="Raw RSA leaks a message to someone who can get a disguised copy opened.",
  no="It doesn’t show that RSA itself is broken, or that this page’s padding is good enough for real use."),
 a=dict(how="Key generation, padding, SHA-256 signatures and a Blowfish hybrid are written out step by step in Java, then again in this page. The locked value is c = m<sup>e</sup> mod N, and opening it is m = c<sup>d</sup> mod N. Messages made by either version can be read by the other.",
  limits=["The padding follows the older PKCS#1 v1.5 style. New systems should use OAEP, from a trusted library.","Blowfish is here because my 2019 paper covered it. Use AES today.","Don’t protect anything real with this page."],
  again="Check the small example by hand: 17 × 2753 = 46801, which leaves 1 when divided by 3120. Then use <b>Encrypt it again</b> twice with padding on and off. With padding the result changes each time. Without it, the same message always gives the same result."))

C["covid-hospital-dashboard.html"] = dict(
 aim="See how a total can look safe while a single hospital is full.",
 b=dict(problem="In a health emergency, a county needs to know whether it still has room for the sickest patients. Adding every hospital together can hide the one that has none left.",
  words=[("ICU","intensive care, for the sickest patients."),("Ventilator","a machine that helps someone breathe."),("Capacity","how many beds there are, full or empty.")],
  steps=["Look at April 19, the tightest day. All eight hospitals together had 4 ICU beds open.","Count the full ones in the pictures: 4 hospitals had none.","Press <b>Show the tightest hospital</b> to follow Riverbend by itself."],
  take="Look at the parts as well as the total. An open bed across the county doesn’t help if it’s in the wrong place."),
 i=dict(question="When was the system under the most strain, and which measure tells you?",
  steps=["Play the spring and watch when hospitals turn full.","Compare the peak number of COVID patients in ICU, 157 on April 21, with the day the fewest beds were open."],
  read="The tightest day and the peak are close but not the same. Beds also fill with other patients. The 7-day average smooths out daily bumps, so it reacts later than the daily line.",
  yes="In this data, some hospitals were full while the county still had beds.",
  no="It says nothing about real hospitals in 2020. All eight are made up."),
 a=dict(how="Python makes 19 weekly files with the problems real ones have: column names that change, about 240 columns nobody needs, repeated rows and numbers stored as text. It maps the columns back to one name each, drops the repeats, then adds the hospitals up by day. It stops with an error if a week is missing a column it needs.",
  limits=["The numbers are generated, not based on any county’s records.","An open bed isn’t always a staffed bed, and this data can’t tell them apart.","A county total assumes that patients can be moved."],
  again="Pick each hospital in turn and read its fewest ICU beds open. Every one of them reaches 0 at some point, yet the county never drops below 4. That can only happen because their worst days fall on different dates, which is why a total can’t stand in for the parts."))

# In the kiosk, prices are kept from Google Translate, which turns $7.49 into 7,49 €. The space and full stop
# beside each one stay inside the span, because Google drops them otherwise.
C["order-kiosk/"] = dict(
 aim="Notice the design choices that let anyone finish an order without instructions.",
 b=dict(problem="A kiosk has to work for someone who’s never seen it, is in a hurry, and may have a line behind them. Every screen has to say what to do next.",
  words=[("Kiosk","a touchscreen where you order by yourself."),("Cart","the list of what you’ve picked so far."),("Checkout","the last step, where you confirm the order.")],
  steps=["Press <b>Surprise me</b>. The kiosk puts a lunch and a drink in the cart.","Read the total. Tax is added to the subtotal, so nothing is hidden.","Press <b>Place order</b> to get a number. It’s practice, so no real order is sent."],
  take="Big buttons, one choice at a time and a clear total do more than extra features."),
 i=dict(question="How many taps does it take to order one lunch and one drink yourself, and where could someone get stuck?",
  steps=["Press <b>Back</b> to reach the menu, then order without the surprise button.","Count each tap, including Back.","Change your mind once: remove an item, then add another."],
  read="Taps that move you toward the order are fine. Look for taps that only repair a mistake, or a moment when you had to stop and search.",
  yes="You can judge how easily you finished one task on your own device.",
  no="One person’s try isn’t a usability test. It takes several people, watched while they do the same task."),
 a=dict(how="The page is plain JavaScript with no libraries. Five categories hold six items each. The cart works in whole cents, then adds a 6% sample tax. Tests cover the menu, the cart math, checkout and a full order through the screens. After a minute with no touches, it clears for the next customer.",
  limits=["The menu and prices are made up, and there’s no payment step.","It hasn’t been tested with customers.","Clearing after a minute protects the next person but could rush someone who reads slowly."],
  again="Check the math for an Italian hoagie at<span class='notranslate' translate='no'> $7.49 </span>and a coffee at<span class='notranslate' translate='no'> $1.79. </span>The subtotal is<span class='notranslate' translate='no'> $9.28. </span>Six percent is 55.68 cents, which rounds to<span class='notranslate' translate='no'> $0.56, </span>so the total is<span class='notranslate' translate='no'> $9.84. </span>Then try 3 of one item and see whether tax is rounded once for the order or once for each item."))

C["community-rides/"] = dict(
 aim="See how one service gives each person only what they’re allowed to see and do.",
 b=dict(problem="A car-sharing service has drivers, car owners and a manager. They all use the same system, but a driver shouldn’t see the manager’s numbers, and two people can’t take the same car at once.",
  words=[("API","the part of a service that takes requests from an app and answers them."),("Role","what kind of user you are: driver, lender or manager."),("Booking","a car held for you for a set time.")],
  steps=["Press <b>Book the closest car</b>. Two hours comes to $17.92.","Press <b>Book it twice</b>. A second driver asks for the same car and is refused.","Switch to <b>Manager</b> at the top to see the service from the other side."],
  take="The rules live in the service, not in the buttons, so they hold no matter who asks."),
 i=dict(question="What decides whether a request is accepted: who you are, what you ask for, or when?",
  steps=["As a driver, press <b>Ask for the manager’s numbers</b> and read the answer.","Book the same car twice, then look at the list of requests.","Find one request refused for each reason."],
  read="Each line ends with a code. 200 and 201 mean yes. 403 means you’re not allowed. 409 means it clashes with something, like a car that’s already booked.",
  yes="This service checks the role and the time slot on every request shown.",
  no="It doesn’t show how the service handles thousands of people at once, or a real payment."),
 a=dict(how="The API is written in JavaScript with one set of routes. On a server those routes run under Express. On this page they run inside your browser through a small stand-in, so the rules are the same code. Price is the hourly rate times hours, plus $0.30 a mile, minus the plan discount, plus a $1.50 service fee.",
  limits=["Cars, prices and people are samples, and distances are straight lines.","Everything is held in memory, so it resets when you reload.","Sign-in is simplified for the demo."],
  again="Work out four hours on the Commuter plan: $32.00 for time and $0.42 for 1.4 miles, less 20% ($6.48), plus $1.50 comes to $27.44. The discount applies to the trip but not to the fee. Set the same trip on the page and check it."))

C["my-shuttle/"] = dict(
 aim="Understand how automatic checks stop a broken change before anyone uses it.",
 b=dict(problem="A small typing mistake in a program can charge people the wrong fare. A pipeline is a row of checks that every change has to pass before riders see it.",
  words=[("Pipeline","steps that run by themselves each time the code changes."),("Test","a small program that checks another program’s answer."),("Deploy","to put a new version where people use it.")],
  steps=["Press <b>Push a broken change</b> and watch the steps.","It stops at <b>Test</b>. Three riders should cost $2.00 more than one, but cost $2.00 less.","Look at the riders’ side. The old version is still up, with the right fares."],
  take="The mistake still happened. The check kept it away from riders."),
 i=dict(question="Which check catches which kind of mistake, and what gets through if you skip them?",
  steps=["Push each of the three changes and note where it stops.","Press <b>Skip the checks</b> and push the typo. The wrong fare goes live.","Set 4 riders. The page charges $1.77 for a $7.77 trip."],
  read="A test checks answers, so it finds the wrong fare. The smoke test only checks that the site starts, so it finds the renamed file. Neither can do the other’s job.",
  yes="These checks catch these two mistakes.",
  no="Passing doesn’t prove a change is right. It only passes the checks that someone thought to write."),
 a=dict(how="The fare is a $2.50 base, plus $1.25 a mile, plus $1.00 for each extra rider. The four fare tests on this page are the project’s real ones, running in your browser. The other steps are acted out, because a browser can’t run Docker. The full project’s pipeline builds and checks a container on every push.",
  limits=["There are four tests, so plenty of mistakes could slip past them.","Distances are straight lines, not roads.","The page has one version live at a time and no slow rollout."],
  again="Write a fifth test in words that would catch a new mistake, such as a fare that rounds down to zero cents. State the input, the expected answer and why it matters. Then ask which step should run it: the test step or the smoke test?"))

C["restaurant-database.html"] = dict(
 aim="See how a well-arranged database keeps orders, stock and sales in agreement.",
 b=dict(problem="When someone orders dinner, the kitchen’s stock, the bill and the day’s sales all change. If each is kept in a separate list, they soon disagree.",
  words=[("Database","organized tables of facts that a program can search."),("Query","a question you ask the database."),("Trigger","a rule that runs by itself when something changes.")],
  steps=["Look at the dashboard: 24 orders and $1,301.94 in sales.","Press <b>Place an order</b>, pick a few dishes and place it.","Read <b>What changed</b>. The ingredients went down without anyone updating them."],
  take="Store each fact once and let the database do the follow-up work."),
 i=dict(question="Why are some dishes sold out, and how would the manager have seen it coming?",
  steps=["Find a sold-out dish under <b>Place an order</b>.","On the dashboard, read <b>Ingredients to reorder</b>. Salmon is at 0%.","In <b>Queries</b>, run Q8 to see the numbers behind the chart."],
  read="Every chart is the answer to a query. When a chart surprises you, run its query and look at the rows. Mango sits right at its reorder level, which is a warning, not a problem yet.",
  yes="You can trace a sold-out dish to the ingredient that ran out.",
  no="Ten made-up days can’t show a trend, and a server’s rating from two reviews says very little."),
 a=dict(how="The design has 21 tables, arranged so that no fact is stored twice (Boyce-Codd normal form). Two triggers take ingredients out of stock as orders arrive. The page runs real SQLite in your browser, so every query you write is really executed. Your changes last until you reload.",
  limits=["Every person, order and price is made up.","The triggers assume each dish uses exactly its recipe, with no waste.","It’s one user in one browser, so it doesn’t test many people ordering at once."],
  again="In <b>Queries</b>, run <code class=\"notranslate\" translate=\"no\">SELECT COUNT(*) FROM customer_order;</code> It says 25, but the dashboard says 24. Add <code class=\"notranslate\" translate=\"no\">WHERE order_status &lt;&gt; 'cancelled'</code> and the two agree, because the dashboard leaves out a cancelled order. Before you trust any count, find out what it leaves out."))

C["course-registration.html"] = dict(
 aim="Learn how two separate systems stay in agreement when one of them fails.",
 b=dict(problem="Signing up for a class changes two systems: one that sells seats and one that lists who’s in the room. If the second is down, a student could be enrolled in one and missing from the other.",
  words=[("System","a separate program with its own records."),("Service bus","a messenger that carries requests between systems and tries again if one doesn’t answer."),("Roll back","to undo a step so that everything matches again.")],
  steps=["Press <b>Take the roster down</b>. The page tries to register a student.","Watch the bus try 3 times.","See the last step: the registration is undone, so both systems show nobody."],
  take="A clean “no” is better than a half-finished “yes.”"),
 i=dict(question="When should the process try again, and when should it give up?",
  steps=["Set the roster to <b>Down for two tries</b> and register. The third try gets through.","Set it to <b>Down until fixed</b> and register again.","Press <b>Fill the last seat</b> and see a refusal that trying again wouldn’t fix."],
  read="503 means the system isn’t answering, so another try may work. 409 means it answered and said no, so trying again changes nothing.",
  yes="For the failures you can choose here, the two systems end up agreeing.",
  no="It doesn’t cover every failure, such as the undo step itself failing."),
 a=dict(how="The page follows the same steps as two Python services joined by a small bus: read the choices, look up seats and prerequisites, check the 12-credit limit, save all the courses or none, then tell the roster. If the roster can’t be reached, a compensating step removes the registration. A test checks that this page and the Python give the same answers.",
  limits=["Both systems run in your browser here, so there’s no real network.","It covers one semester and four students.","The process waits for the roster. A larger design might accept the request and finish it later."],
  again="Register S1001 for two courses with the roster down until fixed, and read <b>Calls on the bus</b>: a POST that worked, three that failed with 503, then a DELETE. Now compare “undo it” with “save it and tell the roster later.” Which would you choose if students were waiting at a counter?"))

C["quality-decisions.html"] = dict(
 aim="Tell the difference between a result that passes and a result you can rely on.",
 b=dict(problem="A plant wants to know whether a new process is good enough. Only 1 part in 96 failed. That sounds great, but 96 parts is a small sample.",
  words=[("Fail rate","the share of parts that didn’t pass."),("Sample","the parts you checked, standing in for all the parts you’ll make."),("Upper bound","the highest true rate that still fits what you saw.")],
  steps=["Read the answer: GO. The fail rate is 1.0% and the limit is 8%.","Read the line under it. The true rate could be as high as 4.8%.","Press <b>Be stricter</b>. With a 4% limit that covers the upper bound too, the answer becomes HOLD."],
  take="Ask how sure you are, not only what the number is."),
 i=dict(question="How strict can you be before the answer changes, and what changes it?",
  steps=["Go back to the original limits and tick <b>Also require the 95% upper bound to pass</b>.","Lower the limit a little at a time until GO turns to HOLD.","Now choose <b>Both</b> suppliers and see what happens."],
  read="The answer flips where the limit drops below 4.8%, although the measured rate is still 1.0%. That gap is the uncertainty from checking only 96 parts.",
  yes="At the starting limits, the evidence supports a go with conditions.",
  no="It doesn’t show that the supplier or the nozzle service caused the difference. These are records from a working line, not an experiment."),
 a=dict(how="The upper bound is an exact binomial (Clopper-Pearson) limit, not a rough one. The second tab uses a Welch t-test with a confidence interval. The third estimates how often parts fall outside the size limits. The page does its own math in JavaScript, and tests check it against SciPy and statsmodels.",
  limits=["The data is made up, and it differs from my course results.","Line, supplier and service overlap, so their effects can’t be separated.","Moving the limits after seeing the data can talk you into the answer you wanted."],
  again="Open <b>Trust the tolerance?</b> and compare two numbers: 12.5% of parts measured out of tolerance, while about 10.9% is expected in the long run. Then note that 23 of the 31 leaking parts passed the size check. A precise answer to the wrong question still misses the leaks."))

C["coffee-tea-dashboard.html"] = dict(
 aim="See how a hidden factor can make something harmless look risky.",
 b=dict(problem="In this made-up study, people who drink a lot of tea have more cancer. Before blaming the tea, ask what else those people do.",
  words=[("Case rate","the share of people in the study who have the disease."),("Confounder","a hidden factor that’s linked to both things you’re comparing."),("Adjust","to compare like with like, such as smokers with smokers.")],
  steps=["In <b>Case rate by daily intake</b>, compare the tea bars. It’s 43% for people who drink more than 2 cups a day and 38% for people who drink none.","Press <b>Leave out smokers</b> and compare the same two bars. Now both are 29%.","Read the top chart. Heavy tea goes from 1.23 to 1.04, almost no difference."],
  take="Two things that go together don’t have to cause each other. Here, tobacco explains most of it."),
 i=dict(question="Which drinks still look different after accounting for tobacco and alcohol?",
  steps=["Compare each pair of dots in the top chart, before and after.","Look for pairs that stay well away from 1.","Check the ranges in the table of odds ratios."],
  read="An odds ratio of 1 means no difference. A range that includes 1 means the data can’t rule out no difference. Tea over 2 cups moves from 1.23 to 1.04, while coffee over 2 cups barely moves, from 0.74 to 0.75.",
  yes="In this sample, smoking pulled the heavy-tea number up.",
  no="It says nothing about real tea, coffee or cancer. All 4,000 people are made up, and nobody should change what they drink because of it."),
 a=dict(how="Crude odds ratios compare each intake level with drinking none. The adjusted ones use the Mantel-Haenszel method: work out the comparison inside each tobacco and alcohol group, then combine them. The sample was built so that heavy tea drinkers in one region also smoke more.",
  limits=["Only tobacco and alcohol are adjusted for. Any other hidden factor would remain.","Intake is self-reported, and 3.8% of coffee and 4.5% of tea answers are missing.","The top chart covers everyone and doesn’t follow the filters."],
  again="Set tobacco to No, then Yes, and compare the tea bars inside each group. If the pattern mostly disappears within both, tobacco was behind it. Doing this by hand is the idea behind Mantel-Haenszel. Then try alcohol, which has no filter here, and say what you’d need to check it."))

C["bfa-track-builder.html"] = dict(
 aim="Weigh a tidy set of course bundles against the choices students would lose.",
 b=dict(problem="An art program wants students to follow one of four tracks instead of picking any elective. Good tracks keep the courses students already like to take together.",
  words=[("Elective","a course you choose, not one everybody has to take."),("Track","a set of four courses on one theme."),("Coverage","the share of past sign-ups that your tracks would still include.")],
  steps=["Look at the starting tracks. They hold 38.8% of past sign-ups.","Press <b>Start from the most-taken</b>. Coverage rises to 62.5%.","Swap one course and watch the number move."],
  take="Any bundle leaves something out. The useful question is how much, and for whom."),
 i=dict(question="Which matters more for a good track: popular courses, or courses that go together?",
  steps=["Compare the two starting points: 38.8% and 62.5% coverage.","Under each track, read <b>Lift</b>, which shows how well its courses go together.","Find a set you’d defend, and say what it gives up."],
  read="Lift above 1 means students took those courses together more often than chance would give. Popular courses raise coverage but can be a weaker fit with each other.",
  yes="On these records, four tracks of four can’t reach the 70% goal. The most possible is 64.4%.",
  no="It doesn’t show what students would choose under new rules, or whether a track teaches well."),
 a=dict(how="Python cleans the enrollment records, matching misspelled course names and dropping repeats. It treats each student’s electives as one shopping basket and finds pairs taken together (Apriori). Then it groups courses by who takes them (hierarchical clustering with cosine distance) and builds each track from the most-taken course outward.",
  limits=["The catalog and 448 students are made up.","Past sign-ups reflect what was offered and when, not only what people wanted.","The 15th percentile cut for low demand is a choice, not a rule."],
  again="Move the low-demand cut from 15 to 10 and then 20, and see which courses go gray. If your tracks don’t change, the choice of cut isn’t driving your answer. Then use <b>Download as CSV</b> to keep your set, and compare its coverage with 64.4%, the ceiling for 16 courses."))

C["project-diamond.html"] = dict(
 aim="See why a message needs its own protection at every step of a journey.",
 b=dict(problem="One message passes through four programs. Someone could change it at any handover. Each handover needs a way to notice.",
  words=[("Payload","the message being carried, here a small order."),("Hash","a short fingerprint of a message. Change one letter and the fingerprint changes."),("Encrypt","to scramble a message so only the right key can read it.")],
  steps=["The first message goes around untouched and comes back the same.","Press <b>Tamper with one</b>. Someone edits the file in the shared folder.","See who notices: App3, because the fingerprint no longer matches."],
  take="You can’t always stop someone from touching a message. You can make sure it’s noticed."),
 i=dict(question="Which check guards which handover, and could any of them be dropped?",
  steps=["Choose each place in <b>Someone changes it</b> and send the payload.","Write down which program catches it, and how."],
  read="Changes on the wire are caught by TLS at App2, in the folder by the hash at App3, in the remote call by the hash at App4, and in the queue by AES-GCM at App1. Each check covers a different gap.",
  yes="In this design, a change at any of the four handovers is caught.",
  no="It doesn’t cover a program that is itself taken over, or a stolen key."),
 a=dict(how="The hashing (HMAC-SHA256) and encryption (AES-256-GCM) on this page are real and run in your browser. The network hops are drawn, because a page can’t open sockets. The full project is four Python programs joined by TLS, a shared folder, a remote call and a queue, with every step logged.",
  limits=["In the folder, the message can still be read. The hash shows changes but hides nothing.","The remote call isn’t encrypted either.","Everything depends on keeping the keys secret."],
  again="Edit one character of the payload, send it with nobody tampering, and compare the hash with the first one. Almost every character differs. Then explain why a plain SHA-256 hash, with no secret key, wouldn’t protect the folder: whoever changed the file could simply make a new hash."))

C["subscription-churn.html"] = dict(
 aim="Decide whether a prediction is worth acting on, not just whether it’s accurate.",
 b=dict(problem="Each month some subscribers cancel. A model can guess who’s next, so a company could reach out first. But reaching out costs money and doesn’t always work.",
  words=[("Churn","customers leaving."),("Model","a formula that turns facts about someone into a guess."),("Break even","the point where the money you make back equals what you spent.")],
  steps=["Read the plan. If 20% of contacted leavers stay, it’s $592,854 ahead after 12 months.","Press <b>Let only 4% stay</b>. Now it’s $25,429 behind.","Find the break-even point: 4.7%."],
  take="The same model can win or lose money. It depends on what people do when you contact them."),
 i=dict(question="Which matters more to the result: a better model, or a better offer?",
  steps=["Reset to 20% staying, then raise the share of leavers that the outreach reaches.","Set it back and raise the share who stay instead.","Compare how far each one moves the result."],
  read="Change one number at a time. The model’s score, 0.89 on a scale where 0.5 is guessing, tells you how well it ranks people. It doesn’t tell you whether contacting them works.",
  yes="With these numbers, outreach pays once about 5 in 100 contacted leavers stay.",
  no="It doesn’t show what makes people stay. Someone who syncs often is less likely to leave, but making them sync more might change nothing."),
 a=dict(how="The model is a logistic regression written out in numpy and scored on subscribers it hadn’t seen. The riskiest 10% hold 56% of the people who leave, 5.6 times better than picking at random. Net value is the yearly payments kept minus the cost of contacting people.",
  limits=["All 20,000 subscribers are made up, and the patterns were built in, so real data would likely score lower.","The 20% who stay is an assumption. Only a trial could measure it.","Each person kept is counted as one more full year of payments."],
  again="Work out the break-even point by hand. Contacting 10,000 people costs $15,000 and reaches 56% of 8,000 leavers, or 4,480. Keeping one is worth $71.88, so you need about 209 to stay. 209 ÷ 4,480 is 4.7%. Then change the cost per contact and predict the new answer before you look."))

C["shopping-lists.html"] = dict(
 aim="Notice how small rules keep an everyday app’s information tidy.",
 b=dict(problem="A shopping list is simple until you add the same thing twice, delete the wrong item or switch devices. Good apps have a rule for each.",
  words=[("Duplicate","the same thing listed more than once."),("Undo","to take back the last thing you did."),("CSV","a plain file of rows and commas that most spreadsheet programs open.")],
  steps=["Look at the sample list. Lemonade is there once.","Add Lemonade again, with 2 as the amount.","It’s still one line, now showing 3."],
  take="The app kept one clear answer to “how much lemonade?” instead of two."),
 i=dict(question="Which rules does the app follow that nobody tells you about?",
  steps=["Try adding “lemonade” in small letters.","Try an amount of 0, or 1000.","Delete something, then look for the way back."],
  read="Names ignore capital letters, and amounts run from 1 to 999. When something is refused, check whether the message tells you how to fix it.",
  yes="You can work out an app’s rules by testing the edges.",
  no="Finding no problem doesn’t mean there isn’t one. It means your tries didn’t hit it."),
 a=dict(how="The page follows the same rules as a Java version: list names are unique, and so are products within a list. Files use four columns: list, product, quantity and in_cart. Import skips bad rows and says which line and why. Lists are saved only in this browser.",
  limits=["Clearing your browser’s data removes the lists.","Nothing is shared between devices except by moving a file.","It isn’t built for two people editing one list at once."],
  again="Press <b>Export to CSV</b>, open the file, change an amount to 0 and add a row with a comma in the product name, inside quotes. Import it and read the report. The bad row should be skipped and the quoted name kept whole. Those are two cases that simple importers get wrong."))

C["dog-adoption-form/"] = dict(
 aim="See what makes a form’s error messages useful.",
 b=dict(problem="Forms are frustrating when they say “invalid” and leave you guessing. A good form points at the problem and says what to do.",
  words=[("Required","an answer you have to give before you can save."),("Validation","the form checking your answers."),("Local storage","a place inside your own browser. Nothing is sent anywhere.")],
  steps=["Press <b>Save demo entry</b> with the form empty.","Read the messages. There are five, each next to its own question.","Press <b>Fill in an example</b> and save again."],
  take="A useful message sits beside the problem and says what to do about it."),
 i=dict(question="Do the checks catch real mistakes without turning away real people?",
  steps=["Try a first name with a number in it.","Try names with a hyphen or an accent, like Mary-Ann, José or Zoë.","Notice when each message appears and when it goes away."],
  read="There are two kinds of error: letting a mistake through, and refusing a good answer. This form accepts Mary-Ann but refuses José and Zoë, which are real names. That’s the second kind.",
  yes="You can say which names this form accepts.",
  no="Your few tries can’t show that it works for every name or in every language."),
 a=dict(how="The page is plain JavaScript with no libraries. Each field has its own check and message, and nothing is saved until all of them pass. Entries stay in your browser and can be removed or exported. Tests cover every field and a full run: submit, fix, submit again, remove.",
  limits=["It’s a practice form. No application is sent to a shelter.","Checks in a browser help the visitor, but a real service has to check again on its server.","Names can only use unaccented letters, which turns away many real names."],
  again="Use only the keyboard: Tab to each field, fill it in and save. Make one mistake and check that you can find it without a mouse. That’s a real accessibility test you can use on any form. Then list which checks a server would have to repeat, and why."))
