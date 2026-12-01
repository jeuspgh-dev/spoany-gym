import React, { useState } from 'react';
import { SOCIAL_POSTS } from '../data/socialProof';
import { SocialPost } from '../types';
import {
  Heart,
  MessageCircle,
  Share2,
  Sparkles,
  Camera,
  CheckCircle2,
  UploadCloud,
  X,
  Award,
  Flame,
  ArrowRight,
} from 'lucide-react';
import { playSuccessChime } from '../utils/sound';

interface SocialProofGalleryProps {
  onShowToast: (title: string, msg: string) => void;
}

export const SocialProofGallery: React.FC<SocialProofGalleryProps> = ({
  onShowToast,
}) => {
  const [posts, setPosts] = useState<SocialPost[]>(SOCIAL_POSTS);
  const [activeCategory, setActiveCategory] = useState<string>('전체');
  const [selectedPost, setSelectedPost] = useState<SocialPost | null>(null);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);

  // New post submission form state
  const [newCaption, setNewCaption] = useState('');
  const [newBranch, setNewBranch] = useState('강남역점 24H');
  const [authorName, setAuthorName] = useState('');

  const filteredPosts = posts.filter((post) => {
    if (activeCategory === '전체') return true;
    return post.category === activeCategory;
  });

  const handleToggleLike = (postId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          const isLiked = !post.isLiked;
          const likes = isLiked ? post.likes + 1 : post.likes - 1;
          if (isLiked) {
            onShowToast('좋아요를 눌렀습니다!', `${post.authorHandle} 님의 운동을 응원합니다 🔥`);
          }
          return { ...post, isLiked, likes };
        }
        return post;
      })
    );
  };

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCaption.trim()) return;

    const newPost: SocialPost = {
      id: `post-${Date.now()}`,
      authorHandle: `@${authorName ? authorName.toLowerCase().replace(/\s+/g, '_') : 'my_fit_life'}`,
      authorName: authorName || '스포애니 회원',
      authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&fm=webp&w=150&q=80',
      branchName: newBranch,
      imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&fm=webp&w=800&q=80',
      caption: newCaption,
      tags: ['#오운완', '#스포애니챌린지', '#30일연장권획득', '#득근'],
      likes: 1,
      commentsCount: 0,
      timeAgo: '방금 전',
      category: '오운완인증',
      verifiedMember: true,
      isLiked: true,
    };

    setPosts([newPost, ...posts]);
    setIsSubmitModalOpen(false);
    setNewCaption('');
    setAuthorName('');
    playSuccessChime();
    onShowToast('챌린지 인증 완료! 🎉', '+30일 이용권 연장 쿠폰이 회원 계정에 적립되었습니다.');
  };

  return (
    <section id="social-proof" className="py-28 sm:py-36 bg-[#141418] border-t border-white/5 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-[#E50914]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E50914]/15 border border-[#E50914]/40 text-[#E50914] text-xs font-black uppercase tracking-[0.2em] shadow-sm">
              <Camera className="w-3.5 h-3.5" />
              <span>REAL-TIME #오운완 COMMUNITY</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight tracking-tight">
              회원들이 직접 증명하는<br />
              <span className="text-gradient-red">실시간 #오운완 챌린지 피드</span>
            </h2>

            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              전국 100여 개 지점에서 매일 쏟아지는 120만 회원들의 생생한 운동 인증과 변화의 순간들을 실시간으로 만나보세요.
            </p>
          </div>

          {/* Action Button: Participate in Challenge */}
          <button
            onClick={() => setIsSubmitModalOpen(true)}
            className="self-start md:self-auto bg-gradient-to-r from-amber-500 via-[#E50914] to-[#E50914] hover:brightness-110 text-white font-black px-6 py-3.5 rounded-2xl shadow-glow text-xs sm:text-sm flex items-center gap-2 transform hover:scale-[1.02] transition-all cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-4 h-4 text-amber-200" />
            <span>나도 #오운완 인증하고 1개월 연장 받기</span>
          </button>
        </div>

        {/* Category Filter Tags */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {['전체', '오운완인증', '바디프로필', 'PT후기', 'GX수업'].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-[#E50914] text-white border-[#E50914] shadow-md scale-105'
                  : 'glass-card border-white/5 text-zinc-400 hover:text-white hover:border-white/20'
              }`}
            >
              #{cat}
            </button>
          ))}
        </div>

        {/* Social Feed Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className="glass-card rounded-3xl overflow-hidden border border-white/10 hover:border-[#E50914]/40 transition-all duration-300 group cursor-pointer flex flex-col justify-between shadow-lg"
            >
              {/* Post Header */}
              <div className="p-4 flex items-center justify-between border-b border-white/5 bg-white/5">
                <div className="flex items-center gap-2.5">
                  <img
                    src={post.authorAvatar}
                    alt={post.authorName}
                    loading="lazy"
                    decoding="async"
                    className="w-9 h-9 rounded-full object-cover border border-[#E50914]/40"
                  />
                  <div>
                    <div className="text-xs font-bold text-white flex items-center gap-1">
                      <span>{post.authorHandle}</span>
                      {post.verifiedMember && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      )}
                    </div>
                    <span className="text-[10px] text-zinc-400 block">{post.branchName}</span>
                  </div>
                </div>

                <span className="text-[10px] text-zinc-500 font-medium">{post.timeAgo}</span>
              </div>

              {/* Post Image (WebP optimized) */}
              <div className="relative aspect-[4/3] overflow-hidden bg-zinc-900">
                <img
                  src={post.imageUrl}
                  alt={post.caption}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Category Badge overlay */}
                <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10 text-[10px] font-bold text-white flex items-center gap-1">
                  <Flame className="w-3 h-3 text-[#E50914]" />
                  <span>#{post.category}</span>
                </div>
              </div>

              {/* Post Body & Actions */}
              <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between">
                <p className="text-xs text-zinc-300 line-clamp-2 leading-relaxed">
                  {post.caption}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1">
                  {post.tags.map((tag, i) => (
                    <span key={i} className="text-[10px] text-zinc-400 font-medium">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Interaction Footer */}
                <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs text-zinc-400">
                  <div className="flex items-center gap-4">
                    {/* Like button */}
                    <button
                      onClick={(e) => handleToggleLike(post.id, e)}
                      className={`flex items-center gap-1.5 transition-colors cursor-pointer ${
                        post.isLiked ? 'text-[#E50914] font-bold' : 'hover:text-white'
                      }`}
                    >
                      <Heart
                        className={`w-4 h-4 ${post.isLiked ? 'fill-current text-[#E50914]' : ''}`}
                      />
                      <span>{post.likes}</span>
                    </button>

                    {/* Comment counter */}
                    <div className="flex items-center gap-1.5">
                      <MessageCircle className="w-4 h-4 text-zinc-400" />
                      <span>{post.commentsCount}</span>
                    </div>
                  </div>

                  <span className="text-[11px] text-[#E50914] font-semibold group-hover:translate-x-0.5 transition-transform">
                    자세히 보기 &rarr;
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Post Detail Modal */}
        {selectedPost && (
          <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
            <div className="glass-card rounded-3xl max-w-xl w-full border border-white/20 overflow-hidden shadow-2xl relative bg-[#18181C] animate-in fade-in zoom-in-95 duration-200">
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 z-10 text-white bg-black/60 p-2 rounded-full hover:bg-black/90 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-[16/10] bg-zinc-900 relative">
                <img
                  src={selectedPost.imageUrl}
                  alt={selectedPost.caption}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={selectedPost.authorAvatar}
                      alt={selectedPost.authorName}
                      className="w-10 h-10 rounded-full object-cover border border-[#E50914]"
                    />
                    <div>
                      <div className="text-sm font-bold text-white flex items-center gap-1.5">
                        <span>{selectedPost.authorName}</span>
                        <span className="text-zinc-400 text-xs font-normal">
                          {selectedPost.authorHandle}
                        </span>
                      </div>
                      <div className="text-xs text-[#E50914] font-medium">
                        스포애니 {selectedPost.branchName} 인증 회원
                      </div>
                    </div>
                  </div>

                  <span className="text-xs text-zinc-500">{selectedPost.timeAgo}</span>
                </div>

                <p className="text-sm text-zinc-200 leading-relaxed">
                  {selectedPost.caption}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {selectedPost.tags.map((t, idx) => (
                    <span
                      key={idx}
                      className="bg-white/5 border border-white/10 text-amber-400 text-xs px-2.5 py-1 rounded-md"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <button
                    onClick={(e) => handleToggleLike(selectedPost.id, e)}
                    className="flex items-center gap-2 text-sm font-bold text-white bg-white/10 px-4 py-2 rounded-xl hover:bg-white/20 transition-colors cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        selectedPost.isLiked ? 'fill-current text-[#E50914]' : ''
                      }`}
                    />
                    <span>좋아요 {selectedPost.likes}개</span>
                  </button>

                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(window.location.href);
                      onShowToast('게시물 링크 복사', '클립보드에 피드 링크가 복사되었습니다.');
                    }}
                    className="text-xs text-zinc-400 hover:text-white flex items-center gap-1.5 p-2 cursor-pointer"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>공유하기</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Upload Modal: #오운완 인증 참여 */}
        {isSubmitModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
            <div className="glass-card rounded-3xl max-w-md w-full p-6 sm:p-7 border border-white/20 relative bg-[#18181C] space-y-5 animate-in fade-in zoom-in-95 duration-200">
              <button
                onClick={() => setIsSubmitModalOpen(false)}
                className="absolute top-5 right-5 text-zinc-400 hover:text-white p-1 rounded-full cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-500/20 text-amber-400 text-[11px] font-bold">
                  <Award className="w-3.5 h-3.5" />
                  <span>30일 무료 연장권 증정 이벤트</span>
                </div>
                <h3 className="text-xl font-black text-white">#오운완 챌린지 인증하기</h3>
                <p className="text-xs text-zinc-400">
                  오늘의 운동 인증샷을 등록하면 스포애니 멤버십 1개월 무료 연장 쿠폰이 즉시 발급됩니다.
                </p>
              </div>

              <form onSubmit={handleUploadSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-zinc-300 mb-1.5">
                    회원 성명 또는 닉네임
                  </label>
                  <input
                    type="text"
                    required
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="홍길동 (또는 @my_insta)"
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E50914]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-300 mb-1.5">
                    이용 중인 스포애니 지점
                  </label>
                  <select
                    value={newBranch}
                    onChange={(e) => setNewBranch(e.target.value)}
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E50914]"
                  >
                    <option>강남역점 24H</option>
                    <option>판교역점 24H</option>
                    <option>신촌점 24H</option>
                    <option>여의도점</option>
                    <option>오산시청점 24H</option>
                    <option>역삼점 24H</option>
                    <option>건대입구점 24H</option>
                    <option>송파방이점 24H</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-300 mb-1.5">
                    오늘의 운동 한 줄 일기 / 꿀팁
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={newCaption}
                    onChange={(e) => setNewCaption(e.target.value)}
                    placeholder="오늘 오운완! 등운동 루틴과 스포애니 사우나 최고예요 🔥"
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-[#E50914]"
                  />
                </div>

                <div className="bg-white/5 p-4 rounded-xl border border-dashed border-white/20 text-center space-y-1.5">
                  <UploadCloud className="w-7 h-7 text-[#E50914] mx-auto" />
                  <div className="text-xs font-bold text-white">운동 인증 사진 자동 등록 완료</div>
                  <div className="text-[11px] text-zinc-500">카메라 또는 앨범에서 선택 가능</div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#E50914] hover:bg-[#C10711] text-white font-black py-3.5 rounded-xl text-sm shadow-glow flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>인증 등록하고 1개월 연장권 받기</span>
                </button>
              </form>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
