import { DeewaneChai } from "@/components/deewane/chai";
import { DeewaneHero } from "@/components/deewane/hero";
import { DeewaneMarquee } from "@/components/deewane/marquee";
import { DeewaneMenu } from "@/components/deewane/menu";
import { DeewaneMobileBar } from "@/components/deewane/mobile-bar";
import { DeewanePosters } from "@/components/deewane/posters";
import { DeewaneReel } from "@/components/deewane/reel";
import { DeewaneReviews } from "@/components/deewane/reviews";
import { DeewaneRoom } from "@/components/deewane/room";
import { DeewaneStatement } from "@/components/deewane/statement";
import { DeewaneVisit } from "@/components/deewane/visit";

// Deewane runs as a film: opening credits, the feature dishes, the room, the menu card, the interval, the trailers, the reviews, the box office.
export default function Home() {
  return (
    <main id="main">
      <DeewaneHero />
      <DeewaneMarquee />
      <DeewaneReel />
      <DeewaneStatement />
      <DeewaneRoom />
      <DeewaneMenu />
      <DeewaneChai />
      <DeewanePosters />
      <DeewaneReviews />
      <DeewaneVisit />
      <DeewaneMobileBar />
    </main>
  );
}
