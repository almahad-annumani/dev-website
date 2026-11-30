/* =====================================================================
   SHABAKAH DEVELOPMENT: SITE SETTINGS
   Everything you are likely to change is in this file.
   Rules: keep the quotes around text, keep the comma after each line,
   and refresh the page after saving.
   ===================================================================== */
window.SITE = {

  /* ---------- 1. Company ---------- */
  company: {
    name: "Shabakah Development",
    tagline: "Websites and online stores for businesses, organisations and committees",
  },

  /* ---------- 2. Branding (placeholders until your branding is ready) ----------
     Put your files in images/brand/ and type the path here.
     Leave logo as "" to show the dashed "Your logo" box.                       */
  branding: {
    logo: "",                       // e.g. "images/brand/logo.svg" (for the white header)
    logoDarkBackground: "",         // e.g. "images/brand/logo-white.svg" (for the footer)
    logoHeight: 44,                 // pixels
    favicon: "images/brand/favicon.png",
    colors: {
      accent:     "#ffc20e",        // main button colour and quote band
      accentText: "#141414",        // text on top of the accent colour
      text:       "#141414",
      background: "#ffffff",
      panel:      "#f1f1ee",        // light grey sections
      dark:       "#141414",        // footer
    },
  },

  /* ---------- 3. Contact details: REPLACE ALL OF THESE ---------- */
  contact: {
    email: "hello@your-domain.co.za",
    phoneDisplay: "+27 00 000 0000",
    phoneLink: "+27000000000",      // same number, no spaces
    whatsapp: "27000000000",        // country code first, no + or spaces
    whatsappMessage: "Hello Shabakah Development, I would like to ask about a website.",
    area: "South Africa",
    hours: "Monday to Friday, 08:00 to 17:00",
  },

  /* Social links. Leave "" to hide one. */
  social: { instagram: "", facebook: "", linkedin: "", tiktok: "" },

  /* ---------- 4. Contact form ----------
     GitHub Pages cannot send email by itself.
     Leave "" and the form opens WhatsApp or the visitor's email app.
     Or paste a form service address (for example from Formspree)
     and the form will send directly from the page.                  */
  form: {
    endpoint: "",
    successMessage: "Your enquiry has been sent. We will reply using the details you gave.",
  },

  /* ---------- 5. Button wording ---------- */
  buttons: {
    quote: "Request a quote",
    enquire: "Send an enquiry",
    whatsapp: "WhatsApp us",
    call: "Call us",
    email: "Email us",
    templates: "See the templates",
    viewDemo: "View demo",
    startQuote: "Start your quote",
    useDesign: "Quote this design",
  },

  nav: [
    { label: "Home", href: "index.html" },
    { label: "Services", href: "services.html" },
    { label: "Templates", href: "templates.html" },
    { label: "Our work", href: "work.html" },
    { label: "Contact", href: "contact.html" },
  ],

  /* ---------- 6. Home page ---------- */
  home: {
    heading: "Websites and online stores for businesses, organisations and committees",
    intro: "Shabakah Development is a freelance web development business. We design the pages, build what sits behind them and connect the database when your project needs one.",
    audiencesHeading: "Who we build for",
    audiences: [
      { for: "business", name: "Businesses", text: "Show what you offer, earn trust and get enquiries from the right customers.", points: ["Company and service websites", "Quote and booking requests", "Redesigns of older sites"], template: "company" },
      { for: "store", name: "Online stores", text: "Put your products online in a way that suits how your customers order.", points: ["Shops with cart and checkout", "Pre-orders and WhatsApp orders", "Wholesale catalogues"], template: "fashion" },
      { for: "organisation", name: "Organisations and committees", text: "Keep members and the public informed and make it simple to take part.", points: ["Notices, events and documents", "Membership and application forms", "Member records and admin areas"], template: "committee" },
    ],
    secondaryHeading: "We also design for other industries",
    servicesHeading: "From design to database",
    workHeading: "Our work",
    processHeading: "How a project runs",
    process: [
      { name: "You request a quote", text: "Answer a few short questions about your project." },
      { name: "We agree the scope", text: "You get a written quote listing the pages, features, price and timing." },
      { name: "You review the design", text: "You see the site and ask for changes before it goes live." },
      { name: "We publish it", text: "We put the site online and show you how to ask for updates." },
    ],

    /* CHECK THESE ANSWERS: make sure each one matches how you work. */
    faqHeading: "Questions people ask first",
    faq: [
      { q: "How much will my website cost?", a: "It depends on the number of pages and the features you need. Send a quote request and you will get a written price before any work starts." },
      { q: "Does my website need a database?", a: "A site that shows information often does not. Accounts, orders, bookings and member records usually need somewhere to store data. We will tell you which applies." },
      { q: "Must my site look like one of the templates?", a: "No. A template is a starting point for the layout. We change it to suit you, or design something different." },
      { q: "Are there ongoing costs?", a: "A domain name is usually paid every year. Hosting, databases, online payments and business email may have their own fees. Your quote will say which apply." },
      { q: "Our committee changes every year. Who can update the site?", a: "Tell us who needs to make updates. We can plan an admin area for them, or arrange for us to make the changes." },
    ],

    band: { heading: "Tell us about your project", text: "The quote form takes you through it one step at a time." },
  },

  /* ---------- 7. Services ----------
     DELETE ANY SERVICE YOU DO NOT OFFER.                       */
  servicesPage: {
    heading: "Services",
    intro: "Ask for one service or the whole project, from the first design to the database behind it.",
    stackHeading: "How the parts of a website fit together",
    stackNote: "A simple information website may need only the first two parts. Systems that save information need all four.",
    stack: [
      { name: "Your visitor", text: "Opens the site on a phone or computer." },
      { name: "Front end", text: "The pages, buttons and forms they see and use." },
      { name: "Back end", text: "The rules behind the pages, such as sign-in, orders and emails." },
      { name: "Database", text: "Where products, orders, members and bookings are stored." },
    ],
    technologies: [],   // optional: list the tools you use, e.g. ["HTML and CSS", "JavaScript"]. Empty hides the line.
    groups: [
      { name: "Design", items: [
        { name: "Website design", text: "Page layouts planned around what your visitors need to do.", includes: ["Page structure", "Phone and desktop layouts", "Design review before building"] },
        { name: "Redesign", text: "A clearer, more usable version of the site you already have.", includes: ["Review of the current site", "Reorganised content", "Plan for moving pages"] },
      ]},
      { name: "Development", items: [
        { name: "Front-end development", text: "Turning the design into pages that work well across screen sizes.", includes: ["Responsive pages", "Forms and menus", "Accessibility basics"] },
        { name: "Back-end development", text: "The server side of features that need to save or process information.", includes: ["User accounts and sign-in", "Form processing and email", "Roles and permissions"] },
        { name: "Full-stack development", text: "Front end, back end and database built as one working system.", includes: ["Web applications", "Booking and ordering systems", "Customer or member portals"] },
        { name: "Online stores", text: "A shop built on a suitable platform, or developed to your requirements.", includes: ["Products and categories", "Cart and checkout", "Payment provider setup"] },
      ]},
      { name: "Databases and systems", items: [
        { name: "Database design and development", text: "A structured, searchable home for your records.", includes: ["Planning what to store", "Moving data from spreadsheets", "Access control and backup planning"] },
        { name: "Admin dashboards", text: "A private area where your team manages the information.", includes: ["Members, orders or bookings", "Search, filters and exports", "Simple reports"] },
        { name: "APIs and integrations", text: "Connecting your site to other services you use.", includes: ["Payments", "Maps and messaging", "Connections to other software"] },
      ]},
      { name: "Launch and support", items: [
        { name: "Domain, hosting and launch", text: "Getting the site online at your own address.", includes: ["Domain connection", "Hosting setup", "Secure HTTPS connection"] },
        { name: "Maintenance and updates", text: "Help with changes after the site is live.", includes: ["Content changes", "Fixes", "New pages and features"] },
        { name: "Search and speed basics", text: "A sound start for being found and loading quickly.", includes: ["Page titles and descriptions", "Image sizing", "Search engine submission"] },
      ]},
    ],
  },

  /* ---------- 8. Our work (websites you have built) ----------
     REPLACE THE PLACEHOLDERS BELOW WITH REAL PROJECTS ONLY.
     To add one: copy a block, put its screenshot in images/work/ (1200 x 800),
     and delete the line  placeholder: true
     group is one of: "business", "store", "organisation", "other"
     url: the live address, or "" to hide the Visit button.
     Use  projects: []  to show the empty message instead.
     Get the client's permission before listing their site.               */
  workPage: {
    heading: "Websites we have developed",
    intro: "Projects we have designed and built.",
    emptyText: "Project examples will be added here. In the meantime, look through our templates or ask us about your project.",
    visit: "Visit website",
    similar: "Request something similar",
    projects: [
      { placeholder: true, name: "Your project name", group: "business", type: "Business website", summary: "Two sentences about what the client needed and what you built.", services: ["Website design", "Front-end development"], url: "", image: "images/work/project-1.jpg" },
      { placeholder: true, name: "Your project name", group: "store", type: "Online store", summary: "Two sentences about what the client needed and what you built.", services: ["Online store", "Database"], url: "", image: "images/work/project-2.jpg" },
      { placeholder: true, name: "Your project name", group: "organisation", type: "Organisation website", summary: "Two sentences about what the client needed and what you built.", services: ["Full-stack development"], url: "", image: "images/work/project-3.jpg" },
    ],
  },

  /* ---------- 9. Templates page ----------
     To hide a template, add:  hidden: true
     primary: true groups are shown first and larger.
     "reference" is the real website whose page structure informed the demo.
     It is shown to visitors only if showReferences is true.                */
  templatesPage: {
    heading: "Website templates",
    intro: "Open a demo, then request a quote for that design. If nothing fits, we can design something else.",
    secondaryHeading: "More industries",
    allLabel: "All templates",
    showReferences: false,
  },

  templateGroups: [
    { id: "business", name: "Business websites", primary: true },
    { id: "store", name: "Online stores", primary: true },
    { id: "organisation", name: "Organisations and committees", primary: true },
    { id: "care", name: "Health, learning and wellbeing", primary: false },
    { id: "hospitality", name: "Food, stays, travel and events", primary: false },
    { id: "other", name: "Other services", primary: false },
  ],

  templates: [
    { id:"business", group:"business", name:"Business and consulting", text:"For consultants and company profiles: services, case work and a direct contact route.", reference:{name:"Bain & Company", url:"https://www.bain.com/"} },
    { id:"company", group:"business", name:"Company profile", text:"Side menu and division blocks for manufacturers, suppliers and groups of companies.", reference:{name:"Bell Equipment", url:"https://www.bellequipment.com/"} },
    { id:"trade", group:"business", name:"Local trade business", text:"Call-first design with job buttons and service areas. For plumbers, electricians and similar trades.", reference:{name:"Pimlico Plumbers", url:"https://pimlicoplumbers.com"} },
    { id:"construction", group:"business", name:"Construction and trades", text:"Projects, safety and tender or quote requests.", reference:{name:"Balfour Beatty", url:"https://www.balfourbeatty.com/"} },
    { id:"accounting", group:"business", name:"Accounting and tax", text:"Deadlines you handle, sectors you know and a quote button.", reference:{name:"PKF South Africa", url:"https://pkf.co.za/"} },
    { id:"legal", group:"business", name:"Law firm", text:"Practice areas, people and a consultation request.", reference:{name:"Bowmans", url:"https://bowmanslaw.com/"} },
    { id:"realestate", group:"business", name:"Real estate", text:"Property search and listings, each with an agent contact button.", reference:{name:"Pam Golding Properties", url:"https://www.pamgolding.co.za/"} },
    { id:"tech", group:"business", name:"Software and technology", text:"Shows the product screen early, then explains what it does.", reference:{name:"Linear", url:"https://linear.app/"} },
    { id:"store", group:"store", name:"Online shop", text:"A product-first layout with offers, bestsellers and a cart. Checkout needs a shop platform.", reference:{name:"Allbirds", url:"https://www.allbirds.com/"} },
    { id:"fashion", group:"store", name:"Fashion boutique store", text:"Large campaign photos and a sideways lookbook. Checkout needs a shop platform.", reference:{name:"Modanisa", url:"https://m.modanisa.com/en/new-arrivals1.list"} },
    { id:"grocery", group:"store", name:"Butchery and grocery ordering", text:"Categories, item list and order summary on one screen. Live ordering needs development.", reference:{name:"Farmison", url:"https://www.farmison.com/"} },
    { id:"wholesale", group:"store", name:"Wholesale and hardware catalogue", text:"Search and a compact product table with a quote list and trade accounts.", reference:{name:"Screwfix", url:"https://www.screwfix.com/c/electrical-lighting/cat840780"} },
    { id:"bakery", group:"store", name:"Bakery and pre-orders", text:"For made-to-order products with a collection or delivery date.", reference:{name:"Milk Bar", url:"https://milkbarstore.com/collections/cakes"} },
    { id:"committee", group:"organisation", name:"Residents’ committee", text:"Noticeboard, documents, committee roles and quick tasks.", reference:{name:"Observatory Civic Association", url:"https://obs.org.za/"} },
    { id:"welfare", group:"organisation", name:"Welfare committee", text:"Two clear routes: apply for help or give help. Includes a contributions report.", reference:{name:"National Zakat Foundation", url:"https://nzf.org.uk/Apply"} },
    { id:"community", group:"organisation", name:"Masjid and community centre", text:"Prayer times, services, hall hire and donations.", reference:{name:"East London Mosque", url:"https://www.eastlondonmosque.org.uk/"} },
    { id:"association", group:"organisation", name:"Business association", text:"Events, membership options and a member directory.", reference:{name:"Cape Chamber of Commerce and Industry", url:"https://capechamber.co.za/"} },
    { id:"charity", group:"organisation", name:"Charity and non-profit", text:"Appeals, focus areas and donation amounts. Taking donations needs a payment provider.", reference:{name:"Gift of the Givers", url:"https://giftofthegivers.org/"} },
    { id:"club", group:"organisation", name:"Sports club", text:"Fixture strip, sports list and membership enquiries.", reference:{name:"The Wanderers Club", url:"https://www.thewanderersclub.co.za/pages/sports"} },
    { id:"health", group:"care", name:"Health and medical", text:"For doctors, dentists, clinics and therapists. Hours, services and booking come first.", reference:{name:"One Medical", url:"https://www.onemedical.com/services/"} },
    { id:"education", group:"care", name:"Education and schools", text:"For schools, colleges, tutors and training centres, with separate routes for learners and parents.", reference:{name:"Michaelhouse", url:"https://www.michaelhouse.org/"} },
    { id:"beauty", group:"care", name:"Salon and beauty", text:"Treatment photos, a price list and appointment booking.", reference:{name:"Sorbet", url:"https://www.sorbet.co.za/"} },
    { id:"fitness", group:"care", name:"Gym and fitness", text:"Class timetable, guest passes and membership enquiries.", reference:{name:"Virgin Active", url:"https://www.virginactive.co.za/"} },
    { id:"restaurant", group:"hospitality", name:"Restaurant and café", text:"Menu with prices, opening days and table bookings.", reference:{name:"Dishoom", url:"https://www.dishoom.com"} },
    { id:"resort", group:"hospitality", name:"Holiday resort", text:"Large photography, an availability bar and sections for the spa and dining.", reference:{name:"Six Senses", url:"https://www.sixsenses.com/"} },
    { id:"bnb", group:"hospitality", name:"B&B and guesthouse", text:"A photo grid, a short welcome and each room with its own enquiry button.", reference:{name:"THE PIG Hotels", url:"https://thepighotel.com"} },
    { id:"travel", group:"hospitality", name:"Travel and tours", text:"For tour operators and Umrah or group travel organisers, with trip search and departures.", reference:{name:"Intrepid Travel", url:"https://www.intrepidtravel.com/us"} },
    { id:"events", group:"hospitality", name:"Weddings and events", text:"A calm, photo-led layout with enquiry buttons from start to finish.", reference:{name:"Quintessentially Weddings", url:"https://quintessentially.com/weddings"} },
    { id:"automotive", group:"other", name:"Car sales and automotive", text:"A valuation request, stock on sale and browsing by body type.", reference:{name:"WeBuyCars", url:"https://www.webuycars.co.za/"} },
    { id:"logistics", group:"other", name:"Logistics and transport", text:"Shipment tracking field, rate requests and freight services. Live tracking needs a tracking system.", reference:{name:"Maersk", url:"https://www.maersk.com/digital-services"} },
    { id:"agriculture", group:"other", name:"Farming and agriculture", text:"Produce, harvest seasons and wholesale enquiries.", reference:{name:"ZZ2", url:"https://www.zz2.co.za/"} },
    { id:"cleaning", group:"other", name:"Cleaning and home services", text:"An area check, a service list and quick quotes.", reference:{name:"Molly Maid UK", url:"https://mollymaid.co.uk"} },
    { id:"security", group:"other", name:"Security services", text:"Separate quote routes for homes, businesses and estates, with a comparison table.", reference:{name:"ADT", url:"https://www.adt.com/"} },
    { id:"photography", group:"other", name:"Photography and portfolio", text:"The work fills the page, with commission enquiries always close.", reference:{name:"Magnum Photos", url:"https://www.magnumphotos.com/"} },
  ],

  /* ---------- 10. Step-by-step quote form ---------- */
  quoteForm: {
    heading: "Request a quote",
    stepNames: ["Who it is for", "What you need", "Features", "Design", "Your project", "Your details", "Review and send"],

    /* group links each choice to a template group */
    audiences: [
      { id: "business", group: "business", name: "A business", text: "A company, practice or trade", types: ["Professional services", "Trade or construction", "Manufacturing or supply", "Health or education", "Hospitality or travel", "Other business"] },
      { id: "store", group: "store", name: "An online store", text: "Selling or taking orders online", types: ["Clothing and accessories", "Food, butchery or bakery", "Hardware or wholesale", "Home and gifts", "Services or digital products", "Other products"] },
      { id: "organisation", group: "organisation", name: "An organisation", text: "A non-profit, association, club or faith body", types: ["Non-profit or charity", "Masjid or faith organisation", "Business or professional association", "Sports or social club", "School or training body", "Other organisation"] },
      { id: "committee", group: "organisation", name: "A committee", text: "A group that serves members or a community", types: ["Residents or ratepayers", "Welfare or Zakat", "Masjid or community committee", "School or parent committee", "Events committee", "Other committee"] },
      { id: "other", group: "", name: "Something else", text: "A personal or other project", types: ["Personal or portfolio", "Event", "Other"] },
    ],

    needs: [
      { name: "A new website", text: "There is no site yet, or you want to start again." },
      { name: "A new online store", text: "You want to sell or take orders online." },
      { name: "A redesign", text: "You want to improve an existing site." },
      { name: "A web application or system", text: "You need accounts, records, workflows or dashboards." },
      { name: "I am not sure yet", text: "You would like advice." },
    ],

    /* "for" lists who sees each group. Leave it out to show it to everyone. */
    featureGroups: [
      { name: "Pages and contact", items: ["About and services pages", "Contact and enquiry forms", "WhatsApp button", "Photo gallery", "News or blog", "Maps and directions"] },
      { name: "Selling", for: ["business", "store", "other"], items: ["Product catalogue", "Cart and checkout", "Online payments", "WhatsApp ordering", "Delivery or collection options", "Stock management", "Discount codes"] },
      { name: "Bookings", for: ["business", "organisation", "committee", "other"], items: ["Appointment bookings", "Venue or hall bookings", "Event registration", "Quote requests"] },
      { name: "Members and community", for: ["organisation", "committee"], items: ["Noticeboard and announcements", "Event calendar", "Documents and minutes", "Membership applications", "Private members area", "Donations", "Assistance applications", "Fees or levy payments"] },
      { name: "Design", items: ["Custom design", "Logo placement and colour setup", "More than one language"] },
      { name: "Full stack and data", items: ["User accounts and sign-in", "Database", "Admin dashboard", "Reports and exports", "Moving data from spreadsheets", "Connection to other software"] },
      { name: "After launch", items: ["Domain and hosting setup", "Business email setup", "Ongoing maintenance", "Training to make updates"] },
    ],

    haveOptions: ["Logo", "Domain name", "Written content", "Photos", "An existing website"],
    timelines: ["As soon as possible", "In 1 to 3 months", "In more than 3 months", "No fixed date"],
    budgets: [],   // optional, e.g. ["Under R5 000", "R5 000 to R15 000", "Above R15 000"]. Empty hides the question.
  },

  /* ---------- 11. Contact page ---------- */
  contactPage: {
    heading: "Contact us",
    intro: "Have a question? Send a message. For a project price, use the step-by-step quote form.",
    formHeading: "Send an enquiry",
    quoteHeading: "Need a price for a project?",
    quoteText: "Choose who it is for and what you need, then send everything together.",
  },

  /* ---------- 12. Strip shown under every template demo ---------- */
  demoBar: {
    note: "Sample design with an invented business or group.",
    back: "All templates",
    quote: "Quote this design",
    whatsapp: "WhatsApp us",
  },

  footer: { note: "Web design and full-stack development." },
};
