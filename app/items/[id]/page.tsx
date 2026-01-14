import { ArrowLeft, ShoppingBag} from 'lucide-react';
import Link from 'next/link';

async function getItem(id: string) {
  const baseUrl =
    process.env.NEXT_PUBLIC_API_URL || 'https://start-with-next-js.vercel.app';
  const res = await fetch(`${baseUrl}/api/items/${id}`, { cache: 'no-store' });
  if (!res.ok) return null;
  return res.json();
}

// 
export default async function ItemDetails(props: {
  params: Promise<{ id: string }>;
}) {
  // await params
  const { id } = await props.params;

  // fetch data
  const item = await getItem(id);

  if (!item) {
    return (
      <div className="min-h-screen bg-emerald-950 flex items-center justify-center">
        <div className="text-center text-white">
          <h2 className="text-3xl font-serif">Masterpiece Not Found</h2>
          <Link
            href="/items"
            className="text-amber-500 mt-4 block hover:underline"
          >
            Back to Collection
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-emerald-950 pt-32 pb-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <Link
          href="/items"
          className="flex items-center gap-2 text-emerald-400 hover:text-amber-500 transition-colors mb-8 group"
        >
          <ArrowLeft
            size={20}
            className="group-hover:-translate-x-1 transition-transform"
          />
          <span className="text-xs font-bold uppercase tracking-widest">
            Back to Collection
          </span>
        </Link>

        <div className="bg-emerald-900/10 backdrop-blur-md border border-emerald-800 rounded-sm overflow-hidden flex flex-col md:flex-row gap-0 shadow-2xl">
          <div className="w-full md:w-1/2 relative bg-emerald-900/20">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover min-h-[400px] md:min-h-[600px]"
            />
          </div>

          <div className="flex-1 p-8 md:p-14 flex flex-col justify-center">
            <h4 className="text-amber-500 font-bold text-xs uppercase tracking-[0.4em] mb-4 italic">
              Exclusive Catalog
            </h4>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight">
              {item.name}
            </h1>
            <div className="flex items-center gap-4 mb-8">
              <span className="text-3xl font-bold text-white">
                ${item.price}
              </span>
            </div>
            <p className="text-emerald-100/70 text-lg leading-relaxed mb-10 italic font-light">
              "{item.description}"
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex-1 bg-amber-500 hover:bg-amber-600 text-emerald-950 py-4 px-8 rounded-sm font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3">
                <ShoppingBag size={20} /> Reserve Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
