
import {

  CircleDot,
  Orbit,
 
  Snowflake,
} from "lucide-react";

import ceres from "@/assets/images/dwarf-planets/ceres.jpg";
import pluto from "@/assets/images/dwarf-planets/pluto.jpg";
import eris from "@/assets/images/dwarf-planets/eris.jpeg";
import haumea from "@/assets/images/dwarf-planets/haumea.jpeg";
import makemake from "@/assets/images/dwarf-planets/makemake.jpeg";
export const dwarfPlanets = [
  {
    name: "Pluto",
    type: "Dwarf Planet",
    region: "Kuiper Belt",
    diameter: "2,377 km",
    year: "248 Earth years",
    description:
      "A distant icy world with mountains, plains, glaciers, and a surprisingly complex atmosphere.",
    image: pluto,
  },
  {
    name: "Ceres",
    type: "Dwarf Planet",
    region: "Asteroid Belt",
    diameter: "940 km",
    year: "4.6 Earth years",
    description:
      "The smallest recognized dwarf planet and the largest object in the asteroid belt.",
    image: ceres,
  },
  {
    name: "Eris",
    type: "Dwarf Planet",
    region: "Scattered Disc",
    diameter: "2,326 km",
    year: "558 Earth years",
    description:
      "One of the most massive known dwarf planets, orbiting far beyond Neptune in the Solar System's outer regions.",
    image: eris,
  },
  {
    name: "Haumea",
    type: "Dwarf Planet",
    region: "Kuiper Belt",
    diameter: "≈1,560 km",
    year: "284 Earth years",
    description:
      "A rapidly rotating world with an elongated shape and a small ring system.",
    image: haumea,
  },
  {
    name: "Makemake",
    type: "Dwarf Planet",
    region: "Kuiper Belt",
    diameter: "≈1,430 km",
    year: "305 Earth years",
    description:
      "A reddish, frozen world located deep within the Kuiper Belt beyond Neptune.",
    image: makemake,
  },
];

export const facts = [
  {
    title: "Not Quite Planets",
    description:
      "Dwarf planets orbit the Sun and are massive enough to become nearly round, but they have not cleared their orbital neighborhoods.",
    icon: CircleDot,
  },
  {
    title: "Frozen Worlds",
    description:
      "Most known dwarf planets beyond Neptune are extremely cold and contain mixtures of ice and rock.",
    icon: Snowflake,
  },
  {
    title: "Outer Solar System",
    description:
      "Four of the five officially recognized dwarf planets are located in the distant regions beyond Neptune.",
    icon: Orbit,
  },
];

export const timeline = [
  {
    year: "1801",
    title: "Ceres",
    text: "Giuseppe Piazzi discovered Ceres between the orbits of Mars and Jupiter.",
  },
  {
    year: "1930",
    title: "Pluto",
    text: "Pluto was discovered by Clyde Tombaugh and was initially classified as the ninth planet.",
  },
  {
    year: "2003",
    title: "Eris",
    text: "The discovery of Eris helped trigger a major debate about what should count as a planet.",
  },
  {
    year: "2006",
    title: "A New Definition",
    text: "The International Astronomical Union formally established the category of dwarf planet.",
  },
];