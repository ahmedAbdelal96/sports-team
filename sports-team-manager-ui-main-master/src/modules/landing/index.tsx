"use client";

import { useTranslation } from "@/app/i18n/client";
import { Button } from "@/components/ui/button";
import { routes } from "@/config/routes";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Calendar,
  ChevronRight,
  Menu,
  MessageSquare,
  ShieldCheck,
  Trophy,
  Users,
  X,
  Zap,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function Landing({ lang }: { lang: string }) {
  const { t } = useTranslation(lang, "common");

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const sectionsRef = useRef<{ [key: string]: HTMLElement | null }>({});

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;

      Object.entries(sectionsRef.current).forEach(([key, section]) => {
        if (!section) return;

        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
          setActiveSection(key);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const scrollToSection = (sectionId: string) => {
    setIsMenuOpen(false);
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-background to-background/90 overflow-hidden">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full backdrop-blur-lg bg-background/80 border-b border-primary/10">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative h-10 w-10 overflow-hidden mx-10">
              <Image
                src="/logo.png"
                alt="STM"
                width={200}
                height={200}
                className="object-contain"
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8">
            {["features", "dashboard", "updates"].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`text-sm font-medium relative ${
                  activeSection === item
                    ? "text-primary"
                    : "text-foreground/80 hover:text-primary"
                }`}
              >
                {t(`landing-${item}`)}
                {activeSection === item && (
                  <motion.div
                    layoutId="activeSection"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  />
                )}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4 mx-10">
            <Link href={routes.auth.login} className=" sm:block">
              <Button>{t("landing-log-in")}</Button>
            </Link>
            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="md:hidden rounded-full p-2 hover:bg-muted"
              aria-label={t("landing-toggle-menu")}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          className="fixed inset-0 z-40 bg-background pt-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.2 }}
        >
          <div className="container flex flex-col gap-6 py-8">
            {["features", "dashboard", "updates"].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="flex items-center justify-between py-3 border-b border-muted"
              >
                <span className="text-lg font-medium">
                  {t(`landing-${item}`)}
                </span>
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              </button>
            ))}
            <div className="flex flex-col gap-3 mt-4">
              <Link href="/login">
                <Button variant="outline" className="w-full">
                  {t("landing-log-in")}
                </Button>
              </Link>
              <Link href="/signup">
                <Button className="w-full">{t("landing-get-started")}</Button>
              </Link>
            </div>
          </div>
        </motion.div>
      )}

      <main className="flex-1">
        {/* Hero Section */}
        <section
          id="hero"
          ref={(el) => {
            if (el) sectionsRef.current.hero = el;
          }}
          className="relative w-full py-20 md:py-32 overflow-hidden"
        >
          {/* Background Elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-[30%] -right-[10%] w-[80%] h-[80%] rounded-full bg-primary/5 blur-3xl"></div>
            <div className="absolute top-[60%] -left-[10%] w-[60%] h-[60%] rounded-full bg-primary/5 blur-3xl"></div>
          </div>

          <div className="container px-4 md:px-6 relative">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-2">
                    <Zap className="h-3.5 w-3.5 mr-1" />
                    {t("landing-next-gen-team-management")}
                  </div>
                  <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    {t("landing-elevate-your-sports-teams")}
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    {t("landing-revolutionary-dashboard")}
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link href="/signup">
                    <Button
                      size="lg"
                      className="rounded-full px-6 bg-primary hover:bg-primary/90 group"
                    >
                      <span>{t("landing-start-winning")}</span>
                      <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="relative lg:ml-10">
                {/* Main Image with Glow Effect */}
                <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-500">
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-70 mix-blend-overlay"></div>
                  <Image
                    src="/laptop-football-concept.jpg"
                    width={800}
                    height={600}
                    alt="TeamPro Dashboard"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section
          id="features"
          ref={(el) => {
            if (el) sectionsRef.current.features = el;
          }}
          className="w-full py-20 md:py-32 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-background"></div>

          <div className="container px-4 md:px-6 relative">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <Zap className="h-3.5 w-3.5 mr-1" />
                {t("landing-powerful-features")}
              </div>
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight max-w-[800px]">
                {t("landing-complete-toolkit")}
              </h2>
              <p className="max-w-[700px] text-muted-foreground md:text-xl/relaxed">
                {t("landing-every-tool-description")}
              </p>
            </div>

            {/* Features Grid with Hover Effects */}
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: <Users className="h-10 w-10" />,
                  title: t("landing-team-management"),
                  description: t("landing-team-management-desc"),
                  color: "from-blue-500 to-indigo-600",
                },
                {
                  icon: <Calendar className="h-10 w-10" />,
                  title: t("landing-smart-scheduling"),
                  description: t("landing-smart-scheduling-desc"),
                  color: "from-amber-500 to-orange-600",
                },
                {
                  icon: <BarChart3 className="h-10 w-10" />,
                  title: t("landing-performance-analytics"),
                  description: t("landing-performance-analytics-desc"),
                  color: "from-emerald-500 to-green-600",
                },
                {
                  icon: <MessageSquare className="h-10 w-10" />,
                  title: t("landing-team-communication"),
                  description: t("landing-team-communication-desc"),
                  color: "from-pink-500 to-rose-600",
                },
                {
                  icon: <Trophy className="h-10 w-10" />,
                  title: t("landing-achievement-tracking"),
                  description: t("landing-achievement-tracking-desc"),
                  color: "from-purple-500 to-violet-600",
                },
                {
                  icon: <ShieldCheck className="h-10 w-10" />,
                  title: t("landing-secure-access-control"),
                  description: t("landing-secure-access-control-desc"),
                  color: "from-cyan-500 to-blue-600",
                },
              ].map((feature, index) => (
                <div
                  key={index}
                  className="group relative overflow-hidden rounded-2xl border border-muted bg-card p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300 ${feature.color}"></div>
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="mb-2 text-xl font-bold">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Dashboard Preview Section */}
        <section
          id="dashboard"
          ref={(el) => {
            if (el) sectionsRef.current.dashboard = el;
          }}
          className="w-full py-20 md:py-32 relative overflow-hidden"
        >
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-full h-full bg-grid-pattern opacity-5"></div>
            <div className="absolute -top-[10%] -right-[10%] w-[50%] h-[50%] rounded-full bg-primary/5 blur-3xl"></div>
          </div>

          <div className="container px-4 md:px-6 relative">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-16">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <Zap className="h-3.5 w-3.5 mr-1" />
                {t("landing-intuitive-interface")}
              </div>
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
                {t("landing-designed-for-champions")}
              </h2>
              <p className="max-w-[700px] text-muted-foreground md:text-xl/relaxed">
                {t("landing-interface-description")}
              </p>
            </div>

            {/* Main Dashboard Preview */}
            <div className="relative mx-auto max-w-5xl">
              <div className="relative z-10 rounded-xl border-8 border-background bg-card shadow-2xl overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-8 bg-muted flex items-center px-4">
                  <div className="flex gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-red-500"></div>
                    <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                    <div className="h-3 w-3 rounded-full bg-green-500"></div>
                  </div>
                </div>
                <div className="pt-8">
                  <Image
                    src="/main-web.png"
                    width={1400}
                    height={800}
                    alt="TeamPro Dashboard Interface"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Updates Section */}
        <section
          id="updates"
          ref={(el) => {
            if (el) sectionsRef.current.updates = el;
          }}
          className="w-full py-20 md:py-32 relative bg-muted/30"
        >
          <div className="absolute inset-0">
            <div className="absolute -bottom-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary/5 blur-3xl"></div>
          </div>

          <div className="container px-4 md:px-6 relative">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-16">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <Zap className="h-3.5 w-3.5 mr-1" />
                {t("landing-always-connected")}
              </div>
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
                {t("landing-real-time-updates")}
              </h2>
              <p className="max-w-[700px] text-muted-foreground md:text-xl/relaxed">
                {t("landing-stay-connected")}
              </p>
            </div>

            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <div className="flex flex-col justify-center space-y-6">
                <h3 className="text-2xl font-bold">
                  {t("landing-mobile-first")}
                </h3>
                <p className="text-muted-foreground">
                  {t("landing-mobile-description")}
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    {
                      icon: <MessageSquare className="h-5 w-5" />,
                      title: t("landing-instant-messaging"),
                      description: t("landing-instant-messaging-desc"),
                    },
                    {
                      icon: <Calendar className="h-5 w-5" />,
                      title: t("landing-schedule-updates"),
                      description: t("landing-schedule-updates-desc"),
                    },
                    {
                      icon: <Users className="h-5 w-5" />,
                      title: t("landing-attendance-tracking"),
                      description: t("landing-attendance-tracking-desc"),
                    },
                    {
                      icon: <BarChart3 className="h-5 w-5" />,
                      title: t("landing-live-statistics"),
                      description: t("landing-live-statistics-desc"),
                    },
                  ].map((feature, i) => (
                    <div
                      key={i}
                      className="flex flex-col gap-2 p-4 rounded-xl bg-background border border-muted"
                    >
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                        {feature.icon}
                      </div>
                      <h4 className="font-medium">{feature.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        {feature.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative mx-auto">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-30 rounded-[3rem] blur-xl"></div>
                <div className="relative z-10">
                  <div className="relative mx-auto w-[280px]">
                    <Image
                      src="/main-mobile.jpeg"
                      width={300}
                      height={600}
                      alt="Mobile Dashboard"
                      className="w-full h-auto rounded-[2.5rem] border-[8px] border-background shadow-2xl"
                    />

                    {/* Notification Popups */}
                    <div className="absolute -top-6 -right-6 bg-background rounded-lg shadow-lg p-3 border border-muted max-w-[180px] animate-bounce-slow">
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <Calendar className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <div className="text-xs font-medium">
                            {t("landing-practice-rescheduled")}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {t("landing-tomorrow-6pm")}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="absolute -bottom-6 -left-6 bg-background rounded-lg shadow-lg p-3 border border-muted max-w-[180px] animate-pulse-slow">
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-full bg-green-500/10 flex items-center justify-center">
                          <MessageSquare className="h-4 w-4 text-green-500" />
                        </div>
                        <div>
                          <div className="text-xs font-medium">
                            {t("landing-new-message")}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {t("landing-coach-great-job")}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
