import Image from "next/image";
import Link from "next/link";
import notFound from "../public/images/notFound.png";

export const metadata = {
  title: "Page Not Found - 404 Error",
  description: "The page you are looking for could not be found. Let's get you back on track.",
};

export default function NotFound() {
  return (
    <main className="flex items-center justify-center min-h-[80vh] bg-white px-4 sm:px-6 lg:px-8" role="main">
      <div className="w-full max-w-4xl mx-auto">
        <div className="flex flex-col items-center justify-center text-center space-y-6 sm:space-y-8">
          
          {/* 404 Image Section */}
          <div className="relative">
            <Image
              src={notFound}
              alt="Illustration of a lost person looking for a page"
              priority
              className="w-full max-w-[200px] sm:max-w-[280px] md:max-w-[350px] lg:max-w-[400px] h-auto object-contain"
              width={250}
              height={200}
            />
          </div>

          {/* Error Message Section */}
          <div className="space-y-3 sm:space-y-4 max-w-2xl">
            <p className="text-sm max-w-xl sm:text-base md:text-lg text-gray-600 leading-relaxed px-4 sm:px-0">
              Oops! The page you're looking for doesn't exist or has been moved. 
              Let's get you back on track.
            </p>
          </div>

          {/* Action Buttons Section */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto px-4 sm:px-0">
            <Link
              href="/"
              className="
                w-full sm:w-auto
                flex items-center justify-center
                px-5 sm:px-6 py-2.5 sm:py-3
                bg-[#0481ff] hover:bg-blue-700
                text-white
                rounded-lg
                font-medium
                text-sm sm:text-base
                transition-all duration-300
                shadow-md hover:shadow-lg
                focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                transform hover:scale-105 active:scale-95
                order-2 sm:order-1
                min-h-[44px]
              "
              aria-label="Go to homepage"
              role="button"
            >
              <svg 
                className="w-4 h-4 mr-2" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" 
                />
              </svg>
              Go to Home
            </Link>

            <Link
              href="/post"
              className="
                w-full sm:w-auto
                flex items-center justify-center
                px-5 sm:px-6 py-2.5 sm:py-3
                bg-white hover:bg-gray-50
                text-[#0481ff] border-2 border-[#0481ff]
                rounded-lg
                font-medium
                text-sm sm:text-base
                transition-all duration-300
                shadow-sm hover:shadow-md
                focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                transform hover:scale-105 active:scale-95
                order-1 sm:order-2
                min-h-[44px]
              "
              aria-label="Post a new listing"
              role="button"
            >
              <svg 
                className="w-4 h-4 mr-2" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M12 4v16m8-8H4" 
                />
              </svg>
              Post a Listing
            </Link>
          </div>

          </div>
      </div>
    </main>
  );
}