# OpenAge Explorer

An interactive learning tool for OpenAge Age Verification, built with Next.js. This tool demonstrates the OpenAge age verification flow and includes a webhook receiver for testing and development.

![OpenAge Explorer Screenshot](./screenshot.png)

## 🚀 Quick Start

### Prerequisites

Make sure you have ngrok installed on your system:
- **macOS**: `brew install ngrok`
- **Windows**: Download from [ngrok.com](https://ngrok.com/download)
- **Linux**: Download from [ngrok.com](https://ngrok.com/download)

### Installation

First, install the dependencies:

```bash
npm install
```

## Environment Setup

### OpenAge Configuration

To use Age Verification, set up your API configuration using the provided template:

1. Create your local environment file from the template:
   ```bash
   cp .env.example .env.local
   ```
2. Edit `.env.local` and set your values:

```bash
# Age Verification API Configuration
OPENAGE_API_KEY=your_actual_api_key_here
NEXT_PUBLIC_OPENAGE_API_HOSTNAME=prod.ageapi.org
```

Replace `your_actual_api_key_here` with your real API key. The `NEXT_PUBLIC_OPENAGE_API_URL` can be changed if you need to use a different environment (e.g., production). Use the full base URL including the scheme (e.g., `https://`).

## Running the Application

```bash
npm run dev
```

This command automatically starts both the Next.js development server and ngrok tunnel:
- Server runs on `http://localhost:3100`
- Ngrok tunnel creates external HTTPS URL
- Webhook URL: `https://[random].ngrok-free.app/api/webhook`

**Note**: The ngrok URL will change each time you restart the development server unless you have an ngrok account and auth token.

## 🌐 Webhook Receiver

The application includes a webhook receiver that can be accessed both locally and externally via ngrok tunnels.

### Webhook URLs

The application automatically detects and displays the external URL when ngrok is running:

- **🌐 External URL**: `https://[random].ngrok-free.app/api/webhook` (when ngrok is active)
- **🏠 Local URL**: `http://localhost:3100/api/webhook` (fallback when ngrok is not running)

### Configuring Webhooks in Compliance Studio

To receive webhook events from OpenAge, configure the ngrok webhook URL in the Compliance Studio:

1. Start the development server with `npm run dev`
2. Copy the ngrok webhook URL displayed in the application (e.g., `https://[random].ngrok-free.app/api/webhook`)
3. Navigate to Compliance Studio → Your Product → Developer Settings
4. Paste the ngrok webhook URL in the webhook configuration field
5. Enable Verification.Result event type
6. Save the configuration

**Important**: The ngrok URL will change each time you restart the development server unless you have an ngrok account with an auth token configured. For a stable URL, consider using ngrok's static domain feature or an ngrok account with a reserved domain.


## 📊 Real-time Monitoring

- **Event Window**: All webhook events appear in real-time in the main interface
- **Server-Sent Events**: Automatic updates when webhooks are received
- **Event Details**: Full request information including headers, body, method, and timestamp
- **Copy Functionality**: Click the copy button to copy webhook data to clipboard

## Available Demos

- **Age Verification**: A demonstration of age verification using OpenAge's API with an iframe for user interaction

## 🔧 Features

### Age Verification
- Modern React with Next.js 15
- TypeScript support
- Tailwind CSS for styling
- Responsive design
- API integration with Bearer token authentication

### Webhook Receiver
- ✅ **Real-time webhook display** in the event window
- ✅ **Automatic ngrok detection** and URL display
- ✅ **Copy-to-clipboard** for external URLs
- ✅ **All HTTP methods** supported
- ✅ **Complete request capture** (headers, body, method, URL)
- ✅ **Server-Sent Events** for real-time updates
- ✅ **Visual status indicators** for ngrok tunnel status
- ✅ **Automatic refresh** of ngrok tunnel information

## 🛠️ Development


### Environment Variables
- `OPENAGE_API_KEY` - API key (required for age verification)
- `NEXT_PUBLIC_OPENAGE_API_HOSTNAME` - API hostname (defaults to prod.ageapi.org). HTTPS is always used

### Scripts
- `npm run dev` - Start development server with ngrok tunnel (automatically runs both Next.js and ngrok)
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📝 Notes

- Ngrok creates HTTPS tunnels by default for security
- The application automatically detects both HTTP and HTTPS tunnels
- Webhook events are stored in memory (last 100 events)
- SSE connections include heartbeat to keep connections alive
- Ngrok tunnel information refreshes every 10 seconds
- The event window only shows meaningful events (API traffic, webhook payloads, JS events)

## Documentation

- [OpenAge Documentation](https://docs.ageapi.org)
- [Next.js Documentation](https://nextjs.org/docs)
- [Ngrok Documentation](https://ngrok.com/docs)