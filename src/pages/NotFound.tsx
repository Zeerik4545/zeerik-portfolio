import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

/**
 * 404 — same design language as the site: display type, mono metadata, flat
 * controls. The previous version had two 24rem blurred orbs drifting behind
 * gradient-clipped "404" text, none of which the rest of the page uses any more.
 */
const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen flex items-center px-5 md:px-8">
      <div className="w-full max-w-[1320px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-4 mb-8">
            <span className="eyebrow text-primary shrink-0">Error</span>
            <span className="rule flex-1" aria-hidden="true" />
            <span className="eyebrow text-muted-foreground shrink-0">HTTP 404</span>
          </div>

          <h1 className="display text-[clamp(4rem,18vw,12rem)] text-foreground">404</h1>

          <p className="mt-8 text-xl md:text-2xl font-medium text-foreground">
            This route doesn't exist.
          </p>
          <p className="mt-3 text-base text-muted-foreground">
            Nothing is deployed at{" "}
            <span className="font-mono text-sm text-primary break-all">
              {location.pathname}
            </span>
            . The portfolio itself is one page — the link below has all of it.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link to="/" className="btn-signal group">
              Back to the portfolio
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <button onClick={() => window.history.back()} className="btn-outline group">
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
              Go back
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;
