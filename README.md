# EcoTrack — Carbon Footprint Calculator & Dashboard

Responsive, interactive website built using HTML, CSS and vanilla JavaScript.

## Features
- User inputs for electricity, car/taxi, motorbike, public transport, LPG, diet and shopping
- Calculated monthly, annual and daily CO₂e outputs
- Custom monthly reduction goal
- Canvas doughnut chart, ranked horizontal bar chart and monthly/annual projection chart
- Activity-specific suggestions based on the highest estimated category
- Live dashboard refresh, reset button, responsive desktop/mobile layout
- Runs entirely in the browser; no API, server, build tool or data upload required

## Run
Open `index.html` in your browser.

## Publish with GitHub Pages
1. Create a repository and upload `index.html`, `style.css`, `script.js`, and `README.md` to the root.
2. Open **Settings → Pages**.
3. Select **Deploy from a branch**, choose `main` and `/ (root)`, then Save.
4. Your public site will be available at `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`.

## Calculation notes
The calculator uses approximate illustrative factors: electricity 0.716 kg CO₂e/kWh, car/taxi 0.192 kg/km, motorbike 0.072 kg/km, bus/train 0.045 kg/km, LPG 3.0 kg/kg. Food and shopping are broad monthly estimates. These are for a student/educational project and not a verified carbon audit. For formal research, replace them with documented factors for your region and cite the source.
