export default function NotFound() {
  return (
    <div className="bg-white text-black font-sans min-h-screen">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
          <h1 className="text-9xl font-bold text-[#16A34A]">404</h1>
          <h2 className="text-3xl font-bold mt-4 mb-4">Page Not Found</h2>
          <p className="text-gray-500 mb-8">Sorry, the page you are looking for does not exist or has been moved.</p>
          <a 
            href="/" 
            className="bg-[#16A34A] hover:bg-[#15803d] text-white px-8 py-3 rounded text-sm font-medium transition"
          >
            Go Back Home
          </a>
        </div>
      </main>
    </div>
  );
}
