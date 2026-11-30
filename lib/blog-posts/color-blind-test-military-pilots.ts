import type { BlogPost } from './types'

// SPOKE POST 4 - Color Blindness Cluster → pillar: /blog/color-blind-test
const post: BlogPost = {
  slug: 'color-blind-test-military-pilots',
  noIndex: true,  // Phase 2: off-niche/weak, noindex+follow
  title: 'Color Blind Test for Military and Pilots: Full Requirements Guide',
  metaTitle: 'Color Blind Test for Military and Pilots',
  metaDescription:
    'Find out the color vision requirements for military service and pilots, which tests are used, and whether color blindness disqualifies you.',
  publishDate: '2026-05-12',
  lastModified: '2026-05-12',
  author: 'Abdul Shakoor',
  authorUrl: '/about/shakoor',
  toolLink: '/color-blind-test',
  toolName: 'Color Blind Test',
  coverImage: '/images/blog/color-blind-test-military-pilots.webp',
  showAChampsCTA: false,
  intro:
    'Color blindness does not automatically disqualify you from military service. It affects which roles are open to you, not whether you can serve at all. For pilots, the standards are stricter. The FAA updated its color vision requirements in January 2025, moving away from paper Ishihara plates to three approved computerized tests for new applicants. Here is exactly what each branch and role requires.',
  sections: [
    {
      heading: 'Does Color Blindness Disqualify You from Military Service?',
      paragraphs: [
        'No. Color blindness does not bar you from any branch of the US military. It is one of the medical areas covered under DoDI 6130.03, the Department of Defense instruction that sets medical standards for service.',
        'What it does affect is your MOS (Military Occupational Specialty), the specific job role you can qualify for. Some roles require normal color vision. Others remain open regardless of your color vision test results.',
      ],
      table: {
        headers: ['Role Type', 'Color Vision Required', 'Examples'],
        rows: [
          [
            'Restricted',
            'Normal color vision',
            'Pilot, Navigator, Special Ops, Avionics, Intel Analyst',
          ],
          ['Open', 'CVD accepted', 'Admin, Logistics, Finance, Culinary, Public Affairs'],
        ],
      },
      trailingParagraphs: [
        'The Army is the most lenient branch overall. The Air Force maintains the strictest standards, particularly for aviation and technical roles.',
      ],
    },
    {
      heading: 'How the Military Tests Color Vision at MEPS',
      paragraphs: [
        'Every recruit is screened at a Military Entrance Processing Station (MEPS) before enlistment. Color vision testing follows a specific sequence that depends on how you perform at each stage.',
      ],
      subSections: [
        {
          heading: 'Step 1: The PIP Test',
          paragraphs: [
            'The initial screen uses Pseudoisochromatic Plate (PIP) tests including standard Ishihara plates. You look at circular dot patterns and identify numbers or shapes hidden inside. This is the standard first filter for every recruit and uses the same method as most online color blind tests.',
          ],
        },
        {
          heading: 'Step 2: The FALANT Test',
          paragraphs: [
            'Recruits who fail the PIP test are typically offered a second test: the Farnsworth Lantern Test (FALANT), administered on the OPTEC 900 device. Per [MEPS medical standards](https://www.mepcom.army.mil) (USMEPCOM 40-1), this involves identifying pairs of red, green, or white signal lights shown in a specific order.',
            'Passing the FALANT opens most restricted MOS roles even if you failed the Ishihara. This retest is your main path back if the first screen goes against you.',
          ],
        },
        {
          heading: 'Step 3: Army Red/Green Test',
          paragraphs: [
            'Army recruits who fail both PIP and FALANT receive one final test: identifying colored squares as red, green, or black. This gives a definitive pass-fail ruling for Army-specific color-sensitive roles and avoids disqualifying recruits on the PIP result alone.',
          ],
        },
        {
          heading: 'Air Force Exception',
          paragraphs: [
            'The Air Force does not always offer the FALANT retest to applicants who fail PIP. Their first-stage process is stricter than the Army or Navy. If aviation roles are your goal, a failed PIP at MEPS carries more weight in the Air Force than in any other branch.',
          ],
          trailingParagraphs: [
            'Before your MEPS appointment, check your color vision with the free [color blind test](/color-blind-test) on ToolsBracker. It uses the same Ishihara method as the PIP test and gives you an accurate picture of where you stand.',
            'If color blindness runs in your family, the [color blind test for kids](/blog/color-blind-test-for-kids) guide covers early screening options from age 4.',
          ],
        },
      ],
    },
    {
      heading: 'FAA Color Vision Requirements for Pilots',
      paragraphs: [
        'As of January 1 2025, the FAA replaced paper Ishihara plates as the accepted standard for new pilot applicants. Three computerized tests are now required under the updated guidelines.',
        'Pilots who passed any previously FAA-approved test before 2025 are grandfathered and do not need to retest.',
      ],
      list: [
        'Waggoner Computerized Color Vision Test (WCCVT)',
        'Rabin Cone Contrast Test (RCCT)',
        'City Occupational Color Assessment and Diagnosis (CAD test)',
      ],
      trailingParagraphs: [
        'Medical certificate classes set the specific standard under [FAA medical certification standards](https://www.faa.gov/licenses_certificates/medical_certification), with 14 CFR Part 67 as the governing regulation. Class 1 (Airline Transport Pilot) and Class 2 (Commercial Pilot) require the ability to perceive colors necessary for safe performance of flight duties.',
        'Class 3 (Private Pilot) applicants who fail all approved color vision tests are issued a certificate restricted to day VFR only. That limits operations but does not end flying entirely.',
      ],
    },
    {
      heading: 'Can Color Blind Pilots Still Fly? The SODA Pathway',
      paragraphs: [
        'Yes, in some cases. The FAA offers a [Statement of Demonstrated Ability](https://www.faa.gov/ame_guide/app_process/general/appeals/soda) (SODA) for pilots with static color vision deficiencies who fail standard office screenings. This is the pathway most aspiring color blind pilots want to know about, and most competitor articles miss it entirely.',
        'To qualify for a SODA, the pilot must pass specialized operational tests including a Signal Light Test, proving they can identify aviation-critical colors in real-world conditions. It is a practical demonstration, not another office plate test.',
        'Commercial pilots holding a restricted certificate who want to upgrade must complete both a daytime Operational Color Vision Test (OCVT) and a Medical Flight Test (MFT). Both must be passed before the restriction is lifted.',
        'Military waivers work differently. Initial flight disqualification waivers are rarely granted to new applicants. Established rated aircrew who develop color vision changes later, where the change is not caused by an underlying pathology, may receive waivers. These sometimes include a restriction to fly alongside a pilot who has normal color vision.',
      ],
    },
    {
      heading: 'Air Traffic Controllers and Other Aviation Roles',
      paragraphs: [
        'Air Traffic Controllers face stricter color vision requirements than pilots. FAA regulations require ATCs to have normal color vision for identifying signal lights and color-coded radar displays. Many tests approved for pilots are not accepted for ATC certification under the FAA 2152 medical series.',
        'International aviation medical standards are set by ICAO (International Civil Aviation Organization) in Annex 1 to the Convention on International Civil Aviation. The FAA aligns its requirements with this framework, so the same core standards apply across most commercial aviation globally.',
      ],
      trailingParagraphs: [
        'For a full overview of all color blind test types including Ishihara, Farnsworth-Munsell, and anomaloscope, read our [color blind test guide](/blog/color-blind-test).',
      ],
    },
  ],
  faqs: [
    {
      q: 'Does color blindness disqualify you from military service?',
      a: 'No. Color blindness does not automatically disqualify anyone from serving in the US military. It limits which MOS roles are available. Roles requiring precise color discrimination such as pilot, navigator, and avionics technician typically require normal color vision.',
    },
    {
      q: 'What color blind test does the military use?',
      a: 'The military uses Pseudoisochromatic Plate (PIP) tests including Ishihara plates as the initial screen at MEPS. Those who fail are typically given the Farnsworth Lantern Test (FALANT) on the OPTEC 900 device as a secondary screen.',
    },
    {
      q: 'What color blind test does the FAA use for pilots?',
      a: 'Since January 1 2025, the FAA requires new applicants to use one of three computerized tests: the Waggoner WCCVT, the Rabin Cone Contrast Test (RCCT), or the CAD test. Pilots certified before 2025 under older standards are grandfathered and do not need to retest.',
    },
    {
      q: 'Can a color blind person become a pilot?',
      a: 'Possibly, through the SODA (Statement of Demonstrated Ability) pathway. Pilots who fail standard color vision tests can pursue specialized operational tests to demonstrate they can identify aviation-critical colors in real conditions. Private pilots who fail all tests receive a certificate restricted to day VFR only.',
    },
    {
      q: 'How do I pass the military color blind test?',
      a: 'You cannot cheat or prepare for an Ishihara or FALANT test. Understanding the process helps though. The PIP test is first. If you fail it, you may get a FALANT retest depending on the branch. Take a free online color blind test beforehand to understand where you stand before your MEPS appointment.',
    },
    {
      q: 'Are Air Traffic Controllers tested for color blindness?',
      a: 'Yes, and their requirements are stricter than for pilots. FAA regulations require ATCs to have normal color vision for identifying signal lights and radar displays. Many tests accepted for pilots are not accepted for ATC certification.',
    },
  ],
  ctaText:
    'Want to check your color vision before your MEPS appointment or flight medical? Take the free Color Blind Test on ToolsBracker. Uses the same Ishihara method as the PIP test. No signup, instant results.',
}

export default post
