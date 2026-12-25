// Unit 5: Bootstrap 5, DevTools & Web Deployment (49 Questions)
window.UNIT5_QUESTIONS = [
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 1,
    topic: "Bootstrap Containers",
    q: "A page layout should be full width on phones but switch to a fixed maximum width from the md breakpoint upward. Which container class fits?",
    options: { A: ".row", B: ".container-fluid", C: ".container-md", D: ".container-xxl" },
    ans: "C"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 2,
    topic: "Bootstrap Grid",
    q: "How many columns does the Bootstrap 5 grid divide each row into?",
    options: { A: "6", B: "10", C: "16", D: "12" },
    ans: "D"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 3,
    topic: "Bootstrap Grid",
    q: 'Three <div class="col"> elements are placed in one .row without any numbers. How does Bootstrap size them?',
    options: {
      A: "Only the first column is visible",
      B: "Three columns of equal width",
      C: "Widths are random until a breakpoint is added",
      D: "Each column is 12 columns wide and they stack"
    },
    ans: "B"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 4,
    topic: "Bootstrap Grid",
    q: "A developer wants a product list to show exactly three cards per row from the md breakpoint upward, without setting a class on every card. Which class on the row achieves this?",
    options: { A: "row-md-3", B: "cols-md-3", C: "row-cols-md-3", D: "col-md-3" },
    ans: "C"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 5,
    topic: "Bootstrap Offsets",
    q: "Which combination centres a single col-md-4 column inside a 12-column row on medium and larger screens?",
    options: {
      A: "col-md-4 mx-md-12",
      B: "col-md-4 offset-md-4",
      C: "col-md-4 center-md",
      D: "col-md-4 push-md-4"
    },
    ans: "B"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 6,
    topic: "Bootstrap Gutters",
    q: "Which class removes the gutters (spacing) between the columns of a Bootstrap row?",
    options: { A: "gap-none", B: "m-0 only on the container", C: "g-0", D: "no-gutter" },
    ans: "C"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 7,
    topic: "Bootstrap Display Utilities",
    q: "An element should be hidden on large screens (992px and wider) but visible on smaller screens. Which class does this?",
    options: { A: "d-none d-sm-block", B: "invisible-lg", C: "d-lg-block", D: "d-lg-none" },
    ans: "D"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 8,
    topic: "Bootstrap Breakpoints",
    q: "In Bootstrap 5, from which screen width does the xl breakpoint start?",
    options: { A: "992px", B: "1200px", C: "768px", D: "576px" },
    ans: "B"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 9,
    topic: "Bootstrap CDN",
    q: "Where should the Bootstrap CSS CDN link normally be placed in an HTML page?",
    options: {
      A: "At the end of the body using an img tag",
      B: "Inside the footer element using a div tag",
      C: "Inside the head element using a link tag",
      D: "After the closing html tag"
    },
    ans: "C"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 10,
    topic: "Bootstrap JS",
    q: "A page uses a dropdown and a collapsible navbar. Which script file includes both the Bootstrap JavaScript components and Popper?",
    options: { A: "bootstrap.min.css", B: "popper-only.css", C: "jquery.slim.js", D: "bootstrap.bundle.min.js" },
    ans: "D"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 11,
    topic: "Bootstrap Typography",
    q: "Which Bootstrap 5 class aligns text to the right?",
    options: { A: "align-right", B: "text-end", C: "text-right", D: "text-start" },
    ans: "B"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 12,
    topic: "Bootstrap Typography",
    q: "Which class makes text bold in Bootstrap 5?",
    options: { A: "bold-text", B: "font-bold", C: "text-strong", D: "fw-bold" },
    ans: "D"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 13,
    topic: "Bootstrap Spacing",
    q: "A fixed-width block element must be centred horizontally. Which utility class helps?",
    options: { A: "align-middle", B: "text-center on the block itself", C: "mx-auto", D: "my-auto" },
    ans: "C"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 14,
    topic: "Bootstrap Flex",
    q: "A header uses d-flex. Which extra class pushes the logo to the far left and the menu to the far right?",
    options: { A: "align-items-between", B: "d-between", C: "justify-content-between", D: "flex-spread" },
    ans: "C"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 15,
    topic: "Bootstrap Flex",
    q: "Items inside a d-flex container must be centred vertically. Which class is used?",
    options: { A: "justify-content-center", B: "vertical-center", C: "text-middle", D: "align-items-center" },
    ans: "D"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 16,
    topic: "Bootstrap Buttons",
    q: "A button must look like an outlined grey button instead of a filled one. Which classes suit this?",
    options: {
      A: "btn btn-outline-secondary",
      B: "btn btn-secondary-fill",
      C: "btn btn-border-grey",
      D: "btn btn-light-text"
    },
    ans: "A"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 17,
    topic: "Bootstrap Buttons",
    q: "Which class makes a Bootstrap button larger than the default size?",
    options: { A: "btn-lg", B: "btn-large", C: "btn-big", D: "btn-xl-size" },
    ans: "A"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 18,
    topic: "Bootstrap Alerts",
    q: "A warning message box with a yellow theme is needed at the top of a form. Which classes should be used?",
    options: { A: "notice warn", B: "alert alert-warning", C: "msg msg-yellow", D: "box box-warning" },
    ans: "B"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 19,
    topic: "Bootstrap Components",
    q: "Which Bootstrap component is commonly used to show a small count or label, such as New or 5, next to a heading?",
    options: { A: "breadcrumb-item", B: "badge", C: "tooltip-bar", D: "modal" },
    ans: "B"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 20,
    topic: "Bootstrap Cards",
    q: "Which class gives the content inside a Bootstrap card its internal padding?",
    options: { A: "card-content-box", B: "card-padding", C: "card-inner", D: "card-body" },
    ans: "D"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 21,
    topic: "Bootstrap Images",
    q: "An image keeps overflowing its column on phones. Which Bootstrap class makes it scale with its parent?",
    options: { A: "img-fluid", B: "img-scale", C: "img-responsive", D: "img-full" },
    ans: "A"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 22,
    topic: "Bootstrap Forms",
    q: "Which class styles a <select> dropdown in a Bootstrap 5 form?",
    options: { A: "form-dropdown", B: "form-select", C: "form-list", D: "select-control" },
    ans: "B"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 23,
    topic: "Bootstrap Forms",
    q: "Which Bootstrap 5 class is applied to the checkbox <input> itself to style it?",
    options: { A: "input-check", B: "form-checkbox", C: "check-control", D: "form-check-input" },
    ans: "D"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 24,
    topic: "Bootstrap Forms",
    q: "A text field needs an icon or a button attached beside it as one joined unit. Which Bootstrap wrapper class is used?",
    options: { A: "form-merge", B: "input-group", C: "input-row", D: "field-join" },
    ans: "B"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 25,
    topic: "Bootstrap Tables",
    q: "Which class shows alternate table rows with different background shades?",
    options: { A: "table-alt", B: "table-striped", C: "table-zebra", D: "table-rows" },
    ans: "B"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 26,
    topic: "Bootstrap Navbar",
    q: "A navbar must collapse into a hamburger menu on small screens. Which attribute on the toggler button triggers the collapsing menu?",
    options: {
      A: 'data-bs-hide="menu"',
      B: 'data-bs-toggle="modal"',
      C: 'data-bs-dismiss="collapse"',
      D: 'data-bs-toggle="collapse"'
    },
    ans: "D"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 27,
    topic: "Bootstrap Modal",
    q: "Which data attribute on a button opens a Bootstrap modal?",
    options: {
      A: 'data-bs-toggle="modal"',
      B: 'data-bs-open="modal"',
      C: 'data-bs-click="popup"',
      D: 'data-modal="show"'
    },
    ans: "A"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 28,
    topic: "Bootstrap Spinners",
    q: "Which Bootstrap class is used to create a loading indicator in the form of a rotating circle?",
    options: { A: "spinner-border", B: "loader-circle", C: "progress-round", D: "rotate-icon" },
    ans: "A"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 29,
    topic: "Bootstrap Pagination",
    q: "Which Bootstrap component would a developer use to show page numbers such as 1, 2, 3 at the bottom of a list of results?",
    options: { A: "carousel", B: "list-group", C: "toast", D: "pagination" },
    ans: "D"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 30,
    topic: "Chrome DevTools",
    q: "In the Chrome developer tools, which panel lets a developer view the cookies and localStorage values saved by a website?",
    options: { A: "Elements panel", B: "Application panel", C: "Console panel", D: "Performance panel" },
    ans: "B"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 31,
    topic: "Chrome DevTools",
    q: "While paused at a breakpoint, a developer wants to run the current line and stop at the next line without entering a function. Which action is used?",
    options: { A: "Deactivate breakpoints", B: "Step into", C: "Resume without stopping", D: "Step over" },
    ans: "D"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 32,
    topic: "Chrome DevTools",
    q: "Which Chrome tool can audit a page for performance, accessibility, SEO and best practices and give each a score?",
    options: { A: "Lighthouse", B: "Network request list", C: "Elements panel", D: "Source map viewer" },
    ans: "A"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 33,
    topic: "Chrome DevTools",
    q: "A developer wants to see how a page loads on a slow mobile connection without leaving the desk. Which feature of the Network panel helps?",
    options: {
      A: "Preserve log",
      B: "Disable JavaScript toggle",
      C: "Network throttling such as Slow 3G",
      D: "Copy as cURL"
    },
    ans: "C"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 34,
    topic: "Debugging",
    q: "The console shows: Uncaught ReferenceError: total is not defined. What does this usually mean?",
    options: {
      A: "The server returned status code 404",
      B: "The image file is too large",
      C: "The code uses a variable that has not been declared",
      D: "The stylesheet has a missing semicolon"
    },
    ans: "C"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 35,
    topic: "HTTP Status Codes",
    q: "A server returns status code 403 for a page. What does it indicate?",
    options: {
      A: "The page was moved permanently",
      B: "The server crashed due to an internal error",
      C: "The server understood the request but refuses to allow access",
      D: "The page was found and sent successfully"
    },
    ans: "C"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 36,
    topic: "CSS Validation",
    q: "Which tool is used to check a stylesheet for syntax mistakes?",
    options: {
      A: "The W3C Markup Validation Service",
      B: "A DNS lookup tool",
      C: "The W3C CSS Validation Service",
      D: "The browser Network panel"
    },
    ans: "C"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 37,
    topic: "Browser Cache",
    q: "A developer changes a CSS file and uploads it, but the browser still shows the old design. What is the most likely quick fix to try first?",
    options: {
      A: "Perform a hard refresh or clear the browser cache",
      B: "Rename all images",
      C: "Delete the HTML file",
      D: "Change the monitor resolution"
    },
    ans: "A"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 38,
    topic: "Static Hosting",
    q: "A team hosts a static site directly from a repository and gets a free public URL. Which service is an example?",
    options: { A: "Adobe Photoshop", B: "MySQL Workbench", C: "Windows Notepad", D: "GitHub Pages" },
    ans: "D"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 39,
    topic: "DNS Records",
    q: "A new website must open when users type its domain name. Which DNS record type points a domain name to a server's IPv4 address?",
    options: {
      A: "A record",
      B: "MX record",
      C: "TXT record",
      D: "CNAME record that points to an email server"
    },
    ans: "A"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 40,
    topic: "SSL/TLS & HTTPS",
    q: "Why should a website that collects user logins be deployed with an SSL/TLS certificate?",
    options: {
      A: "To enable HTTPS so data between browser and server is encrypted",
      B: "To remove the need for a domain name",
      C: "To automatically fix HTML errors",
      D: "To make images load faster"
    },
    ans: "A"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 41,
    topic: "Version Control",
    q: "Which tool helps a team keep a history of changes so they can roll back a faulty update on a live site?",
    options: {
      A: "A version control system such as Git",
      B: "A screen reader",
      C: "A colour picker",
      D: "An image compressor"
    },
    ans: "A"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 42,
    topic: "Web Performance",
    q: "What does minifying CSS and JavaScript files do?",
    options: {
      A: "Encrypts the files so nobody can read them",
      B: "Adds extra comments for developers",
      C: "Removes spaces, comments and line breaks to reduce file size",
      D: "Translates the code into another language"
    },
    ans: "C"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 43,
    topic: "Lazy Loading",
    q: "Which attribute delays loading of an image until the user scrolls near it?",
    options: { A: 'preload="none"', B: "async", C: 'loading="lazy"', D: "defer" },
    ans: "C"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 44,
    topic: "CDN",
    q: "How does a Content Delivery Network (CDN) improve the speed of a website?",
    options: {
      A: "It converts CSS into JavaScript",
      B: "It blocks slow users from visiting",
      C: "It serves files from servers located closer to the visitor",
      D: "It removes all images from the page"
    },
    ans: "C"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 45,
    topic: "CSS Vendor Prefixes",
    q: "A site shows a layout bug only in older Safari versions because a CSS property needs a prefix. Which prefix is used for Safari and Chrome?",
    options: { A: "-webkit-", B: "-ms-", C: "-o-", D: "-moz-" },
    ans: "A"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 46,
    topic: "CSS Feature Queries",
    q: "Which CSS at-rule lets a developer apply styles only if the browser supports a given feature?",
    options: { A: "@import", B: "@media print", C: "@font-face", D: "@supports" },
    ans: "D"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 47,
    topic: "Deployment",
    q: "Before updating a live website, the team first publishes the changes to a copy of the site that mimics the real one. What is this copy called?",
    options: {
      A: "A staging environment",
      B: "A mirror domain",
      C: "A backup tape",
      D: "A sandbox of the browser cache"
    },
    ans: "A"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 48,
    topic: "Website Maintenance",
    q: "Which activity is part of regular website maintenance after launch?",
    options: {
      A: "Disabling the contact form permanently",
      B: "Checking for broken links and updating outdated content",
      C: "Removing all security updates",
      D: "Rewriting the site in a new language every week"
    },
    ans: "B"
  },
  {
    unit: "UNIT 5",
    set: "Set 1",
    num: 49,
    topic: "Accessibility",
    q: "An accessibility checker reports that several images have no alternative text. Which fix resolves this?",
    options: {
      A: "Add a meaningful alt attribute to each image",
      B: "Increase the image width",
      C: "Rename the files to .txt",
      D: "Wrap the images in a table"
    },
    ans: "A"
  }
];
