<p align="center">
  <img src="https://img.shields.io/badge/node-%3E%3D18-brightgreen?style=flat-square&logo=node.js" alt="Node.js">
  <img src="https://img.shields.io/badge/App%20Store%20Connect-API%20v1-blue?style=flat-square&logo=apple" alt="App Store Connect API">
  <img src="https://img.shields.io/badge/license-MIT-purple?style=flat-square" alt="License">
  <img src="https://img.shields.io/badge/PRs-welcome-ff69b4?style=flat-square" alt="PRs Welcome">
</p>

<h1 align="center">
  <br>
  <code>$</code> App Store Pricing Manager
  <br>
</h1>

<h4 align="center">
  A smart, elegant tool for managing App Store subscription prices across <b>180+ territories</b> with psychology-backed charm pricing.
</h4>

<p align="center">
  <a href="#-features">Features</a> &bull;
  <a href="#-quick-start">Quick Start</a> &bull;
  <a href="#-how-it-works">How It Works</a> &bull;
  <a href="#-charm-pricing">Charm Pricing</a> &bull;
  <a href="#-api">API</a>
</p>

---

## The Problem

Updating subscription prices across **180+ countries** in App Store Connect is tedious. Each territory has its own currency, exchange rate, and set of allowed price points. Doing it manually? Painful. Doing it smartly with locale-aware charm pricing? Nearly impossible.

**This tool fixes that.**

Enter a base USD price, preview optimized charm prices for every territory, and apply them all — in one click.

---

## ✨ Features

| | Feature | Description |
|---|---|---|
| **🔐** | **Secure Auth** | JWT-based App Store Connect authentication. Your private key never leaves your machine. |
| **🌍** | **180+ Territories** | Full coverage of every App Store territory with proper flags, currencies, and exchange rates. |
| **🧠** | **Smart Charm Pricing** | Psychology-backed algorithm that picks the best price ending for each currency (`.99` for USD, round numbers for JPY, etc.). |
| **👀** | **Preview Before Apply** | See exactly what every price will be before committing. Compare current vs. new prices side-by-side. |
| **⚡** | **Batch Updates** | Update all territories at once with built-in rate limiting to avoid API throttling. |
| **💰** | **Commission Calculator** | Toggle between 15% and 30% Apple commission to see your actual proceeds. |
| **🛡️** | **Preserve Existing Subscribers** | Option to keep current pricing for existing subscribers while updating for new ones. |
| **📈** | **Live Exchange Rates** | Fetches real-time rates with smart fallback to built-in rates for 150+ currencies. |

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** >= 18
- **App Store Connect API Key** ([How to generate one](https://developer.apple.com/documentation/appstoreconnectapi/creating_api_keys_for_app_store_connect_api))

### Install & Run

```bash
# Clone the repo
git clone https://github.com/yourusername/appstorepricing.git
cd appstorepricing

# Install dependencies
npm install

# Start the server
npm start
```

Open **http://localhost:3000** and you're in.

### Connect Your Account

You'll need three things from [App Store Connect](https://appstoreconnect.apple.com/) → Users and Access → Integrations:

| Credential | Where to Find |
|---|---|
| **Issuer ID** | Top of the Integrations page |
| **Key ID** | Listed next to your API key |
| **Private Key (.p8)** | Downloaded when you created the key |

> **Tip:** Drop your `AuthKey_XXXXXXXXXX.p8` file and the Key ID will be auto-extracted from the filename.

---

## 🧠 How It Works

```
┌─────────────┐     ┌──────────────┐     ┌───────────────────┐
│  Your        │     │  Pricing     │     │  App Store        │
│  Browser     │────▶│  Server      │────▶│  Connect API      │
│  (SPA)       │◀────│  (Node.js)   │◀────│  (Apple)          │
└─────────────┘     └──────────────┘     └───────────────────┘
                          │
                          ▼
                    ┌──────────────┐
                    │  Exchange    │
                    │  Rate API    │
                    └──────────────┘
```

**Workflow:**

1. **Connect** — Enter your App Store Connect credentials
2. **Browse** — View your apps and subscription groups
3. **Set Price** — Enter a base USD price
4. **Preview** — Review charm-optimized prices for all territories
5. **Apply** — Push updates to App Store Connect

---

## 💲 Charm Pricing

The heart of this tool is its **charm pricing engine** — it doesn't just convert currencies, it picks psychologically optimal price points:

| Currency | Strategy | Example |
|---|---|---|
| **USD, EUR, GBP** | `.99` endings | $9.99, €9.99, £9.99 |
| **SEK, NOK, DKK** | `.90` endings | 99.90 kr |
| **JPY, KRW** | Round to 10/100 | ¥980, ₩9,900 |
| **INR** | Round to 10 | ₹799 |
| **Others** | Smart defaults based on magnitude | Adapts per currency |

It also avoids **barrier prices** — you'll never see $200.99 when $199.99 hits harder.

---

## 🔌 API

The server proxies all requests to Apple's App Store Connect API with automatic JWT signing.

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/config` | Set credentials (Issuer ID, Key ID, Private Key) |
| `GET` | `/api/config/status` | Check connection status |
| `GET` | `/api/apple/*` | Proxy GET to App Store Connect |
| `POST` | `/api/apple/*` | Proxy POST to App Store Connect |
| `PATCH` | `/api/apple/*` | Proxy PATCH to App Store Connect |
| `DELETE` | `/api/apple/*` | Proxy DELETE to App Store Connect |

---

## 🛠️ Tech Stack

- **Backend:** Node.js with native `node:http` — zero framework overhead
- **Frontend:** Vanilla JS + Tailwind CSS — fast, no build step
- **Auth:** JWT via `jsonwebtoken`
- **Exchange Rates:** [Frankfurter API](https://www.frankfurter.app/) with 150+ currency fallback

---

## 🔒 Security

- Credentials are stored **in-memory only** — nothing is written to disk
- Your `.p8` private key **never leaves your local machine**
- JWT tokens are generated server-side with a 20-minute expiry
- Disconnect anytime to clear all stored credentials

---

## 📁 Project Structure

```
appstorepricing/
├── server.js          # HTTP server, JWT auth, API proxy
├── package.json       # Dependencies & scripts
└── public/
    ├── index.html     # Single-page app shell
    ├── app.js         # Application logic & charm pricing engine
    └── style.css      # Dark theme styling
```

---

## 📄 License

MIT — do whatever you want with it.

---

<p align="center">
  Built with care for indie devs who ship globally 🌏
</p>
