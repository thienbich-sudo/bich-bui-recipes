import { NextRequest, NextResponse } from 'next/server';
import { YoutubeTranscript } from 'youtube-transcript';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

function extractVideoId(url: string): string | null {
    const patterns = [
        /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
        /youtube\.com\/shorts\/([^&\n?#]+)/,
    ];
    for (const pattern of patterns) {
        const match = url.match(pattern);
        if (match) return match[1];
    }
    return null;
}

async function getVideoInfo(videoId: string) {
    const res = await fetch(
        `https://www.youtube.com/oembed?url=https://youtube.com/watch?v=${videoId}&format=json`
    );
    if (!res.ok) return { title: '', thumbnail: '' };
    const data = await res.json();
    return {
        title: data.title || '',
        thumbnail: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
    };
}

export async function POST(req: NextRequest) {
    try {
        const { url } = await req.json();

        if (!url) {
            return NextResponse.json({ error: 'Thiếu URL video' }, { status: 400 });
        }

        const videoId = extractVideoId(url);
        if (!videoId) {
            return NextResponse.json(
                { error: 'Không nhận ra link YouTube. Vui lòng kiểm tra lại.' },
                { status: 400 }
            );
        }

        // Lấy thông tin video & transcript song song
        const [videoInfo, transcriptResult] = await Promise.allSettled([
            getVideoInfo(videoId),
            YoutubeTranscript.fetchTranscript(videoId, { lang: 'vi' }).catch(() =>
                YoutubeTranscript.fetchTranscript(videoId)
            ),
        ]);

        const { title, thumbnail } =
            videoInfo.status === 'fulfilled'
                ? videoInfo.value
                : { title: '', thumbnail: '' };

        const transcript =
            transcriptResult.status === 'fulfilled'
                ? transcriptResult.value.map((t) => t.text).join(' ').slice(0, 8000)
                : '';

        if (!transcript) {
            return NextResponse.json(
                { error: 'Video này không có phụ đề. Vui lòng thử video khác.' },
                { status: 422 }
            );
        }

        // Gửi lên Gemini để phân tích
        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

        const prompt = `Bạn là trợ lý ẩm thực chuyên nghiệp. Từ transcript phụ đề video YouTube dưới đây, hãy trích xuất công thức nấu ăn và trả về JSON theo đúng format sau (không giải thích thêm, chỉ trả về JSON thuần):

{
  "title": "Tên món ăn (ngắn gọn, tiếng Việt)",
  "category": "Một trong: Món Mặn, Món Canh, Món Gỏi, Hải Sản, Bánh & Chè",
  "time": "thời gian nấu ví dụ: 30 phút",
  "servings": 4,
  "ingredients": ["200g thịt bò", "2 củ hành tây", "..."],
  "steps": ["Bước 1: ...", "Bước 2: ...", "..."],
  "tips": "Mẹo nhỏ nếu video có đề cập (để trống nếu không có)"
}

Tiêu đề video: ${title}

Transcript:
${transcript}`;

        const result = await model.generateContent(prompt);
        const text = result.response.text();

        // Tách JSON ra khỏi response
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
            return NextResponse.json(
                { error: 'AI không thể phân tích được công thức từ video này.' },
                { status: 422 }
            );
        }

        const recipe = JSON.parse(jsonMatch[0]);

        return NextResponse.json({
            ...recipe,
            thumbnail: thumbnail || `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
            sourceUrl: url,
        });
    } catch (err: unknown) {
        console.error('[Extract API Error]', err);
        const errMsg = err instanceof Error ? err.message : '';
        if (errMsg.includes('429') || errMsg.includes('quota') || errMsg.includes('Too Many Requests')) {
            return NextResponse.json(
                { error: 'API key đã hết quota. Vui lòng tạo key mới tại aistudio.google.com/apikey và cập nhật vào .env.local' },
                { status: 429 }
            );
        }
        return NextResponse.json(
            { error: 'Có lỗi xảy ra. Vui lòng thử lại sau.' },
            { status: 500 }
        );
    }
}
