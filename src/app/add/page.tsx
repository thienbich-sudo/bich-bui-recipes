'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Check, Trash2, Plus, ArrowLeft, Save, ImagePlus, X } from 'lucide-react';
import { saveRecipe, updateRecipe, Recipe } from '@/lib/storage';

type DraftRecipe = Omit<Recipe, 'id' | 'createdAt'>;

const CATEGORIES = ['Món Mặn', 'Món Canh', 'Món Gỏi', 'Hải Sản', 'Bánh & Chè'];

function AddPageContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [saved, setSaved] = useState(false);
    const editId = searchParams.get('edit');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [form, setForm] = useState<DraftRecipe>({
        title: '',
        category: 'Món Mặn',
        time: '',
        servings: 4,
        ingredients: [''],
        steps: [''],
        tips: '',
        thumbnail: '',
        sourceUrl: '',
    });

    useEffect(() => {
        const raw = searchParams.get('data');
        if (raw) {
            try {
                const parsed = JSON.parse(decodeURIComponent(raw));
                setForm((prev) => ({ ...prev, ...parsed }));
            } catch {
                // ignore
            }
        }
    }, [searchParams]);

    const handleSave = () => {
        if (!form.title.trim()) return;
        if (editId) {
            updateRecipe(editId, form);
        } else {
            saveRecipe(form);
        }
        setSaved(true);
        setTimeout(() => router.push(editId ? `/recipe/${editId}` : '/'), 1200);
    };

    // ── Image upload helper ──
    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            const result = ev.target?.result as string;
            setForm((f) => ({ ...f, thumbnail: result }));
        };
        reader.readAsDataURL(file);
    };

    // ── Ingredients helpers ──
    const updateIngredient = (i: number, val: string) =>
        setForm((f) => ({ ...f, ingredients: f.ingredients.map((v, idx) => (idx === i ? val : v)) }));
    const addIngredient = () =>
        setForm((f) => ({ ...f, ingredients: [...f.ingredients, ''] }));
    const removeIngredient = (i: number) =>
        setForm((f) => ({ ...f, ingredients: f.ingredients.filter((_, idx) => idx !== i) }));

    // ── Steps helpers ──
    const updateStep = (i: number, val: string) =>
        setForm((f) => ({ ...f, steps: f.steps.map((v, idx) => (idx === i ? val : v)) }));
    const addStep = () =>
        setForm((f) => ({ ...f, steps: [...f.steps, ''] }));
    const removeStep = (i: number) =>
        setForm((f) => ({ ...f, steps: f.steps.filter((_, idx) => idx !== i) }));

    return (
        <div className="max-w-2xl mx-auto px-4 py-12">
            {/* Back */}
            <button
                onClick={() => router.back()}
                className="flex items-center gap-2 text-ocean-500 hover:text-ocean-800 text-sm mb-8 transition-colors"
            >
                <ArrowLeft className="w-4 h-4" />
                Quay lại
            </button>

            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <h1 className="text-2xl font-serif font-bold text-ocean-900 mb-1">
                    {editId ? 'Chỉnh sửa công thức' : 'Thêm công thức mới'}
                </h1>
                <p className="text-sm text-ocean-400 mb-10">
                    {editId ? 'Chỉnh sửa nội dung rồi lưu lại.' : 'Kiểm tra lại và điều chỉnh nếu cần trước khi lưu.'}
                </p>

                <div className="space-y-8">
                    {/* Thumbnail upload */}
                    <div>
                        <label className="label-sm mb-3 block">Ảnh món ăn</label>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleImageUpload}
                        />
                        {form.thumbnail ? (
                            <div className="relative rounded-2xl overflow-hidden aspect-video bg-ocean-50 group">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={form.thumbnail} alt="thumbnail" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                                    <button
                                        type="button"
                                        onClick={() => fileInputRef.current?.click()}
                                        className="bg-white text-ocean-800 rounded-xl px-4 py-2 text-xs font-medium hover:bg-ocean-50 transition-colors"
                                    >
                                        Đổi ảnh
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setForm((f) => ({ ...f, thumbnail: '' }))}
                                        className="bg-white/20 text-white rounded-xl p-2 hover:bg-white/30 transition-colors"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                className="w-full aspect-video rounded-2xl border-2 border-dashed border-ocean-200 hover:border-ocean-400 bg-ocean-50/50 hover:bg-ocean-50 flex flex-col items-center justify-center gap-3 transition-all group"
                            >
                                <div className="w-12 h-12 rounded-full bg-ocean-100 group-hover:bg-ocean-200 flex items-center justify-center transition-colors">
                                    <ImagePlus className="w-5 h-5 text-ocean-500" />
                                </div>
                                <div className="text-center">
                                    <p className="text-sm text-ocean-600 font-medium">Chọn ảnh từ máy</p>
                                    <p className="text-xs text-ocean-400 mt-0.5">Hoặc ảnh từ Google Photos đã tải về</p>
                                </div>
                            </button>
                        )}
                    </div>

                    {/* Basic info */}
                    <div className="space-y-4">
                        <div>
                            <label className="label-sm">Tên món ăn *</label>
                            <input
                                value={form.title}
                                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                                placeholder="Ví dụ: Thịt kho trứng"
                                className="input-field"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="label-sm">Danh mục</label>
                                <select
                                    value={form.category}
                                    onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                                    className="input-field"
                                >
                                    {CATEGORIES.map((c) => (
                                        <option key={c}>{c}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="label-sm">Thời gian</label>
                                <input
                                    value={form.time}
                                    onChange={(e) => setForm((f) => ({ ...f, time: e.target.value }))}
                                    placeholder="30 phút"
                                    className="input-field"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="label-sm">Khẩu phần (người)</label>
                            <input
                                type="number"
                                min={1}
                                value={form.servings}
                                onChange={(e) => setForm((f) => ({ ...f, servings: Number(e.target.value) }))}
                                className="input-field w-24"
                            />
                        </div>
                    </div>

                    {/* Ingredients */}
                    <div>
                        <label className="label-sm mb-3 block">Nguyên liệu</label>
                        <div className="space-y-2">
                            {form.ingredients.map((ing, i) => (
                                <div key={i} className="flex gap-2">
                                    <span className="text-ocean-300 text-sm pt-2.5 w-5 shrink-0">{i + 1}.</span>
                                    <input
                                        value={ing}
                                        onChange={(e) => updateIngredient(i, e.target.value)}
                                        placeholder="200g thịt bò..."
                                        className="input-field flex-1"
                                    />
                                    {form.ingredients.length > 1 && (
                                        <button
                                            onClick={() => removeIngredient(i)}
                                            className="text-ocean-300 hover:text-red-400 transition-colors p-2"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                        <button
                            onClick={addIngredient}
                            className="mt-3 flex items-center gap-1.5 text-ocean-500 hover:text-ocean-800 text-sm transition-colors"
                        >
                            <Plus className="w-4 h-4" /> Thêm nguyên liệu
                        </button>
                    </div>

                    {/* Steps */}
                    <div>
                        <label className="label-sm mb-3 block">Các bước làm</label>
                        <div className="space-y-3">
                            {form.steps.map((step, i) => (
                                <div key={i} className="flex gap-3">
                                    <div className="w-6 h-6 rounded-full bg-ocean-100 text-ocean-600 text-xs font-bold flex items-center justify-center shrink-0 mt-2.5">
                                        {i + 1}
                                    </div>
                                    <textarea
                                        value={step}
                                        onChange={(e) => updateStep(i, e.target.value)}
                                        placeholder={`Bước ${i + 1}...`}
                                        rows={2}
                                        className="input-field flex-1 resize-none"
                                    />
                                    {form.steps.length > 1 && (
                                        <button
                                            onClick={() => removeStep(i)}
                                            className="text-ocean-300 hover:text-red-400 transition-colors p-2 mt-1"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                        <button
                            onClick={addStep}
                            className="mt-3 flex items-center gap-1.5 text-ocean-500 hover:text-ocean-800 text-sm transition-colors"
                        >
                            <Plus className="w-4 h-4" /> Thêm bước
                        </button>
                    </div>

                    {/* Tips */}
                    <div>
                        <label className="label-sm">Mẹo nhỏ (không bắt buộc)</label>
                        <textarea
                            value={form.tips}
                            onChange={(e) => setForm((f) => ({ ...f, tips: e.target.value }))}
                            placeholder="Mẹo để món ngon hơn..."
                            rows={2}
                            className="input-field resize-none"
                        />
                    </div>

                    {/* Save button */}
                    <motion.button
                        onClick={handleSave}
                        disabled={!form.title.trim() || saved}
                        className={`w-full py-4 rounded-2xl font-medium text-sm tracking-wide transition-all flex items-center justify-center gap-2 ${saved
                                ? 'bg-green-500 text-white'
                                : 'bg-ocean-800 hover:bg-ocean-900 text-white disabled:opacity-40 disabled:cursor-not-allowed'
                            }`}
                        whileTap={{ scale: 0.98 }}
                    >
                        {saved ? (
                            <>
                                <Check className="w-4 h-4" />
                                Đã lưu! Đang chuyển trang...
                            </>
                        ) : (
                            <>
                                <Save className="w-4 h-4" />
                                Lưu công thức
                            </>
                        )}
                    </motion.button>
                </div>
            </motion.div>
        </div>
    );
}

export default function AddPage() {
    return (
        <Suspense fallback={<div className="flex justify-center py-20 text-ocean-400">Đang tải...</div>}>
            <AddPageContent />
        </Suspense>
    );
}
