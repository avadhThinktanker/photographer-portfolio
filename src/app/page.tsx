import Link from "next/link";
import MasonryGallery from "@/components/MasonryGallery";

export default function Home() {
  return (
    <div className="space-y-24 pb-12">
      {/* Hero Section with Local Video Background */}
      <section className="relative flex flex-col items-center justify-center min-h-[85vh] text-center space-y-8 -mx-6 sm:-mx-12 lg:-mx-16 overflow-hidden">
        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/assets/videos/background_video.mp4" type="video/mp4" />
        </video>
        
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 m-0 bg-black/40 dark:bg-black/50"></div>
        
        {/* Content */}
        <div className="relative z-10 space-y-8 px-6">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter uppercase text-white drop-shadow-2xl">
            Capturing <br />
            <span className="text-gray-200">The Unseen</span>
          </h1>
          <p className="max-w-2xl text-lg md:text-xl text-gray-100 font-light leading-relaxed drop-shadow-lg">
            A collection of moments frozen in time. Exploring the beauty of nature, urban landscapes, and the human spirit through a lens.
          </p>
          <div className="flex gap-4 justify-center">
              <Link
                href="/portfolio"
                className="px-8 py-3 bg-white text-black text-sm uppercase tracking-widest font-medium hover:bg-gray-200 transition-colors shadow-lg"
              >
                View Portfolio
              </Link>
              <Link
                href="/contact"
                className="px-8 py-3 border-2 border-white text-white text-sm uppercase tracking-widest font-medium hover:bg-white hover:text-black transition-all shadow-lg"
              >
                Get in Touch
              </Link>
          </div>
        </div>
      </section>

      {/* Featured Work Preview */}
      <section>
        <div className="flex justify-between items-end mb-12">
            <h2 className="text-3xl font-bold uppercase tracking-tight">Featured Work</h2>
            <Link href="/portfolio" className="text-sm uppercase tracking-widest text-gray-500 hover:text-black dark:hover:text-white transition-colors hidden sm:block">
                View All &rarr;
            </Link>
        </div>
        <MasonryGallery />
        <div className="mt-12 text-center sm:hidden">
            <Link href="/portfolio" className="text-sm uppercase tracking-widest text-gray-500 hover:text-black dark:hover:text-white transition-colors">
                View All &rarr;
            </Link>
        </div>
      </section>
    </div>
  );
}
