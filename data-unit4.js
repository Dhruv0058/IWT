// Unit 4: CSS3 & HTTP (185 Questions: 32 in Set 1 + 153 in Set 2)
window.UNIT4_QUESTIONS = [
  // UNIT 4 (Set 1) - 1 to 32
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 1,
    q: "A developer writes a rule with a selector, declaration block, property, and value. Which technology, feature, or approach should the team use?",
    options: {
      A: "Media Queries",
      B: "CSS Gradients",
      C: "CSS rule syntax: selector { property: value; }",
      D: "External CSS"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 2,
    q: "One specific element needs a one-off style directly in its opening tag. Which web concept best solves the problem described?",
    options: {
      A: "CSS Colors",
      B: "CSS Gradients",
      C: "The style attribute",
      D: "Media Queries"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 3,
    q: "A unique page section needs a specific style based on its id. Which technology, feature, or approach should the team use?",
    options: {
      A: "CSS Animations",
      B: "CSS Best Practices",
      C: "Responsive Interactive Page",
      D: "An ID selector such as #header"
    },
    ans: "D"
  },
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 4,
    q: "A class rule and an element rule both target a paragraph, and the class rule wins. Which web concept best solves the problem described?",
    options: {
      A: "CSS ID Selector",
      B: "Pseudo-Classes",
      C: "The class selector has higher specificity",
      D: "CSS Transitions"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 5,
    q: "A banner displays a decorative photograph behind its text. Which web concept best solves the problem described?",
    options: {
      A: "CSS Units - Relative",
      B: "Viewport Units",
      C: "background-image",
      D: "CSS Colors"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 6,
    q: "A card needs a thin solid outline with rounded corners. Which option is the most appropriate implementation choice?",
    options: {
      A: "CSS Units - Relative",
      B: "border and border-radius",
      C: "CSS Gradients",
      D: "CSS Colors"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 7,
    q: "Two cards need extra space outside their borders. What should the developer apply in this situation?",
    options: {
      A: "Borders",
      B: "margin",
      C: "CSS Units - Relative",
      D: "CSS Class Selector"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 8,
    q: "A navigation list should place its items in a flexible horizontal row. Which option is the most appropriate implementation choice?",
    options: {
      A: "Typography",
      B: "display: flex",
      C: "Background Image",
      D: "CSS Animations"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 9,
    q: "A help icon should remain fixed at the bottom-right corner while the page scrolls. What should the developer apply in this situation?",
    options: {
      A: "CSS Units - Relative",
      B: "position: fixed",
      C: "CSS Box Model",
      D: "CSS Colors"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 10,
    q: "A row of cards must distribute available space and align items vertically. Which standard or technique is being used in this scenario?",
    options: {
      A: "Borders",
      B: "Flexbox",
      C: "CSS Gradients",
      D: "Media Queries"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 11,
    q: "A button changes color smoothly when the pointer moves over it. What should the developer apply in this situation?",
    options: {
      A: "transition",
      B: "CSS Animations",
      C: "CSS Gradients",
      D: "Responsive Interactive Page"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 12,
    q: "A card should rotate slightly when a user hovers over it without changing normal document flow. Which standard or technique is being used in this scenario?",
    options: {
      A: "CSS Colors",
      B: "Pseudo-Elements",
      C: "transform: rotate()",
      D: "Internal CSS"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 13,
    q: "A loading indicator repeatedly changes its appearance using keyframes. Which technology, feature, or approach should the team use?",
    options: {
      A: "Background Image",
      B: "Responsive Units",
      C: "CSS Units - Relative",
      D: "@keyframes with animation"
    },
    ans: "D"
  },
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 14,
    q: "A product grid must show four columns on desktop and one column on small phones. Which standard or technique is being used in this scenario?",
    options: {
      A: "CSS Transforms",
      B: "CSS ID Selector",
      C: "Use CSS Grid/Flexbox with responsive media queries",
      D: "Pseudo-Classes"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 15,
    q: "Scenario: A student is styling a three-page college canteen website (Home, Menu and Contact) with CSS3. One rule in the student's style sheet is: h2 { color: maroon; font-size: 24px; }\nQuestion: In the rule h2 { color: maroon; font-size: 24px; }, which statement is correct?",
    options: {
      A: "h2 is the selector; color and font-size are properties; maroon and 24px are their values.",
      B: "h2 is the property; color and font-size are selectors; maroon and 24px are their values.",
      C: "maroon and 24px are selectors; color and font-size are values.",
      D: "The whole rule is one property, and h2 is its value."
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 16,
    q: 'Scenario: A student is styling a three-page college canteen website (Home, Menu and Contact) with CSS3. One rule in the student\'s style sheet is: h2 { color: maroon; font-size: 24px; }\nQuestion: style.css contains p { color: blue; }. On the Menu page, one paragraph is written as <p style="color: green;">Today\'s special</p>. In what colour does this paragraph appear, and why?',
    options: {
      A: "Blue, because the external style sheet always overrides inline CSS.",
      B: "Black, because the two rules cancel each other out.",
      C: "Blue for the first word and green for the rest, because both rules apply.",
      D: "Green, because inline CSS has a higher priority than the external style sheet."
    },
    ans: "D"
  },
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 17,
    q: 'Scenario: A student is styling a three-page college canteen website (Home, Menu and Contact) with CSS3. One rule in the student\'s style sheet is: h2 { color: maroon; font-size: 24px; }\nQuestion: Match each way of writing CSS in Column I with its description in Column II.\nColumn I: P. Inline CSS; Q. Internal CSS; R. External CSS; S. <link rel="stylesheet" href="mystyle.css">.\nColumn II: 1. Placed in the head to connect a page to an external .css file; 2. Written in the style attribute of a single element; 3. Written in a separate .css file that many pages can use; 4. Written inside a <style> element in the page\'s head.',
    options: {
      A: "P-2, Q-4, R-3, S-1",
      B: "P-4, Q-2, R-3, S-1",
      C: "P-2, Q-4, R-1, S-3",
      D: "P-4, Q-2, R-1, S-3"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 18,
    q: 'Scenario: A notice-board page has the following CSS and HTML: p { color: black; } .notice { color: orange; } #alert { color: red; } <p class="notice" id="alert">Exam postponed</p> <p class="notice">Library closed on Sunday</p>\nQuestion: In what colour is "Exam postponed" displayed, and why?',
    options: {
      A: "Orange, because a class selector has higher specificity than an id selector.",
      B: "Red, because an id selector has higher specificity than a class selector or an element selector.",
      C: "Black, because the element selector p is written first.",
      D: "Orange, because the class is written before the id in the HTML tag."
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 19,
    q: 'Scenario: A notice-board page has the following CSS and HTML: p { color: black; } .notice { color: orange; } #alert { color: red; } <p class="notice" id="alert">Exam postponed</p> <p class="notice">Library closed on Sunday</p>\nQuestion: The page also has several price labels written as <span class="price">. Which selector styles all of them?',
    options: {
      A: "#price",
      B: "price",
      C: ".price",
      D: "*price"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 20,
    q: 'Scenario: A notice-board page has the following CSS and HTML: p { color: black; } .notice { color: orange; } #alert { color: red; } <p class="notice" id="alert">Exam postponed</p> <p class="notice">Library closed on Sunday</p>\nQuestion: Match each selector in Column I with the elements it selects in Column II.\nColumn I: P. *; Q. h1, h2, h3; R. nav a; S. #header.\nColumn II: 1. Every element on the page; 2. The single element whose id is header; 3. All h1, h2 and h3 elements; 4. Every link that is inside a nav element.',
    options: {
      A: "P-3, Q-1, R-4, S-2",
      B: "P-1, Q-3, R-2, S-4",
      C: "P-1, Q-3, R-4, S-2",
      D: "P-3, Q-1, R-2, S-4"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 21,
    q: "Scenario: A student designs product cards for a shopping page. Each card uses this CSS, with the browser's default box-sizing (content-box): .card { width: 200px; padding: 10px; border: 5px solid gray; margin: 20px; }\nQuestion: The student changes the margin to margin: 10px 20px;. Which statement is correct?",
    options: {
      A: "The top and bottom margins become 10px, and the left and right margins become 20px.",
      B: "The left and right margins become 10px, and the top and bottom margins become 20px.",
      C: "The top margin becomes 10px, and all the other margins become 20px.",
      D: "All four margins become 30px."
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 22,
    q: 'Scenario: A student is building the home page of a news portal. It has an advertisement box, a "Back to top" button, product cards with a small "SALE" badge, and long articles that must be easy to read.\nQuestion: The advertisement box must disappear completely, and the content below it must move up to fill the gap. Which declaration does this?',
    options: {
      A: "display: none;",
      B: "visibility: hidden;",
      C: "display: inline;",
      D: "position: static;"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 23,
    q: 'Scenario: A student is building the home page of a news portal. It has an advertisement box, a "Back to top" button, product cards with a small "SALE" badge, and long articles that must be easy to read.\nQuestion: Each product card has position: relative;. The SALE badge inside it has position: absolute; top: 0; right: 0;. Where does the badge appear?',
    options: {
      A: "At the top-right corner of the whole page, because absolute positioning always uses the page.",
      B: "At the top-right corner of its own product card, because absolute positioning uses the nearest positioned ancestor.",
      C: "In its normal place in the flow, because absolute positioning has no effect inside a card.",
      D: "At the bottom-left corner of the card, because top and right are measured from the opposite sides."
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 24,
    q: 'Scenario: A student is building the home page of a news portal. It has an advertisement box, a "Back to top" button, product cards with a small "SALE" badge, and long articles that must be easy to read.\nQuestion: The advertisement box has background-color: rgba(0, 0, 0, 0.5);. What does this produce?',
    options: {
      A: "Solid black with no transparency",
      B: "Solid white with no transparency",
      C: "Red at 50% opacity",
      D: "Black at 50% opacity, so the content behind it shows through"
    },
    ans: "D"
  },
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 25,
    q: 'Scenario: A student is building the home page of a news portal. It has an advertisement box, a "Back to top" button, product cards with a small "SALE" badge, and long articles that must be easy to read.\nQuestion: Match each typography declaration in Column I with its effect in Column II.\nColumn I: P. font-family: Arial, sans-serif; Q. font-weight: bold; R. text-align: center; S. line-height: 1.6.\nColumn II: 1. Increases the space between lines of text; 2. Places the text in the horizontal centre; 3. Uses Arial, or any sans-serif font if Arial is not available; 4. Makes the text bold.',
    options: {
      A: "P-3, Q-4, R-2, S-1",
      B: "P-4, Q-3, R-2, S-1",
      C: "P-3, Q-4, R-1, S-2",
      D: "P-4, Q-3, R-1, S-2"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 26,
    q: 'Scenario: A coaching institute\'s website must look different on phones and on laptops. The developer uses CSS media queries, as shown in the lecture.\nQuestion: The developer wants to follow the "mobile first" approach from the lecture. Which plan is correct?',
    options: {
      A: "Write the default styles for desktops, and change the design with max-width queries when the width gets smaller.",
      B: "Write the styles only for desktops, because phones zoom out automatically.",
      C: "Write separate HTML pages for phones and desktops instead of using media queries.",
      D: "Write the default styles for small screens, and change the design with min-width queries when the width gets larger, e.g. 768px and above."
    },
    ans: "D"
  },
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 27,
    q: "Scenario: A coaching institute's website must look different on phones and on laptops. The developer uses CSS media queries, as shown in the lecture.\nQuestion: Match each media-query term in Column I with its meaning in Column II.\nColumn I: P. (max-width: 600px); Q. (min-width: 768px); R. (orientation: landscape); S. Breakpoint.\nColumn II: 1. The browser window is wider than it is tall; 2. Widths of 768px and above; 3. A point where parts of the design behave differently on each side; 4. Widths of 600px and below.",
    options: {
      A: "P-2, Q-4, R-1, S-3",
      B: "P-4, Q-2, R-1, S-3",
      C: "P-4, Q-2, R-3, S-1",
      D: "P-2, Q-4, R-3, S-1"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 28,
    q: "Scenario: A travel website wants its cards and buttons to move and change smoothly. The developer tries several transforms, a transition and an animation on a box and a button.\nQuestion: What does transform: translate(50px, 20px); do to the box?",
    options: {
      A: "Moves it 50px to the left and 20px up",
      B: "Moves it 50px down and 20px to the right",
      C: "Moves it 50px to the right and 20px down",
      D: "Makes it 50px wide and 20px tall"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 29,
    q: "Scenario: A travel website wants its cards and buttons to move and change smoothly. The developer tries several transforms, a transition and an animation on a box and a button.\nQuestion: The button has this CSS: button { background-color: blue; transition: background-color 0.5s ease 1s; } button:hover { background-color: red; } What happens when the user hovers over the button?",
    options: {
      A: "After a 0.5-second delay, the colour changes smoothly from blue to red over 1 second.",
      B: "After a 1-second delay, the colour changes smoothly from blue to red over 0.5 seconds.",
      C: "The colour changes instantly from blue to red, and the transition is ignored.",
      D: "The colour keeps switching between blue and red forever."
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 30,
    q: "Scenario: A student is styling a college blog. She uses pseudo-classes for links and pseudo-elements to decorate paragraphs and form fields.\nQuestion: The student writes four rules for the states of a link. According to the lecture, in which order must they appear in the CSS for all of them to work?",
    options: {
      A: "a:hover, a:active, a:link, a:visited",
      B: "a:link, a:visited, a:hover, a:active",
      C: "a:active, a:hover, a:visited, a:link",
      D: "a:link, a:hover, a:visited, a:active"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 31,
    q: 'Scenario: A student is styling a college blog. She uses pseudo-classes for links and pseudo-elements to decorate paragraphs and form fields.\nQuestion: What does p::before { content: "Note: "; } do to the paragraph <p>Submit on time.</p>?',
    options: {
      A: 'The page shows "Submit on time. Note: ", with "Note: " added after the text.',
      B: 'The HTML file is permanently edited to include "Note: ".',
      C: 'The paragraph is hidden, and only "Note: " is shown.',
      D: 'The page shows "Note: Submit on time.", where "Note: " is added by CSS and is not in the HTML.'
    },
    ans: "D"
  },
  {
    unit: "UNIT 4",
    set: "Set 1",
    num: 32,
    q: "A heading should scale relative to the root font size across the website. Which option is the most appropriate implementation choice?",
    options: {
      A: "rem",
      B: "External CSS",
      C: "CSS Box Model",
      D: "CSS Best Practices"
    },
    ans: "A"
  },
  // SECTION 4 (Set 2) - 1 to 50
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 1,
    q: "In a user-centred design process, a prototype of an app has been built. What should the team do next?",
    options: {
      A: "Release the app without testing",
      B: "Stop work because the design is finished",
      C: "Test the prototype with real users and refine the design",
      D: "Redesign only the logo"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 2,
    q: "A team is developing a website. The team must decide how to design and improve the website. Which approach is NOT user-centred?",
    options: {
      A: "Interviewing users before designing",
      B: "Testing prototypes with users",
      C: "Designing the interface entirely according to the developers' preferences without consulting users",
      D: "Iterating based on user feedback"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 3,
    q: "After launching a college website, the design team asks students to share their experience and uses their suggestions to improve the next version. Which user-centred design activity is the team performing?",
    options: {
      A: "Collecting and using user feedback",
      B: "Choosing colours without research",
      C: "Removing user testing",
      D: "Designing only for developers"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 4,
    q: "A developer wants to add the viewport meta tag to a page. Where should it be placed?",
    options: {
      A: "Inside the <body> element",
      B: "Inside the <footer> element",
      C: "After the closing </html> tag",
      D: "Inside the <head> element"
    },
    ans: "D"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 5,
    q: 'A developer adds the following meta tag while designing a website for mobile devices. <meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no"> Why is this considered a poor accessibility practice?',
    options: {
      A: "It makes the page load slower",
      B: "It prevents users with low vision from zooming in to read the content",
      C: "It removes all colours from the page",
      D: "It makes the page wider than the screen"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 6,
    q: "A user resizes a desktop browser window to make it narrower, without changing the monitor. What changes?",
    options: {
      A: "The viewport size changes, while the physical screen size stays the same",
      B: "The screen size changes, while the viewport stays the same",
      C: "Both stay the same",
      D: "Only the page's HTML changes"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 7,
    q: "A developer creates an animated square that moves horizontally. The animation uses a constant speed throughout its movement. .box { animation: move 4s linear; } @keyframes move { from { transform: translateX(0); } to { transform: translateX(200px); } } What is the approximate horizontal position of the box after 2 seconds of active animation?",
    options: {
      A: "50px",
      B: "100px",
      C: "150px",
      D: "200px"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 8,
    q: "A web developer creates a webpage with a box and applies the CSS property width: 40vw to it. Initially, the browser window is 1000px wide. Later, the user resizes the browser window, reducing its width to 500px. What happens to the box's width?",
    options: {
      A: "It stays at 400px",
      B: "It changes from 400px to 500px",
      C: "It changes from 400px to 200px",
      D: "It changes from 40px to 20px"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 9,
    q: "A developer creates a banner that moves into view after the homepage loads. .banner { animation: slide 3s forwards; } @keyframes slide { from { transform: translateX(-100px); } to { transform: translateX(200px); } } What happens to the banner after the animation completes?",
    options: {
      A: "It returns to -100px.",
      B: "It remains at 200px.",
      C: "It disappears.",
      D: "It starts the animation again."
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 10,
    q: "A developer is styling a nested list on a course website and wants to apply a rule only to list items that are direct children of a `ul` element. Consider the following CSS and HTML. ul > li { color: red; } <ul> <li>One <ul> <li>Two</li> </ul> </li> </ul> Which list items have red text?",
    options: {
      A: "Only One",
      B: "One and Two, because each is a direct child of a ul",
      C: "Only Two",
      D: "Neither"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 11,
    q: "A developer creates a loading indicator that changes its width during an animation. .loader { animation: resize 6s; } @keyframes resize { 0% { width: 50px; } 25% { width: 100px; } 75% { width: 200px; } 100% { width: 250px; } } What will be the width of the loader when the animation reaches 75% completion?",
    options: {
      A: "50px",
      B: "100px",
      C: "200px",
      D: "250px"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 12,
    q: "A developer is formatting paragraphs in an article and wants to select every paragraph that appears after a particular heading at the same parent level. Consider the following CSS and HTML. h2 ~ p { font-weight: bold; } <p>Before</p> <h2>T</h2> <p>A</p> <p>B</p> Which paragraph or paragraphs are bold?",
    options: {
      A: "A and B",
      B: "Before, A and B",
      C: "Only A",
      D: "Only Before"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 13,
    q: "A website displays an animated message. Its normal background colour is blue, and the animation temporarily changes it to orange. The developer uses the following CSS: .message { background-color: blue; animation: colorChange 3s 1; } @keyframes colorChange { 0% { background-color: blue; } 100% { background-color: orange; } } No animation-fill-mode is specified. What happens to the background after the animation completes?",
    options: {
      A: "The background remains orange permanently.",
      B: "The background returns to blue.",
      C: "The background changes to green.",
      D: "The animation starts repeating automatically."
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 14,
    q: "A developer is styling an article so that the paragraph immediately after a heading receives one style, while all following sibling paragraphs receive another style. Consider the following CSS and HTML. h3 + p { color: red; } h3 ~ p { font-style: italic; } <h3>Title</h3> <p>A</p> <p>B</p> <p>C</p> Which statement correctly describes the rendered output?",
    options: {
      A: "A is red and italic; B and C are italic only",
      B: "A, B and C are all red and italic",
      C: "Only A is styled",
      D: "A is italic only; B and C are red and italic"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 15,
    q: "A college website contains a navigation menu with links to Home, Courses, Admissions, and Contact pages. The designer wants the background color of a particular link to change to orange whenever a visitor moves the mouse pointer over it. a:hover { background-color: orange; } What will happen when a visitor moves the mouse pointer over any navigation link?",
    options: {
      A: "All navigation links will permanently have an orange background.",
      B: "Only the link currently under the mouse pointer will have an orange background.",
      C: "The link will change its background only after being clicked.",
      D: "The link will change its background after the page is refreshed."
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 16,
    q: "A developer is adding separator lines to a list of menu items and wants every list item except the first one to receive a top border. Consider the following CSS and HTML. li + li { border-top: 1px solid black; } <ul> <li>One</li> <li>Two</li> <li>Three</li> </ul> Which items get a top border?",
    options: {
      A: "Two and Three",
      B: "One, Two and Three",
      C: "Only One",
      D: "Only Three"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 17,
    q: "An online examination website contains a Submit button. The developer wants the button to display a red background only during the moment when a visitor presses and holds the mouse button over it. button:active { background-color: red; } When will the button receive the red background?",
    options: {
      A: "Whenever the mouse pointer moves over the button.",
      B: "Whenever the button receives keyboard focus.",
      C: "While the user is pressing the button.",
      D: "After the user releases the mouse button."
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 18,
    q: "A web developer is creating a banner for a website and applies the following CSS rule: background: linear-gradient(to right, red 0%, red 50%, blue 50%, blue 100%); How will the background appear?",
    options: {
      A: "The left half is solid red and the right half is solid blue, with a sharp edge in the middle",
      B: "A smooth blend from red to blue",
      C: "The top half is red and the bottom half is blue",
      D: "Red and blue blend only in a narrow band at the centre"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 19,
    q: "A university website contains a list of useful external resources. The developer wants links that a visitor has already opened to appear purple, while links that have not been visited should retain their normal appearance. a:visited { color: purple; } Which links will receive the purple text color?",
    options: {
      A: "Links currently under the mouse pointer.",
      B: "Links that have already been visited by the browser.",
      C: "Links that are currently being clicked.",
      D: "Links that are disabled."
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 20,
    q: "A developer is designing a website banner and wants to create a smooth colour transition from red on the left side to blue on the right side. They apply the following CSS style: background: linear-gradient(to right, red, blue); How will the background appear?",
    options: {
      A: "A smooth transition from red on the left to blue on the right",
      B: "The left half is solid red and the right half is solid blue",
      C: "A smooth transition from red at the top to blue at the bottom",
      D: "Solid blue only"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 21,
    q: 'An online bookstore displays several book titles inside a single container. The designer wants only the first paragraph inside the container to appear in bold. .books p:first-child { font-weight: bold; } <div class="books"> <p>HTML Basics</p> <p>CSS Fundamentals</p> <p>JavaScript Guide</p> </div> Which paragraph will appear in bold?',
    options: {
      A: "HTML Basics",
      B: "CSS Fundamentals",
      C: "JavaScript Guide",
      D: "All three paragraphs"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 22,
    q: "A developer is designing a webpage banner and wants to divide its background into two horizontal colour sections. The top 25% should be black, while the remaining 75% should be white. They use the following CSS code: background: linear-gradient(to bottom, black 0%, black 25%, white 25%, white 100%); How will the background appear?",
    options: {
      A: "The top quarter is solid black and the rest is solid white, with a sharp edge",
      B: "The top quarter fades smoothly from black to white",
      C: "The left quarter is black and the rest is white",
      D: "The bottom quarter is black and the rest is white"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 23,
    q: 'A college website displays the word "Important" before certain announcements. The developer wants to add this word using CSS without modifying the HTML content. .announcement::before { content: "Important: "; color: red; } What will happen?',
    options: {
      A: "The word appears after the announcement.",
      B: "The word appears before the announcement.",
      C: "The word replaces the announcement.",
      D: "The word appears only when the user clicks the announcement."
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 24,
    q: "A developer wants a banner's background colour to change gradually from left to right. Which direction should be used in the linear-gradient() function?",
    options: {
      A: "to bottom",
      B: "to right",
      C: "to top",
      D: "to left"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 25,
    q: "A news website displays long articles. The designer wants the first letter of every paragraph to appear larger and green to create a magazine-style appearance. p::first-letter { font-size: 35px; color: green; } Which part of the paragraph will receive the styling?",
    options: {
      A: "Every letter in the paragraph.",
      B: "Only the first letter of the paragraph.",
      C: "The first word of the paragraph.",
      D: "The last letter of the paragraph."
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 26,
    q: "A web developer wants all main headings on a college website to appear in red. The developer writes the following CSS rule: h1 { color: red; } Which option correctly identifies h1, color, and red, respectively?",
    options: {
      A: "Selector, property, value",
      B: "Property, selector, value",
      C: "Value, property, selector",
      D: "Declaration, property, selector"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 27,
    q: "A student selects a sentence on a webpage using the mouse. The developer wants the selected text to have a yellow background and black text. ::selection { background-color: yellow; color: black; } When will these styles be visible?",
    options: {
      A: "When the user selects text.",
      B: "When the webpage first loads.",
      C: "When the user moves the mouse over the text.",
      D: "When the user clicks the text once."
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 28,
    q: "A beginner is writing a CSS declaration inside a rule. Which symbol is used to separate a CSS property from its value?",
    options: {
      A: "Semicolon (;)",
      B: "Colon (:)",
      C: "Comma (,)",
      D: "Full stop (.)"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 29,
    q: "A college website displays introductory paragraphs on its homepage. The designer wants the first line of each paragraph to appear bold. p::first-line { font-weight: bold; } What determines which text belongs to the first line?",
    options: {
      A: "The first line entered in the HTML source code.",
      B: "The first sentence of the paragraph.",
      C: "The line as displayed according to the available layout width.",
      D: "The first five words of the paragraph."
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 30,
    q: "A developer is styling all paragraph elements on a webpage. They want the text size to be 16px and write the following CSS code: p { font-size: 16px; } In the CSS rule above, what is the part 'font-size: 16px;' called?",
    options: {
      A: "A declaration",
      B: "A selector",
      C: "A rule set",
      D: "A comment"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 31,
    q: "A web developer wants to add a 1-pixel solid red border around all content sections on a college website. The developer writes the following CSS rule: div { border: 1px solid red; } How should div, border, and 1px solid red be identified, respectively?",
    options: {
      A: "Selector, property, value",
      B: "Property, selector, value",
      C: "Selector, value, property",
      D: "Value, selector, property"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 32,
    q: "A developer is preparing a website theme and needs a red background that is fully opaque, with no transparency. Which declaration sets a fully opaque red background?",
    options: {
      A: "background-color: rgba(255, 0, 0, 0);",
      B: "background-color: rgba(0, 255, 0, 1);",
      C: "background-color: rgba(255, 0, 0, 1);",
      D: "background-color: rgba(255, 0, 0, 100);"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 33,
    q: "Scenario based description: A web developer wants to display text in black with 80% opacity. Which CSS declaration should be used?",
    options: {
      A: "color: rgba(255, 255, 255, 0.8);",
      B: "color: rgba(0, 0, 0, 8);",
      C: "color: rgba(0, 0, 0, 0.8);",
      D: "color: rgba(0, 0, 0, 0.2);"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 34,
    q: "A web developer is working with the CSS rgba() color function to control the appearance of text. The developer wants to understand the role of each value in the color declaration. What does the fourth value (0.6) represent in the following CSS declaration? color: rgba(34, 139, 34, 0.6);",
    options: {
      A: "The red intensity",
      B: "The blue intensity",
      C: "The alpha (opacity) value",
      D: "The brightness percentage in HSL"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 35,
    q: "A web developer wants to apply a white background to a webpage element while keeping it mostly transparent. Which CSS declaration should be used to set the background to white with 10% opacity?",
    options: {
      A: "background-color: rgba(0, 0, 0, 0.1);",
      B: "background-color: rgba(255, 255, 255, 0.9);",
      C: "background-color: rgba(255, 255, 255, 0.1);",
      D: "background-color: rgba(255, 255, 255, 10);"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 36,
    q: 'A web developer is styling a content section on a college website. The HTML element has an ID of main and two classes, box and large. <div id="main" class="box large">Content</div> Which CSS selector targets this element specifically by requiring both the box and large classes?',
    options: {
      A: "#large",
      B: ".main",
      C: "div#box",
      D: ".box.large"
    },
    ans: "D"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 37,
    q: 'A developer is designing a webpage heading and wants to apply a specific CSS style only to the heading that has the ID title. The HTML element is: <h1 id="title" class="head">Welcome</h1> Which selector targets this element specifically by its ID?',
    options: {
      A: ".head",
      B: "#head",
      C: ".title",
      D: "#title"
    },
    ans: "D"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 38,
    q: 'A developer is styling a navigation menu and wants to select a specific list item that has both an id of item1 and a class named active. The HTML element is: <li id="item1" class="active">Home</li> Which selector matches this element?',
    options: {
      A: "li#active",
      B: ".item1",
      C: "#active",
      D: "#item1.active"
    },
    ans: "D"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 39,
    q: 'A developer is creating a navigation menu for a college website. The developer wants to apply CSS only to the list item whose ID is item1. <li id="item1" class="active">Home</li> Which CSS selector should the developer use to target this element by its ID?',
    options: {
      A: "li#active",
      B: "#item1",
      C: "#active",
      D: "li.active"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 40,
    q: 'A web developer is designing a college website. The developer wants a particular paragraph to appear red using its ID, while another CSS rule sets paragraphs with the classes b, c, and d to green. The following CSS and HTML are used: #a { color: red; } .b.c.d { color: green; } <p id="a" class="b c d">Important Notice</p> What colour will the text Important Notice appear, assuming no other CSS rules affect it?',
    options: {
      A: "Green, because three classes outrank one ID",
      B: "Black, because the rules conflict",
      C: "Red, because one ID selector outranks any number of class selectors",
      D: "Green, because it is declared last"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 41,
    q: "A developer writes four selectors to style the same paragraph. Which selector has the highest specificity?",
    options: {
      A: "p",
      B: ".notice",
      C: "#intro",
      D: "div"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 42,
    q: 'A developer is debugging a paragraph whose text colour is controlled by both an ID selector and an inline style. The developer checks the following CSS and HTML. #t { color: red; } <p id="t" style="color: blue;">Text</p> Which colour is applied to the paragraph text?',
    options: {
      A: "Red, because an ID selector beats inline styles",
      B: "Black, because the rules conflict",
      C: "Blue, because inline styles outrank ID selectors",
      D: "Purple, because the colours are blended"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 43,
    q: "A paragraph has the class name notice. The stylesheet contains the rules p { color: blue; } and .notice { color: green; }. Which colour will the paragraph text have, assuming no other rules apply?",
    options: {
      A: "Blue, because element selectors always win",
      B: "Green, because a class selector has higher specificity than an element selector",
      C: "Red, because class selectors use red by default",
      D: "Black, because both rules cancel each other"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 44,
    q: 'A developer is working on a webpage and wants to set the heading font size using an external stylesheet. Later, they add an internal stylesheet to change the same heading\'s font size. The external stylesheet (styles.css) contains: h1 { font-size: 20px; } <head> <link rel="stylesheet" href="styles.css"> <style> h1 { font-size: 30px; } </style> </head> <body> <h1>Title</h1> </body> What will be the computed font size of the heading "Title"?',
    options: {
      A: "20px, because external CSS always overrides internal CSS",
      B: "30px, because the internal rule comes later and has equal specificity",
      C: "Default size, because conflicting rules are ignored",
      D: "25px, because the sizes are averaged"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 45,
    q: 'A developer is styling a paragraph on a webpage. They have applied a pink background using an internal stylesheet but want this particular paragraph to have a yellow background. They write the following HTML and CSS code: <style> p { background: pink; } </style> <p style="background: yellow;">Hello</p> What is the background colour of the paragraph?',
    options: {
      A: "Pink, because internal CSS overrides inline CSS",
      B: "Yellow, because inline styles have higher priority than internal styles",
      C: "White, because the rules conflict",
      D: "Orange, because the colours are blended"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 46,
    q: 'A page uses an important declaration in the external stylesheet. styles.css contains: p { color: blue !important; } <p style="color: red;">Welcome</p> What colour is the text Welcome?',
    options: {
      A: "Red, because inline always wins over everything",
      B: "Blue, because !important in a stylesheet overrides a normal inline declaration",
      C: "Black, because the rules conflict",
      D: "Purple, because the colours are blended"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 47,
    q: "Two CSS rules have the same selector and the same specificity. Both set the text colour, and neither uses !important. If the second rule appears later in the stylesheet, which rule normally takes effect?",
    options: {
      A: "The first rule",
      B: "The second rule",
      C: "Both colours are mixed",
      D: "Neither rule is applied"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 48,
    q: 'A web developer defines a font stack in a CSS stylesheet to ensure that text remains readable across different devices. Consider the following CSS declaration. body { font-family: "Roboto", "Helvetica", serif; } If a visitor\'s device has neither Roboto nor Helvetica installed, which font will the browser use?',
    options: {
      A: "The default sans-serif font",
      B: "The browser's default serif font",
      C: "No text is displayed",
      D: "The browser reports an error"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 49,
    q: "A developer is designing a website and specifies multiple font options so that the text remains readable across different devices. They write the following CSS code: body { font-family: Verdana, Tahoma, sans-serif; } A visitor opens the website on a device where Verdana is installed. Which font will the browser use to display the text?",
    options: {
      A: "Tahoma",
      B: "Verdana",
      C: "sans-serif",
      D: "A random font from the list"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 50,
    q: 'A developer is creating a website and wants to use Open Sans as the primary font, with Georgia and a generic serif font as fallback options. They write the following CSS code: body { font-family: "Open Sans", Georgia, serif; } A visitor opens the website on a device where Open Sans is not installed, but Georgia is available. Which font will the browser use to display the text?',
    options: {
      A: "The default serif font",
      B: "Georgia",
      C: "Open Sans, downloaded automatically",
      D: "Arial"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 51,
    q: "A developer is setting a fallback font stack for a website. The first font has a name containing spaces, so the developer needs to write the font-family declaration correctly. Which declaration correctly lists a font whose name contains spaces?",
    options: {
      A: "font-family: Times New Roman serif;",
      B: 'font-family: "Times New Roman", serif;',
      C: "font-family: [Times New Roman], serif;",
      D: 'font-family = "Times New Roman", serif;'
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 52,
    q: 'A developer is designing a webpage with a parent container and a paragraph inside it. The parent container has a font size of 20px, and the developer wants the paragraph text to be 1.5 times the parent\'s font size. They apply the following CSS code: .parent { font-size: 20px; } .child { font-size: 1.5em; } <div class="parent"> <p class="child">Text</p> </div> What is the computed font size of the paragraph?',
    options: {
      A: "24px",
      B: "20px",
      C: "1.5px",
      D: "30px"
    },
    ans: "D"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 53,
    q: "The root HTML element has a font size of 16px. A heading is styled with font-size: 1.5rem;. What is the computed font size of the heading?",
    options: {
      A: "16px",
      B: "20px",
      C: "24px",
      D: "32px"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 54,
    q: "A developer is designing a webpage and sets the root HTML font size to 10px. They want all paragraph elements to have a font size of 1.6rem and write the following CSS code: html { font-size: 10px; } p { font-size: 1.6rem; } What is the computed font size of a paragraph?",
    options: {
      A: "10px",
      B: "1.6px",
      C: "26px",
      D: "16px"
    },
    ans: "D"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 55,
    q: 'Scenario based description: A web developer is designing a webpage with nested elements and uses different CSS units to control their font sizes. The browser\'s root font size is set to the default of 16px. Consider the following HTML and CSS code. .parent { font-size: 40px; } .child { font-size: 2rem; } <div class="parent"> <p class="child">Text</p> </div> What is the computed font size of the paragraph?',
    options: {
      A: "80px",
      B: "40px",
      C: "2px",
      D: "32px"
    },
    ans: "D"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 56,
    q: "A developer is creating a navigation link on a college website. When a visitor selects the link, the destination should open in a separate browsing context. How can you open a link in a new tab or window?",
    options: {
      A: '<a href="url" new>',
      B: 'a href="url" target="new">',
      C: '<a href="url" target="_blank">',
      D: '<a href="url" target="">'
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 57,
    q: "A developer is building a web application that needs to retrieve information from a server and submit form data. The developer wants to understand how the two common HTTP methods differ. What is the difference between the GET method and the POST method in HTTP?",
    options: {
      A: "GET requests are used to retrieve data, while POST requests are used to send data to the server",
      B: "GET requests are used to send data to the server, while POST requests are used to retrieve data",
      C: "They are both used to retrieve data",
      D: "None of the Above"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 58,
    q: "A student tries to open a page on a college website, but the requested page does not exist at that URL. The server returns an HTTP response status code. What does an HTTP response status code of 404 indicate?",
    options: {
      A: "Request was permanently redirected",
      B: "Server is working perfectly",
      C: "User is unauthorized",
      D: "Requested resource was not found"
    },
    ans: "D"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 59,
    q: "A user tries to access a protected page without providing valid authentication credentials. The server returns a status code indicating that authentication is required. Which HTTP status code indicates that authentication is required?",
    options: {
      A: "400",
      B: "401",
      C: "402",
      D: "403"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 60,
    q: "A college website displays a set of course names. The names are not arranged in any particular order, and the developer wants bullet points before them. Which HTML element should be used?",
    options: {
      A: "<ul>",
      B: "<ol>",
      C: "<li>",
      D: "<dl>"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 61,
    q: "A student portal includes a recorded lecture. The developer wants students to play, pause, and adjust the playback using the browser's built-in controls. Which markup is suitable?",
    options: {
      A: '<video src="lecture.mp4" controls></video>',
      B: '<img src="lecture.mp4">',
      C: '<audio src="lecture.mp4"></audio>',
      D: '<media src="lecture.mp4">'
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 62,
    q: "A news website provides an interview recording in MP3 format. The developer needs an audio player with built-in playback controls. Which code should be used?",
    options: {
      A: '<audio src="interview.mp3" controls></audio>',
      B: '<video src="interview.mp3" controls></video>',
      C: '<img src="interview.mp3">',
      D: '<link src="interview.mp3">'
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 63,
    q: "A registration form asks visitors to enter their email address. The developer wants the browser to provide basic email-format validation when the form is submitted. Which input type should be selected?",
    options: {
      A: 'type="text"',
      B: 'type="email"',
      C: 'type="number"',
      D: 'type="password"'
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 64,
    q: "A workshop registration form must not be submitted if the participant has left the name field empty. Which attribute should the developer add to that input?",
    options: {
      A: "checked",
      B: "required",
      C: "selected",
      D: "multiple"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 65,
    q: "A company wants its logo to appear as a small icon in the browser tab when users open its website. Which code should be placed inside the document's head section?",
    options: {
      A: '<link rel="icon" href="logo.png">',
      B: '<img rel="icon" src="logo.png">',
      C: '<meta name="logo" content="logo.png">',
      D: '<icon src="logo.png">'
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 66,
    q: "A travel website wants to provide search engines with a short description of its page that may appear in search results. Which markup should the developer add in the head section?",
    options: {
      A: '<meta name="description" content="Travel packages and guides">',
      B: "<footer>Travel packages and guides</footer>",
      C: "<h1>Travel packages and guides</h1>",
      D: '<meta name="keywords" content="summary only">'
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 67,
    q: "A developer tests a webpage on a mobile phone and notices that the page is displayed as a scaled-down desktop layout. Which viewport declaration should be added to support the device's screen width?",
    options: {
      A: '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
      B: '<meta name="screen" content="mobile">',
      C: '<meta name="width" content="100%">',
      D: '<meta name="responsive" content="true">'
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 68,
    q: "A team is planning a food-delivery app. Before drawing screens, the team interviews customers to learn how they search for restaurants and place orders. Which approach is the team following?",
    options: {
      A: "User-centered design",
      B: "Decoration-centered design",
      C: "Code-centered design",
      D: "Database-centered design"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 69,
    q: "A designer is reviewing a shopping app's buttons, icons, menus, and colors because these are the visible parts customers interact with. Which area is the designer mainly reviewing?",
    options: {
      A: "User Experience (UX)",
      B: "User Interface (UI)",
      C: "Search Engine Optimization",
      D: "Web hosting"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 70,
    q: "A company asks customers whether its app is easy to use, how they feel while ordering, and whether the process meets their expectations. Which concept is the company evaluating?",
    options: {
      A: "User Experience (UX)",
      B: "HTML semantics",
      C: "Domain hosting",
      D: "CSS specificity"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 71,
    q: "Users abandon an online checkout because it contains many confusing steps. Which change would most directly improve their experience?",
    options: {
      A: "Add more decorative animations",
      B: "Remove unnecessary steps and provide clear instructions",
      C: "Replace labels with technical terms",
      D: "Hide the order summary"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 72,
    q: "A learning website highlights new lessons, progress, and useful reminders in a clear way. The aim is to encourage learners to continue using the platform. Which outcome is the design supporting?",
    options: {
      A: "User engagement",
      B: "File compression",
      C: "Database indexing",
      D: "Domain registration"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 73,
    q: "A team observes people using a library website and notes that visitors struggle to locate the book-renewal option. What should the team use this information for?",
    options: {
      A: "To understand users' goals and difficulties",
      B: "To choose colors without user input",
      C: "To avoid usability testing",
      D: "To remove all navigation options"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 74,
    q: "A new staff member can complete tasks quickly after learning a dashboard, but initially struggles to identify the correct icons because their meanings are unclear. What does this situation indicate?",
    options: {
      A: "The interface may be efficient but is not sufficiently intuitive",
      B: "The interface is intuitive because the task is quick",
      C: "The interface is responsive because icons are used",
      D: "The interface has good SEO"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 75,
    q: "New users of an accounting app cannot find the Save action because it is hidden among many advanced options. Which design change is most appropriate?",
    options: {
      A: "Make the common Save action easy to locate",
      B: "Add more advanced options to the same menu",
      C: "Remove labels from all actions",
      D: "Make the Save action smaller"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 76,
    q: "A banking website uses the same style, color, and placement for its primary action button on every page. Which interface principle is demonstrated?",
    options: {
      A: "Consistency",
      B: "Randomness",
      C: "Complexity",
      D: "Decoration"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 77,
    q: "A shopping website provides meaningful alternative text for product images so that screen-reader users can understand them. Which principle is being supported?",
    options: {
      A: "Accessibility",
      B: "Animation",
      C: "Specificity",
      D: "Visual decoration"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 78,
    q: "After a user submits a contact form, the website displays a message confirming that the form was received. Which design principle does this demonstrate?",
    options: {
      A: "Feedback",
      B: "Constraint",
      C: "Minimalism",
      D: "Typography"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 79,
    q: "A news page removes unrelated banners and keeps only the article, headings, and necessary navigation. Which design principle is the developer applying?",
    options: {
      A: "Simplicity",
      B: "Inconsistency",
      C: "Visual noise",
      D: "Complexity"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 80,
    q: "An online booking form shows the accepted date format and prevents users from selecting dates in the past. Which design goal is most directly supported?",
    options: {
      A: "Error prevention",
      B: "Decorative consistency",
      C: "Brand awareness",
      D: "Animation quality"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 81,
    q: "In a payment form, the Pay button remains disabled until the required card details are entered. Which design concept is being used?",
    options: {
      A: "Constraint",
      B: "Feedback delay",
      C: "Typography hierarchy",
      D: "Navigation style"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 82,
    q: "A team asks test participants to find a product and complete a purchase without assistance. The team records whether participants can complete the task easily. What is being evaluated?",
    options: {
      A: "Usability",
      B: "Number of page colors",
      C: "Source-code file size",
      D: "Number of developers"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 83,
    q: "A website calls the same section 'My Account' on one page and 'User Area' on another, causing visitors to think they are different sections. Which principle should be improved?",
    options: {
      A: "Consistency",
      B: "Error generation",
      C: "Complexity",
      D: "Visual decoration"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 84,
    q: "A portfolio website uses generous empty space, simple typography, and only the content needed to introduce the designer's work. Which style does this represent?",
    options: {
      A: "Minimalist design",
      B: "Skeuomorphic design",
      C: "Dense dashboard design",
      D: "Retro collage design"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 85,
    q: "A mobile app uses solid color blocks, simple icons, and basic shapes without realistic textures or heavy shadows. Which style is being used?",
    options: {
      A: "Flat design",
      B: "Photorealistic design",
      C: "Skeuomorphism",
      D: "Textured collage design"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 86,
    q: "A university website groups pages under clear menu labels such as Admissions, Courses, and Campus Life. Which design approach is most clearly being used?",
    options: {
      A: "Navigation-based design",
      B: "Random placement",
      C: "Decorative-only design",
      D: "Image-only design"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 87,
    q: "A visitor needs to contact a service provider but cannot find the Contact page because the website uses unclear menu labels. Which design practice should the developer follow to make navigation easier?",
    options: {
      A: "Designing a user-friendly interface",
      B: "Hiding navigation options",
      C: "Using unlabeled controls",
      D: "Adding visual clutter"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 88,
    q: "A designer removes unnecessary borders, decorative icons, and extra text so that visitors can focus on the main content. Which style best matches this decision?",
    options: {
      A: "Minimalist design",
      B: "Complex ornamental design",
      C: "Skeuomorphic design",
      D: "Dense visual design"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 89,
    q: "A visitor opens a website for the first time and wants to find its Services and Contact pages. The website displays a main menu at the top with familiar labels such as Home, Services, and Contact. How does this design help the visitor?",
    options: {
      A: "Visitors can predict where to find important sections",
      B: "Visitors must guess where pages are located",
      C: "The site no longer needs headings",
      D: "The site automatically validates forms"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 90,
    q: "A company redesigns its website so that headings, buttons, and spacing follow the same visual rules on every page. What is the most likely benefit?",
    options: {
      A: "The interface feels consistent across pages",
      B: "Navigation becomes random",
      C: "Content becomes inaccessible by default",
      D: "Forms become automatically validated"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 91,
    q: "A designer checks that text is readable, links are easy to identify, and all menu items can be reached using a keyboard. What is the designer improving?",
    options: {
      A: "User-friendliness and accessibility",
      B: "Image compression",
      C: "Database speed",
      D: "Domain security"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 92,
    q: "A developer is designing a webpage and wants to apply the same blue text color to all paragraph elements. Which part of the CSS rule identifies the HTML elements that will receive this styling? p { color: blue; }",
    options: {
      A: "p",
      B: "color",
      C: "blue",
      D: "{ }"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 93,
    q: "A developer is styling a warning message and wants to change the text color to red. In the given CSS declaration, which word specifies the property being applied? .warning{ color: red; }",
    options: {
      A: "red",
      B: "color",
      C: ";",
      D: "warning"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 94,
    q: "A company wants the same stylesheet to control the appearance of twenty webpages. The developer creates a separate `.css` file and links it to each page. Which type of CSS is being used?",
    options: {
      A: "Inline CSS",
      B: "Internal CSS",
      C: "External CSS",
      D: "Browser CSS"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 95,
    q: "A college wants to create a website where students can view notices, download study materials and check examination schedules. Which technology area will help develop this website?",
    options: {
      A: "Web Technologies",
      B: "Operating Systems",
      C: "Database Hardware",
      D: "Computer Networks only"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 96,
    q: "A student is researching how websites evolved from simple pages containing only text and hyperlinks to interactive platforms. Which development made this possible?",
    options: {
      A: "Removal of web browsers",
      B: "Evolution of the World Wide Web",
      C: "Replacement of the Internet",
      D: "Removal of HTML"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 97,
    q: "A student sends a request from a laptop to access an online library hosted on a remote server. Which infrastructure allows this communication?",
    options: {
      A: "Printer architecture",
      B: "File management system",
      C: "Internet architecture",
      D: "Operating system architecture"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 98,
    q: "A developer creates buttons, navigation menus and product cards that users can see and interact with on an e-commerce website. Which part is being developed?",
    options: {
      A: "Database",
      B: "Backend",
      C: "Frontend",
      D: "Server infrastructure"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 99,
    q: "An online examination system verifies student login details and retrieves examination records from a database. Which part handles these operations?",
    options: {
      A: "Frontend",
      B: "HTML structure",
      C: "CSS styling",
      D: "Backend"
    },
    ans: "D"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 100,
    q: "A school creates a website containing its address, contact details and introduction. The information remains the same for every visitor. Which type of website is most suitable?",
    options: {
      A: "Static website",
      B: "Dynamic website",
      C: "Web application",
      D: "Database-driven website"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 101,
    q: "An online shopping website displays different product recommendations based on each user's browsing history. Which type of website is being used?",
    options: {
      A: "Static website",
      B: "Dynamic website",
      C: "Offline website",
      D: "Text-only website"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 102,
    q: "A developer needs to create a simple portfolio website with fixed information and no login functionality. Which approach would be more suitable?",
    options: {
      A: "Dynamic website with a database",
      B: "Complex web application",
      C: "Static website",
      D: "Real-time web application"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 103,
    q: "A company wants to develop an employee management application. Before writing code, the team collects information about employee requirements and expected features. Which lifecycle stage is this?",
    options: {
      A: "Requirement Analysis",
      B: "Deployment",
      C: "Maintenance",
      D: "Testing"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 104,
    q: "After collecting requirements, a development team prepares page layouts, database structures and the overall application design. Which stage are they performing?",
    options: {
      A: "Testing",
      B: "Design",
      C: "Deployment",
      D: "Maintenance"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 105,
    q: "A developer starts writing HTML, CSS and backend code based on the approved design of a college website. Which stage does this represent?",
    options: {
      A: "Requirement Analysis",
      B: "Maintenance",
      C: "Development",
      D: "Planning"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 106,
    q: "A newly developed website is checked for broken links, incorrect login functionality and calculation errors before release. Which stage is being performed?",
    options: {
      A: "Design",
      B: "Deployment",
      C: "Requirement Analysis",
      D: "Testing"
    },
    ans: "D"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 107,
    q: "After successful testing, a company makes its web application available to employees through its official server. Which stage is this?",
    options: {
      A: "Deployment",
      B: "Requirement Analysis",
      C: "Design",
      D: "Development"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 108,
    q: "A university website is already live. The development team regularly fixes bugs and updates examination information. Which lifecycle stage does this represent?",
    options: {
      A: "Planning",
      B: "Maintenance",
      C: "Design",
      D: "Initial development"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 109,
    q: "A student enters www.example.com in Google Chrome to access a website. What is the primary role of Chrome in this situation?",
    options: {
      A: "Store website files permanently",
      B: "Develop backend code",
      C: "Manage the website database",
      D: "Retrieve and display web content"
    },
    ans: "D"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 110,
    q: "A user opens a website in a browser. Which language is used to create the basic structure of the webpage?",
    options: {
      A: "CSS",
      B: "HTML",
      C: "Python",
      D: "Javascript"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 111,
    q: "A browser reads the CSS rules in a webpage and represents them as objects that scripts can access and modify. What is this representation called?",
    options: {
      A: "JavaScript execution",
      B: "CSS styling",
      C: "File downloading",
      D: "CSSOM (CSS Object Model)"
    },
    ans: "D"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 112,
    q: "A developer adds a large background image to a webpage. The browser needs to paint the image and other visual elements on the screen. Which rendering stage is responsible for this?",
    options: {
      A: "Requirement analysis",
      B: "DNS resolution",
      C: "HTTP processing",
      D: "Painting"
    },
    ans: "D"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 113,
    q: "A developer notices that a button is not appearing in the expected position. Which browser tool can help inspect the button's HTML and applied CSS properties?",
    options: {
      A: "Elements panel",
      B: "Network panel",
      C: "Console panel",
      D: "History panel"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 114,
    q: "A website takes a long time to load its product images. A developer wants to check the time taken by individual file requests. Which panel is most useful?",
    options: {
      A: "Elements",
      B: "Console",
      C: "Network",
      D: "Application"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 115,
    q: "A developer wants to test how a college website looks on different mobile screen sizes without using an actual mobile phone. Which browser Developer Tools feature should be used?",
    options: {
      A: "View Page Source",
      B: "Browser History",
      C: "Download Manager",
      D: "Device Toolbar"
    },
    ans: "D"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 116,
    q: "A user enters personal banking details while accessing an online banking website. Which protocol provides encrypted communication between the browser and server?",
    options: {
      A: "HTTPS",
      B: "HTTP",
      C: "FTP",
      D: "SMTP"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 117,
    q: "A developer is testing a website using an unencrypted HTTP connection. What is the main security limitation of this protocol?",
    options: {
      A: "It cannot display HTML",
      B: "Data is not encrypted by HTTP itself",
      C: "It cannot transfer images",
      D: "It does not support GET requests"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 118,
    q: "A student successfully opens the result page after requesting examination results. Which HTTP status code normally indicates a successful request?",
    options: {
      A: "404",
      B: "500",
      C: "200",
      D: "403"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 119,
    q: "A user enters a URL that points to a webpage that does not exist on the server. Which HTTP status code is normally returned?",
    options: {
      A: "200",
      B: "301",
      C: "500",
      D: "404"
    },
    ans: "D"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 120,
    q: "A website server encounters an unexpected internal error while processing a user's request. Which status code indicates this problem?",
    options: {
      A: "500",
      B: "200",
      C: "404",
      D: "301"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 121,
    q: "A browser sends an HTTP request to a server. Which request header identifies the client software and commonly includes the browser name and version?",
    options: {
      A: "Request headers",
      B: "Response body",
      C: "HTML footer",
      D: "URL fragment"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 122,
    q: "A user enters www.college.edu into a browser. The browser needs to identify the server's IP address to establish communication. Which service helps perform this task?",
    options: {
      A: "HTTP",
      B: "DNS",
      C: "HTML",
      D: "CSS"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 123,
    q: "A developer is designing a travel website and wants a mountain photograph to cover the entire hero section without leaving any empty space. Which CSS property should be used?",
    options: {
      A: "background-repeat: cover;",
      B: "background-size: cover;",
      C: "background-position: cover;",
      D: "background-image: fill;"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 124,
    q: "An online shopping website uses a background pattern, but the pattern is repeating both horizontally and vertically. The designer wants it to repeat only horizontally. Which declaration should be applied?",
    options: {
      A: "background-repeat: repeat-y;",
      B: "background-repeat: no-repeat;",
      C: "background-repeat: repeat-x;",
      D: "background-size: repeat;"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 125,
    q: "A developer adds a background image to a webpage. When the user scrolls down, the image also moves. The designer wants the image to remain fixed while the content scrolls. Which property should be used?",
    options: {
      A: "background-position: fixed;",
      B: "background-attachment: fixed;",
      C: "position: fixed;",
      D: "background-repeat: fixed;"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 126,
    q: 'A webpage contains a section with a background image. By default, the image appears at the top-left corner. The requirement is to position the background image exactly at the center of the section. Which CSS declaration should be applied? .banner { height: 300px; background-image: url("banner.jpg"); }',
    options: {
      A: "background-position: center;",
      B: "background-size: center;",
      C: "background-attachment: center;",
      D: "background-repeat: center;"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 127,
    q: 'A developer is designing the homepage of a travel website. The homepage should display a scenic mountain image behind the welcome message instead of using a plain background color. Which CSS property should be used? .homepage { /* Set a mountain image as the background */ }',
    options: {
      A: 'background-color: url("mountain.jpg");',
      B: 'background-style: url("mountain.jpg");',
      C: 'image-background: url("mountain.jpg");',
      D: 'background-image: url("mountain.jpg");'
    },
    ans: "D"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 128,
    q: 'A developer is designing a website banner that needs two background images: a company logo and a decorative pattern. Both images should appear in the same section. Which CSS declaration correctly applies multiple background images? .website-banner { /* Apply both logo.png and pattern.png */ }',
    options: {
      A: 'background-image: url("logo.png"), url("pattern.png");',
      B: 'background-image: url("logo.png" + "pattern.png");',
      C: 'background: url("logo.png" and "pattern.png");',
      D: 'background-repeat: url("logo.png"), url("pattern.png");'
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 129,
    q: 'A developer is designing a promotional card and wants its background image to appear exactly 300px wide and 150px high, regardless of the original image dimensions. Which CSS declaration should be used? .promo-card { background-image: url("discount.jpg"); /* Set background image dimensions */ }',
    options: {
      A: "background-size: 300px 150px;",
      B: "background-size: 300% 150%;",
      C: "background-position: 300px 150px;",
      D: "background-repeat: 300px 150px;"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 130,
    q: "A developer is creating a notification card and wants its top border to be red while the remaining borders stay gray. Which CSS property allows this customization?",
    options: {
      A: "border-color-top",
      B: "border-top-color",
      C: "border-style-top",
      D: "border-color-all"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 131,
    q: "A developer is creating a profile picture that should appear circular instead of square. .profile-image { width: 150px; height: 150px; } Which CSS declaration should be added?",
    options: {
      A: "border: 2px solid black;",
      B: "border-radius: 50%;",
      C: "border-style: round;",
      D: "border-width: 50%;"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 132,
    q: "A developer is designing a navigation menu and wants to add a horizontal line only below each menu item. .menu-item { padding: 10px; } Which declaration should be used?",
    options: {
      A: "border-top: 1px solid black;",
      B: "border-bottom: 1px solid black;",
      C: "border-left: 1px solid black;",
      D: "border-right: 1px solid black;"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 133,
    q: "A developer wants to make the border around a product card thicker without changing its color or style. .product-card { border: 2px solid black; } Which declaration should be changed to increase the border thickness?",
    options: {
      A: "border-color",
      B: "border-style",
      C: "border-width",
      D: "border-radius"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 134,
    q: "A developer creates a card with a width of 300px and a height of 200px. The developer applies the following CSS: .card { border-radius: 20px; } What will happen to the card's corners?",
    options: {
      A: "Only the top-left corner will become rounded.",
      B: "All four corners will have a 20px radius.",
      C: "Only the bottom corners will become rounded.",
      D: "The card will become circular."
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 135,
    q: "A developer writes the following CSS for a pricing card, but the border does not appear. .pricing-card { border: 3px black; } What is missing from the declaration?",
    options: {
      A: "Border radius",
      B: "Border style",
      C: "Border spacing",
      D: "Border position"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 136,
    q: "A developer creates a card and wants its top border to be thicker than the other three borders. Which CSS declaration will achieve this?",
    options: {
      A: "border-width: 5px;",
      B: "border-top-width: 5px;",
      C: "border-bottom-width: 5px;",
      D: "border-style: 5px;"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 137,
    q: "A developer wants to create a visible gap between a button's border and its outline to make the button stand out. Which CSS property should be used?",
    options: {
      A: "border-spacing",
      B: "outline-width",
      C: "outline-offset",
      D: "margin-outline"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 138,
    q: "A developer notices that adding padding and borders makes several product cards larger than their specified dimensions. They want the declared width and height to include content, padding, and border. Which CSS declaration should they use?",
    options: {
      A: "box-sizing: content-box;",
      B: "box-sizing: border-box;",
      C: "display: border-box;",
      D: "width-sizing: fixed;"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 139,
    q: "Two adjacent block-level elements are in normal document flow. Their vertical margins meet, and no border, padding, inline content, or other separator prevents collapsing. What can happen to their adjoining vertical margins?",
    options: {
      A: "Margin inheritance",
      B: "Margin collapse",
      C: "Padding collapse",
      D: "Border merging"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 140,
    q: "A developer creates a product card with a width of 300px and adds 20px padding on both left and right sides. The default box-sizing value is used. What will be the total width of the card, excluding borders and margins?",
    options: {
      A: "300px",
      B: "320px",
      C: "340px",
      D: "360px"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 141,
    q: "A developer applies margin: 20px auto; to a container with a defined width. The container becomes horizontally centered inside its parent. What does the auto value control in this declaration?",
    options: {
      A: "Vertical margins",
      B: "Horizontal margins",
      C: "Padding on both sides",
      D: "Border thickness"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 142,
    q: "A developer is designing a product card for an online shopping website. The card must maintain a total width of 400px, including its padding and borders. The developer applies box-sizing: border-box and adds 20px padding and 5px borders on both the left and right sides. What will be the actual content width inside the card? .product-card { width: 400px; padding: 20px; border: 5px solid black; box-sizing: border-box; }",
    options: {
      A: "400px",
      B: "360px",
      C: "350px",
      D: "370px"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 143,
    q: "A developer is designing a navigation menu where each menu item should appear on a separate line and occupy the available horizontal space. Which display value is most appropriate?",
    options: {
      A: "inline",
      B: "block",
      C: "none",
      D: "contents"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 144,
    q: "A developer is designing an e-commerce website. After a promotional offer expires, the developer wants to remove its banner completely so that no empty space remains where the banner was displayed. Which CSS declaration should be applied?",
    options: {
      A: "visibility: hidden;",
      B: "opacity: 0;",
      C: "display: none;",
      D: "position: hidden;"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 145,
    q: "A developer is designing a website navigation bar with three buttons: Home, About, and Contact. The buttons should appear on the same line, and the developer should be able to set a custom width and height for each button. Which CSS display value should be used?",
    options: {
      A: "inline",
      B: "inline-block",
      C: "none",
      D: "contents"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 146,
    q: "A developer creates a logo with a custom width and height. However, the logo is not accepting the specified dimensions because it is displayed as an inline element. .logo { display: inline; width: 150px; height: 60px; } Which declaration should replace display: inline to apply the custom dimensions while keeping the logo on the same line as other elements?",
    options: {
      A: "display: block;",
      B: "display: inline-block;",
      C: "display: none;",
      D: "display: contents;"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 147,
    q: "A user opens an online shopping website, selects a product and requests its details. In this situation, what acts as the client?",
    options: {
      A: "Web browser",
      B: "Web server",
      C: "Database server",
      D: "Hosting server"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 148,
    q: "An online banking application receives a login request and checks the user's credentials before responding. Which component performs this processing?",
    options: {
      A: "Client browser",
      B: "Backend server",
      C: "Monitor",
      D: "Keyboard"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 149,
    q: "A student opens a college website to view the available courses. The browser requests course information from the server without submitting new data. Which HTTP method is most appropriate?",
    options: {
      A: "POST",
      B: "DELETE",
      C: "GET",
      D: "PUT"
    },
    ans: "C"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 150,
    q: "A user fills out a registration form and submits their name, email and password to the server. Which HTTP method is generally used?",
    options: {
      A: "GET",
      B: "PUT",
      C: "DELETE",
      D: "POST"
    },
    ans: "D"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 151,
    q: "An administrator edits the complete profile information of an employee and sends the updated representation to the server. Which HTTP method is most appropriate?",
    options: {
      A: "PUT",
      B: "GET",
      C: "POST",
      D: "DELETE"
    },
    ans: "A"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 152,
    q: "An administrator wants to remove an outdated course record from an application through an API. Which HTTP method should be used?",
    options: {
      A: "GET",
      B: "DELETE",
      C: "POST",
      D: "PUT"
    },
    ans: "B"
  },
  {
    unit: "UNIT 4",
    set: "Set 2",
    num: 153,
    q: "A student opens an online result portal. The browser sends a request to the server, and the server returns the requested result page. Which communication model is being used?",
    options: {
      A: "Peer-to-peer model",
      B: "HTTP request-response model",
      C: "Offline communication model",
      D: "File transfer model"
    },
    ans: "B"
  }
];
