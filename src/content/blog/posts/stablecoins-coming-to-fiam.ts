import type { Post } from '../types';

export const stablecoinsComing: Post = {
  slug: 'usdt-usdc-stablecoins-coming-to-fiam',
  title: "What's cooking at Fiam: send, receive, hold and convert USDT and USDC",
  seoTitle: 'USDT & USDC to Naira on Fiam: Coming Soon',
  description:
    "Fiam is building stablecoin support: send, receive, hold and convert USDT and USDC to naira in the same wallet. What's planned, how it'll work and the risks.",
  excerpt:
    'Dollar stablecoins and naira in one wallet, with a PIN on every payout. Here is what we are building, how it will work and how to get early access.',
  topic: 'crypto',
  keywords: [
    'USDT to naira',
    'USDC to naira',
    'stablecoin wallet Nigeria',
    'convert USDT to naira',
    'receive USDT in Nigeria',
    'USDT',
    'USDC',
    'Fiam crypto',
  ],
  published: '2026-12-11',
  updated: '2026-12-11',
  body: [
    {
      type: 'callout',
      title: 'Key points',
      items: [
        "**Fiam is building stablecoin support** so you can send, receive, hold and convert **USDT and USDC** in the same wallet as your naira.",
        '**Convert in both directions:** stablecoins to naira when you need to spend, naira to stablecoins when you want to hold dollars.',
        '**The same protection as naira transfers:** your PIN on every payout, and every fee and rate shown before you confirm.',
        "**It isn't live yet.** [Join the early-access list](/crypto/) and you'll be among the first to try it.",
      ],
    },
    {
      type: 'p',
      text: "Here's what's cooking in the Fiam kitchen. We are building a way for you to **send, receive, hold and convert stablecoins like USDT and USDC** right inside Fiam, next to your naira balance. No juggling between an exchange, a P2P trader and your bank app. One wallet, one PIN, one place to see what you own.",
    },
    {
      type: 'p',
      text: "This post explains what stablecoins are, what you'll be able to do with them on Fiam, how it will work and what to watch out for. Some details may change before launch, and we'll update this page when they do.",
    },

    { type: 'h2', id: 'why', text: 'Why we are building this' },
    {
      type: 'p',
      text: "Freelancers get paid in USDT. Families abroad send stablecoins home. Small businesses pay suppliers overseas. But today that usually means moving money across three or four apps, trusting a stranger on a P2P platform, and hoping the rate you were quoted is the rate you get.",
    },
    {
      type: 'quote',
      text: "For a lot of Nigerians, dollars are how you protect what you've earned. We want that to be as simple and as safe as sending ₦5,000 to your sister. Same app, same speed, same protection.",
      cite: 'Godwin Awuya, CEO of Fiam',
    },
    {
      type: 'p',
      text: "That's the whole idea: bring stablecoins into the wallet you already trust for naira, with the same protections you already rely on.",
    },

    { type: 'h2', id: 'what-are-stablecoins', text: 'What are stablecoins, and what are USDT and USDC?' },
    {
      type: 'p',
      text: "A **stablecoin** is a cryptocurrency designed to keep a steady value by tracking a traditional currency, usually the US dollar. One USDT or one USDC aims to be worth one US dollar. That makes stablecoins very different from Bitcoin or Ether, whose prices can rise or fall sharply in a single day.",
    },
    {
      type: 'table',
      head: ['', 'USDT (Tether)', 'USDC (USD Coin)'],
      rows: [
        ['Issued by', 'Tether', 'Circle'],
        ['Designed to track', 'US dollar, 1:1', 'US dollar, 1:1'],
        ['Known for', 'The most widely traded stablecoin, popular for P2P payments', 'Regular public reports on the reserves behind it'],
        ['Available on', 'Several blockchains, including TRON and Ethereum', 'Several blockchains, including Ethereum'],
      ],
    },
    {
      type: 'p',
      text: "Both are issued on more than one blockchain network, and **the network matters** when you send or receive. Our guide to [TRC20 vs ERC20 vs BEP20 USDT networks](/blog/trc20-vs-erc20-vs-bep20-usdt-networks/) explains why, and the one mistake that can cost you your funds.",
    },

    { type: 'h2', id: 'what-you-can-do', text: "What you'll be able to do on Fiam" },
    { type: 'h3', text: 'Receive' },
    {
      type: 'p',
      text: "Get your own wallet address and QR code for USDT and USDC. Share it with a client, a family member or your exchange, and the funds land in your Fiam wallet. We'll notify you when they arrive, with their naira value at that moment.",
    },
    { type: 'h3', text: 'Hold' },
    {
      type: 'p',
      text: 'Keep stablecoins in Fiam next to your naira. See each balance and what it is worth in naira at live rates, so you always know where you stand.',
    },
    { type: 'h3', text: 'Convert' },
    {
      type: 'p',
      text: "Turn USDT or USDC into naira when you need to spend, pay a bill or send to any Nigerian bank. Or go the other way and convert naira into stablecoins when you want to hold dollars. **You'll see the exact rate and what you'll receive before you confirm.**",
    },
    { type: 'h3', text: 'Send' },
    {
      type: 'p',
      text: 'Send stablecoins to any external wallet. Paste the address, pick the network, and review the network fee and what the recipient gets before you confirm with your PIN.',
    },

    { type: 'h2', id: 'how-it-works', text: 'How it will work' },
    { type: 'p', text: "Here's the flow we're building for converting stablecoins you've received into naira:" },
    {
      type: 'ol',
      items: [
        '**Receive USDT or USDC** to your Fiam wallet address, on the network shown in the app.',
        '**Wait for the network to confirm** the deposit. The app shows the progress and credits your stablecoin balance when it lands.',
        '**Tap Convert,** choose how much, and see the rate and the exact naira amount you will get.',
        '**Confirm with your PIN.** The naira lands in your Fiam balance, ready to spend or send to any bank.',
      ],
    },

    { type: 'h2', id: 'safety', text: 'Built with the same protection as your naira' },
    {
      type: 'p',
      text: "Moving crypto shouldn't feel like a gamble. These are the protections we are building in from day one:",
    },
    {
      type: 'ul',
      items: [
        '**Your PIN on every payout and conversion,** exactly like a naira transfer.',
        '**Every fee and rate shown upfront,** together with what you or the recipient will receive, before you confirm.',
        '**Address checks:** we check that the address you paste matches the format of the network you picked.',
        '**Clear network labels** on every deposit and payout screen, to help you avoid sending on the wrong network.',
        '**A receipt for every transaction,** including the transaction hash so you can track it on the blockchain.',
      ],
    },
    {
      type: 'callout',
      title: 'A warning worth repeating',
      text: "No one from Fiam will ever ask for your PIN, your passcode or a one-time code, or ask you to send crypto to \"verify\" or \"unlock\" your account. Crypto scams are on the rise. Read [8 habits that protect your account from fraud](/blog/how-to-protect-your-bank-account-from-fraud/).",
    },

    { type: 'h2', id: 'risks', text: 'What to know before you use stablecoins' },
    {
      type: 'p',
      text: 'Stablecoins are useful, but they are not the same as money in a bank. Go in with your eyes open:',
    },
    {
      type: 'ul',
      items: [
        "**The peg isn't guaranteed.** Stablecoins aim to stay at one dollar, and they usually do, but they have briefly slipped below it in the past when markets were under stress.",
        '**Crypto transfers are final.** Sent to the wrong address or the wrong network, funds may be gone for good. Send a small test amount first if you are unsure.',
        "**Your naira value changes with the exchange rate.** One USDT stays close to one dollar, but what it's worth in naira moves with the dollar-to-naira rate.",
        '**Verification is required.** Like higher naira limits, stablecoin features will need a verified account. See [account tiers and limits](/blog/account-tiers-and-limits-nigeria/).',
      ],
    },

    { type: 'h2', id: 'when', text: 'When is it coming, and how do I get early access?' },
    {
      type: 'p',
      text: "We're building and testing now, and we'll only switch it on when it's ready. We haven't set a public launch date yet. The fastest way to hear about it is the **[crypto early-access list](/crypto/)**: members get access first, and we'll email you the day it opens.",
    },
    {
      type: 'p',
      text: "Not on Fiam yet? Get set up now, so you're ready on day one. Download Fiam free on [Google Play](https://play.google.com/store/apps/details?id=com.usefiam) or the [App Store](https://apps.apple.com/ng/app/fiam-finance/id6830374427), then follow our guide on [how to open a Fiam account](/blog/how-to-open-a-fiam-account/).",
    },
  ],
  faqs: [
    {
      q: 'Can I hold USDT and USDC on Fiam?',
      a: "Not yet. Fiam is building support to send, receive, hold and convert USDT and USDC in the same wallet as your naira. Join the crypto early-access list on usefiam.com to be among the first to use it.",
    },
    {
      q: 'Will I be able to convert USDT to naira on Fiam?',
      a: "Yes, that is the plan. You'll be able to convert USDT or USDC to naira and naira to stablecoins, with the rate and the exact amount you receive shown before you confirm with your PIN.",
    },
    {
      q: 'What is the difference between USDT and USDC?',
      a: 'Both are stablecoins designed to track the US dollar one to one. USDT is issued by Tether and is the most widely traded. USDC is issued by Circle, which publishes regular reports on the reserves behind it.',
    },
    {
      q: 'When will stablecoins launch on Fiam?',
      a: "There is no public launch date yet. We are building and testing now. Early-access members will get access first and an email the day it opens.",
    },
    {
      q: 'Are stablecoins safe?',
      a: 'Stablecoins aim to stay worth one US dollar but are not bank deposits, and their peg has briefly slipped in the past. Crypto transfers are also final, so always check the address and network before you send.',
    },
    {
      q: 'Do I need to verify my identity to use stablecoins on Fiam?',
      a: 'Yes. Stablecoin features will need a verified Fiam account, the same as higher naira limits.',
    },
  ],
};
