'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import axios from 'axios';
import {
  PlusCircle,
  Image as ImageIcon,
  DollarSign,
  Type,
  AlignLeft,
} from 'lucide-react';

export default function AddItemPage() {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    image: '',
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const baseUrl =
        process.env.NEXT_PUBLIC_API_URL ||
        'https://start-with-next-js.vercel.app';
      await axios.post(`${baseUrl}/api/items`, formData);
      toast.success('New masterpiece added to collection! 🏺');

      setTimeout(() => {
        router.push('/items');
        router.refresh();
      }, 1500);
    } catch (error) {
      toast.error('Failed to add item. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-emerald-950 flex items-center justify-center p-6 pt-32 pb-20">
      {/* Background Decor */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-amber-500/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-xl w-full bg-emerald-900/30 backdrop-blur-xl border border-amber-500/20 rounded-sm p-8 shadow-2xl relative">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-950 border border-amber-500/20 text-amber-500 rounded-full mb-4">
            <PlusCircle size={32} />
          </div>
          <h1 className="text-3xl font-serif font-bold text-white tracking-widest uppercase italic">
            Add New <span className="text-amber-500">Arrival</span>
          </h1>
          <p className="text-emerald-200/50 text-xs mt-2 uppercase tracking-tighter">
            Expand your luxury inventory
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Item Name */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-amber-500/80 uppercase tracking-widest flex items-center gap-2">
                <Type size={14} /> Item Name
              </label>
              <input
                type="text"
                required
                placeholder="Ex: Golden Watch"
                className="w-full p-3.5 bg-emerald-950/50 border border-emerald-800 rounded-sm focus:outline-none focus:border-amber-500/50 text-white transition-all placeholder:text-emerald-800"
                onChange={e =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>

            {/* Price */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-amber-500/80 uppercase tracking-widest flex items-center gap-2">
                <DollarSign size={14} /> Price
              </label>
              <input
                type="number"
                required
                placeholder="0.00"
                className="w-full p-3.5 bg-emerald-950/50 border border-emerald-800 rounded-sm focus:outline-none focus:border-amber-500/50 text-white transition-all placeholder:text-emerald-800"
                onChange={e =>
                  setFormData({ ...formData, price: e.target.value })
                }
              />
            </div>
          </div>

          {/* Image URL */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-amber-500/80 uppercase tracking-widest flex items-center gap-2">
              <ImageIcon size={14} /> Image URL
            </label>
            <input
              type="text"
              placeholder="https://image-link.com/photo.jpg"
              className="w-full p-3.5 bg-emerald-950/50 border border-emerald-800 rounded-sm focus:outline-none focus:border-amber-500/50 text-white transition-all placeholder:text-emerald-800"
              onChange={e =>
                setFormData({ ...formData, image: e.target.value })
              }
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-amber-500/80 uppercase tracking-widest flex items-center gap-2">
              <AlignLeft size={14} /> Description
            </label>
            <textarea
              required
              rows={4}
              placeholder="Describe the elegance of this item..."
              className="w-full p-3.5 bg-emerald-950/50 border border-emerald-800 rounded-sm focus:outline-none focus:border-amber-500/50 text-white transition-all placeholder:text-emerald-800 resize-none"
              onChange={e =>
                setFormData({ ...formData, description: e.target.value })
              }
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 bg-amber-500 hover:bg-amber-600 text-emerald-950 py-4 rounded-sm font-black uppercase tracking-[0.2em] transition-all active:scale-[0.98] shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Processing...' : 'Catalog Item'}
          </button>
        </form>
      </div>
    </div>
  );
}
