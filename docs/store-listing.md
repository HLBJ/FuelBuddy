# Google Play listing

Paste these into Play Console → **Grow → Store presence → Main store listing**. Limits
are in brackets. The screenshots (1080×1920) and feature graphic (1024×500) are in [`store/play/`](../store/play/). Rebuild them with `scripts/make-demo-backup.mjs` (demo data), screenshots of the app in `store/raw/`, then `scripts/make-store-graphics.ps1`.

## App name (30)

```
FuelBuddy: Fuel & Petrol Log
```

## Short description (80)

```
Track fuel, scan slips, get SA petrol price alerts and keep a travel logbook.
```

## Full description (4000)

```
⚠️ DISCLAIMER: FuelBuddy is an independent app and does not represent any government entity. It is not affiliated with, endorsed by or acting for the South African government, the DMPR, SANRAL or SARS. Official sources are listed at the end of this description.

FuelBuddy is the fuel log made for South African drivers. Record a fill-up in seconds, or just photograph the slip, and see exactly what your car uses and costs.

⛽ SCAN YOUR FUEL SLIP AND ODOMETER
Point your camera at the till slip and FuelBuddy fills in the litres, price, date and garage for you. Snap your dashboard and it reads the odometer too. Everything is read on your phone, even without signal.

📈 OFFICIAL PETROL AND DIESEL PRICES
FuelBuddy knows the official monthly prices for 93 and 95 petrol and 50ppm and 500ppm diesel, inland and coastal. The petrol price fills itself in, and when the new month's prices are announced you'll see what a full tank will cost, plus a reminder the evening before the change so you can fill up before an increase.

🛢️ KNOW WHEN TO FILL UP
See how much fuel is left, how far you can still drive and the day you'll need to fill up, worked out from your own driving.

📒 SARS TRAVEL LOGBOOK
Log business and private trips per tax year with your odometer readings. Use "log the return trip" to do two trips at once. At tax time, export a logbook with the details SARS asks for, as a PDF or spreadsheet (Pro).

💰 THE TRUE COST OF DRIVING
Add services, tyres, insurance, licence fees, tolls and parking, and see your all-in cost per kilometre and per month, and where the money goes (Pro).

🔔 NEVER MISS A LICENCE DISC RENEWAL
Reminders for your licence disc, services and tyres, by date or odometer. Licence disc reminders roll over to next year by themselves.

🗺️ PLAN A ROAD TRIP, WITH TOLL FEES
Plan a route, choose how many fuel stops you want and see the best stations on the way. Every toll plaza is shown with its official SANRAL price for your vehicle class, plus the total cost of fuel and tolls for the trip. Then navigate in Google Maps.

📊 CLEAR STATISTICS
Fuel consumption (L/100 km) measured the accurate way, from full tank to full tank. See how your consumption compares with your car's official figure, plus cost per km, monthly spending, your best and worst tanks, and how your vehicles compare.

🔄 SWITCH IN ONE TAP
Coming from Fuelio, Drivvo, Fuelly or a spreadsheet? Import your history and your statistics are ready straight away.

🔒 PRIVATE BY DESIGN
No account, no sign-up and no tracking. Your fuel data stays on your phone. Back it up to Google Drive or email whenever you like, and restore it on a new phone.

ALSO
• Unlimited vehicles: petrol, diesel, hybrid or LPG
• Pick your make and model and FuelBuddy fills in the tank size
• Home-screen widget and shortcuts for quick fill-ups
• Trip cost calculator
• Export everything to CSV
• Light and dark mode
• Rands, kilometres and litres throughout

FUELBUDDY PRO
One payment, no subscription. Pro removes the ads and adds advanced statistics, the true cost of driving and SARS logbook export. Try every Pro feature free for 7 days first.

SOURCES OF GOVERNMENT INFORMATION
FuelBuddy copies publicly available information from these official sources. Always check the source before relying on it.
• Fuel prices: Department of Mineral and Petroleum Resources (DMPR), https://www.dmpr.gov.za/Branches/Petroleum-Resources/Fuel-Prices (inland = Gauteng, coastal = zone 1A; prices in your town may differ by a few cents)
• Toll fees: SANRAL, https://www.nra.co.za/publications/sanral-announces-toll-tariff-adjustment-effective-1-march-2026
• Travel logbook requirements: SARS, https://www.sars.gov.za/types-of-tax/personal-income-tax/travel-e-log-book/
Keep your logbook and tax records according to SARS's own requirements.

FuelBuddy is not a government app and does not represent any government entity.
```

## Category and tags

- **Category:** Auto & Vehicles
- **Tags (choose up to 5 in Play Console):** Fuel tracking, Car maintenance, Mileage tracking,
  Expense tracking, Trip planner (choose the closest available options)

## Contact details

- Email: your support address (required)
- Privacy policy: a public URL with the in-app privacy text (required, because the app shows
  ads and uses location)

## Notes on Play policy

- **Government information (Misleading Claims policy):** the app shows DMPR fuel prices, SANRAL
  toll fees and SARS logbook rules. The full description must keep the disclaimer at the top and
  the "SOURCES OF GOVERNMENT INFORMATION" list with working official URLs. The same sources are in
  `src/config/sources.js` (Settings → Sources & disclaimer); update both together. Play rejected an
  earlier version without them.
- No "best", "#1" or price claims in the title or short description; Play rejects them.
- Screenshots must show the real app. Ours are taken from the app with demo data.
- If you change Pro's features, update the "FUELBUDDY PRO" paragraph and the Pro screenshot.
