// Quelle: EatSafely/docs/legal/*.md, für die Homepage angepasst (nur Android; ohne die nicht
// aktive 24-Monate-Löschung und Notiz-Verschlüsselung; Bilddienste laut Code, 10.12.2026).
import type { LegalSection } from "../legal";

export const eatsafetyDatenschutzEn: LegalSection[] = [
  {
    "heading": "IMPORTANT NOTICE",
    "paragraphs": [
      "EatSafety is not a medical device and is not intended to diagnose, treat, cure or prevent any disease. The app helps you recognise ingredients that you yourself have recorded as not tolerated — it does not replace medical or allergological advice. For health questions, especially if you suspect a food allergy or in an emergency, always contact a doctor or the emergency services."
    ]
  },
  {
    "heading": "1. CONTROLLER",
    "list": [
      "SimplyNext",
      "Nuri Toker",
      "Mechenseerstr. 12",
      "88316 Isny im Allgäu",
      "Germany"
    ]
  },
  {
    "list": [
      "Phone: 0174 3389049",
      "E-mail: info@simplynext.de",
      "VAT identification number pursuant to § 27a UStG: DE463824630"
    ]
  },
  {
    "heading": "2. WHICH DATA WE PROCESS"
  },
  {
    "heading": "2.1 Health data (Art. 9 GDPR)",
    "level": 3,
    "paragraphs": [
      "EatSafety processes information about your food allergies and intolerances (e.g. gluten, fructose, lactose, histamine, sorbitol and ingredients you add yourself, each with a risk level you choose and optional notes). According to the case law of the CJEU and the guidelines of the European Data Protection Board, this information is health data because it allows conclusions about your physical condition.",
      "Purpose: warning you about foods harmful to you when scanning products, and creating personalised, safe recipes and weekly plans.",
      "Legal basis: your explicit consent (Art. 9(2)(a) GDPR). This consent is voluntary and separate from the use of the other app functions — you can also use the app without entering allergies, but then the automatic safety check is not available."
    ]
  },
  {
    "heading": "2.2 Account and sign-in data",
    "level": 3,
    "list": [
      "When registering by e-mail: your e-mail address and password. The password is stored only as a cryptographic hash; we never know it in plain text.",
      "When signing in with Google: see section 3.",
      "Optionally a display name of your choice."
    ],
    "afterList": [
      "Legal basis: performance of a contract (Art. 6(1)(b) GDPR)."
    ]
  },
  {
    "heading": "2.3 Usage and profile data",
    "level": 3,
    "list": [
      "Shopping list, recipe history, favourites, weekly plans and leftover entries",
      "Preferences: language, maximum preparation time, calorie limit, preferences for seasonal/regional ingredients",
      "A free-text field “Location” in your profile"
    ],
    "afterList": [
      "Important: this field is pure text input (e.g. “Berlin”). The app does NOT query any GPS or network location data, does not request location permission and contains no corresponding library. Whether and what you enter there is entirely up to you.",
      "Legal basis: performance of a contract (Art. 6(1)(b) GDPR)."
    ]
  },
  {
    "heading": "2.4 Subscription and payment data",
    "level": 3,
    "paragraphs": [
      "For the premium functions we use the subscription management service RevenueCat together with payment processing via Google Play (Google Play Billing).",
      "We ourselves do NOT receive, see or store any payment data — no credit card numbers, bank details or billing addresses. This data is processed exclusively by the store operator under its own responsibility. Only a pseudonymous user ID (your EatSafety account ID), the purchase/subscription status and technical purchase receipts (transaction tokens) are transmitted to us or RevenueCat to unlock the functions.",
      "Legal basis: performance of a contract (Art. 6(1)(b) GDPR)."
    ]
  },
  {
    "heading": "2.5 Device access and permissions",
    "level": 3,
    "paragraphs": [
      "The app only requests permissions needed for a specific function, and only at the moment you use that function. You can revoke any permission at any time in your device's system settings; the function concerned is then no longer available, the rest of the app remains usable."
    ],
    "list": [
      "Camera: for the barcode/QR code scanner and for photographing ingredient lists on packaging.",
      "Photo selection: alternatively, to choose an existing photo of an ingredient list. This uses the photo picker of the operating system; no permission for your photos is requested, the app only receives the image you select.",
      "Microphone: for voice input of ingredients (using up leftovers)."
    ],
    "afterList": [
      "For how this content is processed, see section 4."
    ]
  },
  {
    "list": [
      "Push notifications: the app currently sends no push messages and registers no push token. Should this change, this policy will be updated beforehand and your consent obtained."
    ]
  },
  {
    "heading": "2.6 Reporting recipes",
    "level": 3,
    "paragraphs": [
      "If you report an AI-generated recipe using the report function, we store the reported recipe, the selected reason, your optional free-text comment, your user ID and the time. The purpose is to review and block faulty or dangerous content. Please do not enter any health or other personal data in the comment field that is not necessary for the report.",
      "Legal basis: legitimate interest in the safety and quality of the content (Art. 6(1)(f) GDPR) and compliance with platform requirements for AI-generated content."
    ]
  },
  {
    "heading": "2.7 Server logs",
    "level": 3,
    "paragraphs": [
      "When our servers are accessed, technical log data is generated (IP address, time, function called, status code). It serves operation, troubleshooting and protection against abuse and is deleted automatically after a short time.",
      "Legal basis: legitimate interest in secure, trouble-free operation (Art. 6(1)(f) GDPR)."
    ]
  },
  {
    "heading": "2.8 What we do NOT do",
    "level": 3,
    "list": [
      "No tracking, no profiling for advertising purposes",
      "No advertising and no advertising SDKs in the app",
      "No third-party analytics, statistics or crash reporting services (no Firebase, no Google Analytics, no Sentry/Crashlytics, no Facebook SDK)",
      "No sale and no disclosure of your data to third parties for their own purposes",
      "No access to contacts, calendar, SMS or your device location"
    ]
  },
  {
    "heading": "3. SIGN-IN WITH GOOGLE (SOCIAL LOGIN)",
    "paragraphs": [
      "As an alternative to e-mail registration you can sign in with your Google account. After successful sign-in, Google issues a signed identity token which the app passes on to our authentication provider Supabase. The app never learns your Google password.",
      "Only the following is transmitted:"
    ],
    "list": [
      "a unique user ID from Google,",
      "your e-mail address,",
      "your name, if provided."
    ],
    "afterList": [
      "We deliberately request no further permissions — no access to contacts, calendar, files, photos or other services of your Google account.",
      "Please note: by signing in, Google learns that you use EatSafety. As EatSafety is an app for food intolerances, this may allow conclusions about a health interest. Which data Google processes beyond this under its own responsibility is governed by Google's privacy policy. If you want to avoid this, register with an e-mail address — it is equivalent and has no disadvantages.",
      "Legal basis: performance of a contract or pre-contractual measures at your request (Art. 6(1)(b) GDPR)."
    ]
  },
  {
    "heading": "4. USE OF ARTIFICIAL INTELLIGENCE",
    "paragraphs": [
      "EatSafety uses AI services for several core functions. This processing does not take place on your device but on the servers of the respective providers."
    ]
  },
  {
    "heading": "4.1 Google Gemini (text processing)",
    "level": 3,
    "paragraphs": [
      "Used for: creating and adapting recipes and weekly plans, classifying ingredients by allergen, suggesting ingredient substitutes, translations and text recognition on photographed ingredient lists.",
      "Transmitted: ingredient and recipe texts, your selected allergen exclusion categories (e.g. “gluten-free”) and — for the photo function — the image you took or selected.",
      "Important: your allergen exclusions are health data. They are transmitted without your name and e-mail address, so the provider cannot directly assign them to a person. This does not, however, guarantee complete anonymisation. The legal basis is your consent under Art. 9(2)(a) GDPR, which you give during onboarding."
    ]
  },
  {
    "heading": "4.2 Image generation for recipe photos",
    "level": 3,
    "paragraphs": [
      "To illustrate recipes we generate images using AI services (Pollinations, alternatively Cloudflare Workers AI). The call is made from our server. Only a general English image description of the dish is transmitted (e.g. “close-up dish photo of tomato soup”). NO personal data, no IP address of your device, no user ID and no allergy information are transmitted. The images are AI-generated and may differ from the real dish."
    ]
  },
  {
    "heading": "4.3 Speech recognition",
    "level": 3,
    "paragraphs": [
      "Your voice input is converted into text by the speech recognition of your operating system (on Android usually a Google service). Depending on your device settings this happens on the device or on Google's servers — we have no influence on this. The audio data never reaches our own servers; we only receive the finished text."
    ]
  },
  {
    "heading": "4.4 No automated decision-making within the meaning of Art. 22 GDPR",
    "level": 3,
    "paragraphs": [
      "The AI-supported assessment of recipes and products produces recommendations and warnings. It has no legal effect and does not similarly significantly affect you; you alone decide whether to eat a food. The app is deliberately designed to warn in case of doubt: if a recipe or product cannot be safely classified as harmless, it is marked as unsafe. Nevertheless, never rely on the app alone — when in doubt, always check the manufacturer's information on the packaging."
    ]
  },
  {
    "heading": "5. WHO RECEIVES THE DATA",
    "table": {
      "head": [
        "Recipient",
        "Purpose",
        "Location",
        "Data"
      ],
      "rows": [
        [
          "Supabase Inc.",
          "database, authentication, server functions, storage for recipe images, account e-mails (processor)",
          "database in Ireland (EU, eu-west-1)",
          "all account, health and usage data"
        ],
        [
          "Google Ireland Ltd. / Google LLC",
          "Gemini AI API",
          "USA",
          "ingredient and recipe texts, allergen exclusion categories, photos of ingredient lists, voice input as text"
        ],
        [
          "Google LLC",
          "Google Play Billing, Google Play rating dialog and, if used, “Sign in with Google”",
          "USA",
          "purchase processing under Google's own responsibility; for Google sign-in: ID, e-mail, name. We receive no data from the rating dialog."
        ],
        [
          "RevenueCat Inc.",
          "subscription management",
          "USA",
          "pseudonymous user ID, subscription status, purchase receipts, no health data"
        ],
        [
          "Myceli.AI OÜ (Pollinations.AI)",
          "AI image generation for recipe photos (primarily used)",
          "Estonia (EU), Tornimäe tn 5, 10145 Tallinn",
          "text image descriptions only, no personal data"
        ],
        [
          "Cloudflare Inc.",
          "alternative AI image generation",
          "USA",
          "text image descriptions only, no personal data"
        ],
        [
          "Plus Five Five, Inc. (Resend)",
          "sending account emails (email confirmation, password reset)",
          "USA (San Francisco)",
          "your email address and the email content (confirmation link), no health data"
        ],
        [
          "Open Food Facts",
          "open product database for the barcode scanner, queried directly from your device",
          "France (EU)",
          "scanned barcode number and, for technical reasons, your device's IP address; no user ID, no allergy information"
        ]
      ]
    },
    "afterList": [
      "Service providers that process personal data on our behalf do so as processors under Art. 28 GDPR. Where providers act under their own responsibility (Google for payment processing and sign-in, Open Food Facts for the product query), their own privacy terms apply.",
      "For transfers to the USA we rely on the EU Standard Contractual Clauses (SCC) and, where the provider is certified, on the European Commission's adequacy decision on the EU-US Data Privacy Framework.",
      "No data is passed on to other third parties unless we are legally obliged to do so."
    ]
  },
  {
    "heading": "6. STORAGE ON YOUR DEVICE",
    "paragraphs": [
      "Besides storage on our servers, the app keeps only little data locally on your device: your sign-in session (so you do not have to sign in again at every start) and markers for whether you have seen the introduction and whether you have been asked for a rating. The app takes the language from your device. When you export your data, the file is briefly kept in the app's cache. Uninstalling the app removes the local data.",
      "Automatic Android backup is deliberately disabled for EatSafety (“allowBackup: false”) so that your health data does not end up in a cloud backup without your consent."
    ]
  },
  {
    "heading": "7. HOW LONG WE STORE YOUR DATA",
    "list": [
      "Account and health data: as long as your account exists. You can delete your account irrevocably in the settings at any time — all personal data including health data is then deleted.",
      "Server logs: automatic short-term deletion by our hosting provider.",
      "Recipe reports: until the review is complete, at the longest as long as necessary to keep content moderation traceable.",
      "Anonymised recipe data without personal reference (recipe texts, ingredient lists, generated images) may remain in the recipe pool after your account is deleted; it allows no conclusions about you."
    ]
  },
  {
    "heading": "8. YOUR RIGHTS",
    "paragraphs": [
      "You have at any time the right to:"
    ],
    "list": [
      "access the data stored about you (Art. 15 GDPR)",
      "rectification of incorrect data (Art. 16 GDPR) — possible directly in the app under “Blacklist” and “Settings”",
      "erasure of your data (Art. 17 GDPR) — via “Settings → Delete account”",
      "restriction of processing (Art. 18 GDPR)",
      "data portability (Art. 20 GDPR) — via “Settings → Export my data” as a machine-readable JSON file",
      "object to processing based on legitimate interest (Art. 21 GDPR)",
      "withdraw your consent to the processing of health data with effect for the future (Art. 7(3) GDPR). The lawfulness of processing before the withdrawal remains unaffected. As allergy detection is the core function of the app, withdrawal leads to deletion of your account; the deletion dialog guides you through it."
    ]
  },
  {
    "heading": "9. RIGHT TO LODGE A COMPLAINT",
    "paragraphs": [
      "You have the right to lodge a complaint with a data protection supervisory authority — the authority of your habitual residence or the one responsible for us:"
    ],
    "list": [
      "The State Commissioner for Data Protection and Freedom of Information Baden-Württemberg",
      "Lautenschlagerstraße 20, 70173 Stuttgart",
      "https://www.baden-wuerttemberg.datenschutz.de"
    ]
  },
  {
    "heading": "10. DATA SECURITY",
    "list": [
      "All transmissions are encrypted (TLS).",
      "Data is stored encrypted on servers in the EU (AES-256 by our hosting provider's infrastructure).",
      "Access is technically restricted at database level by row-level security so that each account can only read and write its own data.",
      "Passwords are stored only as a cryptographic hash.",
      "Server-side functions with elevated rights are protected against external calls."
    ]
  },
  {
    "heading": "11. MINORS",
    "paragraphs": [
      "The app is not directed at children under 16. If minors use the app, the consent of their legal guardians is required for the processing of health data."
    ]
  },
  {
    "heading": "12. CHANGES TO THIS POLICY",
    "paragraphs": [
      "We update this policy when processing changes. The current version is available in the app under “Settings → Privacy policy”. In the case of significant changes to the processing of health data we obtain your consent again."
    ]
  },
  {
    "heading": "13. CONTACT",
    "paragraphs": [
      "For questions about data protection and to exercise your rights, contact us at: info@simplynext.de · 0174 3389049"
    ]
  }
];

export const eatsafetyAgbEn: LegalSection[] = [
  {
    "heading": "§ 1 Provider and scope",
    "paragraphs": [
      "The provider of the app EatSafety is:"
    ],
    "list": [
      "SimplyNext",
      "Full provider details: see the legal notice (https://www.simplynext.de/en/apps/eatsafety/impressum)"
    ]
  },
  {
    "list": [
      "Phone: 0174 3389049",
      "E-mail: info@simplynext.de",
      "VAT identification number pursuant to § 27a UStG: DE463824630",
      "Professional title: app developer (awarded in Germany)"
    ],
    "afterList": [
      "(1) These terms apply to the use of the mobile application “EatSafety” (package name de.simplynext.eatsafety, hereinafter “app”) in all its scopes — both free use and paid subscriptions.",
      "(2) The contracting party for the use of the app is the provider named above. The contract for obtaining the app itself is concluded with the app store operator (Google LLC); its terms apply additionally and with priority to the download and payment process.",
      "(3) Deviating or conflicting terms of the user do not become part of the contract unless the provider expressly agrees to them in text form.",
      "(4) The app is aimed at consumers within the meaning of § 13 BGB and at entrepreneurs within the meaning of § 14 BGB. Where these terms distinguish between them, this is expressly indicated."
    ]
  },
  {
    "heading": "§ 2 Description of services",
    "paragraphs": [
      "(1) EatSafety helps users with food allergies and intolerances to recognise unsuitable ingredients and to find suitable recipes. The functions include in particular:"
    ],
    "list": [
      "recording personal intolerances and individual ingredients (“blacklist”)",
      "checking products by barcode scan or photo of the ingredient list",
      "AI-supported creation and adaptation of recipes and weekly plans",
      "shopping list, favourites, recipes from leftovers, recipe transformer"
    ],
    "afterList": [
      "(2) Some functions are free of charge. Further functions are reserved for paid subscriptions (“Premium”). Which functions are reserved for Premium is shown in the app before a subscription is taken out.",
      "(3) The provider owes the provision of the app in its current scope of functions. There is no entitlement to particular individual functions or to a particular scope of AI output, unless § 12 provides otherwise."
    ]
  },
  {
    "heading": "§ 3 Important notice: not a medical device",
    "paragraphs": [
      "(1) EatSafety is not a medical device within the meaning of Regulation (EU) 2017/745 and is not intended to diagnose, treat, cure, alleviate or prevent diseases.",
      "(2) The app does not replace medical or allergological advice. For health questions, especially if a food allergy is suspected, and in emergencies, medical advice must always be sought or the emergency services contacted.",
      "(3) The app's notes on ingredients, products and recipes are based on the information entered by the user, on publicly accessible product databases and on automated analysis by AI systems. They are aids, not binding safety guarantees. The user remains obliged to check the manufacturer's information on the packaging before consumption.",
      "(4) The app is designed to warn in case of doubt: if a recipe or product cannot be safely classified as harmless, it is marked as unsafe. This does not imply any assurance that content marked as safe is actually harmless in the individual case."
    ]
  },
  {
    "heading": "§ 4 Registration, user account and minimum age",
    "paragraphs": [
      "(1) Use requires setting up a user account. Registration is possible with an e-mail address and password or via “Sign in with Google”. For sign-in via Google, Google's terms additionally apply to authentication.",
      "(2) The user is obliged to provide accurate information at registration and to keep the login details secret. The user must inform the provider without delay if there are indications of misuse of the account.",
      "(3) The app is not directed at children under 16. Users under 18 may only use the app with the consent of their legal guardians; the consent of the legal guardians is required for the processing of minors' health data.",
      "(4) As a rule, one user account per person is permitted. Passing the account on to third parties is not permitted."
    ]
  },
  {
    "heading": "§ 5 Subscriptions, trial period and term",
    "paragraphs": [
      "(1) Premium functions are offered as a subscription with a monthly or annual term. The applicable prices are shown in the app and in the app store before purchase. All prices are final prices including statutory VAT.",
      "(2) The provider may grant a free trial period of 14 days. If the subscription is not cancelled via the app store at least 24 hours before the end of the trial, it automatically becomes a paid subscription. There is no entitlement to a trial period; in particular it may be unavailable if the user has already had one.",
      "(3) The subscription renews automatically for the chosen term unless it is cancelled at least 24 hours before the end of the current billing period.",
      "(4) Cancellation takes place exclusively via the subscription management of the app store (Google Play), not via the provider. The app contains a direct link under “Settings → Manage subscription”. After cancellation the premium functions remain usable until the end of the period already paid for.",
      "(5) Fees already paid for current billing periods are not refunded unless mandatory law or the refund policies of the app store provide otherwise."
    ]
  },
  {
    "heading": "§ 6 Payment processing",
    "paragraphs": [
      "(1) Payment is processed exclusively via the app store (Google Play Billing). The provider does not receive, see or store any payment data — in particular no credit card numbers, bank details or billing addresses.",
      "(2) To manage the subscription status the provider uses the service provider RevenueCat Inc. Only a pseudonymous user ID, the purchase and subscription status and technical purchase receipts are transmitted. Details are set out in the privacy policy (https://www.simplynext.de/en/apps/eatsafety/datenschutz).",
      "(3) Invoices, payment receipts and refund requests are to be addressed to the app store operator."
    ]
  },
  {
    "heading": "§ 7 Right of withdrawal for consumers",
    "paragraphs": [
      "Information on the right of withdrawal",
      "Consumers generally have the right to withdraw from this contract within fourteen days without giving reasons. The withdrawal period is fourteen days from the day the contract is concluded.",
      "To exercise the right of withdrawal, the consumer must inform the provider (SimplyNext, Nuri Toker, Mechenseerstr. 12, 88316 Isny im Allgäu, Germany, e-mail: info@simplynext.de, phone: 0174 3389049) of the decision to withdraw from this contract by an unequivocal statement (e.g. a letter sent by post or an e-mail). To meet the deadline it is sufficient to send the communication before the withdrawal period expires.",
      "Expiry of the right of withdrawal",
      "For contracts for the supply of digital content not delivered on a tangible medium, the right of withdrawal expires under § 356(5) BGB if the provider has begun performing the contract after the consumer"
    ],
    "list": [
      "has expressly consented to the provider beginning performance before the end of the withdrawal period, and",
      "has confirmed their knowledge that by consenting they lose their right of withdrawal when performance begins."
    ],
    "ordered": true,
    "afterList": [
      "By the immediate activation of the premium functions after taking out the subscription, the user gives this consent.",
      "Note: If the purchase was made via an app store, withdrawal and refunds are additionally governed by the terms and refund policies of the store operator. Withdrawal is usually possible there directly."
    ]
  },
  {
    "heading": "§ 8 AI-generated content",
    "paragraphs": [
      "(1) Recipes, weekly plans, ingredient classifications, translations and recipe images are generated wholly or partly automatically by AI systems. AI systems can deliver faulty, incomplete or unsuitable results. Recipe images are AI-generated and may differ from the real dish.",
      "(2) The provider gives no warranty for the correctness, completeness or suitability of AI-generated content. In particular, an AI-supported allergen assessment does not replace your own check of the manufacturer's information (§ 3(3)).",
      "(3) Users can report faulty or inappropriate AI content via the report function built into the app. Reported recipes are immediately and automatically excluded from the recipe pool and reviewed.",
      "(4) For the duration of the contractual relationship the user is granted simple, non-transferable rights to use AI-generated content for private purposes. Commercial exploitation, republication or systematic evaluation (including automated extraction) is not permitted."
    ]
  },
  {
    "heading": "§ 9 User obligations",
    "paragraphs": [
      "(1) The user undertakes not to misuse the app. In particular the following are prohibited:"
    ],
    "list": [
      "automated extraction, copying or reuse of content (scraping, crawling), unless expressly permitted",
      "interfering with the technical functioning, circumventing access restrictions or limits of the free scope",
      "entering unlawful, insulting or infringing content, including in free-text fields and report comments",
      "any use that impairs the availability or security of the app for other users"
    ],
    "afterList": [
      "(2) The user is responsible for keeping their recorded intolerances complete and up to date. Incomplete information leads to incomplete warnings.",
      "(3) In the event of serious or repeated violations the provider may temporarily block access or, after a prior warning, terminate the user account. The right to terminate for good cause remains unaffected."
    ]
  },
  {
    "heading": "§ 10 Warranty and liability",
    "paragraphs": [
      "(1) The statutory warranty provisions apply, for consumers including the provisions on digital products (§§ 327 et seq. BGB).",
      "(2) The provider is liable without limitation"
    ],
    "list": [
      "in cases of intent and gross negligence,",
      "for injury to life, body or health,",
      "for fraudulent concealment of a defect and to the extent of a guarantee assumed,",
      "under the German Product Liability Act."
    ],
    "afterList": [
      "(3) In the case of slightly negligent breach of a material contractual obligation (cardinal obligation) — an obligation whose fulfilment makes proper performance of the contract possible in the first place and on whose observance the user may regularly rely — liability is limited to the foreseeable damage typical of the contract.",
      "(4) Otherwise liability for slight negligence is excluded.",
      "(5) The limitations of liability in paragraphs 3 and 4 also apply to the personal liability of the provider's vicarious agents.",
      "(6) The provider does not owe uninterrupted availability of the app. Maintenance and disruption times and outages of third-party services (app stores, cloud providers, AI services, product databases) do not give rise to a right to a price reduction, insofar as the provider is not responsible for them and they do not exceed an insignificant period."
    ]
  },
  {
    "heading": "§ 11 Contract term and account deletion",
    "paragraphs": [
      "(1) The user agreement for the free account is concluded for an indefinite period and can be terminated by either side at any time without notice.",
      "(2) The user can permanently delete their account at any time without giving reasons via “Settings → Delete account”. Deletion removes all personal data including health data. A running subscription is not automatically ended by this — it must also be cancelled via the app store (§ 5(4))."
    ]
  },
  {
    "heading": "§ 12 Changes to the app and these terms",
    "paragraphs": [
      "(1) The provider may further develop and adapt the app where this is necessary to maintain conformity with the contract or for a valid reason (§ 327r BGB). If a change impairs access or usability more than insignificantly, the user is informed in advance and may terminate the contract free of charge within 30 days.",
      "(2) Changes to these terms are communicated to the user in text form at least six weeks before they take effect. If the user does not object before the proposed effective date, the change is deemed accepted; this is pointed out separately in the notification. If the user objects, either side may terminate the contract at the intended time of the change.",
      "(3) Changes affecting the main obligations or the relationship between performance and consideration require the user's express consent."
    ]
  },
  {
    "heading": "§ 13 Data protection",
    "paragraphs": [
      "The processing of personal data — in particular health data under Art. 9 GDPR — is governed exclusively by the privacy policy (https://www.simplynext.de/en/apps/eatsafety/datenschutz). It is also available in the app at any time under “Settings → Privacy policy”."
    ]
  },
  {
    "heading": "§ 14 Dispute resolution",
    "paragraphs": [
      "The provider is neither obliged nor willing to participate in dispute resolution proceedings before a consumer arbitration board within the meaning of the German Consumer Dispute Resolution Act (VSBG)."
    ]
  },
  {
    "heading": "§ 15 Final provisions",
    "paragraphs": [
      "(1) The law of the Federal Republic of Germany applies, excluding the UN Sales Convention. For consumers this choice of law applies only insofar as it does not deprive them of the protection afforded by mandatory provisions of the law of their country of habitual residence.",
      "(2) If the user is a merchant, a legal entity under public law or a special fund under public law, the exclusive place of jurisdiction for all disputes arising from this contractual relationship is the provider's registered office.",
      "(3) Should any provision of these terms be or become invalid, the validity of the remaining provisions is unaffected. The statutory provision applies in place of the invalid one.",
      "Contact: SimplyNext · info@simplynext.de · 0174 3389049"
    ]
  }
];
