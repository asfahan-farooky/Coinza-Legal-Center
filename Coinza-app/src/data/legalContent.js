export const SITE_CONFIG = {
  appName: 'Coinza',
  effectiveDate: 'December 2026',
  supportEmail: 'support@coinza.app',
  copyrightYear: 2026,
}

export const PRIVACY_POLICY = {
  title: 'Privacy Policy — Coinza',
  shortTitle: 'Privacy Policy',
  subtitle:
    'How Coinza collects, uses, stores, and protects your information when you play games and earn rewards on Android.',
  effectiveDate: SITE_CONFIG.effectiveDate,
  appName: SITE_CONFIG.appName,
  sections: [
    {
      id: 'introduction',
      number: '01',
      title: 'Introduction',
      blocks: [
        {
          type: 'paragraph',
          parts: [
            { text: 'Welcome to ' },
            { text: 'Coinza', bold: true },
            {
              text: '. Your privacy is important to us. This Privacy Policy explains how Coinza collects, uses, stores, and protects your information when you use our Android mobile application and related services.',
            },
          ],
        },
      ],
    },
    {
      id: 'information-we-collect',
      number: '02',
      title: 'Information We Collect',
      blocks: [
        {
          type: 'paragraph',
          parts: [{ text: 'When you use Coinza, we may collect the following information:' }],
        },
        {
          type: 'list',
          items: [
            [
              { text: 'Account Information (Google Sign-In):', bold: true },
              { text: ' Your name, email address, profile photo URL, and unique Firebase User ID (' },
              { text: 'uid', code: true },
              { text: ') when you sign in with Google via Firebase Authentication.' },
            ],
            [
              { text: 'Gameplay & Wallet Activity:', bold: true },
              {
                text: ' Your in-app game scores, daily play counts, 7-day daily streak progress, earned game coins, coin-to-cash conversion records, and transaction history.',
              },
            ],
            [
              { text: 'Payout & Withdrawal Details:', bold: true },
              { text: ' When you voluntarily save payout details or request a withdrawal, we store your provided ' },
              { text: 'UPI ID', bold: true },
              { text: ' and/or ' },
              { text: 'PayPal-linked email address', bold: true },
              { text: ', withdrawal amount, status (' },
              { text: 'pending', code: true },
              { text: ', ' },
              { text: 'under_review', code: true },
              { text: ', ' },
              { text: 'approved', code: true },
              { text: ', ' },
              { text: 'processing', code: true },
              { text: ', ' },
              { text: 'paid', code: true },
              { text: ', ' },
              { text: 'rejected', code: true },
              { text: '), and payment reference.' },
            ],
            [
              { text: 'Device, Security & Analytics Data:', bold: true },
              {
                text: ' App usage events (if Usage Analytics is enabled in your Profile), crash/error diagnostics, and Firebase App Check / Play Integrity tokens to prevent fraud and automated abuse.',
              },
            ],
            [
              { text: 'Advertising Data:', bold: true },
              {
                text: ' Google AdMob and Google User Messaging Platform (UMP) may collect device advertising identifiers (AAID), IP address, and ad interaction data in accordance with your consent preferences.',
              },
            ],
          ],
        },
      ],
    },
    {
      id: 'how-we-use-your-information',
      number: '03',
      title: 'How We Use Your Information',
      blocks: [
        {
          type: 'paragraph',
          parts: [{ text: 'We use your information to:' }],
        },
        {
          type: 'list',
          items: [
            [
              {
                text: 'Authenticate your account and sync your coin balance, daily streak, and game progress across sessions.',
              },
            ],
            [
              { text: 'Process coin-to-cash conversions (' },
              { text: '100 coins = ₹1', code: true },
              { text: ', minimum ' },
              { text: '10,000 coins = ₹100', code: true },
              { text: ') and manually review and fulfill eligible withdrawal requests.' },
            ],
            [
              {
                text: 'Send in-app notifications regarding your withdrawal status, account credits, and administrative updates.',
              },
            ],
            [
              {
                text: 'Enforce daily play limits (5 free plays per game per day, plus optional rewarded ad plays), prevent duplicate rewards, and protect against cheating or policy violations.',
              },
            ],
            [
              {
                text: 'Display advertisements via Google AdMob (Banner, Interstitial, Rewarded, and App Open ads).',
              },
            ],
          ],
        },
      ],
    },
    {
      id: 'advertising-and-consent',
      number: '04',
      title: 'Advertising & Consent (Google AdMob & UMP)',
      blocks: [
        {
          type: 'list',
          items: [
            [
              { text: 'Coinza uses ' },
              { text: 'Google AdMob', bold: true },
              { text: ' to serve advertisements.' },
            ],
            [
              { text: "Where required by law (such as EEA/UK), we use Google's " },
              { text: 'User Messaging Platform (UMP)', bold: true },
              { text: ' to request your ad consent before requesting personalized ads.' },
            ],
            [
              { text: 'You can review or update your ad consent choices anytime from ' },
              { text: 'Profile → Ad Privacy Options', bold: true },
              { text: ' inside the Coinza app.' },
            ],
            [
              { text: 'You can also turn optional usage analytics on or off anytime from ' },
              { text: 'Profile → Usage Analytics', bold: true },
              { text: '.' },
            ],
          ],
        },
      ],
    },
    {
      id: 'data-sharing-and-third-party-services',
      number: '05',
      title: 'Data Sharing & Third-Party Services',
      blocks: [
        {
          type: 'paragraph',
          parts: [
            { text: 'We do ' },
            { text: 'not', bold: true },
            {
              text: ' sell your personal data. We share data only with trusted infrastructure providers required to operate Coinza:',
            },
          ],
        },
        {
          type: 'list',
          items: [
            [
              { text: 'Google Firebase', bold: true },
              {
                text: ' (Authentication, Cloud Firestore, Cloud Functions, App Check, and Firebase Analytics) for secure data storage, server-side reward verification, and authentication.',
              },
            ],
            [
              { text: 'Google AdMob', bold: true },
              { text: ' for ad delivery and server-side rewarded ad verification (SSV).' },
            ],
            [
              { text: 'Authorized Administrators', bold: true },
              { text: ' solely to review manual withdrawal requests and prevent fraud.' },
            ],
          ],
        },
      ],
    },
    {
      id: 'data-retention-and-account-deletion',
      number: '06',
      title: 'Data Retention & Account Deletion',
      blocks: [
        {
          type: 'list',
          items: [
            [
              {
                text: 'We retain your account, wallet ledger, and withdrawal records while your account is active or as required for financial/audit compliance.',
              },
            ],
            [
              {
                text: 'You may request account deletion inside the app or by contacting us. When an account is deleted, personally identifiable profile information is removed while anonymized/audit wallet ledger records may be retained where required for compliance.',
              },
            ],
          ],
        },
      ],
    },
    {
      id: 'childrens-privacy',
      number: '07',
      title: "Children's Privacy",
      blocks: [
        {
          type: 'paragraph',
          parts: [
            {
              text: 'Coinza is not intended for children under the age of 13 (or the applicable minimum age in your jurisdiction). We do not knowingly collect personal information from children.',
            },
          ],
        },
      ],
    },
    {
      id: 'changes-to-this-policy',
      number: '08',
      title: 'Changes to This Policy',
      blocks: [
        {
          type: 'paragraph',
          parts: [
            {
              text: 'We may update this Privacy Policy from time to time. Any updates will be posted on this page with an updated effective date.',
            },
          ],
        },
      ],
    },
    {
      id: 'contact-us',
      number: '09',
      title: 'Contact Us',
      blocks: [
        {
          type: 'contact',
          intro: 'If you have questions about this Privacy Policy or your data, contact us at:',
          email: SITE_CONFIG.supportEmail,
        },
      ],
    },
  ],
}

export const TERMS_AND_CONDITIONS = {
  title: 'Terms & Conditions — Coinza',
  shortTitle: 'Terms & Conditions',
  subtitle:
    'The rules, eligibility criteria, coin conversion terms, and payout policies governing your use of the Coinza mobile app.',
  effectiveDate: SITE_CONFIG.effectiveDate,
  appName: SITE_CONFIG.appName,
  sections: [
    {
      id: 'acceptance-of-terms',
      number: '01',
      title: 'Acceptance of Terms',
      blocks: [
        {
          type: 'paragraph',
          parts: [
            { text: 'By downloading, accessing, or using the ' },
            { text: 'Coinza', bold: true },
            {
              text: ' mobile application, you agree to be bound by these Terms & Conditions. If you do not agree, please do not use the app.',
            },
          ],
        },
      ],
    },
    {
      id: 'eligibility-and-account-rules',
      number: '02',
      title: 'Eligibility & Account Rules',
      blocks: [
        {
          type: 'list',
          items: [
            [
              {
                text: 'You must sign in using a valid Google account and provide accurate account information.',
              },
            ],
            [
              {
                text: 'One person may not operate multiple accounts, automated scripts, emulators, bots, or modified app binaries to farm coins or bypass game limits.',
              },
            ],
            [
              { text: 'We reserve the right to suspend or ban any account (' },
              { text: 'isBanned', code: true },
              { text: ') that engages in fraud, exploits, tampered requests, or ad manipulation.' },
            ],
          ],
        },
      ],
    },
    {
      id: 'games-daily-limits-and-practice-plays',
      number: '03',
      title: 'Games, Daily Limits & Practice Plays',
      blocks: [
        {
          type: 'list',
          items: [
            [
              { text: 'Coinza offers casual games including ' },
              { text: 'Scratch Card', bold: true },
              { text: ', ' },
              { text: 'Spin & Win', bold: true },
              { text: ', ' },
              { text: 'Tic Tac Toe', bold: true },
              { text: ', ' },
              { text: 'Ball Bounce', bold: true },
              { text: ', and ' },
              { text: 'Bubble Shooter', bold: true },
              { text: ', along with a ' },
              { text: '7-Day Daily Loot Calendar', bold: true },
              { text: '.' },
            ],
            [
              { text: 'Each game provides ' },
              { text: '5 free daily plays', bold: true },
              { text: ' per day. Once the 5 daily plays are used, you may optionally watch a ' },
              { text: 'Rewarded Ad', bold: true },
              { text: ' to unlock an extra play.' },
            ],
            [
              {
                text: 'Watching an ad does not guarantee cash; rewards are granted only when verified through official rewarded ad callbacks and server-side validation.',
              },
            ],
            [
              {
                text: 'Debug or test-ad practice plays (where applicable) do not award real coins.',
              },
            ],
          ],
        },
      ],
    },
    {
      id: 'coins-conversion-and-cash-wallet',
      number: '04',
      title: 'Coins, Conversion & Cash Wallet',
      blocks: [
        {
          type: 'list',
          items: [
            [
              { text: 'Game Coins', bold: true },
              {
                text: ' earned in Coinza are in-app points that may be converted into Cash Wallet balance only when Coin Conversion is enabled and subject to current rates.',
              },
            ],
            [
              { text: 'Conversion Rate:', bold: true },
              { text: ' ' },
              { text: '10,000 game coins = ₹100', code: true },
              { text: ' (' },
              { text: '100 coins = ₹1', code: true },
              { text: '). Minimum conversion is ' },
              { text: '10,000 coins', code: true },
              { text: '.' },
            ],
            [
              { text: 'Minimum Withdrawal:', bold: true },
              { text: ' ' },
              { text: '₹100.00', code: true },
              { text: ' via supported payout methods (' },
              { text: 'UPI', bold: true },
              { text: ' or ' },
              { text: 'PayPal', bold: true },
              { text: ').' },
            ],
            [
              { text: 'No Guaranteed Income:', bold: true },
              {
                text: ' Coinza is a casual entertainment and rewards app, not a job, investment, or guaranteed income source.',
              },
            ],
          ],
        },
      ],
    },
    {
      id: 'payout-details-and-user-responsibility',
      number: '05',
      title: 'Payout Details & User Responsibility',
      blocks: [
        {
          type: 'list',
          items: [
            [
              { text: 'You are solely responsible for entering and verifying your ' },
              { text: 'UPI ID', bold: true },
              { text: ' or ' },
              { text: 'PayPal-linked email', bold: true },
              { text: ' before saving your payout details.' },
            ],
            [
              {
                text: 'If you submit incorrect payout details and a payout is sent to another account, ',
              },
              { text: 'Coinza is not liable', bold: true },
              { text: ', and you bear sole responsibility for the error.' },
            ],
            [
              { text: 'All withdrawal requests are subject to ' },
              { text: 'manual administrative review', bold: true },
              { text: ' (' },
              { text: 'pending', code: true },
              { text: ' → ' },
              { text: 'under_review', code: true },
              { text: ' → ' },
              { text: 'approved', code: true },
              { text: ' → ' },
              { text: 'processing', code: true },
              { text: ' → ' },
              { text: 'paid', code: true },
              { text: ' or ' },
              { text: 'rejected', code: true },
              { text: ').' },
            ],
            [
              {
                text: 'If a valid withdrawal request is rejected by an administrator, the reserved Cash Wallet balance is refunded to your in-app Cash Wallet.',
              },
            ],
          ],
        },
      ],
    },
    {
      id: 'prohibited-conduct',
      number: '06',
      title: 'Prohibited Conduct',
      blocks: [
        {
          type: 'paragraph',
          parts: [{ text: 'You agree not to:' }],
        },
        {
          type: 'list',
          items: [
            [
              {
                text: 'Use VPNs, proxies, auto-clickers, memory editors, or modified APKs to manipulate game scores, timers, or ad impressions.',
              },
            ],
            [
              {
                text: 'Attempt to bypass Firebase App Check, Cloud Functions validation, or AdMob policies.',
              },
            ],
            [{ text: 'Click or encourage others to click ads fraudulently.' }],
          ],
        },
      ],
    },
    {
      id: 'service-availability-and-modifications',
      number: '07',
      title: 'Service Availability & Modifications',
      blocks: [
        {
          type: 'paragraph',
          parts: [
            {
              text: 'We may modify, suspend, or discontinue any game, reward rate, conversion threshold, or withdrawal method at any time without prior notice to maintain platform fairness and sustainability.',
            },
          ],
        },
      ],
    },
    {
      id: 'limitation-of-liability',
      number: '08',
      title: 'Limitation of Liability',
      blocks: [
        {
          type: 'paragraph',
          parts: [
            {
              text: 'Coinza is provided on an "AS IS" and "AS AVAILABLE" basis. To the maximum extent permitted by law, Coinza and its operators shall not be liable for any indirect, incidental, or consequential damages arising from app downtime, network errors, third-party ad outages, or user-entered payout mistakes.',
            },
          ],
        },
      ],
    },
    {
      id: 'contact-us',
      number: '09',
      title: 'Contact Us',
      blocks: [
        {
          type: 'contact',
          intro: 'For support, withdrawal inquiries, or legal questions, contact us at:',
          email: SITE_CONFIG.supportEmail,
        },
      ],
    },
  ],
}
