import OAWrapper from './components/OAWrapper';
import Image from 'next/image';

export default function Home() {
  // Server-side environment variable check
  const apiKeyStatus = {
    isConfigured: Boolean(process.env.OPENAGE_API_KEY && process.env.OPENAGE_API_KEY !== 'your_api_key_here'),
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4">
            <Image
              src="/logo.png"
              alt="OpenAge Logo"
              width={200}
              height={48}
              className="h-12 w-auto"
              priority
            />
            <h1 className="text-2xl font-bold text-gray-900">Explorer</h1>
          </div>
          <p className="text-gray-600 mt-2">
            Interactive learning tool for OpenAge Age Verification.
            <a 
              href="https://docs.ageapi.org" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 ml-1 underline"
            >
              View Documentation →
            </a>
          </p>
        </div>

        {/* Main Tool */}
        <OAWrapper apiKeyStatus={apiKeyStatus} />
      </div>
    </div>
  );
}
