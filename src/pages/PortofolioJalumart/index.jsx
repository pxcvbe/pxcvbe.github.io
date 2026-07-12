import { useLightbox } from "../../hooks/useLightbox";
import Lightbox from "../../components/Lightbox";
import ShotGrid from "./ShotGrid";
import { ANDROID_SHOTS, WEBSITE_SHOTS } from "./PortofolioJalumartData";

const ALL_SHOTS = [...ANDROID_SHOTS, ...WEBSITE_SHOTS];

export default function PortofolioJalumart() {
  const lightbox = useLightbox(ALL_SHOTS);
  
  return (
    <>
      <article>
        <header>
          <h1>SATUPINTU / Jalumart</h1>
          <p>Loyalty Point Apps &nbsp;|&nbsp; Android &amp; Web Admin</p>
          <p>Aplikasi loyalty point berdasarkan penjualan telur dengan Active Users</p>
        </header>

        <section className="shots-section">
          <h2>Android</h2>
          <ShotGrid items={ANDROID_SHOTS} startIndex={0} onOpen={lightbox.open} />
        </section>

        <section className="shots-section">
          <h2>Website</h2>
          <ShotGrid
            items={WEBSITE_SHOTS}
            startIndex={ANDROID_SHOTS.length}
            wide
            onOpen={lightbox.open}
          />
        </section>
      </article>

      <Lightbox
        isOpen={lightbox.isOpen}
        activeItem={lightbox.activeItem}
        currentIndex={lightbox.currentIndex}
        count={ALL_SHOTS.length}
        nextButtonRef={lightbox.nextButtonRef}
        onClose={lightbox.close}
        onPrev={lightbox.showPrev}
        onNext={lightbox.showNext}
      />
    </>
  );
}