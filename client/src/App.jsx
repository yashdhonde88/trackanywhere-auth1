import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { FOOTER_HTML, HOME_SECTIONS_HTML, NAV_HTML } from "./webpageMarkup";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import PricingPage from "./pages/PricingPage";
import TrackingAppPage from "./pages/TrackingAppPage";
import ResourcesPage from "./pages/ResourcesPage";
import FleetManagementPage from "./pages/FleetManagementPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import SeoLandingPage from "./pages/SeoLandingPage";
import SeoHead from "./components/SeoHead";

function HomePage() {
  return <div dangerouslySetInnerHTML={{ __html: HOME_SECTIONS_HTML }} />;
}

export default function App() {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, search, hash]);

  useEffect(() => {
    document.body.className = "antialiased selection:bg-brand-500 selection:text-white";

    const html = document.documentElement;
    const themeToggle = document.getElementById("themeToggle");
    const sunIcon = document.getElementById("sun-icon");
    const moonIcon = document.getElementById("moon-icon");

    let isDark = html.classList.contains("dark");

    const updateIcons = () => {
      if (!sunIcon || !moonIcon) return;
      if (isDark) {
        sunIcon.classList.remove("hidden");
        moonIcon.classList.add("hidden");
      } else {
        moonIcon.classList.add("hidden");
        sunIcon.classList.remove("hidden");
      }
    };

    updateIcons();

    const onThemeClick = () => {
      isDark = !isDark;
      if (isDark) {
        html.classList.add("dark");
      } else {
        html.classList.remove("dark");
      }
      updateIcons();
    };

    if (themeToggle) {
      themeToggle.addEventListener("click", onThemeClick);
    }

    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const mobileMenuPanel = document.getElementById("mobileMenuPanel");
    const onMobileToggle = () => {
      if (mobileMenuPanel) mobileMenuPanel.classList.toggle("hidden");
    };

    if (mobileMenuBtn && mobileMenuPanel) {
      mobileMenuBtn.addEventListener("click", onMobileToggle);
    }

    const onDocumentClick = (e) => {
      const anchor = e.target.closest("a[data-route], a[data-hash]");
      if (!anchor) return;
      e.preventDefault();

      if (mobileMenuPanel) {
        mobileMenuPanel.classList.add("hidden");
      }

      const route = anchor.getAttribute("data-route");
      const targetHash = anchor.getAttribute("data-hash");

      if (route) {
        navigate(route);
        return;
      }

      if (targetHash) {
        navigate(`/${targetHash}`);
      }
    };

    document.addEventListener("click", onDocumentClick);

    let animFrameId = null;
    let onResize = null;
    let onMouseMove = null;
    const container = document.getElementById("canvas-container");

    if (container && window.innerWidth > 768) {
      container.innerHTML = "";
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      let width = 0;
      let height = 0;
      let particles = [];
      const pointer = { x: -1000, y: -1000 };

      container.appendChild(canvas);

      onResize = () => {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
        particles = [];
        const count = Math.floor((width * height) / 20000);
        for (let i = 0; i < count; i++) {
          particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            size: Math.random() * 2 + 1
          });
        }
      };

      onMouseMove = (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
      };

      const draw = () => {
        ctx.clearRect(0, 0, width, height);
        const colorStr = "59, 130, 246";

        particles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          ctx.fillStyle = `rgba(${colorStr}, 0.5)`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();

          particles.forEach((p2) => {
            const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
            if (dist < 100) {
              ctx.strokeStyle = `rgba(${colorStr}, ${0.2 * (1 - dist / 100)})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          });

          const pointerDist = Math.hypot(pointer.x - p.x, pointer.y - p.y);
          if (pointerDist < 150) {
            ctx.strokeStyle = `rgba(${colorStr}, 0.5)`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        });

        animFrameId = requestAnimationFrame(draw);
      };

      window.addEventListener("resize", onResize);
      window.addEventListener("mousemove", onMouseMove);
      onResize();
      draw();
    }

    return () => {
      if (themeToggle) themeToggle.removeEventListener("click", onThemeClick);
      if (mobileMenuBtn) mobileMenuBtn.removeEventListener("click", onMobileToggle);
      document.removeEventListener("click", onDocumentClick);
      if (onResize) window.removeEventListener("resize", onResize);
      if (onMouseMove) window.removeEventListener("mousemove", onMouseMove);
      if (animFrameId) cancelAnimationFrame(animFrameId);
    };
  }, [navigate]);

  return (
    <>
      <SeoHead />
      <div id="canvas-container" className="canvas-bg" />
      <div dangerouslySetInnerHTML={{ __html: NAV_HTML }} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/tracking-app" element={<TrackingAppPage />} />
        <Route path="/fleet-management" element={<FleetManagementPage />} />
        <Route path="/resources" element={<ResourcesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/about-us" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/contact-us" element={<ContactPage />} />
        <Route path="/car-gps-tracker" element={<SeoLandingPage pageKey="/car-gps-tracker" />} />
        <Route path="/bike-gps-tracker" element={<SeoLandingPage pageKey="/bike-gps-tracker" />} />
        <Route path="/fleet-tracking" element={<SeoLandingPage pageKey="/fleet-tracking" />} />
        <Route path="/gps-tracker-price" element={<SeoLandingPage pageKey="/gps-tracker-price" />} />
        <Route path="/vehicle-tracking" element={<SeoLandingPage pageKey="/vehicle-tracking" />} />
        <Route path="/gps-dashcam" element={<SeoLandingPage pageKey="/gps-dashcam" />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:id" element={<ProductDetailPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <div dangerouslySetInnerHTML={{ __html: FOOTER_HTML }} />
    </>
  );
}
