// Single source of truth for the homepage FAQ. Both the visible FAQ section
// (components/ui/FAQ.tsx) and the homepage FAQPage JSON-LD read from this array,
// so the structured data always matches the visible text exactly.

export interface HomepageFaq {
  q: string
  a: string
}

export const HOMEPAGE_FAQS: HomepageFaq[] = [
  {
    q: 'What is a CPS test?',
    a: 'A CPS (Clicks Per Second) test measures how many times you can click your mouse button within a set time period. It is commonly used by gamers to benchmark their clicking speed and technique.',
  },
  {
    q: 'How do I improve my click speed?',
    a: 'Practice regularly with the CPS Test, try different clicking techniques like jitter clicking or butterfly clicking, use a mouse with a fast polling rate, and keep your wrist relaxed while clicking.',
  },
  {
    q: 'What is a good reaction time?',
    a: 'The median human reaction time is about 273ms across tens of millions of tests, not the 200ms many people assume. Competitive gamers typically reach 150-200ms, and under 150ms is considered elite. Our Reaction Time Test measures this precisely.',
  },
  {
    q: 'Are these tools free?',
    a: 'Yes, all tools on ToolsBracker are completely free to use forever. No hidden costs, no premium tier, and no ads that block usage.',
  },
  {
    q: 'Do I need to create an account?',
    a: 'No account or sign-up is required. Open the page, click a tool, and start testing immediately. We use privacy-friendly analytics to understand how the site is used, as explained in our Privacy Policy, and your scores stay in your browser unless you choose to submit one to a leaderboard.',
  },
  {
    q: 'What is WPM in typing speed?',
    a: 'WPM stands for Words Per Minute, the standard measurement of typing speed. The average typist scores around 40 WPM, touch typists typically reach 70-90 WPM, and professional typists can exceed 100 WPM.',
  },
  {
    q: 'How accurate are these tests?',
    a: 'Most tests use the browser\'s high-precision performance.now() timer for millisecond accuracy. The click-speed tests instead count your clicks over a fixed countdown and divide by the duration. Results may vary slightly across devices and browsers due to hardware differences.',
  },
  {
    q: 'Do these tools work on mobile?',
    a: 'Most tools work on mobile devices. Some tests like CPS are optimized for mouse use but can be adapted to touch. Keyboard-based tools work best on devices with physical keyboards.',
  },
]
