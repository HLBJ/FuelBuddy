# Monetization setup: selling Pro on Google Play and turning on AdMob

FuelBuddy earns money two ways:

1. **FuelBuddy Pro**, a one-time in-app purchase (R59) sold through Google Play.
2. **Banner ads** for free users, through Google AdMob.

The app side of both is already built. This guide covers what you set up in Google's
websites, in order. Google renames menus from time to time; if a label below doesn't
match exactly, look for the closest one.

**Before you start**, have these ready:
- Your Play Console developer account (already verified).
- A South African bank account in your name (or your company's name, if the developer
  account is a company).
- Your ID number or company registration number, and tax number, for the tax forms.
- The AdMob account you created the FuelBuddy ad unit with
  (app ID `ca-app-pub-2782099330274635~6863135200`). It should be the **same Google
  account** as Play Console; that makes linking much easier.

---

## Part A: Get paid by Google Play

You can't create paid products until Google can pay you.

### A1. Create the payments profile (merchant account)
1. Open **Play Console** (play.google.com/console). Make sure you're on the account level
   (the list of all apps), not inside an app.
2. Go to **Settings → Payments profile** (in older layouts: **Setup → Payments profile**).
3. Choose **Create payments profile**, or attach an existing Google payments profile if you
   already have one (for example from AdMob or Google Ads). Using one profile for both Play
   and AdMob is simplest.
4. Fill in:
   - **Account type:** Individual or Business. This must match your developer account and
     your bank account.
   - **Legal name and address:** exactly as on your ID or company documents. Payouts fail
     if the name doesn't match the bank account.
   - **Public merchant name:** what buyers see on their bank or card statement, for example
     `FUELBUDDY` or `WACKO APPS`.
   - **Contact email and phone number.**
5. Save. Google may ask you to verify your identity again with an ID document. That can take
   a few days.

### A2. Add your bank account for payouts
1. From the payments profile, open **payments.google.com** (Google Payments Center), or use
   the **Manage settings** link in Play Console.
2. Go to **Settings → Payment methods** (sometimes **Payout methods**) → **Add bank account**.
3. Enter the bank name, branch code, account number and account holder name.
4. Google verifies the account, usually by sending a small test deposit that you confirm.
   Check your bank statement after a few days for a small amount from Google, then go back
   to **Payment methods → Verify** and enter that amount.

### A3. Tax information
1. In Google Payments Center, go to **Settings → Tax info** (or **Manage tax info**).
2. Complete the form for South Africa: add your tax number and VAT number if you're
   registered for VAT.
3. You'll also be asked for a US tax form (usually a **W-8BEN** for an individual, or
   **W-8BEN-E** for a company). This is normal for non-US sellers. It only confirms you
   aren't a US taxpayer, so no US tax is withheld from app sales.
4. **VAT:** Google is responsible for VAT on Play sales to South African consumers. Check the
   current details in the Play Console Help Center ("Tax rates and value-added tax" for
   South Africa). For your own income tax, ask your accountant; your Play earnings are
   income.

### A4. Service fee
Google keeps a **15%** service fee on your first US$1 million of earnings each year (it
used to be 30%). If Play Console shows a prompt about the 15% tier, accept it. On a R59
sale you receive roughly R50, less VAT where it applies.

### A5. How payouts work
Google pays monthly, around the 15th, for the previous month's sales, once your balance is
above the minimum payout. Earnings reports are in Play Console under
**Download reports → Financial**, and in Google Payments Center.

---

## Part B: Create FuelBuddy Pro (the in-app product)

### B1. Upload a build first
Play Console only lets you create in-app products after an app bundle that includes Google
Play Billing has been uploaded. FuelBuddy's build includes it (through the
`@capgo/native-purchases` plugin), so:

1. Build: `npm run android:release`.
2. Upload `android/app/build/outputs/bundle/release/app-release.aab` to **Internal testing**
   (Test and release → Testing → Internal testing → Create new release) and roll it out.

### B2. Create the product
1. Open **FuelBuddy** in Play Console.
2. Go to **Monetize with Play → Products → One-time products** (older layouts:
   **Monetize → Products → In-app products**).
3. **Create product**:
   - **Product ID:** `fuelbuddy_pro`. **Type it exactly. It can never be changed, and it
     can't be reused even if you delete the product.**
   - **Name:** `FuelBuddy Pro`
   - **Description:** `No ads, advanced statistics, the true cost of driving and SARS
     logbook export. One payment, yours to keep.`
4. **Purchase option** (the newer layout asks for at least one): create one with the
   option type **Buy**. Don't create a rental option.
5. **Price:** set **South Africa: R59.00**. For other countries, let Play convert the price
   automatically, or set it yourself.
6. **Save**, then **Activate**. The product has to be **Active** before the app can see it.

There's no "consumable" setting in Play Console: the app decides. FuelBuddy treats Pro as
bought once and owned forever (it never "consumes" the purchase), which is what you want.

### B3. Put the product ID in the app
1. Give Claude the product ID. It goes in `.env.production`:
   ```properties
   VITE_PLAY_PRO_PRODUCT_ID=fuelbuddy_pro
   ```
2. Increase `versionCode` in `android/app/build.gradle`, build again with
   `npm run android:release`, and upload to internal testing.

New products can take a few hours to show up in the app, so if "Unlock Pro" says it isn't
available straight after creating the product, wait and try again later.

---

## Part C: Test purchases without paying

### C1. Add licence testers
1. Play Console, account level (all apps): **Settings → License testing**.
2. Add the Gmail addresses of everyone who will test, including your own.
3. Set **License response** to `RESPOND_NORMALLY` and save.

### C2. Install from the test track
1. Make sure the same Gmail addresses are on the **Internal testing** tester list.
2. Open the internal test **opt-in link** on the phone, accept, and install FuelBuddy
   **from Google Play**. Purchases don't work in an app you installed yourself from a
   computer.

### C3. Make a test purchase
1. In FuelBuddy: **Settings → Upgrade to Pro → Unlock Pro · R59**.
2. The Google Play sheet opens and says it's a test purchase. Choose a test payment
   method, for example **Test card, always approves**. Nothing is charged.
3. Check:
   - Ads disappear and Pro features unlock.
   - Close and reopen the app: still Pro.
   - Uninstall, reinstall from the test link, then **Upgrade to Pro → Restore purchase**:
     Pro comes back.
   - Optional: use **Test card, always declines** and check the app shows a friendly error.
   - Optional: use **Slow test card** (approves after a few minutes) and check Pro appears
     when you reopen the app. This tests the delayed-payment path.
4. To buy again, refund the test order: Play Console → **Order management** → find the order
   → **Refund**, and tick **Remove entitlement**. On the phone, reopen FuelBuddy; Pro is
   gone after it checks with Google Play.

### C4. Things the app already handles
- **Acknowledging purchases:** Google refunds a purchase automatically if the app doesn't
  acknowledge it within 3 days. FuelBuddy acknowledges when you buy, and again at start-up
  for payments that completed later (such as the slow test card or cash payments).
- **Offline use:** Pro is remembered on the phone, so it keeps working without internet.
- **Price:** the app shows Google Play's price in the buyer's currency, and only falls back
  to "R59" if Play can't be reached.

---

## Part D: Turn on AdMob (ads)

FuelBuddy already has its AdMob app ID and banner ad unit built in. Release builds show
real ads; debug builds show Google's test ads.

> **Never tap your own live ads, and never ask friends to.** AdMob detects it and can
> suspend the account permanently. To see real ads on your own phone safely, register
> it as a test device (D5).

### D1. Payments in AdMob
1. Open **admob.google.com** → **Payments** (left menu).
2. If you made a Google payments profile in Part A, choose it. Otherwise create one with the
   same legal name and address.
3. Add the **bank account** (Payments → **Add payment method**). The same test-deposit
   verification as A2 applies.
4. Complete **tax info** (South African details, plus the US W-8BEN or W-8BEN-E form, as in A3).
5. **Address check (PIN):** when your AdMob earnings reach about US$10, Google posts a
   letter with a **PIN** to your payments address. Enter it in AdMob → **Payments →
   Verify address**. Payments are held until you do. Post can take 2–4 weeks; if it doesn't
   arrive, request a new PIN from the same page.
6. Payouts are monthly (around the 21st) for the previous month, once you're above the
   payment threshold.

### D2. Consent message for European visitors (GDPR)
Google requires a consent message for users in the EEA, UK and Switzerland. FuelBuddy
already shows Google's consent form when Google says it's needed; you only create the message:

1. AdMob → **Privacy & messaging** → **European regulations** (GDPR) → **Create message**.
2. Select the **FuelBuddy** app, and choose the language (English).
3. Add your **privacy policy URL** (`https://<username>.github.io/privacy.html`).
4. Leave the consent options on Google's defaults (Consent and Manage options).
5. **Publish**.

South African users normally won't see this message. US state privacy messages are
optional; FuelBuddy is aimed at South Africa, so you can skip them.

### D3. app-ads.txt
1. Make sure `https://<username>.github.io/app-ads.txt` loads and shows:
   ```
   google.com, pub-2782099330274635, DIRECT, f08c47fec0942fa0
   ```
2. In Play Console, **Store presence → Store settings → Contact details → Website** must be
   `https://<username>.github.io`, exactly the same domain.
3. After the app is published and linked (D4), AdMob crawls it. Check **AdMob → Apps → View
   all apps → app-ads.txt** tab: the status should become **Found** within about a day.
   Without it, AdMob limits how many ads it fills.

### D4. Link AdMob to the published app (after it's live on Google Play)
Linking only works once the app is public in production, not while it's only on a test track.

1. AdMob → **Apps** → **FuelBuddy** → **App settings**.
2. Under **App store details**, choose **Add** (or **Link**), search for **FuelBuddy** or
   `coza.wacko.fuelbuddy`, and select it.
3. AdMob then **reviews the app**. That usually takes a few days. During review, ads may
   show at a limited rate. The app status changes to **Ready** when approved.
4. If the review finds a problem, AdMob emails you and shows it under **Policy center**.

### D5. See ads on your own phone safely (test device)
1. On your phone: **Settings → Google → Ads** (or **Settings → Privacy → Ads**) and copy
   the **advertising ID**. On newer Android versions, if you deleted your advertising ID,
   create a new one there first.
2. AdMob → **Settings → Test devices → Add test device**: name it, choose **Android**, paste
   the ID, and choose the ad review option **Ad inspector**.
3. The release build on that phone now shows **test ads** (marked "Test Ad"), so it's safe to
   look at and tap them. Allow a few minutes for it to take effect.

### D6. Check it's earning
- AdMob → **Home** shows requests, impressions and estimated earnings, usually a day behind.
- **Match rate** or **fill rate** below about 80% in the first weeks is normal for a new
  app; it improves after the review and app-ads.txt are done.
- Don't judge earnings in the first two weeks. Banner income is small per user; Pro sales
  will normally be the bigger earner.

---

## Part E: Final checklist before production

| Step | Where | Done |
|---|---|---|
| Payments profile created, identity verified | Play Console → Settings → Payments profile | ☐ |
| Bank account added and verified | payments.google.com | ☐ |
| Tax info complete (SA + W-8BEN) | payments.google.com | ☐ |
| `fuelbuddy_pro` created at R59 and **Active** | Monetize with Play → Products | ☐ |
| Product ID in `.env.production`, new build uploaded | repo + Internal testing | ☐ |
| Test purchase, restore and refund all work | phone + Order management | ☐ |
| AdMob payments, tax and bank set up | AdMob → Payments | ☐ |
| GDPR consent message published | AdMob → Privacy & messaging | ☐ |
| app-ads.txt live; website in Play listing matches | GitHub Pages + Store settings | ☐ |
| Your phone added as an AdMob test device | AdMob → Settings → Test devices | ☐ |
| After launch: AdMob linked to the Play listing | AdMob → App settings | ☐ |
| After launch: app-ads.txt shows **Found** | AdMob → Apps → app-ads.txt | ☐ |
| After about US$10: address PIN entered | AdMob → Payments | ☐ |
