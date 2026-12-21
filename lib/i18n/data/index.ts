import type { Locale } from "../config";
import { planets as basePlanets } from "@/data/PlanetsData";
import { CosmicItemsData as baseCosmicItems } from "@/data/CosmicItemsData";
import { discoveries as baseDiscoveries, discoveryImages as baseDiscoveryImages } from "@/data/DiscoveriesData";
import { articles as baseQuranArticles, moreVerses as baseMoreVerses } from "@/data/QuranData";
import { blackHolesCatalog as baseBlackHoles } from "@/lib/black-holes/catalog";
import { storyImages as baseBlackHoleStories } from "@/data/BlackHolesStories";
import { constellations as baseConstellations } from "@/lib/astronomy/constellations";
import {
  dwarfPlanets as baseDwarfPlanets,
  facts as baseDwarfFacts,
  timeline as baseDwarfTimeline,
} from "@/data/dwarfPlanetsData";
import { featuredMoons as baseFeaturedMoons, moonSystems } from "@/data/MoonsData";
import basePlanetMoons from "@/data/PlanetsMoons";
import {
  comets as baseComets,
  cometTypes as baseCometTypes,
  cometAnatomy as baseCometAnatomy,
  cometOrigins as baseCometOrigins,
  cometLifecycle as baseCometLifecycle,
} from "@/data/CometsData";
import {
  comets as baseSolarComets,
  anatomy as baseSolarCometAnatomy,
  missions as baseSolarCometMissions,
} from "@/data/CometsDataa";
import {
  galaxies as baseGalaxies,
  galaxyTypes as baseGalaxyTypes,
  galaxyAnatomy as baseGalaxyAnatomy,
  galaxyEvolution as baseGalaxyEvolution,
  GalaxiesFewDetails as baseGalaxyDetails,
} from "@/data/GalaxiesData";
import {
  stars as baseStars,
  starsNames as baseStarsNames,
  starsNum as baseStarsNum,
  spectralClasses as baseSpectralClasses,
  lifeStages as baseStarLifeStages,
  finalDestinations as baseFinalDestinations,
} from "@/data/StarsData";
import {
  nebulae as baseNebulae,
  nebulaTypes as baseNebulaTypes,
  nebulaFewDetails as baseNebulaDetails,
} from "@/data/NebulaeData";
import {
  meteors as baseMeteors,
  meteorTypes as baseMeteorTypes,
  meteorAnatomy as baseMeteorAnatomy,
  meteorOrigins as baseMeteorOrigins,
  meteorLifecycle as baseMeteorLifecycle,
  meteorShowers as baseMeteorShowers,
  meteorFacts as baseMeteorFacts,
} from "@/data/MeteorsData";
import { telescopes as baseTelescopes } from "@/data/TelecopesData";
import { categories as baseFactCategories, facts as baseSpaceFacts } from "@/data/SpaceFactsData";
import { cosmicQuestions as baseCosmicQuestions } from "@/data/CosmicQuestions";

import {
  BLACK_HOLES_AR,
  BLACK_HOLE_STORIES_AR,
  CONSTELLATIONS_AR,
  COSMIC_ITEMS_AR,
  DISCOVERIES_AR,
  PLANETS_AR,
  QURAN_ARTICLES_AR,
  QURAN_MORE_VERSES_AR,
} from "./overlays";
import {
  COMET_ANATOMY_AR,
  COMET_LIFECYCLE_AR,
  COMET_ORIGINS_AR,
  COMET_TYPES_AR,
  COMETS_AR,
  DWARF_FACTS_AR,
  DWARF_PLANETS_AR,
  DWARF_TIMELINE_AR,
  MOON_NAMES_AR,
  PLANET_NAMES_AR,
  SOLAR_COMET_MISSIONS_AR,
  SOLAR_COMETS_AR,
} from "./solarOverlays";
import {
  COSMIC_QUESTIONS_AR,
  FINAL_DESTINATIONS_AR,
  GALAXIES_AR,
  GALAXY_ANATOMY_AR,
  GALAXY_DETAILS_AR,
  GALAXY_EVOLUTION_AR,
  GALAXY_TYPES_AR,
  METEOR_ANATOMY_AR,
  METEOR_FACTS_AR,
  METEOR_LIFECYCLE_AR,
  METEOR_ORIGINS_AR,
  METEOR_SHOWERS_AR,
  METEOR_TYPES_AR,
  METEORS_AR,
  NEBULA_DETAILS_AR,
  NEBULA_TYPES_AR,
  NEBULAE_AR,
  SPACE_FACT_CATEGORIES_AR,
  SPACE_FACTS_AR,
  SPECTRAL_CLASSES_AR,
  STAR_LIFE_STAGES_AR,
  STARS_AR,
  STARS_NAMES_AR,
  STARS_NUM_AR,
  TELESCOPES_AR,
} from "./deepSpaceOverlays";

export function getLocalizedPlanetName(englishName: string, locale: Locale): string {
  if (locale === "en") return englishName;
  const slugMatch = PLANETS_AR[englishName.toLowerCase()];
  if (slugMatch) return slugMatch.name;
  return PLANET_NAMES_AR[englishName] ?? englishName;
}

export function getLocalizedMoonName(englishName: string, locale: Locale): string {
  if (locale === "en") return englishName;
  return MOON_NAMES_AR[englishName] ?? englishName;
}

export function getLocalizedPlanets(locale: Locale) {
  if (locale === "en") return basePlanets;
  return basePlanets.map((planet) => ({
    ...planet,
    ...(PLANETS_AR[planet.slug] ?? {}),
  }));
}

export function getLocalizedCosmicItems(locale: Locale) {
  if (locale === "en") return baseCosmicItems;
  return baseCosmicItems.map((item) => ({
    ...item,
    ...(COSMIC_ITEMS_AR[item.href] ?? {}),
  }));
}

export function getLocalizedDiscoveries(locale: Locale) {
  if (locale === "en") return baseDiscoveries;
  return baseDiscoveries.map((item) => ({
    ...item,
    ...(DISCOVERIES_AR[item.slug] ?? {}),
  }));
}

export function getLocalizedDiscoveryImages() {
  return baseDiscoveryImages;
}

export function getLocalizedQuranData(locale: Locale) {
  if (locale === "en") {
    return { articles: baseQuranArticles, moreVerses: baseMoreVerses };
  }
  return {
    articles: baseQuranArticles.map((article) => ({
      ...article,
      ...(QURAN_ARTICLES_AR[article.number] ?? {}),
    })),
    moreVerses: baseMoreVerses.map((item, idx) => ({
      ...item,
      ...(QURAN_MORE_VERSES_AR[idx] ?? {}),
    })),
  };
}

export function getLocalizedBlackHolesCatalog(locale: Locale) {
  if (locale === "en") return baseBlackHoles;
  return baseBlackHoles.map((item) => {
    const ar = BLACK_HOLES_AR[item.slug];
    if (!ar) return item;
    return {
      ...item,
      name: ar.name,
      subtitle: ar.subtitle,
      summary: ar.summary,
      sources: item.sources.map((src, idx) => ({
        ...src,
        label: ar.sources[idx]?.label ?? src.label,
        supports: ar.sources[idx]?.supports ?? src.supports,
      })),
    };
  });
}

export function getLocalizedBlackHoleStories(locale: Locale) {
  if (locale === "en") return baseBlackHoleStories;
  return baseBlackHoleStories.map((item) => ({
    ...item,
    ...(BLACK_HOLE_STORIES_AR[item.number] ?? {}),
  }));
}

export function getLocalizedConstellations(locale: Locale) {
  if (locale === "en") return baseConstellations;
  return baseConstellations.map((item) => {
    const ar = CONSTELLATIONS_AR[item.id];
    if (!ar) return item;
    return {
      ...item,
      name: ar.name,
      title: ar.title,
      regionLabel: ar.region,
      description: ar.description,
      brightestStar: ar.brightestStar,
      stars: item.stars.map((star) => ({
        ...star,
        name: ar.stars[star.id] ?? star.name,
      })),
    };
  });
}

export function getLocalizedDwarfPlanetsData(locale: Locale) {
  if (locale === "en") {
    return {
      dwarfPlanets: baseDwarfPlanets,
      facts: baseDwarfFacts,
      timeline: baseDwarfTimeline,
    };
  }
  return {
    dwarfPlanets: baseDwarfPlanets.map((item) => ({
      ...item,
      ...(DWARF_PLANETS_AR[item.name] ?? {}),
    })),
    facts: baseDwarfFacts.map((fact, idx) => ({
      ...fact,
      ...(DWARF_FACTS_AR[idx] ?? {}),
    })),
    timeline: baseDwarfTimeline.map((entry, idx) => ({
      ...entry,
      ...(DWARF_TIMELINE_AR[idx] ?? {}),
    })),
  };
}

export function getLocalizedMoonsData(locale: Locale) {
  if (locale === "en") {
    return { featuredMoons: baseFeaturedMoons, moonSystems };
  }
  return {
    featuredMoons: baseFeaturedMoons.map((m) => ({
      ...m,
      name: getLocalizedMoonName(m.name, "ar"),
      planet: getLocalizedPlanetName(m.planet, "ar"),
      diameter: m.diameter.replace("km", "كم"),
    })),
    moonSystems,
  };
}

export function getLocalizedPlanetMoons(planetKey: string, locale: Locale) {
  const entry = basePlanetMoons[planetKey];
  if (!entry) return null;
  if (locale === "en") return entry;
  return {
    ...entry,
    moons: entry.moons.map((m) => ({
      ...m,
      name: getLocalizedMoonName(m.name, "ar"),
      diameter: m.diameter.replace("km", "كم"),
    })),
  };
}

export function getLocalizedCometsData(locale: Locale) {
  if (locale === "en") {
    return {
      comets: baseComets,
      cometTypes: baseCometTypes,
      cometAnatomy: baseCometAnatomy,
      cometOrigins: baseCometOrigins,
      cometLifecycle: baseCometLifecycle,
    };
  }
  return {
    comets: baseComets.map((c) => ({ ...c, ...(COMETS_AR[c.id] ?? {}) })),
    cometTypes: baseCometTypes.map((t, idx) => ({
      ...t,
      ...(COMET_TYPES_AR[idx] ?? {}),
    })),
    cometAnatomy: baseCometAnatomy.map((a) => ({
      ...a,
      ...(COMET_ANATOMY_AR[a.id] ?? {}),
    })),
    cometOrigins: baseCometOrigins.map((o, idx) => ({
      ...o,
      ...(COMET_ORIGINS_AR[idx] ?? {}),
    })),
    cometLifecycle: baseCometLifecycle.map((l) => ({
      ...l,
      ...(COMET_LIFECYCLE_AR[l.step] ?? {}),
    })),
  };
}

export function getLocalizedSolarSystemCometsData(locale: Locale) {
  if (locale === "en") {
    return {
      comets: baseSolarComets,
      anatomy: baseSolarCometAnatomy,
      missions: baseSolarCometMissions,
    };
  }
  const anatomyOrder = ["nucleus", "coma", "dust-tail", "ion-tail"];
  return {
    comets: baseSolarComets.map((c) => ({
      ...c,
      ...(SOLAR_COMETS_AR[c.name] ?? {}),
    })),
    anatomy: baseSolarCometAnatomy.map((a, idx) => ({
      ...a,
      ...(COMET_ANATOMY_AR[anatomyOrder[idx]] ?? {}),
    })),
    missions: baseSolarCometMissions.map((m) => ({
      ...m,
      ...(SOLAR_COMET_MISSIONS_AR[m.title] ?? {}),
    })),
  };
}

export function getLocalizedGalaxiesData(locale: Locale) {
  if (locale === "en") {
    return {
      galaxies: baseGalaxies,
      galaxyTypes: baseGalaxyTypes,
      galaxyAnatomy: baseGalaxyAnatomy,
      galaxyEvolution: baseGalaxyEvolution,
      details: baseGalaxyDetails,
    };
  }
  return {
    galaxies: baseGalaxies.map((g) => ({ ...g, ...(GALAXIES_AR[g.id] ?? {}) })),
    galaxyTypes: baseGalaxyTypes.map((t) => ({
      ...t,
      ...(GALAXY_TYPES_AR[t.id] ?? {}),
    })),
    galaxyAnatomy: baseGalaxyAnatomy.map((a) => ({
      ...a,
      ...(GALAXY_ANATOMY_AR[a.id] ?? {}),
    })),
    galaxyEvolution: baseGalaxyEvolution.map((e) => ({
      ...e,
      ...(GALAXY_EVOLUTION_AR[e.number] ?? {}),
    })),
    details: GALAXY_DETAILS_AR,
  };
}

export function getLocalizedStarsData(locale: Locale) {
  if (locale === "en") {
    return {
      stars: baseStars,
      starsNames: baseStarsNames,
      starsNum: baseStarsNum,
      spectralClasses: baseSpectralClasses,
      lifeStages: baseStarLifeStages,
      finalDestinations: baseFinalDestinations,
    };
  }
  return {
    stars: baseStars.map((s) => ({ ...s, ...(STARS_AR[s.name] ?? {}) })),
    starsNames: baseStarsNames.map((s) => ({
      ...s,
      ...(STARS_NAMES_AR[s.name] ?? {}),
    })),
    starsNum: STARS_NUM_AR,
    spectralClasses: baseSpectralClasses.map((c) => ({
      ...c,
      ...(SPECTRAL_CLASSES_AR[c.type] ?? {}),
    })),
    lifeStages: baseStarLifeStages.map((s) => ({
      ...s,
      ...(STAR_LIFE_STAGES_AR[s.number] ?? {}),
    })),
    finalDestinations: baseFinalDestinations.map((d) => ({
      ...d,
      ...(FINAL_DESTINATIONS_AR[d.title] ?? {}),
    })),
  };
}

export function getLocalizedNebulaeData(locale: Locale) {
  if (locale === "en") {
    return {
      nebulae: baseNebulae,
      nebulaTypes: baseNebulaTypes,
      details: baseNebulaDetails,
    };
  }
  return {
    nebulae: baseNebulae.map((n) => ({ ...n, ...(NEBULAE_AR[n.id] ?? {}) })),
    nebulaTypes: baseNebulaTypes.map((t) => ({
      ...t,
      ...(NEBULA_TYPES_AR[t.title] ?? {}),
    })),
    details: NEBULA_DETAILS_AR,
  };
}

export function getLocalizedMeteorsData(locale: Locale) {
  if (locale === "en") {
    return {
      meteors: baseMeteors,
      meteorTypes: baseMeteorTypes,
      meteorAnatomy: baseMeteorAnatomy,
      meteorOrigins: baseMeteorOrigins,
      meteorLifecycle: baseMeteorLifecycle,
      meteorShowers: baseMeteorShowers,
      meteorFacts: baseMeteorFacts,
    };
  }
  return {
    meteors: baseMeteors.map((m) => ({ ...m, ...(METEORS_AR[m.id] ?? {}) })),
    meteorTypes: baseMeteorTypes.map((t) => ({
      ...t,
      ...(METEOR_TYPES_AR[t.id] ?? {}),
    })),
    meteorAnatomy: baseMeteorAnatomy.map((a) => ({
      ...a,
      ...(METEOR_ANATOMY_AR[a.id] ?? {}),
    })),
    meteorOrigins: baseMeteorOrigins.map((o) => ({
      ...o,
      ...(METEOR_ORIGINS_AR[o.id] ?? {}),
    })),
    meteorLifecycle: baseMeteorLifecycle.map((l) => ({
      ...l,
      ...(METEOR_LIFECYCLE_AR[l.step] ?? {}),
    })),
    meteorShowers: METEOR_SHOWERS_AR,
    meteorFacts: METEOR_FACTS_AR,
  };
}

export function getLocalizedTelescopes(locale: Locale) {
  if (locale === "en") return baseTelescopes;
  return baseTelescopes.map((t) => ({
    ...t,
    ...(TELESCOPES_AR[t.id] ?? {}),
  }));
}

export function getLocalizedSpaceFacts(locale: Locale) {
  if (locale === "en") {
    return { categories: baseFactCategories, facts: baseSpaceFacts };
  }
  return {
    categories: baseFactCategories.map((c) => ({
      ...c,
      ...(SPACE_FACT_CATEGORIES_AR[c.id] ?? {}),
    })),
    facts: baseSpaceFacts.map((f) => ({
      ...f,
      ...(SPACE_FACTS_AR[f.id] ?? {}),
    })),
  };
}

export function getLocalizedCosmicQuestions(locale: Locale) {
  if (locale === "en") return baseCosmicQuestions;
  return baseCosmicQuestions.map((q, idx) => ({
    ...q,
    ...(COSMIC_QUESTIONS_AR[idx] ?? {}),
  }));
}
