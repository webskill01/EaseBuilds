// Solid brand blue behind every inner-page hero. It used to be a full-width
// photo, which was the largest download on each page. Same props, so the pages
// did not have to change.
export default function HeroImage() {
  return <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(160deg,#2a63f0,#0d36a8)]" />
}
