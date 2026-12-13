import { Link } from "react-router-dom";
import { ArrowLeft, Home } from "lucide-react";
import SEO from "../components/common/SEO";

export default function NotFoundPage() {
  return (
    <>
      <SEO
        title="404 - Page Not Found | Sharvi Digital Solutions"
        description="The page you are looking for could not be found."
      />

      <section className="flex min-h-[70vh] items-center bg-[#F5F7FA] py-20">
        <div className="container-agency max-w-2xl text-center">
          <span className="font-display text-7xl font-extrabold text-[#FF5A24] sm:text-8xl">
            404
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-[#061B35] sm:text-4xl">
            Page Not Found
          </h1>
          <p className="mt-4 text-base text-slate-600">
            The page you requested may have moved or does not exist. Let's get you back on track.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/" className="btn-primary">
              <Home className="h-4 w-4" /> Back to Home
            </Link>
            <Link to="/services" className="btn-outline">
              <ArrowLeft className="h-4 w-4" /> Explore Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
