import Link from 'next/link';
import { ShoppingCart, Eye, Sparkles } from 'lucide-react';

async function getItems() {
  //
  const baseUrl =
    process.env.NEXT_PUBLIC_API_URL || 'https://start-with-next-js.vercel.app';
  const res = await fetch(`${baseUrl}/api/items`, {
    cache: 'no-store',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
  });
  
  if (!res.ok) throw new Error('Failed to fetch data');
  return res.json();
}

export default async function ItemsPage() {
  const items = await getItems();

  return (
    <div className="min-h-screen bg-emerald-950 pt-32 pb-20 px-6">
      <div className="container mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center items-center gap-2 mb-4">
            <Sparkles className="text-amber-500" size={20} />
            <span className="text-amber-500 font-bold tracking-[0.3em] uppercase text-sm">
              Exclusive List
            </span>
            <Sparkles className="text-amber-500" size={20} />
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
            Our <span className="italic text-amber-500">Royal</span> Collection
          </h1>
          <div className="h-1 w-24 bg-amber-500 mx-auto rounded-full"></div>
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {items.map((item: any) => (
            <div
              key={item._id}
              className="group bg-emerald-900/20 backdrop-blur-sm border border-emerald-800 hover:border-amber-500/50 rounded-sm overflow-hidden transition-all duration-500 hover:-translate-y-2 shadow-xl"
            >
              {/* Image Container */}
              <div className="relative h-72 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-emerald-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <Link
                    href={`/items/${item._id}`}
                    className="bg-white text-emerald-950 p-4 rounded-full hover:bg-amber-500 transition-colors shadow-xl"
                  >
                    <Eye size={24} />
                  </Link>
                </div>
                <div className="absolute top-4 right-4 bg-amber-500 text-emerald-950 px-3 py-1 font-black text-xs uppercase tracking-widest shadow-lg">
                  Premium
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h2 className="text-xl font-serif font-bold text-white group-hover:text-amber-400 transition-colors">
                    {item.name}
                  </h2>
                  <span className="text-amber-500 font-bold text-lg">
                    ${item.price}
                  </span>
                </div>

                <p className="text-emerald-200/60 text-sm leading-relaxed mb-6 line-clamp-2 italic">
                  {item.description}
                </p>

                <div className="flex gap-3">
                  <Link
                    href={`/items/${item._id}`}
                    className="flex-1 bg-transparent border border-amber-500/50 text-amber-500 text-center py-3 text-xs font-bold uppercase tracking-[0.2em] hover:bg-amber-500 hover:text-emerald-950 transition-all duration-300"
                  >
                    Details
                  </Link>
                  <button className="bg-emerald-800/50 text-emerald-100 p-3 hover:bg-emerald-700 transition-colors">
                    <ShoppingCart size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
