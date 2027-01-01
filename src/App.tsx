import { Suspense, lazy, useEffect, useMemo, useState, type ReactNode } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { OrderContext, loadOrder, saveOrder, clearOrder, useOrder, type Order } from "./lib/order";
import { Layout } from "./components/Layout";
import { MotionField } from "./components/MotionCraft";
import { ExperienceBoundary } from "./components/webinar/ExperienceBoundary";

/* Split out of the main bundle: each is needed by one or two routes, and every
   byte in the main chunk is paid for on every page of the site. */
/**
 * The JCCI × GrowthCred registration funnel: the page, and the two outcomes.
 * Lazy like the rest — none of it belongs in the bundle that every other page
 * on the site pays for.
 */
const JcciWebinar = lazy(() => import("./pages/JcciWebinar"));
const WebinarThanks = lazy(() => import("./pages/WebinarThanks"));
const WebinarVip = lazy(() => import("./pages/WebinarVip"));
import { Metadata } from "./seo/Metadata";
/** Search pages and the 404: their copy is too big for the main bundle. */
const SearchRoute = lazy(() => import("./pages/SearchRoute"));

/* The workshop's crash fallback. Lazy: the outer <Suspense> around <Routes>
   catches it if it is ever needed. */
const WorkshopPage = lazy(() => import("./pages/Workshop"));
import HomeFallback from "./pages/HomeFallback";
const Home = lazy(() => import("./pages/Home"));
/** Corporate AI training. Bare like /, with its own header ask: the proposal. */
const CorporatePage = lazy(() => import("./pages/Corporate"));
/** The long-form private AI sales page: the Command Core, explained. */
const PrivateAiPage = lazy(() => import("./pages/PrivateAi"));
/** What we do for event companies, told through Fumba's J. Cole weekend. */
const EventsPage = lazy(() => import("./pages/Events"));
/** Merch storefront: /shop and /shop/:slug. */
const ShopPage = lazy(() => import("./pages/Shop"));
const ShopProductPage = lazy(() => import("./pages/ShopProduct"));
const CheckoutPage = lazy(() => import("./pages/Checkout"));
const UpsellPage = lazy(() => import("./pages/Upsell"));
const DownsellPage = lazy(() => import("./pages/Downsell"));
const BuildPage = lazy(() => import("./pages/Build"));
const ThankYouPage = lazy(() => import("./pages/ThankYou"));
const CallPage = lazy(() => import("./pages/Call"));

const ContactPage = lazy(() => import("./pages/Contact"));
/** Buyer FAQ hub: plain answers to real owner questions. */
const FaqPage = lazy(() => import("./pages/FaqPage"));
/** The AI Implementation Guide, and the site-wide card that offers it. */
const GuidePage = lazy(() => import("./pages/Guide"));
const GuideOffer = lazy(() => import("./components/GuideOffer").then((m) => ({ default: m.GuideOffer })));
/** How every page scrolls: the glide, the chapters and the rail. */
const ScrollJourney = lazy(() => import("./components/ScrollJourney").then((m) => ({ default: m.ScrollJourney })));
const BrainPage = lazy(() => import("./pages/Brain"));

/**
 * The webinar experience carries GSAP, Lenis, motion and a WebGL background.
 * None of that should slow down the money page, so it is split into its own
 * chunk and only fetched when someone actually opens /webinar.
 */


/**
 * The money page as an experience, running alongside the original rather than
 * replacing it. `/` keeps serving the page that takes payment until these have
 * been compared on real traffic.
 */
const WorkshopExperience = lazy(() => import("./pages/WorkshopExperience"));
/** The lead magnet funnel. Small page, lazy for the same reason as the rest. */
const PlaybookPage = lazy(() => import("./pages/Playbook"));
/** The JCCI members' toolkit: an opt-in gate, then the whole kit, guided. */
const ToolkitPage = lazy(() => import("./pages/Toolkit"));
/**
 * The legal pages are long, rarely opened, and were sitting in the main bundle
 * where the money page paid for them on every first load. Split out: they now
 * cost `/` nothing and fetch in a few hundred milliseconds when someone clicks
 * a footer link.
 */
const Terms = lazy(() => import("./pages/legal/Terms"));
const Privacy = lazy(() => import("./pages/legal/Privacy"));
const Refunds = lazy(() => import("./pages/legal/Refunds"));

/**
 * Scrolls to top on every route change, so funnel steps start at the headline.
 * A link to a section (/#offer, from the header on any other page) lands on
 * that section instead, once the lazy page holding it has arrived.
 */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) {
      let tries = 0;
      const look = window.setInterval(() => {
        const target = document.getElementById(id);
        if (target) target.scrollIntoView({ behavior: "instant" });
        if (target || ++tries > 40) window.clearInterval(look);
      }, 50);
      return () => window.clearInterval(look);
    }
    /* "instant", or the site's smooth scrolling would glide you up a page you
       have never seen. */
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

/**
 * Funnel gate. /upsell, /downsell and /thank-you are mid-funnel pages: landing
 * on them without an order means the flow was never started, so we send the
 * visitor to checkout rather than showing a broken or exploitable page.
 *
 * The in-memory order is the primary source, and sessionStorage only the
 * fallback. Reading storage first would eject a paying customer mid-funnel
 * wherever writes are refused or wiped between navigations (private browsing,
 * "block all cookies", an ITP purge): saveOrder swallows those failures by
 * design, so the context would hold a live order while storage held nothing.
 */
function RequireOrder({ children }: { children: ReactNode }) {
  const { order } = useOrder();
  if (!order && !loadOrder()) return <Navigate to="/checkout" replace />;
  return <>{children}</>;
}

/** Holds the page while a legal chunk arrives. Short, so it is never seen for long. */
function LegalLoading() {
  return (
    <div className="grid min-h-[60vh] place-items-center">
      <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-muted md:text-[11px]">
        Loading&hellip;
      </p>
    </div>
  );
}

/** Holds the fold while the experience chunk arrives. Brand, not a spinner. */
function WebinarLoading() {
  return (
    <div className="grid min-h-[70vh] place-items-center bg-midnight">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cream/50">
        Loading the class&hellip;
      </p>
    </div>
  );
}

export default function App() {
  const [order, setOrderState] = useState<Order | null>(() => loadOrder());

  const value = useMemo(
    () => ({
      order,
      setOrder: (next: Order | null) => {
        setOrderState(next);
        if (next) saveOrder(next);
        else clearOrder();
      },
    }),
    [order],
  );

  return (
    <OrderContext.Provider value={value}>
      <>
        <Metadata />
        <MotionField />
        <ScrollToTop />
        <Suspense fallback={<LegalLoading />}><Routes>
          {/* Funnel */}
          {/* The old alias for the live class. Both hosts 301 this to /webinar
              (public/.htaccess and public/_redirects), so in production nobody
              renders it. It stays mapped to the same page for client-side
              navigation and for dev, where no redirect runs. */}
          <Route
            path="/class"
            element={
              <Layout bare>
                <Suspense fallback={<WebinarLoading />}>
                  <JcciWebinar />
                </Suspense>
              </Layout>
            }
          />
          {/* The parallel funnel. A lead magnet opt-in whose thank-you state
              hands the pack over on the spot and offers a one-tap seat at the
              live class. Deliberately not in the nav: this is an ad
              destination, same as /webinar. */}
          <Route
            path="/playbook"
            element={
              <Layout tone="light">
                <Suspense fallback={<WebinarLoading />}>
                  <PlaybookPage />
                </Suspense>
              </Layout>
            }
          />
          {/* Live class registration. Deliberately not in the nav: this is the
              page the ads, WhatsApp broadcasts and emails point at.
              /webinar is the scroll experience; /webinar-plain is the same
              argument as a plain document, kept for slow connections and for
              A/B testing the two against each other. */}
          {/* The JCCI registration page. Bare: it brings its own top bar and
              its own footer, and the site nav on a registration page is only a
              way out of it. The two thank-you pages are real routes, so a
              reminder email or a WhatsApp message can link straight to them. */}
          <Route
            path="/webinar"
            element={
              <Layout bare>
                <Suspense fallback={<WebinarLoading />}>
                  <JcciWebinar />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/webinar/thanks"
            element={
              <Layout bare>
                <Suspense fallback={<WebinarLoading />}>
                  <WebinarThanks />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/webinar/vip"
            element={
              <Layout bare>
                <Suspense fallback={<WebinarLoading />}>
                  <WebinarVip />
                </Suspense>
              </Layout>
            }
          />
          {/* The JCCI webinar's resource vault. Bare: its own top bar and
              footer, because the only job here is using the kit. /jcci and
              /intensive (the link printed inside the PDFs) are aliases. */}
          <Route
            path="/toolkit"
            element={
              <Layout bare>
                <Suspense fallback={<WebinarLoading />}>
                  <ToolkitPage />
                </Suspense>
              </Layout>
            }
          />
          <Route path="/jcci" element={<Navigate to="/toolkit" replace />} />
          <Route path="/intensive" element={<Navigate to="/call" replace />} />
          <Route path="/ai-work-audit" element={<Navigate to="/call" replace />} />
          <Route
            path="/ai-implementation-guide"
            element={
              <Layout tone="light">
                <GuidePage />
              </Layout>
            }
          />
          <Route path="/webinar-plain" element={<Navigate to="/webinar" replace />} />
          {/* THE LANDING PAGE — repositioned.
              / now sells the high-ticket strategy call (src/pages/Home.tsx).
              HomeFallback is its crash fallback: if Home ever throws, the
              visitor still lands on a complete page that reaches the same call.
              The R990 workshop funnel is not deleted — it moves to /workshop
              below, unchanged, so every old link and the whole checkout flow
              keep working. */}
          <Route
            path="/"
            element={
              /* Bare: the homepage brings its own header and footer, whose only
                 ask is the application. */
              <Layout bare>
                <ExperienceBoundary fallback={<HomeFallback />}>
                  <Suspense fallback={<WebinarLoading />}>
                    <Home />
                  </Suspense>
                </ExperienceBoundary>
              </Layout>
            }
          />
          {/* The workshop, moved off the homepage. Same experience, same crash
              fallback to the plain page, same checkout. Old /workshop links now
              land on the workshop again rather than being redirected to /. */}
          <Route
            path="/workshop"
            element={
              <Layout>
                <ExperienceBoundary fallback={<WorkshopPage />}>
                  <Suspense fallback={<WebinarLoading />}>
                    <WorkshopExperience />
                  </Suspense>
                </ExperienceBoundary>
              </Layout>
            }
          />
          <Route
            path="/corporate-ai-training"
            element={
              <Layout bare>
                <Suspense fallback={<LegalLoading />}>
                  <CorporatePage />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/private-ai"
            element={
              <Layout bare>
                <Suspense fallback={<LegalLoading />}>
                  <PrivateAiPage />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/ai-for-events"
            element={
              <Layout bare>
                <Suspense fallback={<LegalLoading />}>
                  <EventsPage />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/shop"
            element={
              <Layout bare>
                <Suspense fallback={<LegalLoading />}>
                  <ShopPage />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/shop/:slug"
            element={
              <Layout bare>
                <Suspense fallback={<LegalLoading />}>
                  <ShopProductPage />
                </Suspense>
              </Layout>
            }
          />
          <Route path="/checkout" element={<Layout bare><CheckoutPage /></Layout>} />
          <Route
            path="/upsell"
            element={<RequireOrder><Layout bare><UpsellPage /></Layout></RequireOrder>}
          />
          <Route
            path="/downsell"
            element={<RequireOrder><Layout bare><DownsellPage /></Layout></RequireOrder>}
          />
          <Route
            path="/build"
            element={<RequireOrder><Layout bare><BuildPage /></Layout></RequireOrder>}
          />
          <Route
            path="/thank-you"
            element={<RequireOrder><Layout><ThankYouPage /></Layout></RequireOrder>}
          />

          {/* Backend offer */}
          <Route path="/call" element={<Layout tone="light"><CallPage /></Layout>} />
          <Route path="/agency" element={<Navigate to="/ai-automation-south-africa" replace />} />
          <Route path="/tools/content-compass" element={<Navigate to="/resources" replace />} />

          {/* Front door for anything that is not a funnel step. Deliberately
              out of the header nav: the header sells, the footer serves. */}
          <Route path="/contact" element={<Layout tone="light"><ContactPage /></Layout>} />
          <Route path="/faq" element={<Layout tone="light"><Suspense fallback={<LegalLoading />}><FaqPage /></Suspense></Layout>} />

          {/* The Business Brain builder, integrated into the main site bento layout. */}
          <Route
            path="/brain"
            element={
              <Layout tone="light">
                <BrainPage />
              </Layout>
            }
          />

          {/* Legal */}
          <Route
            path="/terms"
            element={<Layout tone="light"><Suspense fallback={<LegalLoading />}><Terms /></Suspense></Layout>}
          />
          <Route
            path="/privacy"
            element={<Layout tone="light"><Suspense fallback={<LegalLoading />}><Privacy /></Suspense></Layout>}
          />
          <Route
            path="/refunds"
            element={<Layout tone="light"><Suspense fallback={<LegalLoading />}><Refunds /></Suspense></Layout>}
          />

          <Route path="*" element={<Layout tone="light"><SearchRoute /></Layout>} />
        </Routes></Suspense>
        <Suspense fallback={null}>
          <GuideOffer />
        </Suspense>
        <Suspense fallback={null}>
          <ScrollJourney />
        </Suspense>
      </>
    </OrderContext.Provider>
  );
}
