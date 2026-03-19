'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Clock, Users, ExternalLink, Pencil, Trash2, CheckCircle2, Lightbulb } from 'lucide-react';
import { getRecipeById, deleteRecipe, Recipe } from '@/lib/storage';
import Image from 'next/image';

export default function RecipeDetailPage() {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();
    const [recipe, setRecipe] = useState<Recipe | null>(null);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    useEffect(() => {
        const found = getRecipeById(id);
        if (!found) {
            router.replace('/');
            return;
        }
        setRecipe(found);
    }, [id, router]);

    if (!recipe) return null;

    const handleDelete = () => {
        deleteRecipe(recipe.id);
        router.push('/');
    };

    const handleEdit = () => {
        const encoded = encodeURIComponent(JSON.stringify(recipe));
        router.push(`/add?edit=${recipe.id}&data=${encoded}`);
    };

    return (
        <div className="max-w-3xl mx-auto px-4 pb-20">
            {/* Back */}
            <motion.button
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                onClick={() => router.back()}
                className="flex items-center gap-2 text-ocean-500 hover:text-ocean-800 text-sm mb-8 mt-4 transition-colors"
            >
                <ArrowLeft className="w-4 h-4" />
                Quay lại
            </motion.button>

            {/* Hero thumbnail */}
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="relative rounded-3xl overflow-hidden aspect-[16/7] bg-ocean-50 mb-8 shadow-xl shadow-ocean-900/10"
            >
                {recipe.thumbnail ? (
                    <Image
                        src={recipe.thumbnail}
                        alt={recipe.title}
                        fill
                        className="object-cover"
                        unoptimized
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-6xl">🍳</div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="inline-flex items-center bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-[11px] font-medium text-ocean-800 uppercase tracking-wider mb-3">
                        {recipe.category}
                    </div>
                    <h1 className="text-2xl md:text-3xl font-serif font-bold text-white leading-snug">
                        {recipe.title}
                    </h1>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="space-y-10"
            >
                {/* Meta + actions */}
                <div className="flex items-center justify-between flex-wrap gap-4">
                    <div className="flex items-center gap-6 text-sm text-ocean-500">
                        <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{recipe.time || '—'}</span>
                        <span className="flex items-center gap-1.5"><Users className="w-4 h-4" />{recipe.servings} người</span>
                    </div>
                    <div className="flex items-center gap-3">
                        {recipe.sourceUrl && (
                            <a
                                href={recipe.sourceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1.5 text-xs text-ocean-400 hover:text-ocean-700 transition-colors"
                            >
                                <ExternalLink className="w-3.5 h-3.5" /> Nguồn
                            </a>
                        )}
                        <button
                            onClick={handleEdit}
                            className="flex items-center gap-1.5 text-sm text-ocean-600 border border-ocean-200 hover:border-ocean-400 hover:bg-ocean-50 rounded-xl px-4 py-2 transition-all"
                        >
                            <Pencil className="w-3.5 h-3.5" /> Sửa
                        </button>
                        <button
                            onClick={() => setShowDeleteConfirm(true)}
                            className="flex items-center gap-1.5 text-sm text-red-400 border border-red-100 hover:border-red-300 hover:bg-red-50 rounded-xl px-4 py-2 transition-all"
                        >
                            <Trash2 className="w-3.5 h-3.5" /> Xoá
                        </button>
                    </div>
                </div>

                {/* Ingredients */}
                <div>
                    <h2 className="text-lg font-serif font-bold text-ocean-900 mb-4 flex items-center gap-2">
                        <span className="w-1 h-5 rounded-full bg-ocean-400 inline-block" />
                        Nguyên liệu
                    </h2>
                    <ul className="space-y-2">
                        {recipe.ingredients.map((ing, i) => (
                            <li key={i} className="flex items-start gap-3 text-sm text-ocean-700">
                                <span className="w-5 h-5 rounded-full bg-ocean-100 text-ocean-600 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                                {ing}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Steps */}
                <div>
                    <h2 className="text-lg font-serif font-bold text-ocean-900 mb-5 flex items-center gap-2">
                        <span className="w-1 h-5 rounded-full bg-ocean-600 inline-block" />
                        Các bước thực hiện
                    </h2>
                    <ol className="space-y-5">
                        {recipe.steps.map((step, i) => (
                            <li key={i} className="flex gap-4">
                                <div className="flex flex-col items-center shrink-0">
                                    <div className="w-8 h-8 rounded-full bg-ocean-800 text-white text-sm font-bold flex items-center justify-center">
                                        {i + 1}
                                    </div>
                                    {i < recipe.steps.length - 1 && (
                                        <div className="w-px flex-1 bg-ocean-100 mt-2 mb-0" />
                                    )}
                                </div>
                                <div className="pb-5">
                                    <p className="text-sm text-ocean-800 leading-relaxed pt-1.5">{step}</p>
                                </div>
                            </li>
                        ))}
                        <li className="flex gap-4">
                            <div className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0">
                                <CheckCircle2 className="w-4 h-4" />
                            </div>
                            <p className="text-sm text-ocean-400 italic pt-1.5">Hoàn thành! Chúc ngon miệng 🍜</p>
                        </li>
                    </ol>
                </div>

                {/* Tips */}
                {recipe.tips && (
                    <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5">
                        <h3 className="flex items-center gap-2 text-sm font-semibold text-amber-700 mb-2">
                            <Lightbulb className="w-4 h-4" /> Mẹo nhỏ
                        </h3>
                        <p className="text-sm text-amber-800 leading-relaxed">{recipe.tips}</p>
                    </div>
                )}
            </motion.div>

            {/* Delete Confirm Modal */}
            <AnimatePresence>
                {showDeleteConfirm && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
                        onClick={() => setShowDeleteConfirm(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.92, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.92, opacity: 0 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                            className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <h3 className="font-serif font-bold text-ocean-900 text-lg mb-2">Xoá công thức này?</h3>
                            <p className="text-sm text-ocean-400 mb-6">Hành động này không thể hoàn tác.</p>
                            <div className="flex gap-3">
                                <button
                                    onClick={() => setShowDeleteConfirm(false)}
                                    className="flex-1 py-2.5 rounded-xl border border-ocean-200 text-ocean-600 text-sm hover:bg-ocean-50 transition-colors"
                                >
                                    Huỷ
                                </button>
                                <button
                                    onClick={handleDelete}
                                    className="flex-1 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white text-sm font-medium transition-colors"
                                >
                                    Xoá
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
