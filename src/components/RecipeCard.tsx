'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Clock, Users } from 'lucide-react';
import { motion } from 'framer-motion';

interface RecipeCardProps {
    id: string;
    title: string;
    category: string;
    image: string;
    time: string;
    servings: number;
}

export default function RecipeCard({ id, title, category, image, time, servings }: RecipeCardProps) {
    return (
        <motion.div
            whileHover={{ y: -6 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-ocean-100/60 transition-all duration-300"
        >
            <Link href={`/recipe/${id}`} className="block h-full flex flex-col">
                <div className="relative h-52 w-full overflow-hidden bg-ocean-50">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                        unoptimized
                    />
                    {/* Category badge */}
                    <div className="absolute top-3 left-3 bg-white/85 backdrop-blur-sm text-ocean-800 rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-wider shadow-sm">
                        {category}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-serif text-lg font-bold text-ocean-900 leading-snug mb-4 line-clamp-2 group-hover:text-ocean-700 transition-colors">
                        {title}
                    </h3>

                    <div className="mt-auto flex items-center justify-between text-xs text-ocean-500 pt-4 border-t border-ocean-50">
                        <div className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{time}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <Users className="w-3.5 h-3.5" />
                            <span>{servings} người</span>
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}
