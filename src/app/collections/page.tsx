'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { getRecipes, Recipe } from '@/lib/storage';
import RecipeCard from '@/components/RecipeCard';

export default function CollectionsPage() {
    const router = useRouter();
    const [recipes, setRecipes] = useState<Recipe[]>([]);

    useEffect(() => {
        setRecipes(getRecipes());
    }, []);

    return (
        <div className="max-w-6xl mx-auto px-4 pb-20">
            {/* Back */}
            <motion.button
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                onClick={() => router.back()}
                className="flex items-center gap-2 text-ocean-500 hover:text-ocean-800 text-sm mt-4 mb-10 transition-colors"
            >
                <ArrowLeft className="w-4 h-4" />
                Quay lại
            </motion.button>

            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-10"
            >
                <p className="text-[11px] text-ocean-400 uppercase tracking-[0.25em] font-medium mb-2">Sổ tay</p>
                <h1 className="text-3xl md:text-4xl font-serif font-bold text-ocean-900">Tất Cả Công Thức</h1>
                <p className="text-sm text-ocean-400 mt-2">{recipes.length} công thức đã lưu</p>
            </motion.div>

            {/* Grid */}
            {recipes.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-center py-24 text-ocean-300"
                >
                    <p className="text-5xl mb-4">📖</p>
                    <p className="text-sm">Sổ tay còn trống.</p>
                    <p className="text-xs mt-1 text-ocean-200">Thêm công thức đầu tiên từ link YouTube nhé!</p>
                </motion.div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {recipes.map((recipe, index) => (
                        <motion.div
                            key={recipe.id}
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.06 * index, ease: 'easeOut' }}
                        >
                            <RecipeCard
                                id={recipe.id}
                                title={recipe.title}
                                category={recipe.category}
                                image={recipe.thumbnail}
                                time={recipe.time}
                                servings={recipe.servings}
                            />
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
}
