"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import logoImage from "../../../assets/images/logo/logo.png";

import {
  Sidebar as ShadcnSidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";

import {
  Compass,
  Bookmark,
  Radio,
  Rocket,
  Newspaper,
  BrainCircuit,
  ImageIcon,
  CalendarDays,
  FlaskConical,
  BookOpenIcon,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

export default function AppSidebar() {
  const pathname = usePathname();
  const { dict, isRtl, dir } = useLanguage();
  const { isMobile, setOpenMobile } = useSidebar();

  const closeMobileSidebar = () => {
    if (isMobile) setOpenMobile(false);
  };

  const mainNavigation = [
    {
      title: dict.sidebar.items.universe,
      href: "/",
      icon: Compass,
    },
    {
      title: dict.sidebar.items.missions,
      href: "/missions",
      icon: Rocket,
    },
    {
      title: dict.sidebar.items.live,
      href: "/live",
      icon: Radio,
    },
  ];

  const additionalNavigation = [
    {
      title: dict.sidebar.items.picOfDay,
      href: "/picOfDay",
      icon: ImageIcon,
    },
    {
      title: dict.sidebar.items.events,
      href: "/events",
      icon: CalendarDays,
    },
    {
      title: dict.sidebar.items.news,
      href: "/news",
      icon: Newspaper,
    },
    {
      title: dict.sidebar.items.research,
      href: "/research",
      icon: FlaskConical,
    },
    {
      title: dict.sidebar.items.quran,
      href: "/quran",
      icon: BookOpenIcon,
    },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const buttonClasses = `
    relative
    h-11
    w-full
    rounded-none
    text-foreground-secondary
    transition-all
    duration-300
    hover:bg-white/6
    hover:text-foreground
    ltr:data-active:bg-linear-to-l
    rtl:data-active:bg-linear-to-r
    data-active:from-white/10
    data-active:to-transparent
    data-active:text-primary
    data-active:after:absolute
    data-active:after:end-0
    data-active:after:top-0
    data-active:after:h-full
    data-active:after:w-0.5
    data-active:after:bg-white
    data-active:after:shadow-[0_0_8px_rgba(255,255,255,0.9),0_0_20px_rgba(184,161,255,0.7)]
    group-data-[collapsible=icon]:justify-center
    group-data-[collapsible=icon]:px-0
  `;

  return (
    <ShadcnSidebar
      side={isRtl ? "right" : "left"}
      dir={dir}
      collapsible="icon"
      variant="floating"
      className="
        top-0
        z-[999]
        border-white/6
        bg-background/80
        backdrop-blur-none
        w-(--sidebar-width)
        group-data-[collapsible=icon]:w-20
        group-data-[collapsible=icon]:border-e
        group-data-[collapsible=icon]:border-white/6
        transition-all
        duration-300
      "
    >
      {/* ================= HEADER ================= */}

      <SidebarHeader className="p-3">
        <div className="relative flex w-full items-center">
          {/* OPEN */}

          <div
            className="
              flex
              w-full
              items-center
              justify-between
              group-data-[collapsible=icon]:hidden
            "
          >
            <Link
              href="/"
              onClick={closeMobileSidebar}
              className="flex items-center gap-2 rounded-xl px-2 py-2"
            >
              <div
                className="
                  flex
                  size-9
                  shrink-0
                  items-center
                  justify-center
                  rounded-full
                  bg-primary/10
                "
              >
                <Image
                  src={logoImage}
                  alt={dict.common.brandName}
                  width={42}
                  height={42}
                  priority
                  className="object-contain"
                />
              </div>

              <div>
                <p className="font-display text-lg tracking-[0.12em] text-foreground">
                  {dict.common.brandLatin}
                </p>

                <p className="whitespace-nowrap text-[9px] uppercase tracking-[0.18em] text-foreground-muted">
                  {dict.sidebar.footerTagline}
                </p>
              </div>
            </Link>

            <SidebarTrigger
              className="
                size-9
                shrink-0
                rounded-full
                p-0
                transition-all
                duration-300
                border-primary-light/30
                bg-primary/10
                backdrop-blur-md
                text-primary-light
                shadow-[0_0_15px_var(--glow-purple)]
                active:scale-95
                group-data-[collapsible=icon]:hidden
              "
            />
          </div>

          {/* COLLAPSED */}

          <SidebarTrigger
            className="
              hidden
              size-10
              items-center
              justify-center
              rounded-full
              p-0
              hover:bg-white/6
              group-data-[collapsible=icon]:flex
            "
          >
            <Image
              src={logoImage}
              alt={dict.common.brandName}
              width={38}
              height={38}
              priority
              className="
                size-9
                object-contain
                transition-transform
                duration-300
                hover:scale-105
              "
            />
          </SidebarTrigger>
        </div>
      </SidebarHeader>

      {/* ================= CONTENT ================= */}

      <SidebarContent className="px-2">
        {/* ================= EXPLORE ================= */}

        <SidebarGroup>
          <SidebarGroupLabel
            className="
              px-3
              text-[10px]
              uppercase
              tracking-[0.2em]
              text-foreground-muted
              group-data-[collapsible=icon]:hidden
            "
          >
            {dict.sidebar.mainGroup}
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {mainNavigation.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);

                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      isActive={active}
                      tooltip={item.title}
                      onClick={closeMobileSidebar}
                      render={<Link href={item.href} />}
                      className={buttonClasses}
                    >
                      <Icon size={18} className="shrink-0" />

                      <span className="group-data-[collapsible=icon]:hidden">
                        {item.title}
                      </span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* ================= MORE ================= */}

        <SidebarGroup className="mt-4">
          <SidebarGroupLabel
            className="
              px-3
              text-[10px]
              uppercase
              tracking-[0.2em]
              text-foreground-muted
              group-data-[collapsible=icon]:hidden
            "
          >
            {dict.sidebar.exploreMoreGroup}
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {additionalNavigation.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);

                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      isActive={active}
                      tooltip={item.title}
                      onClick={closeMobileSidebar}
                      render={<Link href={item.href} />}
                      className={buttonClasses}
                    >
                      <Icon size={18} className="shrink-0" />

                      <span className="group-data-[collapsible=icon]:hidden">
                        {item.title}
                      </span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* ================= MY SPACE ================= */}

        <SidebarGroup className="mt-4">
          <SidebarGroupLabel
            className="
              px-3
              text-[10px]
              uppercase
              tracking-[0.2em]
              text-foreground-muted
              group-data-[collapsible=icon]:hidden
            "
          >
            {dict.sidebar.personalGroup}
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={isActive("/my-exploration")}
                  tooltip={dict.sidebar.items.myExploration}
                  onClick={closeMobileSidebar}
                  render={<Link href="/my-exploration" />}
                  className={buttonClasses}
                >
                  <Bookmark size={18} className="shrink-0" />

                  <span className="group-data-[collapsible=icon]:hidden">
                    {dict.sidebar.items.myExploration}
                  </span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* ================= TEST YOUR KNOWLEDGE ================= */}

        <SidebarGroup className="mt-4">
          <SidebarGroupLabel
            className="
              px-3
              text-[10px]
              uppercase
              tracking-[0.2em]
              text-foreground-muted
              group-data-[collapsible=icon]:hidden
            "
          >
            {dict.deepSpace.cosmicQuestions.eyebrow}
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={isActive("/discover/space-facts")}
                  tooltip={dict.deepSpace.cosmicQuestions.eyebrow}
                  onClick={closeMobileSidebar}
                  render={<Link href="/discover/space-facts/#CosmicQuestions" />}
                  className={buttonClasses}
                >
                  <BrainCircuit size={18} className="shrink-0" />

                  <span className="group-data-[collapsible=icon]:hidden">
                    {dict.deepSpace.cosmicQuestions.title}
                  </span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* ================= FOOTER ================= */}

      <SidebarFooter
        className="
          border-t
          border-white/6
          p-3
          group-data-[collapsible=icon]:hidden
        "
      >
        <p
          className="
            text-center
            text-[10px]
            tracking-wide
            text-foreground-muted
          "
        >
          {dict.home.heroEyebrow}
        </p>
      </SidebarFooter>
    </ShadcnSidebar>
  );
}
