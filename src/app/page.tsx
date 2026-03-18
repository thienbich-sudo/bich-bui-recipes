'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight, UtensilsCrossed, Salad, Soup, Cake, Fish, Flame } from 'lucide-react';
import { motion } from 'framer-motion';
import RecipeCard from '@/components/RecipeCard';

const categories = [
  { name: 'Món Mặn', icon: Flame, count: 12 },
  { name: 'Món Canh', icon: Soup, count: 8 },
  { name: 'Món Gỏi', icon: Salad, count: 5 },
  { name: 'Hải Sản', icon: Fish, count: 7 },
  { name: 'Bánh & Chè', icon: Cake, count: 4 },
  { name: 'Tất Cả', icon: UtensilsCrossed, count: 36 },
];

export default function Home() {
  const [url, setUrl] = useState('');
  const [showInput, setShowInput] = useState(false);

  const mockRecipes = [
    {
      id: '1',
      title: 'Thịt kho tàu mềm rệu, thấm vị đậm đà',
      category: 'Món Mặn',
      image: 'https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?q=80&w=800&auto=format&fit=crop',
      time: '60 phút',
      servings: 4,
    },
    {
      id: '2',
      title: 'Phở bò tái nạm chuẩn vị truyền thống',
      category: 'Món Canh',
      image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cbb31?q=80&w=800&auto=format&fit=crop',
      time: '2 giờ',
      servings: 5,
    },
    {
      id: '3',
      title: 'Cá hồi sốt cam mật ong cực bắt cơm',
      category: 'Hải Sản',
      image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=800&auto=format&fit=crop',
      time: '25 phút',
      servings: 2,
    }
  ];

  const handleExtract = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    alert(`Đang trích xuất công thức từ: ${url}`);
  };

  return (
    <div className="flex flex-col gap-24 pb-20">

      {/* ── Hero Section ── */}
      <section className="pt-16 md:pt-28 text-center max-w-3xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h1 className="text-4xl md:text-[3.5rem] font-serif font-bold text-ocean-900 leading-[1.15] mb-8 tracking-tight">
            Hương vị bắt đầu <br />
            <span className="italic text-ocean-600">từ sự tận tâm</span>
          </h1>
          <p className="text-base md:text-lg text-ocean-600/80 mb-5 max-w-2xl mx-auto leading-relaxed font-light">
            Không cần là đầu bếp chuyên nghiệp. Chỉ cần một chút đam mê
            và một công thức được ghi chép cẩn thận — bất kỳ ai cũng có thể
            biến những nguyên liệu bình thường thành bữa ăn phi thường.
          </p>
          <p className="text-base md:text-lg text-ocean-500/70 mb-14 max-w-xl mx-auto leading-relaxed font-light italic">
            Nơi đây lưu giữ từng công thức, từng bí quyết nhỏ —
            để mỗi lần vào bếp đều trở thành niềm vui.
          </p>
        </motion.div>

        {/* Discreet CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          className="max-w-xl mx-auto"
        >
          {!showInput ? (
            <button
              onClick={() => setShowInput(true)}
              className="group inline-flex items-center gap-3 text-ocean-600 border border-ocean-200 rounded-full px-8 py-3.5 hover:bg-ocean-800 hover:text-white hover:border-ocean-800 transition-all duration-300 text-sm tracking-wide font-medium"
            >
              <Sparkles className="w-4 h-4 opacity-50 group-hover:opacity-100" />
              <span>Thêm công thức mới</span>
              <ArrowRight className="w-4 h-4 opacity-30 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </button>
          ) : (
            <motion.form
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              onSubmit={handleExtract}
              className="flex items-center bg-white rounded-2xl shadow-lg shadow-ocean-900/5 border border-ocean-100 overflow-hidden focus-within:ring-2 focus-within:ring-ocean-400/30 transition-all"
            >
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Dán link video vào đây..."
                className="flex-1 py-4 px-6 outline-none text-ocean-900 placeholder:text-ocean-300 bg-transparent text-sm"
                autoFocus
                required
              />
              <button
                type="submit"
                className="bg-ocean-800 hover:bg-ocean-900 text-white px-6 py-4 text-sm tracking-wider uppercase transition-colors flex items-center gap-2 shrink-0 font-medium"
              >
                Tạo
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.form>
          )}
        </motion.div>
      </section>

      {/* ── Thư Mục Món Ăn ── */}
      <section className="max-w-5xl mx-auto w-full px-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="text-[11px] text-ocean-400 uppercase tracking-[0.25em] font-medium mb-3 text-center">Khám phá</p>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-ocean-900 text-center mb-10">
            Thư Mục Món Ăn
          </h2>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
            {categories.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={cat.name}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.06 * i }}
                >
                  <Link
                    href={`/categories/${encodeURIComponent(cat.name)}`}
                    className="group flex flex-col items-center gap-3 p-5 rounded-2xl bg-white border border-ocean-100/50 hover:border-ocean-300 hover:shadow-md transition-all duration-300 text-center"
                  >
                    <div className="w-11 h-11 rounded-full bg-ocean-50 flex items-center justify-center group-hover:bg-ocean-100 transition-colors">
                      <Icon className="w-5 h-5 text-ocean-600 group-hover:text-ocean-800 transition-colors" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-ocean-800 leading-tight">{cat.name}</p>
                      <p className="text-[11px] text-ocean-400 mt-0.5">{cat.count} món</p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* ── Divider ── */}
      <div className="w-12 h-px bg-ocean-200 mx-auto" />

      {/* ── Featured Recipes ── */}
      <section className="max-w-6xl mx-auto w-full px-4">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[11px] text-ocean-400 uppercase tracking-[0.25em] font-medium mb-2">Gần đây</p>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-ocean-900">
              Công Thức Mới Nhất
            </h2>
          </div>
          <Link href="/collections" className="text-ocean-500 hover:text-ocean-800 text-xs uppercase tracking-widest font-medium border-b border-ocean-200 hover:border-ocean-600 pb-0.5 transition-colors">
            Tất cả
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockRecipes.map((recipe, index) => (
            <motion.div
              key={recipe.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 * index, ease: 'easeOut' }}
            >
              <RecipeCard {...recipe} />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
