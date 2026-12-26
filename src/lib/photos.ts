import dispatcherChats from "@/assets/photos/dispatcher-chats.jpg";
import driverCab from "@/assets/photos/driver-cab.jpg";
import heroRoad from "@/assets/photos/hero-road.jpg";
import highwayTrucks from "@/assets/photos/highway-trucks.jpg";
import interchange from "@/assets/photos/interchange.jpg";
import problemPoster from "@/assets/photos/problem-poster.jpg";
import supportDesk from "@/assets/photos/support-desk.jpg";
import verificationStamp from "@/assets/photos/verification-stamp.jpg";

/**
 * Section photography. All six are Unsplash photos, free for commercial use; crediting the
 * photographer is optional but we do it in the footer (see `footer.photoCredit`).
 * Replace any of them with CargoRain's own photos later — only this file changes.
 */
export const photos = {
  /** Hero, behind the board card — a truck on a snowy mountain pass (Upper Lars in winter). */
  heroRoad,
  /** Problem, "in the chats" — a dispatcher on the phone, notebook and laptop open. */
  dispatcherChats,
  /** Trust — a stamp on an official document: checked against the state register. */
  verificationStamp,
  /** Web and mobile — a driver in the cab: where a push alert actually matters. */
  driverCab,
  /** FAQ, "talk to us" — a headset, phone and laptop on a desk. */
  supportDesk,
  /** Final CTA — trucks on the highway at dusk, under the brand blue. */
  highwayTrucks,
  /**
   * Problem - CargoRain's own poster: the dispatcher buried in chat groups on the left, the board on the
   * right. It carries its own words, so it is shown whole rather than cropped, and it is the one picture
   * on the site that is not a photograph.
   */
  problemPoster,
  /** Features, the filter spotlight — an interchange from above: every lane at once, which is what a filter gives you. */
  interchange,
} as const;

/** Photographers, in the order the photos appear on the page. */
export const photoCredits = ["Far Chinberdiev", "Vitaly Gariev", "Markus Spiske", "Polina Kuzovkova", "Christopher Gower", "Bhargav Panchal"];
