// One list for the guides index and the home page, so a new guide
// shows up in both places and the count stays in step with the pages.

import { pageHref } from "./page-href";

export type GuideLink = {
  href: string;
  title: string;
  text: string;
};

export const guides: GuideLink[] = [
  {
    href: pageHref("/guides/best-family-dogs"),
    title: "Best family dogs",
    text: "Breeds in this guide that often live well with children, and the size, noise, or health catch that comes with each one.",
  },
  {
    href: pageHref("/guides/best-apartment-dogs"),
    title: "Best apartment dogs",
    text: "Who can live in a smaller home, who will be miserable there, and why barking still counts.",
  },
  {
    href: pageHref("/guides/low-shedding-dog-breeds"),
    title: "Low-shedding dog breeds",
    text: "Poodles, Portuguese Water Dogs, and a few toy breeds shed less. Nobody in this catalog is a promise against allergies.",
  },
  {
    href: pageHref("/guides/best-hypoallergenic-dogs"),
    title: "Best hypoallergenic dogs",
    text: "No dog is truly hypoallergenic. These are breeds people trial for less dander and shedding, and what to do before you trust a breed name.",
  },
  {
    href: pageHref("/guides/best-dogs-for-first-time-owners"),
    title: "Best dogs for first-time owners",
    text: "Dogs that forgive a learning curve, and the breeds that are a lot to take on before you have lived with one.",
  },
  {
    href: pageHref("/guides/best-small-dogs"),
    title: "Best small dogs",
    text: "Small dogs in this guide, and the barking, health, or handling catch that comes with each one.",
  },
  {
    href: pageHref("/guides/low-energy-dog-breeds"),
    title: "Low-energy dog breeds",
    text: "Dogs that can live on shorter outings, and the heat, breathing, or size trade-off that still applies.",
  },
  {
    href: pageHref("/guides/best-dogs-for-seniors"),
    title: "Best dogs for seniors",
    text: "Dogs an older adult can walk and live with, and the heart, heat, or size catch that still applies.",
  },
  {
    href: pageHref("/guides/best-guard-dogs"),
    title: "Best guard dogs",
    text: "Alert breeds that need socialization and an experienced handler. Not a shopping list for a scary dog.",
  },
  {
    href: pageHref("/guides/best-dogs-for-active-owners"),
    title: "Best dogs for active owners",
    text: "Dogs that want a real outing most days, from herding breeds to retrievers and water dogs.",
  },
  {
    href: pageHref("/guides/best-dogs-for-runners-and-hikers"),
    title: "Best dogs for runners and hikers",
    text: "Dogs that can cover real miles, and the heat, recall, or coat limit that makes a long trail a bad idea.",
  },
  {
    href: pageHref("/guides/best-large-dog-breeds"),
    title: "Best large dog breeds",
    text: "Big dogs in this guide, including the grocery bill, the short lives, and the ones that are not a casual choice.",
  },
  {
    href: pageHref("/guides/doodle-breeds-compared"),
    title: "Doodle breeds compared",
    text: "The doodle and poo mixes in this guide, side by side: size, coat, and the fact that none of them is an AKC breed or a guarantee against allergies.",
  },
  {
    href: pageHref("/guides/quietest-dog-breeds"),
    title: "Quietest dog breeds",
    text: "Quieter, lower-barking breeds in this guide, and the yodel, the health catch, or the independence that still comes with each one.",
  },
  {
    href: pageHref("/guides/best-dogs-for-hot-weather"),
    title: "Best dogs for hot weather",
    text: "Heat-tolerant breeds in this guide, and the drive, the recall, or the size catch that still applies when the day is hot.",
  },
  {
    href: pageHref("/guides/easiest-dog-breeds-to-train"),
    title: "Easiest dog breeds to train",
    text: "Highly trainable breeds in this guide, and the energy, the job, or the experience catch that still comes with a dog that learns quickly.",
  },
  {
    href: pageHref("/guides/best-dogs-for-kids-and-toddlers"),
    title: "Best dogs for kids and toddlers",
    text: "Patient, sturdy breeds in this guide for homes with younger children, and the size, bounce, or handling catch that still applies around toddlers.",
  },
];
