// The projects, from the portfolio's write-ups (portfolio/src/content/work).
// Order is by strength: the one with the clearest result first. Airport
// pickup is second, still in development; Address confirmation
// (a significant drop in cancellations) comes before Search bar (no harm).
// Airport drop-off waits for its write-up. The video plays on a Studio Display.
// A project has a page when its `sections` has anything in it; with none it
// is "Coming soon" on Work (no link, no page, left out of Next). Filling in
// the sections is all it takes to publish one: nothing else to switch.
// `soon`: in Play only, a side project with no site yet; `still`: the screen
// is the poster alone, no clip.

const M = 'assets/closeup/media/';

export const PROJECTS = [
  {
    slug: 'activity',
    color: '#2340B8', // the project's colour (primary-colour trial)
    ground: 'steel',
    title: 'Activity',
    tagline: 'Every ride in one place',
    summary: 'One feed for every ride. Riders now open past trips 23% more often.',
    role: 'Lead designer, Bolt, 2026',
    clip: 'assets/closeup/activity',
    facts: [['Role', 'Lead designer'], ['Company', 'Bolt'], ['When', 'Dec 2025 – Aug 2026']],
    figure: ['+23%', 'riders opening past trips'],
    sections: [
      { label: 'Problem', text: [
        'For riders, finding a past ride was harder than it needed to be. The old Rides tab was split into Past and Upcoming, and if you had a ride scheduled, Upcoming opened first: one ride and a lot of empty space. Every car ride had a little rebook icon, but it wasn’t clear what it did, and hardly anyone used it. On top of that, it all looked uninspiring. The tab needed a fresh look and better usability.',
      ] },
      { compare: { before: M + 'activity-rides-before.webp', after: M + 'activity-rides-after.webp', caption: 'The old Rides tab, and the new Activity tab' } },
      { compare: { before: M + 'activity-upcoming-before.webp', after: M + 'activity-upcoming-after.webp', caption: 'Upcoming rides before vs after' } },
      { label: 'Research', text: [
        'I ran usability testing on the first concepts, and it changed what I thought the page was for. Riders weren’t there to rebook. They came to check what they’d spent, and business users came to find rides for their expense reports.',
        'When people did want a past ride again, they typed it into the search bar on Home. Analytics agreed: under 1% of rides came from rebook. So I removed the rebook button from the list of the past rides.',
      ] },
      { row: [
        { src: M + 'activity-rebook-finding.webp', alt: 'Finding: riders went to “Where to?”, not Activity, to rebook', w: 2334, h: 2355 },
        { src: M + 'activity-filter-easy-to-miss.webp', alt: 'Everyone missed the filter at first', w: 2334, h: 1380 },
      ] },
      { label: 'Design', text: [
        'I designed a featured card that shows the most recent ride with a map preview and buttons to rate and rebook. This most recent ride is the one riders care about the most, so I surfaced actions on the card to make it easy to reach user goals. For the rest of the rides, I kept the list minimal without the buttons, so the prices and trip details are easy to scan, which is what most people came to the Activity tab for.',
        'I created a filter that categorises the rides by service, profile, rider, and dates to encompass our increasing diversity of orders presented in the Activity tab and make it usable to find an order in a long list of history.',
      ] },
      // The pieces, each on its own: the featured card (its buttons press),
      // the filter sheet (live), and list rows in different states, annotated.
      // Rows are captured from the playground; note points are in the row's
      // own points (373 wide), at the element they describe.
      { ui: {
        card: { src: M + 'activity-ui-featured.webp', caption: 'The featured card, for the latest ride', buttons: [['Add rating', 88, 230, 102], ['Rebook', 198, 230, 83]] },
        filter: { id: 'activity-filter', caption: 'The filter sheet' },
        list: { caption: 'List rows in different states', rows: [
          { src: M + 'activity-ui-city-airport.webp', h: 96, notes: [[355, 26, 'Right-aligned price'], [289, 65, 'Cancelled status']] },
          { src: M + 'activity-ui-canary.webp', h: 117, notes: [[290, 51, 'Extra stops'], [158, 91, 'Work profile tag']] },
          { src: M + 'activity-ui-scooter.webp', h: 96, notes: [[208, 41, 'Distance and time, for scooters']] },
          { src: M + 'activity-ui-leyton.webp', h: 96, notes: [[225, 65, 'Family member’s name']] },
        ] },
      } },
      { text: [ // more of Design, introducing the states board
        'Dealing with numerous states of the activity was the most challenging part of the design. Every kind of order brings its own past, ongoing and upcoming states. A ride, a scooter and a rental each have their own statuses and actions, and on top of those, we have cancelled rides, family members’ rides, a scheduled ride in another timezone, etc.',
      ] },
      { media: { src: M + 'activity-states.jpg', alt: 'Every state of Activity, mapped in Figma', ratio: '4355 / 2332', bleed: true } },
      { label: 'Shipped', text: [
        'Activity raised the quality bar of the app, both visually and functionally.',
      ], list: [
        'One feed for ongoing, upcoming and past rides, ordered by what is most relevant now',
        'Easy-to-read prices, work tags and month headings',
        'Filters for service, profile and date',
        'Rebook off the list, onto a featured card only for the latest ride',
        'Backend-driven, so the tab can change without an app release',
      ] },
      { label: 'Results', text: [
        'A two-week global A/B test came back clean: orders, GMV and cancellations held flat. Riders opened past trips 23% more often (23.2% of visits, up from 18.8%). The featured card got more use than every other row put together: 15.1% of visits against 11.3%. Activity rolled out to all riders in August 2026.',
      ] },
      { label: 'Learnings', text: [
        'Activity was a design-initiated quality improvement project. It took eight months, from the first concept to the roll-out. It touched every service we offer at Bolt, and it’s my first major piece of work there, which I’m very proud to have delivered.',
        'It taught me to be a systematic designer: breaking a big project into sequences, and mapping every state before building on top of it. I learned about stakeholder management: talking to every stakeholder early, and keeping them in the loop, is what kept Activity moving.',
      ] },
    ],
  },
  {
    // A still of the playground's "Airport pickup — London, map first" Home.
    slug: 'airport-pickup',
    still: true,
    title: 'Airport pickup',
    tagline: 'From arrivals to the car',
    summary: 'Guiding riders to find their driver at airports, supported by user research in 6 international airports.',
    role: 'Lead designer, Bolt, 2026',
    clip: 'assets/closeup/airport-pickup',
    facts: [['Role', 'Lead designer'], ['Company', 'Bolt'], ['When', 'Aug 2026']],
    figure: null,
    sections: [
      // Research: "Airport Arrivals: From Planning to Pickup" (Jaime Aguilar,
      // Nov 2026), 75 participants at six airports. Order data: Databricks
      // core_models fact_rides_order (3–30 Nov 2026, non-scheduled) and
      // fact_rides_order_try_state 'driver_arrived_to_client' (27 Nov,
      // checked against 24 Nov).
      { label: 'Problem', text: [
        'At the airport, riders struggled to find their driver. In research across six airports, 6 in 10 drivers said it was hard to find their rider, usually because the rider wasn’t at the pickup point.',
        'Analytics agreed: at airports, drivers waited twice as long for their rider as anywhere else, and twice as many riders never showed up. Riders had a poor pickup, and drivers lost time waiting that they could have spent earning on other rides.',
      ] },
      { bars: { series: ['Airport', 'Elsewhere'], rows: [
        ['Driver’s wait for the rider', [61, '61 s'], [33, '33 s']],
        ['Waits over 5 minutes', [9.5, '9.5%'], [4.2, '4.2%']],
        ['Rider no-shows', [3.0, '3.0%'], [1.6, '1.6%']],
      ], caption: 'Driver wait time is longer at airports than elsewhere' } },
      // Her Uber screenshots, Figma Home file 39925:58283 / 39925:58284. The
      // Stansted one had a home address in Recents (now Liverpool Street
      // Station) and a media Live Activity in the island (painted out).
      { label: 'Benchmarking', text: [
        'Uber already guided riders to the pickup point from its Home screen, in two versions: walking steps with photos, and a map. I looked at where each fell short and how we could do better.',
      ] },
      { annotated: { label: 'Uber, Athens', src: M + 'airport-pickup-uber-ath.webp', notes: [
        [147, 213, '“ATH” meant little to riders. The city’s name would have been clearer.', 'l', true],
        [18, 257, '“Exit 4” didn’t say it was the name of the pickup point.', 'l'],
        [353, 197, 'The live icon looked like a Wi-Fi signal.', 'r', true],
        [272, 212, 'The walking time sat apart from the directions, so it was hard to tell they were connected.', 'r', false, 39],
      ], caption: 'Uber’s Home at Athens International Airport' } },
      { annotated: { label: 'Uber, London Stansted', src: M + 'airport-pickup-uber-stn.webp', h: 815, notes: [
        [16, 355, '“STN” and “Orange Zone, Short Stay Car Park” were confusing if you’d just landed at a foreign airport for the first time.', 'l'],
        [160, 450, 'Indoor GPS was too limited to show an accurate walking path.', 'r'],
      ], caption: 'Uber’s Home at London Stansted Airport' } },
      // Usability test report (Dolores Mäekivi, 16 Oct 2026): 41 riders in
      // Germany and South Africa, each saw both designs; Slack
      // #feature-home-airport-pickup-directions.
      { label: 'Design', text: [
        'Which would work better, a map-led or a photo-led design? With the UX research team, we tested both versions with 41 riders in a usability lab.',
      ] },
      // Home screens from the playground (airport-pickup-london and
      // airport-pickup-london-photo-first), framed in device.webp at (66, 54).
      { phones: { items: [['Map-led', M + 'airport-pickup-map-first.webp'], ['Photo-led', M + 'airport-pickup-photo-first.webp']], caption: 'Map-led vs photo-led entry point for airport pickup directions we tested' } },
      { text: [
        'Riders could hardly tell the difference, and preference was split: 17 preferred map-led, 14 photo-led. We went with the map-led design, since riders could see both the map and the photos in the carousel.',
        'The [wayfinding design](#f-wayfinding) worked: 92% of riders could say where to walk, 81% [switched their pickup to another terminal](#f-change-pickup), and 25 of 31 said it was better than the Bolt app today.',
        'One thing needed fixing. Three riders thought they had already booked when they saw the airport pickup direction on Home – “Pickup: Terminal 2” with a green dot and “5 min walk” read like a driver five minutes away. To stop it reading like a booked ride, I removed the green pulsing dot and moved the 5 min walking time into a tooltip on the map.',
      ] },
      // Clips filmed from the map-led London prototype in the playground
      // (headless Chrome screencast, 30fps, 660×1434).
      { phones: { id: 'f-wayfinding', items: [['', { clip: M + 'airport-pickup-wayfinding' }]], caption: 'The directions sheet in the wayfinding flow' } },
      { phones: { id: 'f-change-pickup', items: [['', { clip: M + 'airport-pickup-change-pickup' }]], caption: 'Switching the pickup from Terminal 2 to Terminal 3' } },
      { label: 'Exploration', sub: 'Making airport pickup directions more prominent', text: [
        'In the usability test, only 63% of riders noticed the directions before heading for the search bar. Riders have a strong habit of going straight to search when they open Home, so they’re likely to miss anything we show below it.',
        'One way to make the directions harder to miss is to move them above the search bar.',
      ] },
      // "Pickup first" from the Figma Exploration board (46197:11992, REST
      // export); the Airport top slot from boltable/home-refresh.
      { phones: { items: [['Pickup first', M + 'airport-pickup-pickup-first.webp'], ['Map as the top slot', M + 'airport-pickup-top-slot.webp']], caption: 'Two options that put airport pickup above the search bar' } },
      // Research ask from "Airport Arrivals: From Planning to Pickup"; designs
      // from the Figma Exploration board (46201:12302, 46201:12470).
      { sub: 'Seeing the map and photos together', text: [
        'Riders at the airport also asked for a way to see the map and the photos at the same time, without one blocking the other. I explored using checkpoints on the walking route to open each step’s photo, so the map stays in view.',
      ] },
      { phones: { items: [['Checkpoints on the path', M + 'airport-pickup-checkpoints.webp'], ['Tap a checkpoint', M + 'airport-pickup-checkpoint-photo.webp']], caption: 'Checkpoints on the walking route, each with its photo' } },
      { label: 'Development', text: [
        'In development as of December 2026.',
      ] },
    ],
  },
  {
    // Screens from the Pre-order Figma file, copied into "Portfolio – London"
    // on the Address confirmation page with London addresses and maps.
    // Facts: Jira RDS-1784 / RDXENG-6452, Slack #feature-address-confirmation-
    // redesign, and the roll-out in #rides-product-announcements (30 Sep 2026).
    slug: 'address-confirmation',
    ground: 'steel',
    still: true,
    title: 'Address confirmation',
    tagline: 'Saying what the screen is for',
    summary: 'A growth experiment that cut rider cancellations by 0.3% and no-shows by 0.6%.',
    role: 'Lead designer, Bolt, 2026',
    clip: 'assets/closeup/address-confirmation',
    facts: [['Role', 'Lead designer'], ['Company', 'Bolt'], ['When', 'May – Sep 2026']],
    figure: null, // the scorecard numbers sit under Results (a stats block)
    sections: [
      { label: 'Problem', text: [
        'The address confirmation screen didn’t present a descriptive task to the user. It was unclear that the user could drag the map to adjust their pickup location. We wanted to test whether making the screen’s task clearer would meaningfully move the metrics.',
      ] },
      { compare: { before: M + 'address-confirmation-before.webp', after: M + 'address-confirmation-after.webp', caption: 'Confirming a pickup address, before and after' } },
      { label: 'Design', text: [
        'I swapped the address title for the main CTA, “Confirm pickup spot”, and added “Drag map or edit address to set pickup” underneath as a hint to the drag interaction. The address moved into a field of its own.',
      ] },
      { phones: { items: [['Restricted area', M + 'address-confirmation-zone.webp'], ['Custom pickup area', M + 'address-confirmation-custom.webp']], caption: 'Pickups in a restricted area and pickups in a custom pickup area' } },
      { label: 'Testing', text: [
        'The first A/B test showed something we didn’t expect: more cancelled orders. On a closer look, we found 5% more riders moved the pin (as expected), and their cancellations held flat. Similarly, searching for a new address from this screen more than doubled (also as expected), from 2.9% of riders to 6.6%; however, those riders cancelled more: 12.0% against 10.3%.',
        'So what was wrong with the address search?',
      ] },
      { label: 'Iteration', text: [
        'I dug deeper into searching different addresses myself. What I found was interesting: text search prioritised similar addresses in different cities. An address 11 miles from my current location came third in the list. On the other hand, Uber’s text search showed addresses near my current location. This meant that riders who used text search were suggested similar addresses far away from their current location, leading to more incorrect address selections. So an unrelated, suboptimal address search algorithm was adding noise to our experiment.',
      ] },
      { phones: { items: [['Bolt', { clip: M + 'address-confirmation-bolt-search' }], ['Uber', { clip: M + 'address-confirmation-uber-search', still: true }]], caption: 'Searching “Karl-Liebknecht-Straße 29” in Berlin: Bolt suggested the same street 11.8 miles away, Uber stayed nearby' } },
      { text: [
        'We released a fix that suggested places within 10 km of the original pickup point, to avoid places with a similar name in another city, and relaunched the A/B test.',
      ] },
      { label: 'Results', text: [
        'The second test came back positive. Cancelled orders fell 0.3% and rider no-shows fell 0.6%, both significant. The biggest drop was in riders cancelling just after a driver was matched (0.7%), and more orders finished (up 0.08%). The redesign rolled out to all riders in September 2026.',
      ] },
      { stats: { items: [['−0.3%', 'Cancelled orders'], ['−0.6%', 'Rider no-shows'], ['−0.7%', 'Cancelled once matched'], ['+0.08%', 'Finished orders']] } },
      { label: 'Learnings', text: [
        'When the A/B test result didn’t come back as expected, we dug deep into the data to understand why, instead of immediately changing direction. This let us eventually land on a better screen for the rider and the driver. Many of the successful experiments we ran came about through rounds of iteration and retesting.',
      ] },
    ],
  },
  {
    slug: 'search-bar',
    color: '#C93A1F', // the project's colour (primary-colour trial)
    ground: 'sage',
    title: 'Search bar',
    tagline: 'A visual revamp',
    summary: 'A visually refreshed address search bar, seen by 9 million riders a day.',
    role: 'Lead designer, Bolt, 2026',
    clip: 'assets/closeup/search-bar',
    facts: [['Role', 'Lead designer'], ['Company', 'Bolt'], ['When', 'Jul – Sep 2026']],
    figure: null, // a no-harm test: no headline number to make big
    sections: [
      { label: 'Design', text: [
        'Pickup and dropoff addresses were visually separated into two boxes, while they should represent two ends of one trip. I joined them into one connected field and reused the same iconography we have for pickup and dropoff points and the route on the map.',
      ] },
      { compare: { before: M + 'search-bar-search-before.webp', after: M + 'search-bar-search-after.webp', caption: 'The search screen, before and after' } },
      { compare: { before: M + 'search-bar-route-before.webp', after: M + 'search-bar-route-after.webp', caption: 'The route in an active order, before and after' } },
      { label: 'Results', text: [
        'A no-harm A/B test kept orders and GMV neutral, with every trend positive. Session-to-finish rose 0.14% (not significant). The new search bar has been live for all riders since October 2026.',
      ] },
    ],
  },
  {
    slug: 'route-animation',
    color: '#F0B428', // the project's colour (primary-colour trial)
    ground: 'sand',
    title: 'Route animation',
    tagline: 'The trip in motion',
    summary: 'A bit of delight during order, a moving route line in the direction of travel.',
    role: 'Lead designer, Bolt, 2026',
    clip: 'assets/closeup/route-animation',
    facts: [['Role', 'Lead designer'], ['Company', 'Bolt'], ['When', 'Jun 2026']],
    figure: ['+0.09%', 'order-to-finish, a significant lift'],
    sections: [
      { label: 'Design', text: [
        'We added a subtle animation to Bolt’s route line to make the direction of travel clearer on the order screen.',
        'A highlight moves along the route from pickup to destination. This provides a directional cue, helping riders interpret the route and verify their ride details before booking. The motion is deliberately restrained. It adds a sense of activity while keeping attention on the primary tasks: selecting a ride category and placing an order. The animation is optimised to preserve battery - it disables in low battery mode, and stops after an extended time on the screen.',
        'The goal was to use motion as functional feedback and add delight to ride hailing experience with minimal overhead.',
      ] },
      { duo: { clips: [[M + 'route-animation-light', 'Light'], [M + 'route-animation-dark', 'Dark']], caption: 'Route animation in light and dark mode' } },
      // Scorecard: iOS A/B test 44018, 21 Aug – 4 Sep 2026, posted by Dias in
      // #feature-category-map-route-animation (C0BH89ECV26) on 3 Sep.
      { label: 'Results', text: [
        'A two-week A/B test showed a small but significant lift: order-to-finish rose 0.09%. Rider cancellations fell 0.22% and search-to-finish rose 0.10%, though neither was significant.',
      ] },
    ],
  },
  {
    // A still of the library's landing page, showing only the prototypes
    // already public here (the rest are unreleased Bolt work).
    slug: 'prototype-library',
    ground: 'mist',
    kind: 'display',
    still: true,
    title: 'Prototype library',
    tagline: 'Rider prototypes in real code',
    summary: 'Prototypes in real code. A library of 12 rider prototypes on Clay, Bolt’s design system, used across teams for reviews and usability studies.',
    role: 'Lead designer, Bolt, 2026',
    clip: M + 'prototype-library',
    facts: [['Role', 'Lead designer'], ['Company', 'Bolt'], ['When', 'Jul 2026 – now']],
    figure: null,
    sections: [],
  },
  {
    slug: 'design-workflow-ai',
    ground: 'mist',
    kind: 'display',
    title: 'Design workflow with AI',
    tagline: 'A walkthrough for the design org',
    summary: 'A video I made for Bolt’s design org on a live project: Claude turns usability findings into three directions in Figma, builds one into a prototype, then changes the real app.',
    role: 'Video, Bolt, 2026',
    clip: M + 'design-workflow-ai-preview', // chapters 2–3 (0:32–1:24), fading back to its start
    preview: { from: 32, total: 271 },
    facts: [['Role', 'Presenter'], ['Company', 'Bolt'], ['When', 'Oct 2026']],
    figure: null,
    sections: [
      { player: {
        video: M + 'design-workflow-ai.mp4', poster: M + 'design-workflow-ai-poster.jpg',
        chapters: [
          [7, 'Intro'], [32, 'Giving Claude context over Figma MCP'], [47, 'Research into three directions'],
          [84, 'Figma frame to prototype'], [113, 'Testing what it built'], [152, 'Context makes it one-shot'],
          [187, 'Design edits in real code'], [226, 'QA in the simulator'], [253, 'Wrap-up'],
        ],
      } },
    ],
  },
];

// Play: personal pieces, each as its object, centred where the phone stands.
// Heights are shares of the phone's height, set by eye for an even visual
// weight: the dense chair smallest, the thin lamp tallest.
export const PLAY = [
  {
    slug: 'character-house',
    title: 'Character House',
    summary: 'Furniture made of Chinese characters. Pull the lamp’s 灯 cord.',
    role: 'Personal project, 2026',
    img: 'assets/closeup/lamp.png', ratio: (1227 - 818) / (1865 - 228), scale: 0.86, // FLOOR_LAMP.BOUNDS
    url: 'https://characterhouse.claracao.work/',
    // the tile is the real lamp: its 灯 cord swings and pulls (closeup.js, liveLamp)
    live: 'lamp',
  },
  {
    slug: 'iconic-chairs',
    title: 'Iconic Chairs',
    summary: 'An interactive 3D archive of 20 chairs that changed design, from the Wassily to the Egg.',
    role: 'Personal project, 2026',
    img: 'assets/closeup/chair.png', ratio: 774 / 943, scale: 0.52,
    url: 'https://claracao.work/iconic-chairs/',
  },
  {
    slug: 'rest-in-pieces',
    soon: true, // the site isn't ready: no link, the cursor says "Coming soon"
    title: 'Rest in Pieces',
    summary: 'A virtual tombstone. Leave a flower on the stone; when it rots, it feeds the next one.',
    role: 'Personal project, 2026',
    img: 'assets/closeup/flower.png', ratio: 298 / 481, scale: 0.58,
    url: 'https://claracao.work/rest-in-pieces/',
  },
];
