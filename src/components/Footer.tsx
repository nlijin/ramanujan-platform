import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-800 text-white py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-amber-300 to-amber-100 bg-clip-text text-transparent mb-2">
              Ramanujan Platform
            </h3>
            <p className="text-indigo-200">
              Celebrating the life and mathematics of Srinivasa Ramanujan
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-amber-300">
              Explore
            </h4>
            <ul className="space-y-2 text-indigo-200">
              <li>
                <Link
                  href="/"
                  className="hover:text-amber-300 transition-colors duration-300"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/biography"
                  className="hover:text-amber-300 transition-colors duration-300"
                >
                  Biography
                </Link>
              </li>
              <li>
                <Link
                  href="/timeline"
                  className="hover:text-amber-300 transition-colors duration-300"
                >
                  Timeline
                </Link>
              </li>
              <li>
                <Link
                  href="/mathematics"
                  className="hover:text-amber-300 transition-colors duration-300"
                >
                  Mathematics
                </Link>
              </li>
            </ul>
          </div>

          {/* Quote Section */}
          <div className="flex flex-col justify-between">
            <div>
              <p className="italic text-indigo-100 mb-2">
                &quot;An equation means nothing to me unless it expresses a
                thought of God.&quot;
              </p>
              <p className="text-sm text-amber-300 font-semibold">
                — Srinivasa Ramanujan
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-indigo-700 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <p className="text-indigo-200 text-sm mb-4 sm:mb-0">
              © {currentYear} Ramanujan Platform. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a
                href="#"
                className="text-indigo-200 hover:text-amber-300 transition-colors duration-300"
              >
                Terms
              </a>
              <a
                href="#"
                className="text-indigo-200 hover:text-amber-300 transition-colors duration-300"
              >
                Privacy
              </a>
              <a
                href="#"
                className="text-indigo-200 hover:text-amber-300 transition-colors duration-300"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
