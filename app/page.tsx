import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { Navbar, Footer } from '@/components';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

const homeJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      name: 'Nguyễn Văn Đức',
      url: 'https://dducnv.dev',
      email: 'mailto:contact.ducnv@gmail.com',
      jobTitle: 'Mobile & Indie Game Developer',
      sameAs: [
        'https://github.com/dducnv',
        'https://linkedin.com/in/ducnv0712',
        'https://apps.apple.com/us/developer/duc-nguyen/id1870248816',
        'https://play.google.com/store/apps/dev?id=5117725144849190078',
      ],
    },
    {
      '@type': 'WebSite',
      name: "Nguyễn Văn Đức — Duc's Innovation Lab",
      url: 'https://dducnv.dev',
    },
  ],
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen w-full overflow-x-hidden font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <Navbar />

      <main className="flex-grow w-full px-6 md:px-12">
        {/* --- SECTION 1: HERO & IDENTITY --- */}
        <section className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 py-16 md:py-24 border-b border-zinc-100">
          {/* Manifesto */}
          <div className="lg:col-span-8 flex flex-col justify-center">
            <h1 className="text-[clamp(2.5rem,8vw,6rem)] font-light leading-[1.1] tracking-tight text-zinc-900 mb-12">
              Indie developer <br />
              <span className="text-zinc-300">/</span> building <br />
              digital architecture.
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 pt-8 md:pt-12">
              <div>
                <p className="text-sm font-medium tracking-tight text-zinc-400 mb-4">Mission statement</p>
                <p className="text-zinc-600 text-base max-w-sm leading-relaxed">
                  Xin chào! Tôi là Đức. Hiện tại, tôi là lập trình viên phát triển ứng dụng di động chuyên về Flutter.
                  Thiết kế của tôi tập trung vào sự tối giản và hiệu năng cao.
                </p>
              </div>
              <div>
                <p className="text-sm font-medium tracking-tight text-zinc-400 mb-4">Core expertise</p>
                <ul className="text-base text-zinc-800 font-medium tracking-tight space-y-2">
                  <li>Flutter / Dart</li>
                  <li>Next.js / TS</li>
                  <li>Flame Engine</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Identity Metadata */}
          <div className="lg:col-span-4 flex flex-col space-y-12 justify-center">
            <div className="relative aspect-square w-full max-w-[280px] lg:max-w-none bg-zinc-50 overflow-hidden">
              <Image
                src="/avatar.jpg"
                alt="Nguyễn Văn Đức"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700 ease-out grayscale hover:grayscale-0"
              />
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-8">
              <div>
                <p className="text-sm font-medium tracking-tight text-zinc-400 mb-1">System 2026</p>
                <p className="text-base font-medium text-zinc-800 tracking-tight">Vietnam</p>
              </div>
              <div>
                <p className="text-sm font-medium tracking-tight text-zinc-400 mb-1">Experience</p>
                <p className="text-base font-medium text-zinc-800 tracking-tight">02 Years</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- SECTION 2: SELECTED WORKS --- */}
        <section className="relative z-10 py-16 md:py-24">
          <div className="mb-16">
            <h2 className="text-sm font-medium tracking-tight text-zinc-400">Selected works</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-24">
            {/* Project 01: Tessera */}
            <div className="group flex flex-col">
              <span className="text-sm font-light text-zinc-400 mb-6 block">01</span>
              <h3 className="text-3xl md:text-4xl font-light tracking-tight text-zinc-900 mb-4 group-hover:text-zinc-500 transition-colors">Tessera Arcade</h3>
              <p className="text-base text-zinc-600 leading-relaxed mb-8 max-w-md">
                Dự án game Arcade lấy cảm hứng từ xếp gạch cổ điển.
                Xây dựng tuyển tập game dựa trên cơ chế tương tác khối.
              </p>
              <div className="mt-auto">
                <div className="flex flex-wrap gap-2 mb-8">
                  {['Flutter', 'Flame', 'Game'].map(tag => (
                    <span key={tag} className="text-xs font-medium text-zinc-500 bg-zinc-100 px-3 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row gap-6">
                  <a href="https://play.google.com/store/apps/details?id=com.duc_innolab.game.tetrafall" className="flex items-center gap-2 text-sm font-medium tracking-tight text-zinc-900 hover:text-zinc-500 transition-colors">Play Store <ArrowUpRight size={16} className="text-zinc-400" /></a>
                  <a href="https://apps.apple.com/vn/app/tessera-block-puzzle-game/id6758011076" className="flex items-center gap-2 text-sm font-medium tracking-tight text-zinc-900 hover:text-zinc-500 transition-colors">App Store <ArrowUpRight size={16} className="text-zinc-400" /></a>
                </div>
              </div>
            </div>

            {/* Project 02: Modipix */}
            <div className="group flex flex-col">
              <span className="text-sm font-light text-zinc-400 mb-6 block">02</span>
              <h3 className="text-3xl md:text-4xl font-light tracking-tight text-zinc-900 mb-4 group-hover:text-zinc-500 transition-colors">Modipix</h3>
              <p className="text-base text-zinc-600 leading-relaxed mb-8 max-w-md">
                Công cụ biên tập ảnh mạnh mẽ với khả năng xử lý LUT chuyên nghiệp.
                Tùy biến bố cục, watermark tự động và mở rộng viền thông minh.
              </p>
              <div className="mt-auto">
                <div className="flex flex-wrap gap-2 mb-8">
                  {['Flutter', 'Image', 'LUT'].map(tag => (
                    <span key={tag} className="text-xs font-medium text-zinc-500 bg-zinc-100 px-3 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
                <a href="https://modipix.app" target="_blank" className="flex items-center gap-2 text-sm font-medium tracking-tight text-zinc-900 hover:text-zinc-500 transition-colors w-fit">Launch App <ArrowUpRight size={16} className="text-zinc-400" /></a>
              </div>
            </div>

            {/* Project 03: CyberSafe */}
            <div className="group flex flex-col">
              <span className="text-sm font-light text-zinc-400 mb-6 block">03</span>
              <h3 className="text-3xl md:text-4xl font-light tracking-tight text-zinc-900 mb-4 group-hover:text-zinc-500 transition-colors">CyberSafe</h3>
              <p className="text-base text-zinc-600 leading-relaxed mb-8 max-w-md">
                Trình quản lý mật khẩu Offline-first. Mã hóa AES-256 cục bộ với Argon2id.
                Bảo mật tuyệt đối, loại bỏ hoàn toàn phụ thuộc máy chủ.
              </p>
              <div className="mt-auto">
                <div className="flex flex-wrap gap-2 mb-8">
                  {['Flutter', 'Security', 'SQL'].map(tag => (
                    <span key={tag} className="text-xs font-medium text-zinc-500 bg-zinc-100 px-3 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
                <a href="https://github.com/dducnv/cybersafe_pro" target="_blank" className="flex items-center gap-2 text-sm font-medium tracking-tight text-zinc-900 hover:text-zinc-500 transition-colors w-fit">View Source <ArrowUpRight size={16} className="text-zinc-400" /></a>
              </div>
            </div>

               {/* Project 04: Grutab */}
            <div className="group flex flex-col">
              <span className="text-sm font-light text-zinc-400 mb-6 block">04</span>
              <h3 className="text-3xl md:text-4xl font-light tracking-tight text-zinc-900 mb-4 group-hover:text-zinc-500 transition-colors">Grutab</h3>
              <p className="text-base text-zinc-600 leading-relaxed mb-8 max-w-md">
               Tối ưu hóa trải nghiệm duyệt web của bạn với tiện ích New Tab đa năng. Hệ thống tự động phân nhóm giúp bạn dễ dàng quản lý và truy cập chớp nhoáng các trang web thường dùng. Đồng thời, tính năng học từ vựng được tích hợp sẵn sẽ biến mỗi lần mở tab mới thành một cơ hội ghi nhớ ngoại ngữ thụ động và tự nhiên.
              </p>
              <div className="mt-auto">
                <div className="flex flex-wrap gap-2 mb-8">
                  {['Web Extension', 'Workflow & Planning'].map(tag => (
                    <span key={tag} className="text-xs font-medium text-zinc-500 bg-zinc-100 px-3 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
                <a href="https://chromewebstore.google.com/detail/gemckigcdeknjmbldiciafomclkoafok?utm_source=dducnv-postfolio" target="_blank" className="flex items-center gap-2 text-sm font-medium tracking-tight text-zinc-900 hover:text-zinc-500 transition-colors w-fit">Web Store<ArrowUpRight size={16} className="text-zinc-400" /></a>
              </div>
            </div>

            {/* Project 05: Battleship */}
            <div className="group flex flex-col">
              <span className="text-sm font-light text-zinc-400 mb-6 block">05</span>
              <h3 className="text-3xl md:text-4xl font-light tracking-tight text-zinc-900 mb-4 group-hover:text-zinc-500 transition-colors">Battleship</h3>
              <p className="text-base text-zinc-600 leading-relaxed mb-8 max-w-md">
                Bắn tàu kinh điển phong cách hiện đại.
                Dàn trận kéo-thả và chiến đấu thời gian thực cực mượt trên Next.js 15.
              </p>
              <div className="mt-auto">
                <div className="flex flex-wrap gap-2 mb-8">
                  {['Next.js 15', 'Supabase', 'Game'].map(tag => (
                    <span key={tag} className="text-xs font-medium text-zinc-500 bg-zinc-100 px-3 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row gap-6">
                  <a href="https://battleship-p2p.vercel.app" target="_blank" className="flex items-center gap-2 text-sm font-medium tracking-tight text-zinc-900 hover:text-zinc-500 transition-colors">Join Battle <ArrowUpRight size={16} className="text-zinc-400" /></a>
                  <a href="https://github.com/dducnv/battleship" target="_blank" className="flex items-center gap-2 text-sm font-medium tracking-tight text-zinc-900 hover:text-zinc-500 transition-colors">View Source <ArrowUpRight size={16} className="text-zinc-400" /></a>
                </div>
              </div>
            </div>

            {/* Project 06: Decopix */}
            <div className="group flex flex-col">
              <span className="text-sm font-light text-zinc-400 mb-6 block">06</span>
              <h3 className="text-3xl md:text-4xl font-light tracking-tight text-zinc-900 mb-4 group-hover:text-zinc-500 transition-colors">Decopix</h3>
              <p className="text-base text-zinc-600 leading-relaxed mb-8 max-w-md">
                Ứng dụng sáng tạo khung ảnh, ghép lưới collage và cắt ảnh đại diện PFP phong cách Neo-Pop.
                Hỗ trợ viền doodle, hiệu ứng in retro và xử lý 100% ngoại tuyến trên thiết bị.
              </p>
              <div className="mt-auto">
                <div className="flex flex-wrap gap-2 mb-8">
                  {['Flutter', 'Photo Frame', 'Collage'].map(tag => (
                    <span key={tag} className="text-xs font-medium text-zinc-500 bg-zinc-100 px-3 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row gap-6">
                  <a href="https://play.google.com/store/apps/details?id=com.ducinnovalab.decopix" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-medium tracking-tight text-zinc-900 hover:text-zinc-500 transition-colors">Play Store <ArrowUpRight size={16} className="text-zinc-400" /></a>
                  <a href="https://apps.apple.com/app/decopix-photo-frame-collage/id6819029781" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-medium tracking-tight text-zinc-900 hover:text-zinc-500 transition-colors">App Store <ArrowUpRight size={16} className="text-zinc-400" /></a>
                </div>
              </div>
            </div>

            {/* Project 07: Unblox - Tap Block Away 3D */}
            <div className="group flex flex-col">
              <span className="text-sm font-light text-zinc-400 mb-6 block">07</span>
              <h3 className="text-3xl md:text-4xl font-light tracking-tight text-zinc-900 mb-4 group-hover:text-zinc-500 transition-colors">Unblox - Tap Block Away 3D</h3>
              <p className="text-base text-zinc-600 leading-relaxed mb-8 max-w-md">
                Game giải đố khối 3D xoay 360 độ với cơ chế Tap-away chiến thuật.
                Giải phóng các khối liên kết qua hơn 20 công trình 3D độc đáo, chơi thư giãn không giới hạn thời gian.
              </p>
              <div className="mt-auto">
                <div className="flex flex-wrap gap-2 mb-8">
                  {['Flutter', '3D Puzzle', 'Game'].map(tag => (
                    <span key={tag} className="text-xs font-medium text-zinc-500 bg-zinc-100 px-3 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-6">
                  <Link href="/unblox-3d" className="flex items-center gap-2 text-sm font-medium tracking-tight text-zinc-900 hover:text-zinc-500 transition-colors">Game Page <ArrowUpRight size={16} className="text-zinc-400" /></Link>
                  <a href="https://play.google.com/store/apps/details?id=com.unblox3d.game" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-medium tracking-tight text-zinc-900 hover:text-zinc-500 transition-colors">Play Store <ArrowUpRight size={16} className="text-zinc-400" /></a>
                  <a href="https://apps.apple.com/app/tap-block-away-3d-unblox/id6827626889" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-medium tracking-tight text-zinc-900 hover:text-zinc-500 transition-colors">App Store <ArrowUpRight size={16} className="text-zinc-400" /></a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
