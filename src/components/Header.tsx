'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Search, PlusCircle, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 glass w-full border-b border-ocean-100/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                {/* Logo - Fusion 1: Sóng ôm giọt lửa */}
                <Link href="/" className="group flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-white shadow-lg shadow-ocean-900/10 flex items-center justify-center overflow-hidden ring-1 ring-ocean-100/40 transition-transform group-hover:scale-105">
                        <Image
                            src="/logo.png"
                            alt="Culinary Logo"
                            width={48}
                            height={48}
                            className="object-contain"
                            priority
                        />
                    </div>
                    <div className="hidden sm:block">
                        <span className="font-serif text-[22px] font-bold text-ocean-900 tracking-tight block leading-tight">
                            Culinary
                        </span>
                        <span className="text-[10px] text-ocean-500 uppercase tracking-[0.3em] font-medium">
                            Tinh hoa từ gian bếp
                        </span>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-6">
                    <Link href="/" className="text-ocean-600 hover:text-ocean-900 text-sm font-medium transition-colors tracking-wide">
                        Trang Chủ
                    </Link>
                    <Link href="/categories" className="text-ocean-600 hover:text-ocean-900 text-sm font-medium transition-colors tracking-wide">
                        Thư Mục Món Ăn
                    </Link>
                    <Link href="/about" className="text-ocean-600 hover:text-ocean-900 text-sm font-medium transition-colors tracking-wide">
                        Câu Chuyện
                    </Link>
                    <button className="text-ocean-500 hover:text-ocean-800 transition-colors p-2 rounded-full hover:bg-ocean-50">
                        <Search className="w-[18px] h-[18px]" />
                    </button>
                    <Link
                        href="/add"
                        className="flex items-center gap-1.5 bg-ocean-800 hover:bg-ocean-900 text-white px-5 py-2.5 rounded-full text-xs font-medium tracking-widest uppercase transition-all shadow-md hover:shadow-lg active:scale-95"
                    >
                        <PlusCircle className="w-3.5 h-3.5" />
                        <span>Thêm</span>
                    </Link>
                </nav>

                {/* Mobile menu button */}
                <button className="md:hidden text-ocean-700 p-2" onClick={() => setMenuOpen(!menuOpen)}>
                    {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Nav */}
            {menuOpen && (
                <div className="md:hidden border-t border-ocean-100/30 bg-white/95 backdrop-blur-md px-6 py-4 space-y-3">
                    <Link href="/" className="block text-ocean-700 text-sm font-medium py-2">Trang Chủ</Link>
                    <Link href="/categories" className="block text-ocean-700 text-sm font-medium py-2">Thư Mục Món Ăn</Link>
                    <Link href="/about" className="block text-ocean-700 text-sm font-medium py-2">Câu Chuyện</Link>
                    <Link href="/add" className="block text-ocean-800 text-sm font-bold py-2">+ Thêm công thức</Link>
                </div>
            )}
        </header>
    );
}
