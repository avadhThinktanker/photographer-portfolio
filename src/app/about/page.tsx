import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "About | Photographer Name",
  description: "Learn more about my journey, philosophy, and experience as a photographer.",
};

export default function AboutPage() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center min-h-[60vh] py-12">
      {/* Image Section */}
      <div className="order-2 md:order-1 relative aspect-[3/4] md:aspect-[4/5] bg-gray-100 dark:bg-neutral-900 rounded-sm overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&q=80&w=1000"
          alt="Portrait of the photographer"
          fill
          className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      {/* Text Section */}
      <div className="order-1 md:order-2 space-y-6">
        <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter">
          About the <br /> <span className="text-gray-400 dark:text-gray-600">Artist</span>
        </h1>
        <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed font-light">
          <p>
            Hello, I'm a visual storyteller based in [Your City]. My journey with photography began when I picked up my first camera at the age of twelve. What started as a hobby quickly turned into an obsession with capturing the fleeting moments of life.
          </p>
          <p>
            My work is grounded in the belief that every image should tell a story, evoke an emotion, or freeze a memory in time. I specialize in portrait, lifestyle, and landscape photography, always seeking the perfect balance between light, shadow, and composition.
          </p>
          <p>
            When I'm not behind the lens, you can find me exploring new coffee shops, hiking through the mountains, or curating my next exhibition.
          </p>
        </div>
        
        <div className="pt-6">
            <h3 className="text-lg font-medium uppercase tracking-widest mb-4">Clients & Features</h3>
            <ul className="text-sm text-gray-500 grid grid-cols-2 gap-2">
                <li>• Vogue Italia</li>
                <li>• National Geographic</li>
                <li>• Nike</li>
                <li>• The New York Times</li>
            </ul>
        </div>

        <div className="pt-8">
            <Link href="/contact" className="inline-block border-b border-black dark:border-white pb-1 uppercase tracking-widest text-sm hover:text-gray-500 transition-colors">
                Work with me
            </Link>
        </div>
      </div>
    </div>
  );
}
