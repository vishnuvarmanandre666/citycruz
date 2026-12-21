# CityCruz

Car rental web app for Hyderabad (Next.js, Tailwind CSS).

## Run

Needs Node.js 20.9 or newer.

    npm install
    npm run dev      # http://localhost:3000

## Before going live

1. Put the real WhatsApp number in .env.local (NEXT_PUBLIC_WHATSAPP_NUMBER=91XXXXXXXXXX), then rebuild.
2. Replace the sample cars and prices in lib/cars.ts.
3. Check the pincode names and service coverage in lib/areas.ts.
