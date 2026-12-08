import {

  CircleDot,

  Orbit,
  Sparkles,

  Wind,
} from "lucide-react";
import halley from "@/assets/images/comets/halley.jpg";
import haleBopp from "@/assets/images/comets/hale-bopp.jpg";
import neowise from "@/assets/images/comets/neowise.jpg";
import comet67p from "@/assets/images/comets/67p.jpg";
import encke from "@/assets/images/comets/encke.jpg";
import mcnaught from "@/assets/images/comets/mcnaught.jpeg";

export  const comets = [
  {
    name: "Halley's Comet",
    type: "Periodic Comet",
    period: "≈ 76 years",
    description:
      "One of the most famous comets in history, returning to the inner Solar System roughly every 76 years.",
    image: halley,
  },
  {
    name: "Hale–Bopp",
    type: "Long-Period Comet",
    period: "≈ 2,500 years",
    description:
      "A spectacular comet that became one of the most widely observed comets of the 20th century.",
    image: haleBopp,
  },
  {
    name: "C/2020 F3 NEOWISE",
    type: "Long-Period Comet",
    period: "≈ 6,800 years",
    description:
      "The bright comet that became a spectacular naked-eye object across the northern sky in 2020.",
    image: neowise,
  },
  {
    name: "67P / Churyumov–Gerasimenko",
    type: "Jupiter-Family Comet",
    period: "≈ 6.45 years",
    description:
      "The irregularly shaped comet explored in detail by ESA's Rosetta mission.",
    image: comet67p,
  },
  {
    name: "2P / Encke",
    type: "Periodic Comet",
    period: "≈ 3.3 years",
    description:
      "A short-period comet with one of the shortest known orbital periods.",
    image: encke,
  },
  {
    name: "C/2006 P1 McNaught",
    type: "Long-Period Comet",
    period: "≈ 92,600 years",
    description:
      "A spectacular comet famous for its enormous, sweeping tail visible from Earth in 2007.",
    image: mcnaught,
  },
];

export const anatomy = [
  {
    title: "Nucleus",
    description:
      "The solid core of a comet, made primarily of ice, dust, and rocky material.",
    icon: CircleDot,
  },
  {
    title: "Coma",
    description:
      "A glowing cloud of gas and dust that forms around the nucleus as the comet approaches the Sun.",
    icon: Sparkles,
  },
  {
    title: "Dust Tail",
    description:
      "A bright tail of dust pushed away from the Sun by sunlight and solar radiation pressure.",
    icon: Wind,
  },
  {
    title: "Ion Tail",
    description:
      "A bluish stream of charged particles carried directly away from the Sun by the solar wind.",
    icon: Orbit,
  },
];

export const missions = [
  {
    year: "1986",
    title: "Giotto",
    target: "Halley's Comet",
    description:
      "ESA's Giotto spacecraft flew close to Halley's nucleus and returned some of the first detailed images of a comet.",
  },
  {
    year: "2005",
    title: "Deep Impact",
    target: "Tempel 1",
    description:
      "NASA's mission released an impactor into comet Tempel 1 to study material beneath its surface.",
  },
  {
    year: "2014",
    title: "Rosetta",
    target: "67P",
    description:
      "ESA's Rosetta became the first spacecraft to orbit a comet and delivered the Philae lander to its surface.",
  },
];
