import MasonryGallery from "@/components/MasonryGallery";

export const metadata = {
  title: "Portfolio | Photographer Name",
  description: "View my latest photography work including landscapes, portraits, and urban exploration.",
};

export default function PortfolioPage() {
  return (
    <div className="space-y-12">
      <header className="py-12 text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter">Selected Works</h1>
        <p className="max-w-xl mx-auto text-gray-500 font-light">
          A curated selection of my favorite shots from over the years.
        </p>
      </header>
      
      <MasonryGallery />
    </div>
  );
}
