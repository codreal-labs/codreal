import Image from "next/image";

const galleryImages = [
  {
    src: "/about/team-presentation.jpg",
    alt: "Codreal team members presenting a project together",
    placement: "col-span-2 row-span-2 col-start-1 row-start-1",
    imagePosition: "object-center",
  },
  {
    src: "/about/team-workshop-boys.jpg",
    alt: "Codreal team members working together around a table",
    placement: "col-start-1 row-start-3 sm:col-start-3 sm:row-start-1",
    imagePosition: "object-center",
  },
  {
    src: "/about/hackathon-presentation.jpg",
    alt: "A remote presentation at a mobile app hackathon",
    placement:
      "row-span-2 col-start-2 row-start-3 sm:row-span-2 sm:col-start-3 sm:row-start-2",
    imagePosition: "object-center",
  },
  {
    src: "/about/recognition.jpg",
    alt: "Receiving recognition at an event",
    placement:
      "row-span-2 col-start-1 row-start-4 sm:row-span-2 sm:col-start-1 sm:row-start-3",
    imagePosition: "object-[50%_30%]",
  },
  {
    src: "/about/winter-trip-one.jpg",
    alt: "A team member enjoying a snowy mountain trip",
    placement:
      "col-start-1 row-start-6 sm:row-span-2 sm:col-start-2 sm:row-start-3",
    imagePosition: "object-center",
  },
  {
    src: "/about/winter-trip-two.jpg",
    alt: "A team member at a snowy mountain resort",
    placement: "col-start-2 row-start-5 sm:col-start-3 sm:row-start-4",
    imagePosition: "object-center",
  },
] as const;

type AboutGalleryProps = {
  className?: string;
};

export default function AboutGallery({ className = "" }: AboutGalleryProps) {
  return (
    <div
      aria-label="Photos of the Codreal team and events"
      className={`grid h-[570px] grid-cols-2 grid-rows-6 gap-3 sm:h-[440px] sm:grid-cols-3 sm:grid-rows-4 ${className}`}
    >
      {galleryImages.map(({ src, alt, placement, imagePosition }) => (
        <figure
          key={src}
          className={`group relative overflow-hidden rounded-[13px] border border-[#e9e7e2] bg-[#f3f1ec] ${placement}`}
        >
          <Image
            src={src}
            alt={alt}
            fill
            quality={90}
            sizes="(max-width: 639px) 48vw, (max-width: 1023px) 30vw, 16vw"
            className={`object-cover ${imagePosition} transition-transform duration-500 ease-out group-hover:scale-[1.035] motion-reduce:transition-none`}
          />
        </figure>
      ))}
    </div>
  );
}
