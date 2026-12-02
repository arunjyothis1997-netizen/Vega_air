/* VEGA Air — screen logic and content dictionary (all interface copy lives in COPY). */
class Component extends DCLogic {
  componentWillUnmount() { (this.timers || []).forEach(clearTimeout); }
  renderVals() {
    /* VEGA content dictionary: every line of interface copy lives here. British English, sentence case. */
    const COPY = {
      common: {
        tripDate: 'Thu 3 Dec', tripDateLong: 'Thursday, 3 December',
        onSchedule: 'On schedule',
        leaveShort: 'Leave 9:40 am IST', arriveShort: 'Arrive 12:30 pm GST',
        guarantee: 'Arrival time guarantee',
        timePass: 'Company Time Pass',
        passBalance: '38 of 50 journeys remaining',
        passBalanceFull: '38 of 50 journeys remaining',
        card: 'Card ending 4417',
        contactConcierge: 'Contact your concierge'
      },
      splash: { a11y: 'VEGA. Open the app' },
      onboard: {
        skip: 'Skip',
        pages: [
          { title: 'Start with your arrival time', body: 'Tell us where you need to be and when. We’ll arrange your flights and transfers accordingly.', button: 'Continue' },
          { title: 'A car at both ends', body: 'A driver collects you and your luggage from your pick-up address, and another meets you when you land.', button: 'Continue' },
          { title: 'A guaranteed arrival time', body: 'Each booking includes an arrival time. If we miss it, part of your fare is refunded automatically.', button: 'Plan a journey' }
        ]
      },
      plan: {
        greeting: 'Good morning, Rohan', profileA11y: 'Profile and settings',
        heading: 'Where to, and by when?',
        destination: 'Destination', arriveBy: 'Arrive by · Dubai time', pickup: 'Pick-up address',
        button: 'View journey', upcoming: 'Upcoming trip',
        tripA11y: 'Upcoming trip. Mumbai to Dubai, Thursday 3 December. Leave 9:40 am IST, arrive 12:30 pm GST. On schedule.'
      },
      search: {
        heading: 'Plan your journey', mainA11y: 'Where you need to be, and when',
        fromLabel: 'From', fromValue: 'Mumbai',
        toLabel: 'To', toValue: 'Dubai International Financial Centre',
        purposeLabel: 'Purpose', purposeValue: 'Business meeting',
        travellersLabel: 'Travellers', travellersValue: '1',
        keyLine: 'We’ll plan backwards from your arrival.', button: 'See my VEGA plan'
      },
      loading: {
        heading: 'Planning your journey',
        done: 'Available', checking: 'Checking', waiting: 'Waiting',
        complete: 'Your journey is ready.',
        checks: [
          { label: 'Flights to Dubai', status: 'Checking flights to Dubai' },
          { label: 'Car pick-up in Mumbai', status: 'Checking your car in Mumbai' },
          { label: 'Priority terminal access', status: 'Checking priority terminal access' },
          { label: 'Car in Dubai', status: 'Checking your car in Dubai' }
        ]
      },
      clock: {
        nav: 'VEGA Clock', total: 'Total journey time', saved: '4h 20m saved',
        typical: 'Typical', compareA11y: 'VEGA 4 hours 20 minutes. Typical journey 8 hours 40 minutes.',
        leave: 'Leave home · Mumbai', arrive: 'Arrive · Dubai', timeline: 'Your journey',
        stages: [
          { time: '9:40', zone: 'IST', title: 'Car pick-up', detail: 'Luggage collected at pick-up.' },
          { time: '10:25', zone: 'IST', title: 'Priority terminal access', detail: '30 minutes to boarding.' },
          { time: '11:05', zone: 'IST', title: 'Flight to Dubai', detail: 'Mach 1.7 over the Arabian Sea.' },
          { time: '11:35', zone: 'GST', title: 'Land in Dubai', detail: '20 minutes to your car.' },
          { time: '12:30', zone: 'GST', title: 'Arrive at Emirates Towers', detail: 'DIFC, Dubai.' }
        ],
        guaranteeBody: 'If you arrive after 12:30 pm GST, part of your fare is refunded to your original payment method.',
        fareLabel: 'One way · 1 adult', button: 'Review and pay'
      },
      sheet: {
        heading: 'Payment', close: 'Close', methodLabel: 'Pay with',
        passKind: 'Time Pass authorisation', passAmount: '1 journey', passDetail: 'From your company Time Pass. Your card won’t be charged.', passButton: 'Authorise 1 journey',
        cardKind: 'Card payment', cardAmount: '₹1,10,000', cardAmountDetail: 'Charged to your Visa ending 4417.', cardButton: 'Pay ₹1,10,000',
        cardName: 'Card ending 4417', cardDetail: 'Visa',
        faceId: 'You’ll confirm with Face ID.'
      },
      journey: {
        expected: 'Expected arrival at Emirates Towers', heading: 'Your driver is on the way',
        driverLine: 'Arjun will reach your address at 9:35 am IST in a black Mercedes S-Class.',
        message: 'Message', call: 'Call', detailsHeading: 'Trip details',
        luggage: 'Luggage', luggageDetail: 'Delivered to Emirates Towers.',
        guaranteeDetail: 'Arrive by 12:30 pm GST',
        share: 'Share trip status', pass: 'Boarding pass', delays: 'Delays and changes'
      },
      error: {
        heading: 'Your flight is delayed by 25 minutes',
        body: 'We’re adjusting your transfer in Dubai. Your expected arrival is now 12:55 pm GST.',
        changes: 'What’s changed', departure: 'Departure', transfer: 'Car in Dubai', transferValue: 'Rescheduled',
        arrival: 'Arrival',
        refund: 'As this is after your guaranteed time of 12:30 pm GST, part of your fare will be refunded automatically.',
        done: 'Done'
      },
      pass: {
        title: 'Boarding pass', departs: 'Departs 11:05 IST', arrives: 'Arrives 11:35 GST',
        passenger: 'Passenger', boarding: 'Boarding', seat: 'Seat', gate: 'Gate',
        codeA11y: 'Boarding code', scan: 'Show this code at priority terminal access in Terminal 2.',
        wallet: 'Add to Wallet', flightStatus: 'Flight status'
      },
      flight: {
        cabinAlt: 'The VEGA cabin', speed: 'Speed', altitude: 'Altitude', lands: 'Lands · GST',
        position: 'Over the Arabian Sea', landsDetail: 'Landing at Dubai International at 11:35 am GST.',
        mach: 'Mach Moment', machDetail: 'You passed Mach 1 at 11:21 am IST.', view: 'View',
        preview: 'Arrival summary'
      },
      receipt: {
        heading: 'Journey complete',
        body: 'Arrived at Emirates Towers at 12:24 pm GST, 6 minutes early.',
        saved: '4h 26m saved',
        left: 'Left home', arrived: 'Arrived', hours: 'Added to your hours',
        share: 'Share journey summary', done: 'Done'
      },
      hours: {
        member: 'Founding Flyer · No. 0412', heading: 'Hours', unit: 'hours saved',
        ringA11y: '26.5 of 30 hours towards your next reward',
        saved: 'Across 6 journeys with VEGA',
        next: '3.5 hours until your next Lounge guest pass.',
        refer: 'Refer a colleague', reports: 'Safety and fuel reports'
      },
      empty: { heading: 'No upcoming trips', body: 'Trips you book will appear here.', button: 'Plan a journey' },
      settings: {
        travel: 'Travel', seat: 'Preferred seat', seatValue: '1A, window',
        notifications: 'Notifications', tripUpdates: 'Trip updates',
        accessibility: 'Accessibility', largerText: 'Larger text', reduceMotion: 'Reduce motion', reduceTransparency: 'Reduce transparency',
        textNote: 'VEGA also follows the text size set in your iPhone’s settings.',
        payment: 'Payment', passShort: '38 journeys', signOut: 'Sign out'
      },
      tabs: { a11y: 'Tabs', plan: 'Plan', trips: 'Trips', pass: 'Pass', hours: 'Hours' }
    };
    const st = this.state || {};
    const start = this.props.start || 'splash';
    const screen = st.screen || (start === 'sheet' ? 'clock' : start);
    const sheetOpen = st.sheet !== undefined ? st.sheet : (start === 'sheet' && !st.screen);
    const page = st.page || 0;
    const live = st.live !== false, mach = st.mach !== false, reduce = !!st.reduce, rt = !!st.rt;
    const large = st.large !== undefined ? st.large : !!this.props.largerText;
    const pay = st.pay || 'pass';
    const step = st.step !== undefined ? st.step : 2;
    const detailsOpen = !!st.details;
    const tap = () => { try { if (navigator.vibrate) navigator.vibrate(8); } catch (e) {} };
    const clear = () => { (this.timers || []).forEach(clearTimeout); this.timers = []; };
    const go = (s) => () => { tap(); clear(); this.setState({ screen: s, sheet: false }); };
    const NAV = {
      clock: ['Plan', 'plan', COPY.clock.nav], loading: ['Plan', 'plan', ''], settings: ['Plan', 'plan', 'Settings'],
      error: ['Trip', 'journey', ''], flight: ['Pass', 'pass', 'Flight status'], receipt: ['Trip', 'journey', '']
    };
    const nav = NAV[screen];
    const group = { search: 'plan', plan: 'plan', loading: 'plan', clock: 'plan', settings: 'plan', journey: 'trips', error: 'trips', flight: 'trips', receipt: 'trips', empty: 'trips', pass: 'pass', hours: 'hours' }[screen];
    const on = '#E6D1B6', off = '#8E8780';
    const trk = (b) => (b ? '#BE8C68' : 'rgba(120,120,128,0.32)');
    const jus = (b) => (b ? 'flex-end' : 'flex-start');
    const checks = COPY.loading.checks.map((c, i) => ({ ...c, done: i < step, active: i === step, pending: i > step, color: i > step ? '#B6AFA7' : '#F4EFE8' }));
    const stages = COPY.clock.stages.map((s, i, a) => {
      const last = i === a.length - 1;
      return { ...s, dotFill: i === 0 ? '#E6D1B6' : 'transparent', dotBorder: i === 0 ? 'none' : (last ? '1px solid #E6D1B6' : '1px solid #8E8780'), rail: last ? 'transparent' : 'rgba(255,255,255,0.12)', pad: last ? '0px' : '48px' };
    });
    const ob = COPY.onboard.pages[page];
    const S = COPY.sheet;
    return {
      t: COPY, ob, checks, stages, step,
      loadPct: (Math.min(step, 4) / 4 * 100) + '%',
      loadNow: step < 4 ? COPY.loading.checks[step].status : COPY.loading.complete,
      detailsOpen, detailsAria: detailsOpen ? 'true' : 'false', detailsRot: detailsOpen ? '90deg' : '0deg',
      toggleDetails: () => { tap(); this.setState({ details: !detailsOpen, screen: 'journey' }); },
      rootClass: (reduce ? 'rm ' : '') + (large ? 'lg ' : '') + (rt ? 'rt' : ''),
      showChrome: this.props.showChrome !== false,
      isSplash: screen === 'splash', isOnboard: screen === 'onboard', inApp: screen !== 'splash' && screen !== 'onboard',
      isPlan: screen === 'plan', isSearch: screen === 'search', isLoading: screen === 'loading', isClock: screen === 'clock', isJourney: screen === 'journey',
      isError: screen === 'error', isPass: screen === 'pass', isFlight: screen === 'flight', isReceipt: screen === 'receipt',
      isHours: screen === 'hours', isEmpty: screen === 'empty', isSettings: screen === 'settings',
      showNav: !!nav, backLabel: nav ? nav[0] : '', navTitle: nav ? nav[2] : '',
      back: () => { tap(); clear(); this.setState({ screen: nav ? nav[1] : 'plan', sheet: false }); },
      mainPad: (nav ? '106px' : '54px') + ' 24px ' + (screen === 'clock' ? '170px' : '122px'),
      showTabs: screen !== 'clock',
      page0: page === 0, page1: page === 1, page2: page === 2, pageLabel: 'Page ' + (page + 1) + ' of 3',
      dot0: page === 0 ? '20px' : '6px', dot1: page === 1 ? '20px' : '6px', dot2: page === 2 ? '20px' : '6px',
      dotc0: page === 0 ? on : 'rgba(255,255,255,0.2)', dotc1: page === 1 ? on : 'rgba(255,255,255,0.2)', dotc2: page === 2 ? on : 'rgba(255,255,255,0.2)',
      nextPage: () => { tap(); if (page < 2) this.setState({ page: page + 1, screen: 'onboard' }); else this.setState({ screen: 'plan' }); },
      goOnboard: go('onboard'), goPlan: go('plan'), goJourney: go('journey'), goPass: go('pass'), goFlight: go('flight'),
      goReceipt: go('receipt'), goHours: go('hours'), goError: go('error'), goSettings: go('settings'),
      goLoading: () => {
        tap(); clear(); this.setState({ screen: 'loading', sheet: false, step: 0 });
        [1, 2, 3, 4].forEach((n, i) => this.timers.push(setTimeout(() => this.setState({ step: n }), 450 * (i + 1))));
        this.timers.push(setTimeout(() => this.setState({ screen: 'clock' }), 2200));
      },
      openSheet: () => { tap(); this.setState({ screen: 'clock', sheet: true }); },
      closeSheet: () => this.setState({ screen: 'clock', sheet: false }),
      payPass: () => { tap(); this.setState({ pay: 'pass', screen: 'clock', sheet: true }); },
      payCard: () => { tap(); this.setState({ pay: 'card', screen: 'clock', sheet: true }); },
      amountKind: pay === 'pass' ? S.passKind : S.cardKind,
      amount: pay === 'pass' ? S.passAmount : S.cardAmount,
      amountDetail: pay === 'pass' ? S.passDetail : S.cardAmountDetail,
      payButton: pay === 'pass' ? S.passButton : S.cardButton,
      passTick: pay === 'pass' ? '1' : '0', cardTick: pay === 'card' ? '1' : '0',
      passOnAria: pay === 'pass' ? 'true' : 'false', cardOnAria: pay === 'card' ? 'true' : 'false',
      confirmPay: go('journey'),
      sheetOpen: sheetOpen && screen === 'clock',
      tabPlan: group === 'plan' ? on : off, tabTrips: group === 'trips' ? on : off, tabPass: group === 'pass' ? on : off, tabHours: group === 'hours' ? on : off,
      curPlan: group === 'plan' ? 'page' : 'false', curTrips: group === 'trips' ? 'page' : 'false', curPass: group === 'pass' ? 'page' : 'false', curHours: group === 'hours' ? 'page' : 'false',
      toggleLive: () => { tap(); this.setState({ live: !live, screen: 'settings' }); },
      toggleMach: () => { tap(); this.setState({ mach: !mach, screen: 'settings' }); },
      toggleReduce: () => { tap(); this.setState({ reduce: !reduce, screen: 'settings' }); },
      toggleLarge: () => { tap(); this.setState({ large: !large, screen: 'settings' }); },
      liveTrack: trk(live), liveJustify: jus(live), liveOnAria: live ? 'true' : 'false',
      machTrack: trk(mach), machJustify: jus(mach), machOnAria: mach ? 'true' : 'false',
      reduceTrack: trk(reduce), reduceJustify: jus(reduce), reduceAria: reduce ? 'true' : 'false',
      largeTrack: trk(large), largeJustify: jus(large), largeAria: large ? 'true' : 'false',
      toggleRt: () => { tap(); this.setState({ rt: !rt, screen: 'settings' }); },
      rtTrack: trk(rt), rtJustify: jus(rt), rtAria: rt ? 'true' : 'false'
    };
  }
}
window.Component = Component;
