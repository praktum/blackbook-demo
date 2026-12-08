/* Blackbook demo seed data. All clients are fictional.
   Images: any item can take an `image` field (for example "images/aman-kyoto.jpg")
   and it will be used instead of the gradient placeholder. */

window.BB_DATA = (function () {
  // Fixed demo date so "18 days" and every countdown always reads the same.
  const DEMO_DATE = '2026-11-24';

  const advisors = {
    julia: {
      id: 'julia', name: 'Julia Ross', first: 'Julia', initials: 'JR', city: 'New York',
      role: 'Hosted advisor', track: 'Senior Advisor track',
      voice: {
        pills: ['Warm', 'Short', 'First names', 'Signs "x, Julia"'],
        learnedFrom: '1,240', channel: 'iMessage',
        summary: 'Warm, short, first names. Texts more than she emails.'
      },
      onboarding: {
        google: 'julia.ross.travel@gmail.com', microsoft: 'julia.ross@outlook.com',
        messages: 1240, clients: 214, keyDates: 38, lapsed: 9, words: 38,
        habit: 'Texts 3x more than she emails', greeting: 'Hi {first}!', signoff: 'x, Julia',
        phrases: ['"that\'s a big one"', '"Want me to send it over?"', '"love it"'],
        subjects: ['Re: Kyoto in March?', 'Amalfi, the boat day photos', 'Your Bora Bora options', 'Spring break ideas for the kids', 'Thank you, Sofia!', 'Aspen dates']
      },
      perf: {
        range: 'January 1 to November 24, 2026',
        sales: '$1.84M', salesYoY: '+22% vs 2025', commission: '$176K', commissionYoY: '+18% vs 2025',
        monthly: [120, 135, 194, 168, 160, 190, 148, 124, 172, 201, 228],
        proposalsOut: '7 · $84K', openValue: '$84K', rate: '41%', due: '$12.4K',
        tip: '9 past clients have not traveled in 12 months. Their drafts are ready in Today.',
        trips: 64, tripsYoY: '+12 vs 2025', avgTrip: '$28.8K',
        topLocations: [['Japan', 486000, 14], ['Italy', 402000, 12], ['Caribbean', 268000, 9], ['France', 214000, 7], ['Mexico', 156000, 8]],
        topClients: [['park', 188000, 3], ['whitman', 142000, 2], ['bennett', 128000, 3], ['chen', 96000, 2], ['laurent', 88000, 1]],
        rank: 4, rankMove: 'Up 3 since Q3', percentile: 'Top 10%'
      }
    },
    marco: {
      id: 'marco', name: 'Marco Bellini', first: 'Marco', initials: 'MB', city: 'Miami',
      role: 'Employed advisor', track: 'Advisor track',
      voice: {
        pills: ['Polished', 'Detailed', 'Full sentences', 'Signs "Warm regards, Marco"'],
        learnedFrom: '2,085', channel: 'Email',
        summary: 'Polished, more detail, full sentences. Emails more than he texts.'
      },
      onboarding: {
        google: 'marco.bellini.travel@gmail.com', microsoft: 'marco.bellini@outlook.com',
        messages: 2085, clients: 186, keyDates: 31, lapsed: 6, words: 112,
        habit: 'Emails 4x more than he texts', greeting: 'Dear {first},', signoff: 'Warm regards, Marco',
        phrases: ['"I would be glad to prepare"', '"through our partnership"', '"I hope this finds you well"'],
        subjects: ['Re: Proposal for Aspen, February', 'Following up on Bora Bora', 'Your Puglia itinerary', 'Confirmation: Singita Sasakwa', 'A thought for your anniversary', 'Thank you for traveling with us']
      },
      perf: {
        range: 'January 1 to November 24, 2026',
        sales: '$1.45M', salesYoY: '+14% vs 2025', commission: '$131K', commissionYoY: '+11% vs 2025',
        monthly: [95, 110, 142, 130, 150, 128, 115, 98, 140, 160, 182],
        proposalsOut: '5 · $61K', openValue: '$61K', rate: '38%', due: '$9.8K',
        tip: '6 past clients have not traveled in 10 months. Their drafts are ready in Today.',
        trips: 41, tripsYoY: '+6 vs 2025', avgTrip: '$35.4K',
        topLocations: [['Italy', 388000, 10], ['Caribbean', 296000, 8], ['Aspen and ski', 244000, 6], ['French Polynesia', 198000, 4], ['Tanzania', 162000, 3]],
        topClients: [['chen', 164000, 3], ['park', 121000, 2], ['laurent', 112000, 2], ['haddad', 88000, 1], ['okafor', 74000, 1]],
        rank: 7, rankMove: 'Up 1 since Q3', percentile: 'Top 15%'
      }
    }
  };

  // Company leaderboard, YTD sales (other advisors are fictional).
  const leaderboard = {
    total: 62,
    rows: [
      { name: 'Elena Vasquez', office: 'Los Angeles', sales: 2910000, trips: 88 },
      { name: 'Thomas Reed', office: 'New York', sales: 2460000, trips: 71 },
      { name: 'Priyanka Shah', office: 'Chicago', sales: 2120000, trips: 69 },
      { id: 'julia', sales: 1840000, trips: 64 },
      { name: 'Daniel Okoye', office: 'Miami', sales: 1710000, trips: 58 },
      { name: 'Hannah Lindqvist', office: 'San Francisco', sales: 1580000, trips: 47 },
      { id: 'marco', sales: 1450000, trips: 41 },
      { name: 'Rafael Costa', office: 'New York', sales: 1390000, trips: 44 }
    ]
  };

  /* ---------------- Clients ---------------- */
  const clients = [
    {
      id: 'whitman', name: 'Priya & Daniel Whitman', first: 'Priya', last: 'Whitman', initials: 'PW', color: '#5B4636',
      since: 2019, trips: 9, ltv: 412000, lastTrip: 'Amalfi Coast, Sep 2026', lastTripMonths: 2, tags: ['japan', 'top'],
      keyDates: [
        { label: '10th anniversary', md: '12-12' },
        { label: "Priya's birthday", md: '03-03' },
        { label: "Daniel's birthday", md: '08-21' }
      ],
      prefs: ['Aman, Rosewood', 'Private guides', 'Late checkout', 'Pescatarian (Daniel)', 'Aisle seats', 'No group tours'],
      companions: 'Travel as a couple',
      signals: [
        { date: 'Today', src: 'AI', text: 'Anniversary in 18 days. Tenth is a milestone.' },
        { date: 'Nov 18', src: 'Call', text: 'Priya wants Japan for cherry blossoms.' },
        { date: 'Nov 2', src: 'Instagram', text: 'Saved a Kyoto ryokan post.' },
        { date: 'Sep 14', src: 'Email', text: 'Thank you note after Amalfi trip.' }
      ],
      pastTrips: [
        { name: 'Amalfi Coast', when: 'Sep 2026', detail: 'Belmond Hotel Caruso, 6 nights' },
        { name: 'Paris', when: 'Apr 2025', detail: 'Rosewood Hotel de Crillon, 4 nights' },
        { name: 'Bali', when: 'Jan 2024', detail: 'Aman Amandari, 7 nights' },
        { name: 'Tuscany', when: 'Jun 2022', detail: 'Rosewood Castiglion del Bosco, 5 nights' }
      ],
      nextStep: 'Send anniversary note with a Kyoto and Hakone idea for late March 2027 peak bloom.'
    },
    {
      id: 'marchetti', name: 'Sofia Marchetti', first: 'Sofia', last: 'Marchetti', initials: 'SM', color: '#3E5C4E',
      since: 2020, trips: 6, ltv: 268000, lastTrip: 'Lake Como, Nov 2026', lastTripMonths: 0, tags: ['italy'],
      keyDates: [{ label: "Sofia's birthday", md: '02-14' }],
      prefs: ['Boutique hotels', 'Sea views', 'Wine tastings', 'Travels solo or with friends'],
      companions: 'Often travels with two friends',
      signals: [
        { date: 'Nov 23', src: 'Instagram', text: 'Posted from Lake Como.' },
        { date: 'Oct 30', src: 'Email', text: 'Asked about Puglia for summer.' },
        { date: 'Aug 2', src: 'Call', text: 'Loved the Amalfi boat day. Wants more of that.' }
      ],
      pastTrips: [
        { name: 'Lake Como', when: 'Nov 2026', detail: 'Passalacqua, 4 nights' },
        { name: 'Amalfi Coast', when: 'Jul 2025', detail: 'Le Sirenuse, 5 nights' },
        { name: 'Lisbon', when: 'Oct 2023', detail: 'Bairro Alto Hotel, 4 nights' }
      ],
      nextStep: 'Send a Puglia idea for June 2027 with a masseria stay and a private sailing day.'
    },
    {
      id: 'okafor', name: 'The Okafor family', first: 'Adaeze', last: 'Okafor', initials: 'OK', color: '#4A4E6B',
      since: 2021, trips: 5, ltv: 305000, lastTrip: 'Turks and Caicos, Jul 2026', lastTripMonths: 4, tags: ['family'],
      keyDates: [
        { label: "Adaeze's birthday", md: '01-22' },
        { label: "Chike's birthday", md: '05-09' },
        { label: 'Spring break', md: '03-20' }
      ],
      prefs: ['Villas with staff', 'Kids clubs', 'Private pools', 'Direct flights', 'Adventure for kids'],
      companions: 'Adaeze, Chike, and kids Ada (12) and Tobi (9)',
      signals: [
        { date: 'Nov 20', src: 'Email', text: 'Asked about spring break with the kids.' },
        { date: 'Oct 4', src: 'Instagram', text: 'Liked a Costa Rica zip line reel.' },
        { date: 'Jul 30', src: 'Call', text: 'Turks was great. Kids want more adventure next time.' }
      ],
      pastTrips: [
        { name: 'Turks and Caicos', when: 'Jul 2026', detail: 'Amanyara villa, 7 nights' },
        { name: 'Orlando', when: 'Mar 2025', detail: 'Four Seasons Orlando, 5 nights' },
        { name: 'Cabo', when: 'Dec 2023', detail: 'One&Only Palmilla, 6 nights' }
      ],
      nextStep: 'Send a Costa Rica villa idea for spring break, March 2027.'
    },
    {
      id: 'chen', name: 'Michael Chen', first: 'Michael', last: 'Chen', initials: 'MC', color: '#7A5A3A',
      since: 2018, trips: 11, ltv: 520000, lastTrip: 'Aspen, Apr 2026', lastTripMonths: 7, tags: ['ski', 'top'],
      keyDates: [{ label: "Michael's birthday", md: '06-30' }],
      prefs: ['Ski in, ski out', 'Suites', 'Early check-in', 'Steakhouses'],
      companions: 'Usually travels with his partner, Lena',
      signals: [
        { date: 'Today', src: 'AI', text: 'No trip in 7 months. Usually books Q4 ski.' },
        { date: 'Apr 12', src: 'Email', text: 'Thank you note after Aspen.' },
        { date: 'Jan 8', src: 'Call', text: 'Asked about Courchevel for a future year.' }
      ],
      pastTrips: [
        { name: 'Aspen', when: 'Feb 2026', detail: 'The Little Nell, 5 nights' },
        { name: 'Courchevel', when: 'Mar 2025', detail: 'Cheval Blanc, 6 nights' },
        { name: 'Aspen', when: 'Feb 2025', detail: 'The Little Nell, 4 nights' }
      ],
      nextStep: 'Reach out before February fills with an Aspen hold at The Little Nell.'
    },
    {
      id: 'laurent', name: 'Amelie & Theo Laurent', first: 'Amelie', last: 'Laurent', initials: 'AL', color: '#6B4E5E',
      since: 2020, trips: 7, ltv: 356000, lastTrip: 'Maldives, Feb 2026', lastTripMonths: 9, tags: ['beach', 'top'],
      keyDates: [
        { label: "Theo's 50th birthday", md: '01-09' },
        { label: "Amelie's birthday", md: '07-17' },
        { label: 'Anniversary', md: '09-05' }
      ],
      prefs: ['Overwater villas', 'Spa', 'Surprises', 'Champagne on arrival'],
      companions: 'Travel as a couple',
      signals: [
        { date: 'Today', src: 'AI', text: "Theo's 50th birthday is January 9." },
        { date: 'Nov 10', src: 'Call', text: 'Amelie wants to do something big for Theo.' },
        { date: 'Feb 26', src: 'Email', text: 'Loved the Maldives sunset dinner.' }
      ],
      pastTrips: [
        { name: 'Maldives', when: 'Feb 2026', detail: 'Cheval Blanc Randheli, 6 nights' },
        { name: 'Santorini', when: 'Sep 2024', detail: 'Canaves Oia, 4 nights' }
      ],
      nextStep: "Suggest a Bora Bora surprise for Theo's 50th."
    },
    {
      id: 'haddad', name: 'Nadia Haddad', first: 'Nadia', last: 'Haddad', initials: 'NH', color: '#8A6A3F',
      since: 2022, trips: 4, ltv: 188000, lastTrip: 'Marrakech, Nov 2026', lastTripMonths: 0, tags: ['safari'],
      keyDates: [
        { label: "Parents' 40th anniversary", md: '07-12' },
        { label: "Nadia's birthday", md: '10-03' }
      ],
      prefs: ['Design hotels', 'Wildlife', 'Multigenerational trips', 'Photography'],
      companions: 'Plans trips for her parents and sister',
      signals: [
        { date: 'Nov 21', src: 'Instagram', text: 'Posted from Marrakech.' },
        { date: 'Oct 15', src: 'Call', text: "Wants a safari for her parents' 40th." },
        { date: 'Sep 2', src: 'Email', text: 'Asked about the best month for the migration.' }
      ],
      pastTrips: [
        { name: 'Marrakech', when: 'Nov 2026', detail: 'Royal Mansour, 4 nights' },
        { name: 'Cape Town', when: 'Mar 2025', detail: 'Ellerman House, 5 nights' }
      ],
      nextStep: "Propose a Tanzania safari for her parents' 40th, July 2027."
    },
    {
      id: 'park', name: 'Grace Park', first: 'Grace', last: 'Park', initials: 'GP', color: '#3F5A6B',
      since: 2017, trips: 14, ltv: 688000, lastTrip: 'Tokyo, Oct 2026', lastTripMonths: 1, tags: ['japan', 'top'],
      keyDates: [{ label: "Grace's birthday", md: '04-11' }],
      prefs: ['Aman', 'Michelin dining', 'Art and design', 'First class'],
      companions: 'Travels solo or with her daughter',
      signals: [
        { date: 'Oct 28', src: 'Email', text: 'Tokyo was perfect. Wants Kyoto in spring.' },
        { date: 'Sep 9', src: 'Call', text: 'Considering Bora Bora with her daughter.' }
      ],
      pastTrips: [
        { name: 'Tokyo', when: 'Oct 2026', detail: 'Aman Tokyo, 5 nights' },
        { name: 'Florence', when: 'May 2026', detail: 'Belmond Villa San Michele, 4 nights' },
        { name: 'Bhutan', when: 'Nov 2025', detail: 'Amankora, 9 nights' },
        { name: 'Paris', when: 'Jun 2024', detail: 'Le Bristol, 5 nights' }
      ],
      nextStep: 'Offer the spring Japan partner amenity at Aman Kyoto.',
      idea: 'Kyoto in spring keeps coming up, and Aman just added a free private guide day for spring stays.'
    },
    {
      id: 'brooks', name: 'James & Ellie Brooks', first: 'Ellie', last: 'Brooks', initials: 'JB', color: '#5E6B4A',
      since: 2022, trips: 3, ltv: 96000, lastTrip: 'Mexico, Mar 2026', lastTripMonths: 8, tags: ['beach'],
      keyDates: [{ label: 'Anniversary', md: '06-18' }, { label: "Ellie's birthday", md: '12-29' }],
      prefs: ['Adults only', 'Beach', 'Spa', 'Cooking classes'],
      companions: 'Travel as a couple',
      signals: [
        { date: 'Nov 5', src: 'Instagram', text: 'Saved a Riviera Maya cenote post.' },
        { date: 'Mar 20', src: 'Email', text: 'Loved Rosewood Mayakoba.' }
      ],
      pastTrips: [
        { name: 'Riviera Maya', when: 'Mar 2026', detail: 'Rosewood Mayakoba, 5 nights' },
        { name: 'Napa', when: 'Oct 2024', detail: 'Auberge du Soleil, 3 nights' }
      ],
      nextStep: "Suggest a birthday escape for Ellie's December 29 birthday.",
      idea: "Ellie's birthday is coming up on December 29, and Rosewood Mayakoba has a lagoon suite open that week."
    },
    {
      id: 'rivera', name: 'The Rivera family', first: 'Carmen', last: 'Rivera', initials: 'RF', color: '#6B5A4A',
      since: 2023, trips: 2, ltv: 74000, lastTrip: 'Hawaii, Oct 2025', lastTripMonths: 13, tags: ['family'],
      keyDates: [{ label: "Carmen's birthday", md: '05-27' }],
      prefs: ['Family suites', 'Kids clubs', 'Beach', 'Connecting rooms'],
      companions: 'Carmen, Luis, and three kids',
      signals: [
        { date: 'Today', src: 'AI', text: 'No trip in 13 months.' },
        { date: 'Oct 30, 2025', src: 'Email', text: 'Thank you note after Maui.' }
      ],
      pastTrips: [
        { name: 'Maui', when: 'Oct 2025', detail: 'Four Seasons Maui, 6 nights' },
        { name: 'Los Cabos', when: 'Jun 2024', detail: 'Montage Los Cabos, 5 nights' }
      ],
      nextStep: 'Reconnect with a summer family idea.',
      idea: 'It has been a while since Maui, and I have a few family summer ideas the kids would love.'
    },
    {
      id: 'nakamura', name: 'Ken Nakamura', first: 'Ken', last: 'Nakamura', initials: 'KN', color: '#4A5E6B',
      since: 2020, trips: 5, ltv: 210000, lastTrip: 'Hokkaido, Feb 2026', lastTripMonths: 9, tags: ['japan', 'ski'],
      keyDates: [{ label: "Ken's birthday", md: '01-30' }],
      prefs: ['Ryokans', 'Onsen', 'Whisky', 'Skiing'],
      companions: 'Travels with his wife, Yui',
      signals: [
        { date: 'Nov 1', src: 'Instagram', text: 'Posted a Hakone onsen throwback.' },
        { date: 'Feb 22', src: 'Email', text: 'Niseko powder was the best yet.' }
      ],
      pastTrips: [
        { name: 'Niseko', when: 'Feb 2026', detail: 'Park Hyatt Niseko, 6 nights' },
        { name: 'Kyoto', when: 'Nov 2024', detail: 'Hoshinoya Kyoto, 4 nights' }
      ],
      nextStep: 'Offer Gora Kadan with the spring Japan amenity.',
      idea: 'Gora Kadan in Hakone has spring dates open, with a private open air onsen in the suite.'
    },
    {
      id: 'bennett', name: 'Olivia Bennett', first: 'Olivia', last: 'Bennett', initials: 'OB', color: '#6B4A4A',
      since: 2016, trips: 12, ltv: 455000, lastTrip: 'Florence, Sep 2026', lastTripMonths: 2, tags: ['italy', 'japan', 'top'],
      keyDates: [{ label: "Olivia's birthday", md: '12-20' }],
      prefs: ['Belmond', 'Art history guides', 'Gardens', 'Long lunches'],
      companions: 'Travels with her sister, Claire',
      signals: [
        { date: 'Nov 12', src: 'Email', text: 'Approved Florence spring proposal.' },
        { date: 'Sep 30', src: 'Call', text: 'Curious about Kyoto gardens someday.' }
      ],
      pastTrips: [
        { name: 'Florence', when: 'Sep 2026', detail: 'Belmond Villa San Michele, 5 nights' },
        { name: 'Provence', when: 'Jun 2025', detail: 'Villa La Coste, 4 nights' },
        { name: 'London', when: 'Dec 2024', detail: 'Claridge\'s, 4 nights' }
      ],
      nextStep: "Wish Olivia a happy birthday on December 20 and float Kyoto gardens.",
      idea: 'Kyoto gardens in spring could be a beautiful follow up to Florence.'
    },
    {
      id: 'hoffman', name: 'Lucas & Mira Hoffman', first: 'Mira', last: 'Hoffman', initials: 'LH', color: '#4E4A6B',
      since: 2021, trips: 4, ltv: 162000, lastTrip: 'Iceland, Jan 2026', lastTripMonths: 10, tags: ['adventure'],
      keyDates: [{ label: 'Anniversary', md: '02-02' }],
      prefs: ['Adventure', 'Design lodges', 'Hiking', 'Photography'],
      companions: 'Travel as a couple',
      signals: [
        { date: 'Today', src: 'AI', text: 'No trip in 10 months.' },
        { date: 'Oct 2', src: 'Instagram', text: 'Saved a Patagonia lodge post.' }
      ],
      pastTrips: [
        { name: 'Iceland', when: 'Jan 2026', detail: 'Deplar Farm, 5 nights' },
        { name: 'Norway', when: 'Jul 2024', detail: 'Juvet Landscape Hotel, 4 nights' }
      ],
      nextStep: 'Reconnect with an anniversary adventure idea.',
      idea: 'Your anniversary is February 2, and I have a Patagonia lodge in mind that fits you both.'
    }
  ];


  // Social profiles (fictional handles). Shown on the client profile.
  const SOCIAL = {
    whitman: [['Instagram', '@priyawhitman.travels'], ['LinkedIn', 'Daniel Whitman'], ['Facebook', 'Priya Whitman']],
    marchetti: [['Instagram', '@sofia.marchetti'], ['TikTok', '@sofiaeats']],
    okafor: [['Instagram', '@okafor.family'], ['Facebook', 'Adaeze Okafor']],
    chen: [['Instagram', '@mchen.ski'], ['LinkedIn', 'Michael Chen']],
    laurent: [['Instagram', '@amelielaurent'], ['Facebook', 'Amelie Laurent']],
    haddad: [['Instagram', '@nadia.h.photo'], ['LinkedIn', 'Nadia Haddad']],
    park: [['Instagram', '@gracepark.art'], ['LinkedIn', 'Grace Park']],
    brooks: [['Instagram', '@ellie.brooks'], ['Facebook', 'Ellie Brooks']],
    rivera: [['Facebook', 'Carmen Rivera'], ['Instagram', '@riverafam5']],
    nakamura: [['Instagram', '@ken.nakamura.onsen'], ['LinkedIn', 'Ken Nakamura']],
    bennett: [['Instagram', '@olivia.in.gardens'], ['Facebook', 'Olivia Bennett']],
    hoffman: [['Instagram', '@hoffmans.outside'], ['TikTok', '@lucasandmira']]
  };
  clients.forEach(c => { c.social = SOCIAL[c.id] || []; });

  /* ---------------- Today moments (ranked) ---------------- */
  const moments = [
    {
      clientId: 'whitman', pill: { label: 'Anniversary in 18 days', kind: 'gold' },
      reason: '10th anniversary on December 12. Priya mentioned Japan for cherry blossom season on your November 18 call.',
      suggest: 'Kyoto and Hakone, late March 2027',
      trip: { name: 'Whitman anniversary, Japan', region: 'japan', photo: 'kyoto', dates: 'Mar 24 to Mar 31, 2027', datesLong: 'March 24 to March 31, 2027', travelers: 2, travelerLabel: '2 adults · Priya & Daniel', for: 'Priya & Daniel', title: 'Ten years, Kyoto in bloom', matched: 'Aman preference, private guides, pescatarian options' },
      note: 'You two have earned this one. I built it around the blossoms, quiet mornings, and the best kaiseki in Kyoto.',
      why: [['Anniversary Dec 12', 'client profile'], ['Japan interest', 'call, Nov 18'], ['Prefers Aman', '3 past bookings'], ['Saved ryokan post', 'Instagram, Nov 2']],
      subject: { marco: 'An idea for your tenth anniversary', julia: 'Ten years!' },
      drafts: {
        julia: [
          "Hi Priya! Ten years on December 12, that's a big one. You mentioned Japan for the cherry blossoms, so I sketched an idea: 4 nights at Aman Kyoto, then Gora Kadan in Hakone with a private onsen. Late March is peak bloom. Want me to send it over?\n\nx, Julia",
          "Priya! December 12 is almost here, ten years. I keep thinking about your cherry blossom idea. What if we did Aman Kyoto for 4 nights, then Gora Kadan in Hakone with your own onsen? Late March, peak bloom. Shall I put it together?\n\nx, Julia",
          "Hi Priya, quick idea for the big ten: Kyoto in bloom, Aman for 4 nights, then Hakone with a private onsen. Daniel's pescatarian, so I'd handle every dinner. Want to see it?\n\nx, Julia"
        ],
        marco: [
          "Dear Priya and Daniel,\n\nWith your tenth anniversary arriving on December 12, I wanted to share an idea while the best rooms are still open. When we spoke on November 18, Priya mentioned Japan for the cherry blossoms, and late March 2027 is forecast to be peak bloom in Kyoto.\n\nI would suggest four nights at Aman Kyoto, followed by three nights at Gora Kadan in Hakone, where your suite would have a private open air onsen. I have also noted Daniel's pescatarian preference for every dinner.\n\nIf this appeals, I would be glad to prepare a full proposal this week.\n\nWarm regards,\nMarco",
          "Dear Priya and Daniel,\n\nCongratulations in advance on ten years together. I have been considering how best to mark the occasion, and Japan in late March feels right: Kyoto in full bloom, a private tea ceremony, and a quiet finish in Hakone at Gora Kadan.\n\nAman Kyoto has availability for those dates, with breakfast daily and an upgrade on arrival through our partnership. May I send you a complete itinerary?\n\nWarm regards,\nMarco"
        ]
      }
    },
    {
      clientId: 'marchetti', pill: { label: 'Instagram', kind: 'blue' },
      reason: 'Posted from Lake Como yesterday. Asked about Puglia for summer on her October 30 email.',
      suggest: 'Masseria stay in Puglia, June 2027',
      trip: { name: 'Sofia in Puglia', region: 'italy', photo: 'puglia', dates: 'Jun 8 to Jun 14, 2027', datesLong: 'June 8 to June 14, 2027', travelers: 1, travelerLabel: '1 adult · Sofia', for: 'Sofia', title: 'Puglia, slow and golden', matched: 'Boutique hotels, sea views, wine tastings' },
      note: 'Olive groves, long lunches, and one perfect day on the water. Summer the way you like it.',
      why: [['Lake Como post', 'Instagram, Nov 23'], ['Puglia for summer', 'email, Oct 30'], ['Loved the boat day', 'call, Aug 2']],
      subject: { marco: 'Puglia for June', julia: 'Puglia!' },
      drafts: {
        julia: [
          "Sofia! Lake Como looked dreamy. You asked about Puglia for summer, so I've been looking: Masseria San Domenico in June, olive groves, a private sailing day out of Polignano. Want me to hold a few dates?\n\nx, Julia",
          "Hi Sofia, saw Como, so jealous! Still thinking Puglia for summer? I have a masseria I love for June, very you. Can I send a couple of options?\n\nx, Julia"
        ],
        marco: [
          "Dear Sofia,\n\nI hope Lake Como has been as lovely as your photographs suggest. Following your email of October 30 about Puglia, I have a recommendation for June 2027.\n\nMasseria San Domenico sits among centuries old olive groves near the sea, and through our partnership you would receive breakfast daily, a resort credit, and an upgrade when available. I would pair it with a private sailing day along the coast at Polignano a Mare.\n\nShall I hold rooms for early June while availability is good?\n\nWarm regards,\nMarco",
          "Dear Sofia,\n\nWelcome back from Como. You mentioned Puglia for the summer, and June is the ideal moment: warm water, quiet villages, and long dinners outside. I have two masserie in mind, Masseria San Domenico and Borgo Egnazia, each with partner amenities for you.\n\nWould you like me to prepare a side by side comparison?\n\nWarm regards,\nMarco"
        ]
      }
    },
    {
      clientId: 'okafor', pill: { label: 'Email', kind: 'green' },
      reason: 'Asked about spring break with the kids (9 and 12). Prefers villas with staff.',
      suggest: 'Costa Rica villa, March 2027',
      trip: { name: 'Okafor spring break, Costa Rica', region: 'costarica', photo: 'costarica', dates: 'Mar 20 to Mar 27, 2027', datesLong: 'March 20 to March 27, 2027', travelers: 4, travelerLabel: '2 adults, 2 kids · Okafor family', for: 'the Okafor family', title: 'Pura vida, all four of you', matched: 'Villas with staff, kids clubs, private pools' },
      note: 'A villa with its own team, adventure for Ada and Tobi, and real rest for the two of you.',
      why: [['Spring break with kids', 'email, Nov 20'], ['Prefers villas with staff', 'client profile'], ['Liked zip line reel', 'Instagram, Oct 4'], ['Kids want adventure', 'call, Jul 30']],
      subject: { marco: 'Spring break villa in Costa Rica', julia: 'Spring break idea' },
      drafts: {
        julia: [
          "Hi Adaeze! Spring break with the kids, love it. I found a villa at Four Seasons Peninsula Papagayo with its own staff and a pool, and the kids club is great for 9 and 12. Late March is perfect. Want the details?\n\nx, Julia",
          "Adaeze, I think I found your spring break! Private villa in Costa Rica, chef and butler included, beach right there. Should I send it?\n\nx, Julia"
        ],
        marco: [
          "Dear Adaeze and Chike,\n\nThank you for your note about spring break. With the children at 9 and 12, I believe a private residence at Four Seasons Costa Rica at Peninsula Papagayo would suit your family perfectly.\n\nThe residences include a dedicated house staff, a private pool, and access to an excellent kids program, while you enjoy the spa and the quiet beaches of the Gulf of Papagayo. Late March has the most reliable weather of the year.\n\nI would be happy to share floor plans and a proposed itinerary.\n\nWarm regards,\nMarco",
          "Dear Adaeze and Chike,\n\nI have been thinking about your spring break plans. For a family that prefers villas with staff, Costa Rica offers a rare combination: privacy, adventure for the children, and genuine rest for you both.\n\nMay I propose a seven night stay in a private residence at Four Seasons Peninsula Papagayo, with a zip line morning and a sunset sail included?\n\nWarm regards,\nMarco"
        ]
      }
    },
    {
      clientId: 'chen', pill: { label: 'No trip in 7 months', kind: 'rose' },
      reason: 'Usually books Q4 ski. Aspen in 2025 and 2026. Nothing on the books for this season yet.',
      suggest: 'Aspen, Presidents Day week 2027',
      trip: { name: 'Chen ski week, Aspen', region: 'aspen', photo: 'aspen', dates: 'Feb 13 to Feb 18, 2027', datesLong: 'February 13 to February 18, 2027', travelers: 2, travelerLabel: '2 adults · Michael & Lena', for: 'Michael & Lena', title: 'Back on the mountain', matched: 'Ski in, ski out, suites, early check-in' },
      note: 'Same mountain, better room, first chair. Welcome back.',
      why: [['No trip in 7 months', 'past bookings'], ['Books Q4 ski', '3 past bookings'], ['Loved Aspen', 'email, Apr 12']],
      subject: { marco: 'Aspen this winter', julia: 'Aspen?' },
      drafts: {
        julia: [
          "Hey Michael! Ski season is here and I haven't seen your Aspen dates yet. The Little Nell still has a few slope side rooms for February. Want me to grab one before they go?\n\nx, Julia",
          "Michael, it's been too long! Aspen again this winter? I can get you back at The Little Nell with ski valet and breakfast. Just say the word.\n\nx, Julia"
        ],
        marco: [
          "Dear Michael,\n\nIt has been a while since your last trip, and with the season now open I wanted to reach out before February fills. You have enjoyed Aspen the last two winters, and The Little Nell still has a small number of slope side rooms available for Presidents Day week.\n\nThrough our partnership you would receive breakfast daily, a resort credit, and ski valet service. I would also be glad to reserve a table at Element 47 for your first evening.\n\nShall I hold a room while you decide?\n\nWarm regards,\nMarco",
          "Dear Michael,\n\nI hope the year has treated you well. As ski season begins I thought of you, and of how much you enjoyed Aspen last winter. If you are considering a return, I can secure your preferred room type at The Little Nell along with our partner amenities.\n\nWould February or March suit you better?\n\nWarm regards,\nMarco"
        ]
      }
    },
    {
      clientId: 'laurent', pill: { label: 'Birthday in 46 days', kind: 'gold' },
      reason: "Theo turns 50 on January 9. Amelie said on your November 10 call she wants to do something big.",
      suggest: 'Bora Bora surprise, January 2027',
      trip: { name: "Theo's 50th, Bora Bora", region: 'polynesia', photo: 'borabora', dates: 'Jan 7 to Jan 12, 2027', datesLong: 'January 7 to January 12, 2027', travelers: 2, travelerLabel: '2 adults · Amelie & Theo', for: 'Amelie & Theo', title: 'Fifty, over the water', matched: 'Overwater villas, spa, surprises' },
      note: "Theo, happy fiftieth. Amelie planned every bit of this. I just made the calls.",
      why: [["Theo's 50th Jan 9", 'client profile'], ['Wants something big', 'call, Nov 10'], ['Loved sunset dinner', 'email, Feb 26']],
      subject: { marco: "An idea for Theo's 50th", julia: "Theo's 50th" },
      drafts: {
        julia: [
          "Amelie! Theo's 50th is January 9 and I have an idea. Four Seasons Bora Bora, overwater bungalow, a sunset dinner on the motu. Want me to plan it as a surprise?\n\nx, Julia",
          "Hi Amelie, quiet question: anything planned for Theo's 50th? I have a Bora Bora idea that would be very hard to beat. Call me?\n\nx, Julia"
        ],
        marco: [
          "Dear Amelie,\n\nWith Theo's fiftieth birthday on January 9, I wanted to share an idea discreetly. Four Seasons Bora Bora has an overwater bungalow available that week, with views across the lagoon to Mount Otemanu.\n\nI would suggest five nights, a private sunset dinner on the motu, and partner amenities including breakfast daily and a resort credit. I can coordinate every detail so that it remains a surprise.\n\nWould you like me to prepare a proposal?\n\nWarm regards,\nMarco",
          "Dear Amelie,\n\nA milestone birthday deserves something memorable. For Theo's fiftieth, I would propose a week in French Polynesia at Four Seasons Bora Bora, timed so you arrive on January 7.\n\nShall I send the details for your review only?\n\nWarm regards,\nMarco"
        ]
      }
    },
    {
      clientId: 'haddad', pill: { label: 'Instagram', kind: 'blue' },
      reason: "Posted from Marrakech. On an October 15 call she asked about a safari for her parents' 40th anniversary.",
      suggest: 'Serengeti migration safari, July 2027',
      trip: { name: 'Haddad family safari, Tanzania', region: 'tanzania', photo: 'serengeti', dates: 'Jul 10 to Jul 16, 2027', datesLong: 'July 10 to July 16, 2027', travelers: 4, travelerLabel: '4 adults · Haddad family', for: 'the Haddad family', title: 'Forty years, under the Serengeti sky', matched: 'Wildlife, multigenerational, design lodges' },
      note: 'Forty years deserves a sunrise like this one. Your parents will talk about it for the next forty.',
      why: [['Marrakech post', 'Instagram, Nov 21'], ["Parents' 40th safari", 'call, Oct 15'], ['Best migration month', 'email, Sep 2']],
      subject: { marco: "A safari for your parents' fortieth", julia: 'Safari idea' },
      drafts: {
        julia: [
          "Nadia! Marrakech looked amazing. You mentioned a safari for your parents' 40th, so I looked into Singita Sasakwa in the Serengeti, plus a balloon ride at sunrise. July is migration season. Want to see it?\n\nx, Julia",
          "Hi Nadia, still thinking about Tanzania for your parents? I have the most beautiful lodge in mind. Let me know and I'll send a sketch.\n\nx, Julia"
        ],
        marco: [
          "Dear Nadia,\n\nI hope Marrakech was wonderful. When we last spoke, you mentioned a safari to celebrate your parents' fortieth anniversary. I would recommend Singita Sasakwa Lodge in the Serengeti, timed for the great migration in July 2027.\n\nThe lodge offers private game drives, and I would add a sunrise hot air balloon flight as the anniversary moment. Our partnership includes a complimentary night and a spa treatment for each guest.\n\nMay I prepare an itinerary for the family?\n\nWarm regards,\nMarco",
          "Dear Nadia,\n\nYour post from Marrakech reminded me of our conversation about Tanzania. For your parents' fortieth anniversary, a week at Singita Sasakwa during the migration would be truly special.\n\nShall I check availability for July?\n\nWarm regards,\nMarco"
        ]
      }
    }
  ];

  /* ---------------- Partner library (24) ---------------- */
  const G = (a, b, c) => `linear-gradient(135deg, ${a} 0%, ${b} 55%, ${c} 100%)`;
  const library = [
    // Hotels (12)
    { id: 'aman-kyoto', cat: 'Hotels', region: 'japan', name: 'Aman Kyoto', loc: 'Kyoto', nights: 4, price: 2450, unit: 'night', amenity: 'Virtuoso: breakfast daily, $100 credit, upgrade on arrival', detail: 'Forest garden suite. Breakfast daily, $100 credit, upgrade on arrival.', grad: G('#C9B79A', '#8C7256', '#4E3E2E') },
    { id: 'hoshinoya-kyoto', cat: 'Hotels', region: 'japan', name: 'Hoshinoya Kyoto', loc: 'Kyoto · riverside', nights: 4, price: 1600, unit: 'night', amenity: 'Virtuoso: breakfast, early check-in', detail: 'Riverside room reached by private boat.', grad: G('#A9BFA0', '#728C6A', '#46593F') },
    { id: 'fs-kyoto', cat: 'Hotels', region: 'japan', name: 'Four Seasons Kyoto', loc: 'Kyoto · Higashiyama', nights: 4, price: 1450, unit: 'night', amenity: 'Virtuoso: breakfast, $100 credit', detail: 'Garden view suite by the 800 year old pond.', grad: G('#D8C8B4', '#B09A80', '#7E6A55') },
    { id: 'gora-kadan', cat: 'Hotels', region: 'japan', name: 'Gora Kadan', loc: 'Hakone', nights: 3, price: 1900, unit: 'night', amenity: 'Private open air onsen suite, kaiseki dinner', detail: 'Suite with private open air onsen.', grad: G('#9DB3BC', '#6A8590', '#3F555E') },
    { id: 'vsm-florence', cat: 'Hotels', region: 'italy', name: 'Belmond Villa San Michele', loc: 'Florence · Fiesole', nights: 4, price: 1700, unit: 'night', amenity: 'Virtuoso: breakfast, lunch for two, upgrade', detail: 'Former monastery above Florence.', grad: G('#D9C3A0', '#B08D5E', '#7A5C38') },
    { id: 'masseria-sd', cat: 'Hotels', region: 'italy', name: 'Masseria San Domenico', loc: 'Puglia · Savelletri', nights: 5, price: 950, unit: 'night', amenity: 'Virtuoso: breakfast, $100 credit, upgrade', detail: 'Olive grove suite near the sea.', grad: G('#E3D3B5', '#C1A576', '#8E7148') },
    { id: 'borgo-egnazia', cat: 'Hotels', region: 'italy', name: 'Borgo Egnazia', loc: 'Puglia · Fasano', nights: 5, price: 1100, unit: 'night', amenity: 'Virtuoso: breakfast, spa credit', detail: 'Village style suite with terrace.', grad: G('#E8DCC6', '#CDB48C', '#9A7E55') },
    { id: 'rosewood-mayakoba', cat: 'Hotels', region: 'mexico', name: 'Rosewood Mayakoba', loc: 'Riviera Maya', nights: 5, price: 1300, unit: 'night', amenity: 'Virtuoso: breakfast, $100 credit, upgrade', detail: 'Lagoon suite with plunge pool.', grad: G('#A9CFC6', '#6FA29A', '#3D6B64') },
    { id: 'fs-borabora', cat: 'Hotels', region: 'polynesia', name: 'Four Seasons Bora Bora', loc: 'French Polynesia', nights: 5, price: 2200, unit: 'night', amenity: 'Virtuoso: breakfast, $100 credit, upgrade', detail: 'Overwater bungalow facing Mount Otemanu.', grad: G('#A6D4DE', '#5FA3B5', '#2C6577') },
    { id: 'fs-papagayo', cat: 'Hotels', region: 'costarica', name: 'Four Seasons Peninsula Papagayo', loc: 'Costa Rica · private residence', nights: 7, price: 3400, unit: 'night', amenity: 'Virtuoso: breakfast daily, house staff, $100 credit', detail: 'Four bedroom residence with private pool and staff.', grad: G('#B9C99A', '#7F9A5E', '#4C6234') },
    { id: 'singita-sasakwa', cat: 'Hotels', region: 'tanzania', name: 'Singita Sasakwa Lodge', loc: 'Serengeti', nights: 5, price: 4200, unit: 'night', amenity: 'Partner: complimentary night, spa treatment each', detail: 'Hillside cottage over the Serengeti plains.', grad: G('#D9B98A', '#A9824E', '#6B4D2A') },
    { id: 'little-nell', cat: 'Hotels', region: 'aspen', name: 'The Little Nell', loc: 'Aspen · slope side', nights: 5, price: 2100, unit: 'night', amenity: 'Virtuoso: breakfast, $100 credit, ski valet', detail: 'Slope side suite with fireplace.', grad: G('#C8D0D8', '#8E9BA8', '#56626E') },
    // Dining (5)
    { id: 'kikunoi', cat: 'Dining', region: 'japan', name: 'Kikunoi Honten', loc: 'Kyoto · Higashiyama', price: 650, unit: 'guest', amenity: 'Chef table on request. Pescatarian menu arranged.', detail: 'Anniversary kaiseki. Pescatarian menu arranged.', grad: G('#C79A7A', '#99684A', '#5E3E2A') },
    { id: 'gion-sasaki', cat: 'Dining', region: 'japan', name: 'Gion Sasaki', loc: 'Kyoto · Gion', price: 480, unit: 'guest', amenity: 'Counter seats held for partner guests', detail: 'Counter kaiseki in Gion.', grad: G('#BFA58A', '#8F735A', '#5A4636') },
    { id: 'pinchiorri', cat: 'Dining', region: 'italy', name: 'Enoteca Pinchiorri', loc: 'Florence', price: 420, unit: 'guest', amenity: 'Cellar tour before dinner', detail: 'Tasting menu with cellar tour.', grad: G('#B98A7E', '#8A5A4E', '#55352C') },
    { id: 'due-camini', cat: 'Dining', region: 'italy', name: 'Due Camini', loc: 'Puglia · Borgo Egnazia', price: 280, unit: 'guest', amenity: 'Welcome glass of Franciacorta', detail: 'Pugliese tasting menu.', grad: G('#D6B88E', '#A78657', '#6E5433') },
    { id: 'element-47', cat: 'Dining', region: 'aspen', name: 'Element 47', loc: 'Aspen · The Little Nell', price: 260, unit: 'guest', amenity: 'Sommelier pairing at partner rate', detail: 'First night dinner with wine pairing.', grad: G('#B8A9A0', '#87776E', '#544942') },
    // Experiences (5)
    { id: 'tea-ceremony', cat: 'Experiences', region: 'japan', name: 'Private tea ceremony', loc: 'Kyoto · Daitoku-ji', price: 1200, unit: 'flat', amenity: 'Urasenke master, temple access after hours', detail: 'Urasenke master, Daitoku-ji temple.', grad: G('#B5BFA0', '#86916E', '#565F45') },
    { id: 'kyoto-guide', cat: 'Experiences', region: 'japan', name: 'Private guide day, Kyoto', loc: 'Kyoto', price: 950, unit: 'flat', amenity: 'Free for spring 2027 partner stays', detail: 'Full day with a private guide and driver.', grad: G('#D4B5B8', '#A9848A', '#6E5258') },
    { id: 'hakone-heli', cat: 'Experiences', region: 'japan', name: 'Helicopter transfer to Hakone', loc: 'Kyoto to Hakone', price: 4800, unit: 'flat', amenity: 'Mount Fuji fly by included', detail: 'Private helicopter with a Mount Fuji fly by.', grad: G('#AFC0CF', '#7C8FA3', '#4B5B6C') },
    { id: 'puglia-sail', cat: 'Experiences', region: 'italy', name: 'Private sailing day', loc: 'Puglia · Polignano a Mare', price: 2600, unit: 'flat', amenity: 'Lunch on board, sea cave swim stop', detail: 'Full day sail with lunch on board.', grad: G('#A9C3D6', '#6F93AE', '#3F5E78') },
    { id: 'serengeti-balloon', cat: 'Experiences', region: 'tanzania', name: 'Sunrise balloon safari', loc: 'Serengeti', price: 1400, unit: 'guest', amenity: 'Champagne bush breakfast after landing', detail: 'Sunrise balloon flight and bush breakfast.', grad: G('#E2C08E', '#B88A4E', '#7A5528') },
    // Air (2)
    { id: 'air-japan', cat: 'Air', region: 'japan', name: 'Business class, JFK to Osaka', loc: 'Round trip · placeholder fare', price: 6800, unit: 'guest', amenity: 'Lounge access, seats held together', detail: 'Round trip business class, seats together.', grad: G('#C9CDD2', '#9AA1A9', '#6A717A') },
    { id: 'air-italy', cat: 'Air', region: 'italy', name: 'Business class, JFK to Bari', loc: 'Round trip · placeholder fare', price: 4200, unit: 'guest', amenity: 'Lounge access, fast track', detail: 'Round trip business class.', grad: G('#D2CDC6', '#A59E95', '#756E66') }
  ];

  /* ---------------- Proposals (seed) ---------------- */
  const proposals = [
    { id: 'julia-whitman', advisor: 'julia', clientId: 'whitman', status: 'Draft', items: ['aman-kyoto', 'gora-kadan'], updated: 'Nov 22' },
    { id: 'julia-marchetti', advisor: 'julia', clientId: 'marchetti', status: 'Sent', items: ['masseria-sd', 'due-camini', 'puglia-sail'], updated: 'Nov 19' },
    { id: 'julia-okafor', advisor: 'julia', clientId: 'okafor', status: 'Viewed', items: ['fs-papagayo'], updated: 'Nov 21' },
    { id: 'julia-bennett', advisor: 'julia', clientId: 'bennett', status: 'Approved', items: ['vsm-florence', 'pinchiorri', 'air-italy'], updated: 'Nov 12', custom: { name: 'Bennett sisters, Florence', photo: 'florence', region: 'italy', title: 'Florence in spring', for: 'Olivia & Claire', datesLong: 'April 14 to April 18, 2027', travelers: 2 } },
    { id: 'julia-park', advisor: 'julia', clientId: 'park', status: 'Sent', items: ['fs-borabora'], updated: 'Nov 16', custom: { name: 'Park family, Bora Bora', photo: 'borabora', region: 'polynesia', title: 'Mother and daughter, over the lagoon', for: 'Grace', datesLong: 'May 2 to May 7, 2027', travelers: 2 } },
    { id: 'marco-whitman', advisor: 'marco', clientId: 'whitman', status: 'Draft', items: ['aman-kyoto'], updated: 'Nov 22' },
    { id: 'marco-chen', advisor: 'marco', clientId: 'chen', status: 'Viewed', items: ['little-nell', 'element-47'], updated: 'Nov 20' },
    { id: 'marco-laurent', advisor: 'marco', clientId: 'laurent', status: 'Sent', items: ['fs-borabora'], updated: 'Nov 18' },
    { id: 'marco-haddad', advisor: 'marco', clientId: 'haddad', status: 'Draft', items: ['singita-sasakwa', 'serengeti-balloon'], updated: 'Nov 23' },
    { id: 'marco-park', advisor: 'marco', clientId: 'park', status: 'Approved', items: ['vsm-florence', 'pinchiorri'], updated: 'Nov 9', custom: { name: 'Grace in Florence', photo: 'florence', region: 'italy', title: 'Florence, slowly', for: 'Grace', datesLong: 'May 20 to May 24, 2027', travelers: 1 } }
  ];

  /* ---------------- Training (8) ---------------- */
  const modules = [
    {
      id: 'japan', cat: 'Destination', title: 'Selling Japan: Kyoto, Hakone and beyond', lessons: 6, minutes: 24, progress: 62, section: 'continue', grad: G('#E3B9C6', '#B98597', '#7E5664'),
      body: [
        ['When to go', 'Cherry blossom peak in Kyoto usually lands in late March to early April. Autumn color peaks in mid November. Both sell out a year ahead at the best ryokans.'],
        ['How to pair cities', 'Kyoto for culture, Hakone for rest. A classic shape is four nights in Kyoto and three in Hakone, with a private transfer between them.'],
        ['What clients remember', 'A private tea ceremony, a kaiseki dinner, and an onsen at sunset. Build the trip around two or three moments, not a checklist.'],
        ['Partner amenities', 'Aman, Four Seasons, and Hoshinoya all offer Virtuoso amenities. For spring 2027, three partners add a free private guide day.']
      ],
      quiz: [
        ['When does Kyoto cherry blossom usually peak?', ['Mid February', 'Late March to early April', 'Late May'], 1],
        ['A classic Kyoto and Hakone split is:', ['4 nights Kyoto, 3 nights Hakone', '1 night each', '7 nights Hakone'], 0],
        ['What is the spring 2027 partner add on?', ['Free airport lounge', 'Free private guide day', 'Free extra night'], 1]
      ]
    },
    {
      id: 'clienteling', cat: 'Required', title: 'Clienteling in Blackbook: from signal to sale', lessons: 4, minutes: 15, progress: 100, section: 'continue', grad: G('#B8AFA4', '#7E746A', '#4A433C'),
      body: [
        ['What a signal is', 'A signal is anything that tells you a client might be ready to travel: a date, a call note, a post, an email. Blackbook collects them in one place.'],
        ['How Today ranks', 'Moments are ranked by timing and value. A milestone date in 18 days beats a general check in.'],
        ['Drafts in your voice', 'Every draft is written the way you write. You always review it, and nothing sends until you tap Send.']
      ],
      quiz: [
        ['What is a signal?', ['A booking confirmation', 'Anything that hints a client may be ready to travel', 'A supplier invoice'], 1],
        ['When does a draft send?', ['Automatically at 9am', 'Only when you tap Send', 'When the client opens the app'], 1],
        ['How are moments ranked?', ['Alphabetically', 'By timing and value', 'By newest client'], 1]
      ]
    },
    {
      id: 'puglia', cat: 'Destination', title: 'Puglia and the Italian south', lessons: 5, minutes: 20, progress: 30, section: 'continue', grad: G('#E6D2AE', '#C2A16C', '#87683D'),
      body: [
        ['Why Puglia now', 'Clients who have done Amalfi and Tuscany want somewhere quieter. Puglia gives them sea, food, and space.'],
        ['Where to stay', 'Masserie are fortified farmhouses turned hotels. Masseria San Domenico and Borgo Egnazia are partner favorites.'],
        ['Best months', 'June and September. July and August are hot and busy.']
      ],
      quiz: [
        ['What is a masseria?', ['A pasta shape', 'A fortified farmhouse turned hotel', 'A wine region'], 1],
        ['Best months for Puglia?', ['June and September', 'January and February', 'August only'], 0],
        ['Who is Puglia a good fit for?', ['First time Italy travelers only', 'Clients who have done Amalfi and Tuscany', 'Ski lovers'], 1]
      ]
    },
    {
      id: 'ski', cat: 'Destination', title: 'Ski season playbook: Aspen, Courchevel, Niseko', lessons: 4, minutes: 16, progress: 45, section: 'continue', grad: G('#D3DBE3', '#97A6B5', '#5B6A79'),
      body: [
        ['Book early', 'Holiday weeks at the top ski hotels fill by early autumn. Reach your ski clients in September and October.'],
        ['Match the mountain', 'Aspen for scene, Courchevel for food and glamour, Niseko for powder.'],
        ['The details that matter', 'Ski valet, boot warmers, private instructors, and a first night dinner booked before arrival.']
      ],
      quiz: [
        ['When should you reach ski clients?', ['September and October', 'The week before', 'In April'], 0],
        ['Niseko is best known for:', ['Nightlife', 'Powder', 'Beaches'], 1],
        ['Which detail matters most on arrival?', ['A printed itinerary', 'Ski valet and a dinner already booked', 'A welcome email'], 1]
      ]
    },
    {
      id: 'weddings', cat: 'Events', title: 'Destination weddings: contracts, deposits, margins', lessons: 5, minutes: 30, progress: 0, section: 'new', grad: G('#DCCDBE', '#B3A08A', '#7C6A56'),
      body: [
        ['Start with the contract', 'Room blocks, attrition clauses, and force majeure terms protect you and the couple.'],
        ['Deposits', 'Collect deposits on a clear schedule tied to supplier deadlines.'],
        ['Margins', 'Weddings take time. Price planning fees so the work is worth it.']
      ],
      quiz: [
        ['What protects you if guests cancel?', ['An attrition clause', 'A welcome bag', 'A playlist'], 0],
        ['Deposit schedules should follow:', ['Supplier deadlines', 'Client moods', 'The weather'], 0],
        ['Planning fees exist because:', ['Weddings take a lot of time', 'They are required by law', 'Suppliers ask for them'], 0]
      ]
    },
    {
      id: 'safari', cat: 'Partner', title: 'Partner spotlight: safari lodges in Tanzania', lessons: 3, minutes: 12, progress: 0, section: 'new', grad: G('#E0BD8C', '#B4884F', '#76532B'),
      body: [
        ['The migration', 'The herds are in the northern Serengeti from July to October. Calving season in the south runs January to March.'],
        ['Singita', 'Singita Sasakwa offers a complimentary night and spa treatments for partner guests.'],
        ['Multigenerational trips', 'Private vehicles let grandparents and kids go at their own pace.']
      ],
      quiz: [
        ['When are the herds in the northern Serengeti?', ['July to October', 'December only', 'April to May'], 0],
        ['Singita partner amenity includes:', ['A complimentary night', 'Free flights', 'Nothing'], 0],
        ['Private vehicles help because:', ['Everyone goes at their own pace', 'They are cheaper', 'They are required'], 0]
      ]
    },
    {
      id: 'commissions', cat: 'Required', title: 'Supplier commissions and how to chase them', lessons: 3, minutes: 10, progress: 0, section: 'new', grad: G('#C2B8AA', '#8F8475', '#5A5248'),
      body: [
        ['Know what is due', 'My business shows commissions due from suppliers. Check it weekly.'],
        ['When to follow up', 'Most hotels pay within 30 days of checkout. Follow up at day 45.'],
        ['Keep records', 'Confirmation numbers and amounts make follow ups fast.']
      ],
      quiz: [
        ['Where do you see commissions due?', ['My business', 'Feed', 'Clients'], 0],
        ['When should you follow up on a late commission?', ['Day 45 after checkout', 'Day 1', 'Never'], 0],
        ['What speeds up follow ups?', ['Confirmation numbers and amounts', 'A louder phone', 'More emails'], 0]
      ]
    },
    {
      id: 'voice', cat: 'Required', title: 'Writing in your own voice', lessons: 3, minutes: 9, progress: 100, section: 'done', grad: G('#C9B7A6', '#957F6B', '#5E4D3F'),
      body: [
        ['Why voice matters', 'Clients can tell a template from a person. Drafts learn from your sent messages.'],
        ['Edit freely', 'Every edit you make teaches the drafts more about how you write.'],
        ['Keep it short', 'The best client messages are a few lines and end with one clear question.']
      ],
      quiz: [
        ['What do drafts learn from?', ['Your sent messages', 'Random emails', 'Other advisors'], 0],
        ['Your edits:', ['Teach the drafts', 'Are ignored', 'Delete the draft'], 0],
        ['The best messages end with:', ['One clear question', 'A long list', 'A disclaimer'], 0]
      ]
    }
  ];

  /* ---------------- Feed (10) ---------------- */
  const feed = [
    { id: 'f1', type: 'Company', author: 'Embark leadership', initial: 'E', when: 'Today, 8:02 AM', title: 'Immersion 2027: registration is open', text: 'Partner meetings, the Closing Room, and the new Blackbook release. Book by January 15 to hold your hotel block.', image: G('#E4C9A0', '#B98C5A', '#6E4E2E'), buttons: ['Register', 'Details'] },
    { id: 'pod', type: 'Company', label: 'Podcast', author: 'Beyond podcast', initial: 'B', when: 'Today, 6:00 AM', podcast: { show: 'Beyond', hosts: 'With Jack Ezon and Annie Fitzsimmons of Embark Beyond', len: '48 min' }, title: 'New episode of Beyond is out', text: 'The latest conversation from Jack and Annie. Listen on your commute, then share it with clients who love to travel.' },
    { id: 'f2', type: 'Partner offer', author: 'Partnerships team', initial: 'P', when: 'Yesterday', title: 'Spring 2027 Japan: added amenity at 3 partner hotels', text: 'Book by February 28 for a complimentary private guide day. Blackbook flagged 4 of your clients who fit.', match: 'japan', matchLabel: 'Spring 2027 Japan amenity' },
    { id: 'f3', type: 'Win', author: 'Advisor recognition', initial: 'A', when: 'Nov 22', title: 'Julia Ross booked $96K in Kyoto this month', text: 'Three anniversary trips, all started from a Today moment. Congratulations, Julia.' },
    { id: 'f4', type: 'Partner offer', author: 'Partnerships team', initial: 'P', when: 'Nov 21', title: 'Puglia summer: fourth night free at Borgo Egnazia', text: 'For stays in June and September 2027. Blackbook flagged 2 of your clients who fit.', match: 'italy', matchLabel: 'Puglia summer offer' },
    { id: 'f5', type: 'Company', author: 'Embark leadership', initial: 'E', when: 'Nov 20', title: 'New in Blackbook: drafts in your voice', text: 'Drafts now learn from your sent messages. Review, edit, and send in one tap.', image: G('#2A2724', '#4A443D', '#141414'), buttons: ['See what changed'] },
    { id: 'f6', type: 'Win', author: 'Advisor recognition', initial: 'A', when: 'Nov 19', title: 'Marco Bellini hit 40% proposal to booking', text: 'Highest rate on the Miami team this quarter.' },
    { id: 'f7', type: 'Partner offer', author: 'Partnerships team', initial: 'P', when: 'Nov 17', title: 'Ski 2027: ski valet and $100 credit at The Little Nell', text: 'For February and March stays. Blackbook flagged 2 of your clients who fit.', match: 'ski', matchLabel: 'Ski 2027 offer' },
    { id: 'f8', type: 'Company', author: 'Embark leadership', initial: 'E', when: 'Nov 14', title: 'Q4 advisor town hall, December 3', text: 'Year in review, 2027 partner priorities, and open Q and A.', buttons: ['Add to calendar'] },
    { id: 'f9', type: 'Win', author: 'Advisor recognition', initial: 'A', when: 'Nov 12', title: 'First family safari booked from a partner offer', text: 'A Tanzania migration trip for six, booked in two days from the Singita spotlight.' },
    { id: 'f10', type: 'Partner offer', author: 'Partnerships team', initial: 'P', when: 'Nov 10', title: 'Top clients: complimentary upgrade at Aman', text: 'For your most loyal clients through March 2027. Blackbook flagged 5 of your clients who fit.', match: 'top', matchLabel: 'Aman top client upgrade' }
  ];

  return { DEMO_DATE, leaderboard, advisors, clients, moments, library, proposals, modules, feed };
})();
