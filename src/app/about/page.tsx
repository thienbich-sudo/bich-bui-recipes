'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function AboutPage() {
    return (
        <div className="max-w-3xl mx-auto px-4 py-16 md:py-24">

            {/* Logo highlight */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="flex justify-center mb-16"
            >
                <Image
                    src="/logo.png"
                    alt="Culinary Logo"
                    width={160}
                    height={160}
                    className="drop-shadow-xl"
                    priority
                />
            </motion.div>

            {/* Story content */}
            <motion.article
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="space-y-8"
            >
                <h1 className="text-3xl md:text-4xl font-serif font-bold text-ocean-900 text-center leading-snug mb-4">
                    Nơi hương vị <br />
                    <span className="italic text-ocean-600">được kể thành lời</span>
                </h1>

                <p className="text-center text-sm text-ocean-400 tracking-[0.2em] uppercase mb-12">
                    Hành trình từ gian bếp nhỏ đến thế giới rộng lớn
                </p>

                <div className="w-12 h-px bg-ocean-300 mx-auto mb-12" />

                {/* — Phần 1: Triết lý về ẩm thực — */}
                <p className="text-base md:text-lg text-ocean-800/80 leading-[1.9] font-light text-center">
                    Có những thứ ta chạm vào mỗi ngày mà không nhận ra giá trị —
                    cho đến khi nó vắng mặt.
                </p>

                <p className="text-base md:text-lg text-ocean-800/80 leading-[1.9] font-light">
                    Tôi vẫn nhớ gian bếp nhà mình ngày nhỏ —
                    lúc nào cũng ấm, lúc nào cũng thơm.
                    Mẹ đứng bếp, tay thoăn thoắt, miệng dặn dò:
                    <em className="text-ocean-700 not-italic font-medium">"nêm từ từ thôi, nếm rồi mới thêm."</em>
                    Những câu nhỏ nhặt ấy, bây giờ tôi mang theo mỗi ngày.
                </p>

                <p className="text-base md:text-lg text-ocean-800/80 leading-[1.9] font-light">
                    Tôi bắt đầu nấu ăn không phải vì muốn trở thành đầu bếp.
                    Tôi nấu vì muốn <em className="text-ocean-700 not-italic font-medium">giữ lại</em> —
                    giữ lại cái vị mà mình yêu,
                    giữ lại những công thức mà mình sợ quên,
                    và giữ lại cảm giác ấm áp mỗi khi cả nhà ngồi quanh mâm cơm.
                </p>

                <p className="text-base md:text-lg text-ocean-800/80 leading-[1.9] font-light">
                    Nên tôi ghi lại. Từng công thức. Từng mẹo nhỏ.
                    Cẩn thận như cất giữ một lá thư tay.
                </p>

                {/* — Phần 2: Ý nghĩa biểu tượng — */}
                <div className="flex items-center justify-center gap-4 py-8">
                    <div className="w-8 h-px bg-ocean-200" />
                    <span className="text-ocean-400 text-xs tracking-[0.3em] uppercase">Nước · Lửa · Sóng</span>
                    <div className="w-8 h-px bg-ocean-200" />
                </div>

                <p className="text-base md:text-lg text-ocean-800/80 leading-[1.9] font-light text-center">
                    Khi nghĩ về biểu tượng cho trang này,
                    tôi muốn nó kể được câu chuyện của mình.
                </p>

                <p className="text-base md:text-lg text-ocean-800/80 leading-[1.9] font-light">
                    <strong className="font-medium text-ocean-900">Làn sóng biển</strong> cuộn thành hình trăng khuyết —
                    vì với tôi, nấu ăn giống như biển vậy:
                    mình cứ tưởng đã biết hết, nhưng luôn còn vị lạ để thử,
                    luôn còn món mới để học.
                    Và sóng thì không chỉ chảy — sóng còn <em className="text-ocean-700 not-italic font-medium">ôm</em>.
                    Ôm lấy những gì quý giá bên trong,
                    như cách tôi muốn ôm giữ từng công thức, từng kỷ niệm.
                </p>

                <p className="text-base md:text-lg text-ocean-800/80 leading-[1.9] font-light">
                    <strong className="font-medium text-ocean-900">Giọt nước</strong> nằm giữa lòng sóng —
                    lặng lẽ, khiêm nhường.
                    Như mỗi bữa cơm tôi nấu: không ồn ào, không cầu kỳ,
                    chỉ là đôi tay quen thuộc và một trái tim muốn người thân
                    được <em className="text-ocean-700 not-italic font-medium">ăn ngon mỗi ngày</em>.
                </p>

                <p className="text-base md:text-lg text-ocean-800/80 leading-[1.9] font-light">
                    <strong className="font-medium text-ocean-900">Và ngọn lửa vàng ấm ở giữa</strong> —
                    vì với tôi, lửa giống như nhịp thở của gian bếp vậy:
                    lúc bùng lên mạnh mẽ, lúc lại âm thầm bền bỉ bên nồi hầm.
                    Lửa không chỉ biến nguyên liệu thành món ngon —
                    lửa còn sưởi ấm những ngày mưa, xua đi những mệt mỏi sau một ngày dài.
                    Ngọn lửa nhỏ này chính là sự kiên trì bình dị nhất,
                    giúp tôi tìm thấy niềm vui mỗi khi được chăm chút cho bữa cơm gia đình.
                </p>

                {/* Pull quote */}
                <blockquote className="border-l-2 border-ocean-400 pl-6 py-2 my-12">
                    <p className="text-lg md:text-xl font-serif italic text-ocean-700 leading-relaxed">
                        "Nước nuôi dưỡng. Lửa chuyển hóa. <br className="hidden md:block" />
                        Sóng gìn giữ. <br className="hidden md:block" />
                        Cả ba — nằm gọn trong một biểu tượng, <br className="hidden md:block" />
                        như cả gian bếp nằm gọn trong trái tim."
                    </p>
                </blockquote>

                {/* — Phần 3: Sứ mệnh — */}
                <p className="text-base md:text-lg text-ocean-800/80 leading-[1.9] font-light">
                    Trang này không chỉ dành cho tôi.
                </p>

                <p className="text-base md:text-lg text-ocean-800/80 leading-[1.9] font-light">
                    Nó dành cho con gái tôi — để một ngày khi con có gian bếp riêng,
                    con vẫn nấu được đúng cái vị mà con từng lớn lên cùng.
                    Và cho bất kỳ ai từng đứng trước bếp mà chưa biết bắt đầu từ đâu —
                    để biết rằng, chỉ cần thử, là đã đủ.
                </p>

                <p className="text-base md:text-lg text-ocean-800/80 leading-[1.9] font-light">
                    Và cho bất kỳ ai tin rằng:
                    một bữa ăn ngon không cần phải cầu kỳ —
                    nó chỉ cần được nấu bằng sự <em className="text-ocean-700 not-italic font-medium">tận tâm</em>.
                </p>

                <p className="text-center text-xl md:text-2xl font-serif font-bold text-ocean-900 py-10 leading-relaxed">
                    Ai cũng có thể nấu ngon. <br />
                    <span className="italic text-ocean-600 font-normal">Chỉ cần đủ yêu thương để bắt đầu.</span>
                </p>

                {/* Signature */}
                <div className="flex items-center justify-center gap-3 pt-8 pb-2">
                    <div className="w-12 h-px bg-ocean-200" />
                    <Image src="/logo.png" alt="BB" width={28} height={28} className="opacity-40" />
                    <div className="w-12 h-px bg-ocean-200" />
                </div>
                <p className="text-center text-sm text-ocean-400 italic tracking-wide">
                    Từ gian bếp nhỏ, với tất cả tận tâm.
                </p>

            </motion.article>
        </div>
    );
}
