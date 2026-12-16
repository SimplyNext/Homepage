import type { LegalSection } from "../legal";

/**
 * Englische Übersetzung der WerkFlow-Rechtstexte (werkflow.ts, Stand
 * Oktober 2026) – nur zur Information, verbindlich ist die deutsche Fassung.
 * Aufbau und Reihenfolge entsprechen der deutschen Datei 1:1. Deutsche
 * Fachbegriffe ohne englische Entsprechung (GoBD, ZUGFeRD, XRechnung,
 * Leitweg-ID) bleiben stehen und werden beim ersten Vorkommen erklärt;
 * Menüpfade nutzen die englischen Bezeichnungen der App (app_en.arb).
 */

export const werkflowDatenschutzEn: LegalSection[] = [
  {
    heading: "1. Controller",
    paragraphs: ["The controller responsible for data processing within the meaning of the General Data Protection Regulation (GDPR) is:"],
    list: [
      "SimplyNext",
      "Owner: Nuri Toker",
      "Mechenseerstr. 12",
      "88316 Isny im Allgäu",
      "Germany",
      "E-Mail: info@simplynext.de",
      "Phone: +49 1743389049",
    ],
    afterList: [
      "(Details identical to the legal notice)",
      "No company data protection officer has been appointed, as the statutory requirements under Art. 37 GDPR / § 38 of the German Federal Data Protection Act (BDSG) are not met (sole proprietorship without at least 20 persons permanently engaged in the automated processing of personal data).",
    ],
  },
  {
    heading: "2. General Information on Data Processing",
    paragraphs: [
      "WerkFlow is an app for trade businesses for creating quotes and invoices (including e-invoices) as well as cost estimates, managing customers and managing material lists. Personal data is processed when the app is used. Personal data is any data that can be related to you personally, e.g. name, address, e-mail address or user behaviour.",
      "We only process your data insofar as this is necessary to provide a functional app and our content and services, or insofar as you have given your consent.",
    ],
  },
  { heading: "3. What Data We Process" },
  {
    heading: "3.1 Account and Authentication Data",
    level: 3,
    paragraphs: ["When you register, we collect:"],
    list: [
      "E-mail address",
      "Password (stored in encrypted form, not visible to us)",
      "Time of registration, login history, session token",
    ],
    afterList: [
      "We only send account e-mails to your e-mail address: the confirmation upon registration and the link to reset your password (sent via Resend, see section 4.5).",
      "Sign-in with Google (optional): As an alternative to e-mail and password you can sign in with your Google account. We then receive the e-mail address and name from your Google account, but no access to your Google password (see section 4.7).",
      "Legal basis: Art. 6(1)(b) GDPR (performance of a contract – provision of the user account)",
    ],
  },
  {
    heading: "3.2 Company Profile Data",
    level: 3,
    paragraphs: [
      "To create quotes, cost estimates, invoices and PDFs, we collect and store the information you enter about your business:",
    ],
    list: [
      "Company name, legal form",
      "Address (street, postcode, city)",
      "Tax number / VAT ID",
      "Phone number, company e-mail, website",
      "Contact person, managing director",
      "Registered office, registry court, commercial register number",
      "Company logo (image file)",
      "Name and position of the authorised signatory",
      "Digital signature (as an image file)",
      "If you use the DATEV export: chart of accounts, adviser and client number at your tax advisor, debtor and revenue accounts",
    ],
    afterList: [
      "Legal basis: Art. 6(1)(b) GDPR (performance of a contract) and Art. 6(1)(c) GDPR (legal obligation, insofar as mandatory information for invoices/quotes is required under § 14 of the German VAT Act (UStG))",
    ],
  },
  {
    heading: "3.3 Bank Details (Particularly Sensitive Financial Data)",
    level: 3,
    paragraphs: [
      "You can store the following data for display on your quotes and invoices:",
    ],
    list: ["Bank name", "IBAN", "BIC"],
    afterList: [
      "This data is stored exclusively for the purpose of display on your own quotes and invoices. On invoices, it also appears as payment information in the embedded e-invoice (ZUGFeRD or XRechnung, the German e-invoice formats). It is not used for payment processing within the app.",
      "Legal basis: Art. 6(1)(b) GDPR (performance of a contract)",
    ],
  },
  {
    heading: "3.4 Customer Data",
    level: 3,
    paragraphs: [
      "When you create customers in the app, we process the data you enter about your end customers:",
    ],
    list: [
      "First and last name, company if applicable",
      "Address (street, house number, postcode, city, country)",
      "Phone number (optional)",
      "E-mail address (optional)",
      "Customer number",
      "VAT identification number (optional; required if the reverse-charge procedure under § 13b UStG applies)",
      "Classification as a private or business customer (controls the legally required notices on the invoice)",
      "Leitweg-ID (optional; only for public-sector clients. The authority provides this routing ID so that the invoice is assigned to the correct office on its receiving platform.)",
    ],
    afterList: [
      "Note: As a user, you are yourself the controller under data protection law with regard to your customers' data (Art. 4(7) GDPR). We process this data on your behalf as a processor within the meaning of Art. 28 GDPR. A corresponding data processing agreement (DPA) can be provided on request.",
      "Legal basis (from your perspective as a user): Art. 6(1)(b) or (f) GDPR, depending on the customer relationship",
    ],
  },
  {
    heading: "3.5 Quote, Cost Estimate, Invoice and Material Data",
    level: 3,
    paragraphs: [
      "A cost estimate is a non-binding estimate of costs. It is created like a quote and kept in the same archive. It can be turned into a quote or, after the order confirmation, directly into an invoice. Invoices can be created in the app from an accepted quote, from a commissioned cost estimate or without a prior quote. The following is processed:",
    ],
    list: [
      "Quote number or cost estimate number (KV-year-number, with an appended revision number for a new revision, e.g. KV-2026-0001-2), date, subject, for quotes the validity period",
      "Line items, quantities, unit prices, totals, VAT",
      "Payment terms, delivery/performance period",
      "Status (draft, sent, accepted, rejected, replaced by a new version or revision)",
      "For a quote created from a cost estimate: the reference to that cost estimate, so that the chain of documents from the cost estimate to the invoice remains complete",
      "For sent quotes and cost estimates: time of sending, the sent PDF as your customer received it, and its checksum (SHA-256)",
      "For accepted quotes and commissioned cost estimates, the order confirmation: sequential number, date and type of acceptance (verbal, e-mail, letter or signature), expected start, your note; for private customers additionally where the order was concluded, whether a right of withdrawal exists and whether the customer requested work to begin before the withdrawal period expires; for acceptance by signature, the customer's name and signature as an image file; the PDF of the order confirmation with its checksum (SHA-256)",
      "Material list with descriptions, prices, units",
      "For invoices, additionally the information required under § 14 UStG: sequential invoice number, invoice type (invoice, partial, final or cancellation invoice) and invoice date",
      "Date or period of performance, due date and payment term",
      "Split into labour and material costs (§ 35a of the German Income Tax Act (EStG)) and the indicators for § 13b, § 14b and § 19 UStG",
      "A frozen copy of the customer data at the time of the invoice. If the customer moves later, the archived invoice must still show the address valid at the time.",
      "The generated PDF with its checksum (SHA-256) and the e-invoice embedded in it in the ZUGFeRD 2.3 / Factur-X format (profile EN 16931). This XML file contains the same invoice information again in machine-readable form so that your customer's accounting can import it automatically.",
      "For invoices to public-sector clients, the same file is instead created in the XRechnung 3.0 format. It additionally contains the Leitweg-ID and a contact person at your business with phone number and e-mail address, because the authority's invoice receiving platform requires this information.",
    ],
    afterList: [
      "Legal basis: Art. 6(1)(b) GDPR (performance of a contract), for the mandatory information additionally Art. 6(1)(c) GDPR (legal obligation under § 14 UStG).",
      "Immutability: A sent invoice can neither be changed in the app nor deleted before the end of the retention period (German principles for the proper keeping and storage of books, records and documents in electronic form, GoBD). A correction is only possible via a cancellation invoice that refers to the original invoice. The same applies to sent quotes: a change creates a new version with a new quote number, and the old version is retained. For a cost estimate, the changed revision carries the number of the original with an appended revision number (KV-2026-0001-2); the older revision is retained unchanged and counts as replaced. If it has already been commissioned, it remains accepted.",
    ],
  },
  {
    heading: "Retention Obligations",
    level: 3,
    paragraphs: [
      "The statutory retention obligations for your business records apply to you as a business owner. In particular:",
    ],
    list: [
      "Invoices, partial, final and cancellation invoices including the embedded e-invoice (XML): 8 years (§ 147(1) no. 4, (3) of the German Fiscal Code (AO), § 257(1) no. 4, (4) of the German Commercial Code (HGB), § 14b UStG)",
      "Quotes, cost estimates and order confirmations: 6 years as commercial or business correspondence (§ 147(1) nos. 2, 3, (3) AO, § 257(1) nos. 2, 3, (4) HGB)",
      "For context, not kept in WerkFlow: incoming invoices and other accounting vouchers 8 years (§ 147(1) no. 4, (3) AO, § 14b(1) UStG); books, inventories and annual financial statements 10 years (§ 147(1) no. 1, (3) AO, § 257(1) no. 1, (4) HGB)",
    ],
    afterList: [
      "Precautionary longer retention: if a quote or cost estimate has led to an order, WerkFlow keeps that document, together with the order confirmation, for 8 years like an accounting voucher, because it may be needed to understand the invoice. This is a precaution taken by WerkFlow, not a general legal obligation. The legal basis in this respect is Art. 6(1)(f) GDPR (legitimate interest in complete records in the event of a tax audit). You may object under Art. 21 GDPR.",
      "The period does not begin on the day of creation but at the end of the calendar year in which the document was created (§ 147(4) AO, § 257(5) HGB). Example: an invoice dated 15 May 2026 must be retained until 31 December 2034, a quote without an order dated the same day until 31 December 2032. The period is extended as long as the documents are relevant for a tax assessment that has not yet been completed (§ 147(3) sentence 5 AO).",
      "The 8 years apply regardless of whether an invoice exists on paper, as a PDF, as ZUGFeRD or as XRechnung (§ 14b(1) UStG). For e-invoices, the structured XML part is authoritative and must be preserved unchanged in its original form: for ZUGFeRD the XML file embedded in the PDF, for XRechnung the XML file itself. A PDF generated from it is only a visual representation. WerkFlow therefore stores the PDF and the e-invoice together and unchanged.",
    ],
  },
  {
    heading: "Storage and Deletion by Us",
    level: 3,
    paragraphs: [
      "We store your sent quotes, cost estimates and invoices, including PDF and e-invoice, until the end of the retention period. Before then, they cannot be deleted, not even by you, so that your retention obligation remains fulfilled. You can delete drafts at any time.",
      "After the period has expired, we delete the documents automatically, because we may not store personal data for longer than necessary (Art. 5(1)(e), Art. 17(1)(a) GDPR):",
    ],
    list: [
      "From 1 October of the last retention year, we show you in the app which documents are affected and offer them for download (section 7). We do not send an e-mail about this.",
      "On 31 March of the following year, we delete the record, PDF and e-invoice of these documents, even if you have not opened the app in the meantime.",
      "If you need documents for longer, for example because a tax audit, an objection or other proceedings are ongoing (§ 147(3) sentence 5 AO), you can extend retention in the app by one year at a time.",
      "Between the end of the period and the deletion date, you can also delete documents yourself in the app.",
    ],
    afterList: [
      "Example: an invoice dated 15 May 2026 must be retained until 31 December 2034. From 1 October 2034, the app points out the upcoming deletion; it is deleted on 31 March 2035.",
      "If you delete your account, all data including quotes and invoices is deleted immediately and permanently, even if the retention period is still running. The app therefore offers you the option of downloading the archive for all years beforehand (section 7).",
    ],
  },
  {
    heading: "3.6 Photos and Voice Recordings (AI Analysis)",
    level: 3,
    paragraphs: [
      "To enable the automatic creation of quotes and cost estimates using AI, you can:",
    ],
    list: [
      "take photos of construction sites using the device camera or choose them from the gallery",
      "record voice notes using the microphone",
      "upload photos of handwritten or printed material lists",
    ],
    afterList: [
      "This content is only transmitted to our servers (Supabase, see section 4.1) via a secure connection after your express consent (consent dialog in the app) and forwarded from there to an AI service for automated analysis.",
      "Primary AI service: Google Gemini (paid plan with billing enabled) processes photos, voice recordings and text descriptions for creating quotes and cost estimates, photos of material lists and job descriptions from which items and a service text are generated for an invoice without a quote by default.",
      "So that the AI can use your own descriptions and prices, the entries of your material list (description, unit, price) are also transmitted.",
      "Fallback service: If Google Gemini is temporarily unavailable (e.g. due to a technical fault), the request is automatically forwarded to OpenAI (GPT-4o, including Whisper transcription for voice recordings where applicable) so that your request can still be processed. The fallback is only used in exceptional cases.",
      "The raw data (photos, audio files) is not stored permanently on our servers after the AI analysis has been completed, but is only transmitted for the duration of processing. This does not apply to photos that you add to a quote, a cost estimate or an invoice (see below).",
      "As we use a paid plan with billing enabled for Google Gemini, the Gemini API terms of use expressly provide that Google does not use your input (prompts, images, audio files) or the generated responses to improve Google products. Input is only logged there for a limited time for abuse detection and for security reasons (source: Gemini API – terms of use for paid services).",
      "Legal basis: Art. 6(1)(a) GDPR (consent). Consent can be withdrawn at any time with effect for the future in the app settings (toggle “Use AI Analysis”).",
      "Important note: When photographing construction sites/customers' homes, make sure that no people or sensitive private documents are recognisable in the picture, as you as the user are responsible for this.",
      "Dictation (speech to text): In quotes, cost estimates, invoices and notes, you can dictate text instead of typing. Unlike the quote analysis, the spoken content is not analysed but only converted into text. For this purpose, the recording – only with your consent under this section – is transmitted to our server (immediately or, if you currently have no reception, as soon as the connection is restored; until then the recording is kept only in the private app storage of your device, see section 3.12) and converted into text there by Google Gemini or, as a substitute, OpenAI Whisper; the audio file is not stored permanently after conversion and is deleted from your device immediately. Without consent, dictation is not available; the app does not use on-device speech recognition. Dictation does not use up any of your analysis quotas. Without a subscription, dictation is available in quotes and cost estimates only as long as free AI quotes remain, in invoices only as long as free AI invoices remain, and in notes until both quotas are used up. With a subscription, it remains available everywhere, even after the monthly quota has been reached.",
      "Photos for quotes and invoices: Photos that you add to a quote or invoice in the app – including the photo for the AI analysis as soon as you save the quote – are stored in a storage area on our servers that only your account can access (Supabase, see section 4.1), so that you can view them again later with the document. They do not appear on the document and are not transmitted to your customers. You can delete them individually at any time; they are also deleted together with the deleted draft or document and with your account. Legal basis: Art. 6(1)(b) GDPR (provision of the feature you use).",
    ],
  },
  {
    heading: "3.7 Free-Form Notes",
    level: 3,
    paragraphs: [
      "In the app, you can create free-form notes (typed or dictated). Their content is stored on our servers (Supabase, see section 4.1) and is assigned exclusively to your account. You alone decide what information a note contains; it can be deleted in the app at any time.",
      "Legal basis: Art. 6(1)(b) GDPR (performance of a contract)",
    ],
  },
  {
    heading: "3.8 Subscription and Payment Data",
    level: 3,
    paragraphs: [
      "For the use of paid features (subscription plans “Solo”, “Small Business”, “Pro”), we process:",
    ],
    list: [
      "your user ID (to assign the subscription to your account)",
      "subscription status, plan booked, expiry date",
      "purchase history (managed via RevenueCat, see section 4.3)",
      "number of AI quotes and AI invoices used in the current month (to calculate your quota; an AI cost estimate counts like an AI quote)",
    ],
    afterList: [
      "The actual payment processing takes place entirely via Google Play Billing. At no time do we collect, store or view credit card or other payment data.",
      "Legal basis: Art. 6(1)(b) GDPR (performance of a contract)",
    ],
  },
  {
    heading: "3.9 Technical Data / Usage Data",
    level: 3,
    paragraphs: ["When the app is used, the following is processed automatically for technical reasons:"],
    list: [
      "Device information (operating system, app version)",
      "Server-side logs of our server functions (for troubleshooting; without the content of your documents, customers or recordings). The app itself does not send error logs from your device.",
      "Usage of AI calls: time, function, AI model and number of tokens processed, no content (for cost control)",
      "Local settings (theme, language setting – stored only locally on the device)",
    ],
    afterList: [
      "Legal basis: Art. 6(1)(f) GDPR (legitimate interest in the functionality and security of the app)",
    ],
  },
  {
    heading: "3.10 Change Log of Documents",
    level: 3,
    paragraphs: [
      "So that it remains traceable when a quote, a cost estimate or an invoice was created, sent or changed, the app keeps a log for each document. The following is stored:",
    ],
    list: [
      "time and type of the operation (created, changed, issued, status change, PDF archived, shared, exported, retention extended, deleted)",
      "document type and document number",
      "the names of the changed fields, and for documents already sent, additionally the old and new values of the changed fields (e.g. payment status and payment date); for a deletion, the document number, date and amount",
      "whether the operation was triggered by you or automatically by the system",
      "checksums (SHA-256) that chain each entry to the previous one so that subsequent changes to the log are detectable",
    ],
    afterList: [
      "Complete documents or customer data are not included in the log. The log cannot be edited in the app; you receive it with the export for your tax advisor and with the data export (section 7).",
      "Purpose: proof that bookings and records have not been changed unnoticed (§ 146(4) AO, GoBD).",
      "Legal basis: Art. 6(1)(b) GDPR (performance of a contract – GoBD-compliant record keeping) and Art. 6(1)(c) GDPR (your recording obligation under § 146(4) AO)",
      "Storage period: the same as the associated document. If a document is deleted after the period has expired, we remove the document reference, document number, field names and values from its log entries. Only the time, type of operation and checksums remain, so that the chain remains verifiable. These remnants are deleted together with the account.",
    ],
  },
  {
    heading: "3.11 Feedback and Ratings",
    level: 3,
    paragraphs: [
      "Under Settings → “Send feedback”, you can voluntarily send us a rating of 1 to 5 stars and optionally a text (up to 2,000 characters). The following is stored:",
    ],
    list: [
      "your user ID",
      "star rating and text",
      "app version",
      "time of submission",
    ],
    afterList: [
      "Purpose: improving the app. Only we as the provider read your feedback; it is not published or passed on to third parties. It is stored on our servers (Supabase, see section 4.1). Please do not include any personal data of your customers in the text.",
      "Legal basis: Art. 6(1)(f) GDPR (legitimate interest in improving the app). Submitting feedback is voluntary. You can object to the processing at any time (Art. 21 GDPR), e.g. by e-mail to info@simplynext.de; we will then delete your feedback.",
      "Storage period: until your account is deleted; your feedback is deleted together with the account.",
      "Rating on Google Play: After the second quote sent, the app shows the Google Play rating dialog once (Google Play In-App Review API); whether it actually appears is decided by Google. Under Settings → “Rate the app” you can also open the app's listing in the Google Play Store. A rating you submit there goes directly to Google and is published in accordance with Google's terms. We receive neither stars nor text; the app does not learn whether you have rated it. Google is responsible for this processing (see section 4.4).",
    ],
  },
  {
    heading: "3.12 Local Storage on the Device (Offline Mode)",
    level: 3,
    paragraphs: [
      "So that WerkFlow can also be used without reception (e.g. on a building site), the app keeps a copy of your data on your device. The following is stored locally:",
    ],
    list: [
      "copies of your customers, quotes, cost estimates and invoices, your notes, appointments, the materials list and the company profile,",
      "changes that have not yet been uploaded to our server,",
      "voice recordings for dictation without reception, until they have been converted into text,",
      "saved quote requests including photos, until the AI analysis is possible once reception returns.",
    ],
    afterList: [
      "This data is stored exclusively in the private app storage of your device. We and third parties receive nothing from it as long as it is not transmitted. As soon as reception is available again, synchronisation with our server (Supabase, section 4.1) and the conversion or analysis via the AI services run as described in sections 3.6 and 4.2, here too only with your consent. The app does not pass the locally stored data on to third parties.",
      "When you sign out, the app deletes the local copy; when you uninstall the app, it is removed from the device together with it. Please therefore protect your device with a screen lock, since the copy is stored on the device.",
      "Legal basis: Art. 6(1)(b) GDPR (provision of the function you use); for voice recordings and photos for AI analysis it remains Art. 6(1)(a) GDPR (consent, section 3.6).",
    ],
  },
  {
    heading: "3.13 Appointments (Calendar)",
    level: 3,
    paragraphs: [
      "In the app you can create appointments (e.g. measuring, site visit, acceptance). The information you enter is stored:",
    ],
    list: [
      "title, date and time, duration,",
      "location (freely entered text, not a device location),",
      "note,",
      "optionally the assignment to one of your customers.",
    ],
    afterList: [
      "Like your notes and customers, appointments are stored on our servers (Supabase, see section 4.1) and, through row-level access rules, are assigned exclusively to your account. They are not passed on to third parties and are not processed by AI services; there is no synchronisation with your device's calendar. In offline mode a local copy of the appointments is also kept on the device (section 3.12). You can change or delete appointments in the app at any time; they are deleted when your account is deleted.",
      "Appointment reminders: You can set a reminder for an appointment. It is a purely local notification on your device: there is no push server, nothing is transmitted to third parties, and no data leaves your device for this purpose. The title and start time of the appointment appear in the notification (also on the lock screen, depending on your device settings). The app only asks for the notification permission when you set the first reminder; you can revoke it at any time in the system settings. When you sign out, the app deletes all scheduled reminders.",
      "Please enter in the title, location and note only the information you need for your planning, and preferably no unnecessary personal data of your customers.",
      "Legal basis: Art. 6(1)(b) GDPR (provision of the function you use)",
    ],
  },
  {
    heading: "4. Recipients of Data / Processors",
    paragraphs: [
      "We use carefully selected service providers who process your data exclusively on our instructions. Where necessary, data processing agreements (Art. 28 GDPR) are in place with all providers.",
    ],
  },
  {
    heading: "4.1 Supabase (Backend, Database, Authentication, File Storage)",
    level: 3,
    paragraphs: [
      "Supabase Inc., USA. The data is stored on servers in the EU (data centre in Ireland).",
      "Data transmitted: all data listed in sections 3.1–3.10 (account, profile, customer, quote, cost estimate, invoice and material data, free-form notes, appointments, generated PDF and ZUGFeRD files, change log, company logo, signature image file, photos for quotes, cost estimates and invoices, order confirmations with your customers' signatures).",
      "Transfer to third countries: As Supabase is a company based in the USA, access from the USA (e.g. in the context of maintenance and support) cannot be ruled out. This is safeguarded by the data processing agreement with EU Standard Contractual Clauses (Art. 46(2)(c) GDPR).",
      "Privacy policy: supabase.com/privacy",
    ],
  },
  {
    heading: "4.2 AI Analysis Services (Google Gemini Primary, OpenAI GPT-4o as Fallback)",
    level: 3,
    paragraphs: [
      "For the automated evaluation of photos, voice recordings and text descriptions and for converting dictation into text (see section 3.6), we use:",
    ],
    list: [
      "Google Gemini (Google Ireland Limited / Google LLC, USA) – primary and regularly used AI service, paid plan without your data being used for training. Privacy policy: policies.google.com/privacy · Terms of use: ai.google.dev/gemini-api/terms#paid-services",
      "OpenAI GPT-4o (contracting party for customers in the EEA: OpenAI Ireland Ltd., Dublin, Ireland; affiliated with OpenAI, L.L.C., USA) – exclusively as a technical fallback if Google Gemini is temporarily unavailable. This is based on OpenAI's Data Processing Addendum. Privacy policy: openai.com/policies/eu-privacy-policy",
    ],
    afterList: [
      "Transfer to third countries: As these providers also operate servers in the USA, personal data may be transferred to a country outside the EU/EEA. We ensure an adequate level of data protection by concluding EU Standard Contractual Clauses (Art. 46(2)(c) GDPR) with the respective providers.",
      "The transfer takes place only after your active consent (section 3.6) and is limited in time to the duration of the analysis.",
    ],
  },
  {
    heading: "4.3 RevenueCat (Subscription Management)",
    level: 3,
    paragraphs: [
      "RevenueCat, Inc., San Francisco, USA",
      "Data transmitted: user ID, purchase and subscription status, device-side purchase confirmations as well as technical information about the device and the app (device model, operating system, app version, language, store country) and the IP address. The subscription module is set up when the app starts for all users, even without a subscription and before a purchase.",
      "Privacy policy: www.revenuecat.com/privacy",
      "Transfer to third countries: USA, safeguarded by EU Standard Contractual Clauses.",
    ],
  },
  {
    heading: "4.4 Google Play Billing / Google Play Services",
    level: 3,
    paragraphs: [
      "Google Ireland Limited / Google LLC",
      "Payment for subscriptions is processed entirely via Google Play. Google's privacy policy also applies: policies.google.com/privacy",
      "Google Play also provides the rating dialog and the app's store listing (section 3.11). Google processes ratings you submit there under its own responsibility.",
    ],
  },
  {
    heading: "4.5 Resend (Sending Account E-Mails)",
    level: 3,
    paragraphs: [
      "Plus Five Five, Inc. (Resend), 2261 Market Street #5039, San Francisco, CA 94114, USA",
      "Purpose: sending the confirmation e-mail upon registration and the password reset e-mail (section 3.1).",
      "Data transmitted: your e-mail address, the content of the respective account e-mail, time of sending and delivery status.",
      "Privacy policy: resend.com/legal/privacy-policy",
      "Transfer to third countries: USA, safeguarded by Resend's data processing agreement with EU Standard Contractual Clauses; Resend is also certified under the EU-U.S. Data Privacy Framework.",
      "Legal basis: Art. 6(1)(b) GDPR (performance of a contract – provision of the user account)",
    ],
  },
  {
    heading: "4.6 Google Analytics for Firebase (Usage Statistics, Only with Consent)",
    level: 3,
    paragraphs: [
      "Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland / Google LLC, USA",
      "Purpose: We measure anonymously which features of the app are used and whether it runs stably, in order to improve it.",
      "On first launch the app asks whether you agree. Without your consent nothing is collected and nothing is sent to Google. You can withdraw your consent at any time under Settings → “Usage statistics”; collection then stops immediately.",
      "Data transmitted (only after consent): events such as app start, registration, login, opening the plans page, purchase or cancellation of a subscription (with plan name and price), sending a quote, cost estimate or invoice, and deletion of the account – in each case only the fact, never the content. In addition your current plan (e.g. trial or subscription) as a user property, device and app information (device model, Android version, app version, language), a random app instance ID and approximate region. No customer data, amounts, document texts or photos are transmitted; the advertising ID is not collected, and advertising features and personalized advertising are switched off.",
      "Storage period: Event and user data are deleted in Google Analytics after 2 months. Google Analytics itself detects that the app has been uninstalled; this too is only evaluated with your consent.",
      "Transfer to third countries: USA, safeguarded by EU Standard Contractual Clauses and the EU-U.S. Data Privacy Framework; the basis is Google's data processing terms.",
      "Legal basis: Art. 6(1)(a) GDPR and Section 25(1) TDDDG (consent).",
    ],
  },
  {
    heading: "4.7 Sign-in with Google (optional)",
    level: 3,
    paragraphs: [
      "As an alternative to e-mail and password you can sign in with your Google account. The sign-in runs through the browser of your device; our backend provider Supabase (authentication, see section 4.1) handles it as a processor.",
      "If you choose this option, Google Ireland Limited / Google LLC learns that you are signing in to WerkFlow. WerkFlow receives your e-mail address and name from your Google account (only the standard scopes openid, email and profile are requested). We do not receive access to your Google password. The consent screen at Google links to the privacy policy and the terms of use on simplynext.de.",
      "Google is independently responsible for the processing it carries out in connection with your Google account; Google's privacy policy applies: policies.google.com/privacy",
      "Legal basis: Art. 6(1)(b) GDPR (performance of a contract – provision of the user account)",
    ],
  },
  {
    heading: "5. App Permissions",
    paragraphs: ["The app requests the following system permissions:"],
    table: {
      head: ["Permission", "Purpose", "Mandatory"],
      rows: [
        ["Camera", "Taking photos for the AI-supported creation of quotes and cost estimates and for quotes, cost estimates and invoices", "Only when actively using the photo feature"],
        ["Microphone", "Recording voice notes for creating quotes and cost estimates and dictating text", "Only when actively using the voice feature"],
        ["Internet access", "Communication with our servers (Supabase, RevenueCat)", "Required for basic functions"],
        ["Notifications", "Showing appointment reminders (local on the device, no push server)", "Only when you set a reminder"],
        ["Start after device restart", "Scheduled appointment reminders are kept after a restart", "Technically necessary for reminders"],
      ],
    },
    afterList: [
      "The app does not request access to location, contacts, SMS, call log or other apps.",
      "Permissions are requested at runtime and can be revoked at any time in the Android system settings. Without camera/microphone access, the affected individual functions (photo analysis, voice recording) cannot be used; the rest of the app remains fully functional.",
    ],
  },
  {
    heading: "6. Storage Period",
    table: {
      head: ["Data category", "Storage period"],
      rows: [
        ["Account data", "Until the user account is deleted"],
        [
          "Quotes, cost estimates and invoices including PDF and e-invoice (ZUGFeRD/XRechnung)",
          "Drafts until deleted by you. Sent documents until the end of the retention period (8 or 6 years from the end of the calendar year); automatic deletion on the following 31 March, notice in the app from 1 October, extension possible (section 3.5). Immediately upon account deletion.",
        ],
        ["Change log of documents", "The same as the associated document; afterwards only redacted entries without document reference until the account is deleted (section 3.10)"],
        ["Customer data", "Until deleted by the user or the account is deleted. The copy of the customer data in a sent invoice is retained for as long as the invoice."],
        ["Photos/voice recordings for AI analysis and dictation", "Only temporarily during processing, no permanent storage"],
        ["Usage of AI calls (section 3.9)", "Until account deletion"],
        ["Order confirmations including PDF and customer signature", "Like the associated quote or cost estimate, at least 6 years from the end of the year of confirmation (section 3.5). Immediately upon account deletion."],
        ["Photos for quotes, cost estimates and invoices", "Until deleted by you, together with the deleted draft or document, or with the account"],
        ["Feedback (stars, text, app version)", "Until account deletion or until you object (section 3.11)"],
        ["Free-form notes", "Until deleted by the user or the account is deleted"],
        ["Appointments (section 3.13)", "Until deleted by the user or the account is deleted"],
        ["Local copy on the device (offline mode, section 3.12)", "Until you sign out (it is then deleted) or uninstall the app; changes not yet transmitted and recordings until they are transmitted or converted into text"],
        ["Company logo, signature", "Until deleted by the user or the account is deleted"],
        ["Subscription/purchase data", "Subscription status until account deletion. Subscription event log for at most 90 days, immediately upon account deletion. Customer record at RevenueCat until account deletion. Purchase receipts at Google Play in accordance with Google's terms."],
      ],
    },
  },
  {
    heading: "7. Your Rights as a Data Subject",
    paragraphs: ["You have the right at any time to:"],
    list: [
      "access to the personal data processed by us (Art. 15 GDPR)",
      "rectification of inaccurate data (Art. 16 GDPR)",
      "erasure of your data (Art. 17 GDPR)",
      "restriction of processing (Art. 18 GDPR)",
      "data portability (Art. 20 GDPR)",
      "object to processing (Art. 21 GDPR)",
      "withdraw consent given, with effect for the future (Art. 7(3) GDPR)",
      "lodge a complaint with a supervisory authority (Art. 77 GDPR)",
    ],
  },
  {
    heading: "Functions Available Directly in the App",
    level: 3,
    list: [
      "Data export: Under Settings → “Export My Data”, you can download all stored data as a JSON file, including your invoices with the e-invoice data and the change log.",
      "Export for tax advisor: Under Settings → “Export for tax advisor”, you receive your quotes, cost estimates and invoices for a period as a ZIP archive (PDF, e-invoice, tables, change log) and, if desired, a DATEV posting batch. The file is created on your device; you decide where to store it and to whom to pass it on.",
      "Account deletion: Under Settings → “Delete Account”, you can have your account and all associated data irrevocably deleted. This also deletes your quotes and invoices; the app offers you the option of downloading the archive for all years beforehand (section 3.5).",
      "Withdrawal of AI consent: You can deactivate the AI-supported analysis in the settings at any time.",
    ],
    afterList: ["For all other requests, please contact: info@simplynext.de"],
  },
  {
    heading: "8. Data Security",
    paragraphs: [
      "We use technical and organisational measures to protect your data against loss, misuse and unauthorised access:",
    ],
    list: [
      "Encrypted transmission of all data via TLS/HTTPS",
      "Access control at database level (Row Level Security) – each user can only access their own data",
      "Secure, PKCE-based authentication with automatic token expiry and renewal",
      "Third-party API keys (e.g. RevenueCat) are not stored in the app code but provided securely server-side",
      "Passwords are stored exclusively in encrypted (hashed) form",
      "Sent documents and their archived PDFs are locked against modification and premature deletion at database and storage level; checksums and a chained change log make changes detectable",
    ],
  },
  {
    heading: "9. No Automated Decision-Making",
    paragraphs: [
      "No automated decision-making within the meaning of Art. 22 GDPR that produces legal effects concerning you takes place. The AI-supported recognition of materials and working hours serves only as a suggestion; you check all AI-generated information before saving or sending a document (for quotes and cost estimates additionally via the confirmation in the app: “I have reviewed the AI-generated data and confirm its accuracy”).",
    ],
  },
  {
    heading: "10. Changes to This Privacy Policy",
    paragraphs: [
      "We reserve the right to amend this privacy policy to adapt it to changes in the legal situation or in the event of changes to the app or to data processing. The new privacy policy will then apply to your next visit or next use of the app. We will inform you separately in the app of any significant changes.",
    ],
  },
  {
    heading: "11. Contact",
    paragraphs: ["If you have any questions about data protection, please contact:"],
    list: [
      "SimplyNext",
      "E-Mail: info@simplynext.de",
      "Phone: +49 1743389049",
    ],
  },
];

export const werkflowAgbEn: LegalSection[] = [
  {
    heading: "§ 1 Scope, Provider",
    paragraphs: [
      "(1) These General Terms and Conditions (hereinafter “Terms”) apply to the use of the mobile application “WerkFlow” (hereinafter “App”) and the associated services, which are operated by",
    ],
    list: [
      "SimplyNext",
      "Full provider details: see legal notice",
      "E-Mail: info@simplynext.de",
      "Phone: +49 1743389049",
      "VAT ID: DE463824630",
    ],
    afterList: [
      "(hereinafter “Provider”).",
      "(2) The App is aimed exclusively at businesses within the meaning of § 14 of the German Civil Code (BGB), in particular trade businesses and self-employed persons who use the App to create quotes and invoices, manage customers and manage material lists in the course of their commercial or self-employed professional activity (B2B). Use by consumers within the meaning of § 13 BGB is not intended.",
      "(3) Deviating, conflicting or supplementary general terms and conditions of the user are hereby rejected; they do not become part of the contract unless the Provider expressly agrees to their validity in writing.",
    ],
  },
  {
    heading: "§ 2 Subject Matter and Description of Services",
    paragraphs: [
      "(1) The Provider makes the App available to the user via the Google Play Store. The App offers in particular the following functions:",
    ],
    list: [
      "Creation, management and export (PDF) of quotes and of cost estimates (non-binding estimates of costs, as a new revision if the costs change)",
      "Creation of invoices, partial, final and cancellation invoices with sequential invoice numbers, as a PDF with an embedded e-invoice (ZUGFeRD / Factur-X, profile EN 16931) or as an XRechnung for public-sector clients",
      "Management of customer data",
      "Management of a material price list",
      "AI-supported analysis of photos, voice recordings and text descriptions for the automated creation of quote and cost estimate suggestions as well as invoice items and service descriptions for invoices without a prior quote",
      "Digital signature capture, including for the customer's acceptance of a quote",
      "Order confirmations with proof of when and how the customer accepted; for contracts with consumers concluded off business premises or at a distance, including the official model withdrawal notice and model withdrawal form (Annexes 1 and 2 to Art. 246a EGBGB)",
      "Free-form notes and dictation",
      "Export of the user's own data",
      "Support for a GoBD-compliant way of working (German principles for proper electronic bookkeeping): immutable archiving of sent quotes and invoices, change log, export for tax advisors and tax audits (ZIP archive according to the description standard for data provision, DATEV posting batch) and a template for the process documentation",
    ],
    afterList: [
      "(2) The App is offered as a free trial version (3 free AI quotes and 3 free AI invoices, no credit card required) and in paid subscription plans (“Solo”, “Small Business”, “Pro”). The range of functions of each plan is as shown in the App at the time the contract is concluded. In the trial version, the dictation function (speech to text) is tied to the respective quota: in quotes it is available as long as free AI quotes remain, in invoices as long as free AI invoices remain, and in notes until both quotas are used up. After that, dictation is blocked in the respective area without a subscription. With a subscription, dictation remains available everywhere, even after the monthly quota has been reached. An AI cost estimate counts like an AI quote. An AI analysis counts against the quota as soon as it delivers a result; this also applies if the user subsequently discards the result or does not save or send the document. If the analysis fails for technical reasons or the App detects that the description does not contain any billable service, it does not count, unless the user expressly chooses to continue the analysis anyway.",
      "(3) The suggestions created by the App with AI support (material recognition, working time estimates, invoice items, service descriptions) are non-binding suggestions. The user is obliged to check all automatically generated information for accuracy and completeness before using it in a quote, a cost estimate or an invoice. The Provider gives no guarantee for the accuracy of AI-generated content. Prices mentioned in the description are adopted as net prices; prices described as gross are converted to net by the App using the tax rate stored in the profile.",
      "(4) The Provider is entitled to adapt, extend or restrict the range of functions of the App in the course of technical development, provided this is reasonable for the user and the contractually agreed core scope of the respective service booked is maintained.",
      "(5) The App supports a GoBD-compliant way of working; it is not a certified accounting system and replaces neither bookkeeping nor tax advice. Responsibility for the correctness of the records, for complete process documentation and for the account assignment in the DATEV export agreed with the tax advisor lies with the user.",
    ],
  },
  {
    heading: "§ 3 Conclusion of Contract, Registration",
    paragraphs: [
      "(1) Registration with a valid e-mail address and a self-chosen password, or alternatively sign-in with a Google account, is required to use the App.",
      "(2) Upon completion of registration, a usage agreement for the free trial version is concluded between the user and the Provider.",
      "(3) A paid subscription is taken out by selecting a plan within the App and confirming the purchase via Google Play Billing. Upon completion of the purchase via Google Play, the subscription contract is concluded between the user and the Provider. The Google Play Terms of Service apply in addition.",
      "(4) The user is obliged to provide truthful information when registering and to update it without delay in the event of a change.",
    ],
  },
  {
    heading: "§ 4 Prices, Payment, Subscription, Cancellation",
    paragraphs: [
      "(1) The prices displayed in the App at the time the contract is concluded apply. All prices include statutory VAT, where applicable.",
      "(2) Automatic renewal: Paid subscriptions renew automatically for the selected billing period (monthly) unless they are cancelled via the Google Play account settings at least 24 hours before the end of the current period.",
      "(3) Cancellation: A subscription can only be cancelled via Google Play subscription management (Google Play Store → Subscriptions). The Provider itself has no direct access to the cancellation of the Google Play subscription.",
      "(4) Payment processing: All payment processing takes place via Google Play Billing. At no time does the Provider obtain knowledge of the user's payment details (e.g. credit card numbers).",
      "(5) In the event of non-payment or a chargeback of a subscription amount due, the Provider is entitled to block access to the paid functions until the outstanding amount has been paid.",
      "(6) As the user is not a consumer (§ 1(2)), there is generally no statutory right of withdrawal under § 355 BGB. Any withdrawal or refund claims against Google Play are governed exclusively by the Google Play terms.",
    ],
  },
  {
    heading: "§ 5 User Obligations",
    paragraphs: [
      "(1) The user is solely responsible for all data entered in the App or processed via the App (in particular customer data, quote and invoice data, photos).",
      "(2) When processing personal data of third parties (in particular their own customers) via the App, the user undertakes to comply with the applicable data protection regulations, in particular the GDPR. In relation to their own customers, the user is the controller under data protection law within the meaning of Art. 4(7) GDPR.",
      "(3) When taking photos as part of the AI analysis function (e.g. on construction sites or in customers' homes), the user undertakes to ensure that no people or sensitive private documents are recognisably depicted, unless this is necessary for the provision of services and legally permissible.",
      "(4) The user undertakes to keep their access data (e-mail, password) secret and to protect it from access by third parties. The Provider must be informed without delay if misuse is suspected.",
      "(5) It is prohibited to use the App to create, store or distribute unlawful, offensive, discriminatory content or content that infringes the rights of third parties.",
      "(6) The user is solely responsible for the accuracy of the content of the quotes and invoices they create and send to their customers (including prices, tax information and the mandatory information under § 14 of the German VAT Act (UStG)). The Provider does not check the content. This also applies to cost estimates: the user decides on the costs they quote to their customer and is responsible for notifying the customer without delay of an expected significant overrun (§ 649 of the German Civil Code (BGB)). The App's notices on this, such as the warning for an invoice that is more than 15% above the cost estimate, are a reminder and not legal advice. The App supports compliance with the mandatory information but does not replace tax advice.",
      "(7) The statutory retention obligations for invoices, quotes and other business records (in particular § 147 of the German Fiscal Code (AO), § 257 of the German Commercial Code (HGB), § 14b UStG) apply to the user. Invoices must be retained for 8 years, quotes, cost estimates and order confirmations, as commercial or business correspondence, for 6 years; in each case, the period begins at the end of the calendar year in which the document was created. If a quote or cost estimate has led to an order, the App keeps that document and the order confirmation for 8 years as a precaution, like an accounting voucher. Until the end of these periods applied in the App, the App stores sent quotes, order confirmations and invoices in an immutable form: corrections are only possible via a cancellation invoice or a new quote version with a new number (for a cost estimate: a new revision with an appended revision number), and a sent document can only be deleted after the period has expired.",
      "(8) After the retention period has expired, the Provider automatically deletes the affected documents, including PDF and e-invoice, on 31 March of the following year. From 1 October of the last retention year, the App points this out and offers the documents for download. If the retention period is extended in an individual case, for example due to a tax audit or an objection (§ 147(3) sentence 5 AO), the user must extend retention in the App in good time or back up the documents themselves beforehand. The Provider recommends additionally backing up the documents on a separate storage medium at least once a year via the export for tax advisors. Before cancellation or account deletion, the user must back up their records subject to retention themselves.",
      "(9) The App does not replace legal advice. The user is solely responsible for complying with the information and notification obligations that apply towards their own customers. This applies in particular to contracts with consumers concluded off business premises or at a distance (§§ 312b, 312c BGB): such contracts carry a right of withdrawal, about which the user must inform the customer in accordance with Art. 246a EGBGB. For this purpose, the App provides the official model withdrawal notice and the model withdrawal form unchanged and adds the details from the company profile. Whether a right of withdrawal exists in an individual case follows from the information the user enters in the App, in particular whether the customer is a consumer and where the contract was concluded. The user is responsible for the accuracy of this information, for complete and up-to-date company details, and for ensuring that their customers receive the notice and the order confirmation in good time. The signature a customer provides in the App is a simple electronic signature; it does not replace any statutory written form.",
    ],
  },
  {
    heading: "§ 6 AI-Supported Functions",
    paragraphs: [
      "(1) The AI-supported analysis of photos, voice recordings and text descriptions is primarily provided via Google Gemini (paid plan). If Google Gemini is temporarily unavailable, the request is automatically forwarded to OpenAI (GPT-4o) as a technical fallback so that the function can continue to be used. Use of this function requires the separate consent of the user pursuant to Art. 6(1)(a) GDPR, which can be withdrawn at any time in the App settings.",
      "(2) The results of the AI analysis are non-binding suggestions. The Provider accepts no liability for the accuracy, completeness or suitability of the AI-generated suggestions for the individual case.",
      "(3) Further information on data transfer in the context of the AI analysis can be found in the App's privacy policy.",
    ],
  },
  {
    heading: "§ 7 Rights of Use",
    paragraphs: [
      "(1) For the duration of the usage agreement, the Provider grants the user a simple, non-transferable and non-sublicensable right to use the App in accordance with its intended function.",
      "(2) All rights to the App itself (software, source code, design, trademarks) remain with the Provider or the respective rights holders. Reproduction, decompilation, modification or other use beyond the contractually agreed purpose is not permitted unless mandatorily permitted by law (e.g. § 69e of the German Copyright Act (UrhG)).",
      "(3) Data entered into the App by the user (quotes, invoices, customer data, material lists, logos) remains the property of the user. The Provider processes this data exclusively to provide the contractually owed service.",
    ],
  },
  {
    heading: "§ 8 Availability, Changes, Maintenance",
    paragraphs: [
      "(1) The Provider strives to ensure that the App is available with as few interruptions as possible but cannot guarantee 100% availability. Maintenance work, technical faults or outages at third-party providers used (in particular Supabase, Google, OpenAI, RevenueCat, Resend) may lead to temporary restrictions.",
      "(2) The Provider reserves the right to make technical adjustments to the App in the course of further development, provided this is reasonable for the user.",
      "(3) In the event of significant changes to these Terms, the Provider will inform the user in text form (e.g. by e-mail or in-app notice) within a reasonable period before they take effect. If the user does not object within 6 weeks of receiving the notice of change, the amended Terms are deemed accepted. The user will be expressly informed of this effect in the notice of change.",
    ],
  },
  {
    heading: "§ 9 Liability",
    paragraphs: [
      "(1) The Provider is liable without limitation for intent and gross negligence, in accordance with the provisions of the German Product Liability Act and in the event of injury to life, body or health.",
      "(2) In the event of a slightly negligent breach of an essential contractual obligation (cardinal obligation), the fulfilment of which makes the proper performance of the contract possible in the first place and on the observance of which the user may regularly rely, the Provider's liability is limited in amount to the foreseeable damage typical for the contract at the time the contract was concluded.",
      "(3) Otherwise, the Provider's liability for slight negligence is excluded.",
      "(4) The above limitations of liability do not apply to claims arising from the breach of data protection regulations insofar as these are mandatory under the GDPR.",
      "(5) The Provider accepts no liability for the accuracy of AI-generated content (§ 6(2)) or for content that the user enters into the App or sends to third parties via the App.",
      "(6) For damage caused by disruptions, outages or data loss at third-party providers used (Supabase, Google, OpenAI, RevenueCat, Resend, Google Play), the Provider is only liable insofar as it is at fault in selecting or monitoring these service providers.",
    ],
  },
  {
    heading: "§ 10 Data Protection",
    paragraphs: [
      "Information on the processing of personal data in connection with the use of the App can be found in the separate privacy policy, which is available in the App under “Settings → Privacy Policy” and online.",
    ],
  },
  {
    heading: "§ 11 Term, Termination of the Usage Agreement, Account Deletion",
    paragraphs: [
      "(1) The usage agreement for the free trial version is concluded for an indefinite period and can be terminated by either party at any time without notice.",
      "(2) Paid subscriptions run for the selected contract term (monthly) and renew automatically in accordance with § 4(2).",
      "(3) The user can have their user account irrevocably deleted at any time via the “Delete Account” function in the App settings. Deletion permanently removes all associated data, including quotes and invoices. The user must back up records subject to retention themselves beforehand (§ 5(7) and (8)); for this purpose, the App offers an export of all years before deletion.",
      "(4) The right of both parties to extraordinary termination for good cause remains unaffected. For the Provider, good cause exists in particular in the event of serious or repeated violations of these Terms by the user, in particular of § 5.",
    ],
  },
  {
    heading: "§ 12 Final Provisions",
    paragraphs: [
      "(1) The law of the Federal Republic of Germany applies, excluding the UN Convention on Contracts for the International Sale of Goods (CISG).",
      "(2) If the user is a merchant within the meaning of the German Commercial Code, a legal entity under public law or a special fund under public law, the exclusive place of jurisdiction for all disputes arising from or in connection with this contract is the Provider's registered office (Isny im Allgäu).",
      "(3) Should individual provisions of these Terms be or become invalid, the validity of the remaining provisions shall remain unaffected. The invalid provision shall be replaced by the statutory provision.",
      "(4) Amendments or supplements to these Terms require text form, unless the procedure under § 8(3) applies.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: ["If you have any questions about these Terms, please contact:"],
    list: [
      "SimplyNext",
      "E-Mail: info@simplynext.de",
      "Phone: +49 1743389049",
    ],
  },
];
