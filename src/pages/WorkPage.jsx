import { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight } from '@phosphor-icons/react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import SeoHead from '../components/SeoHead';
import { FolderCard, FolderBadge } from '../components/NudgePrimitives';
import { SkeletonImg } from '../components/SkeletonUI';
import { CASE_STUDIES, IMAGES } from '../data/portfolioData';

export default function WorkPage() {
  const pageRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.cs-index-reveal',
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.09,
            ease: 'power3.out',
          }
        );
      });
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.cs-index-reveal', { y: 0, opacity: 1 });
      });
      return () => mm.revert();
    },
    { scope: pageRef }
  );

  const cards = [
    {
      ...CASE_STUDIES[0],
      tab: 'FREELANCE · UX AUDIT',
      renderPreview: () => (
        <SkeletonImg
          src={IMAGES.deshProjectCover}
          alt="Desh Keyboard onboarding preview on smartphone"
          loading="eager"
          className="h-full w-full object-cover object-[45%_42%] scale-[1.14]"
        />
      ),
    },
    {
      ...CASE_STUDIES[1],
      tab: 'PRODUCT UX · WEB APP',
      renderPreview: () => (
        <SkeletonImg
          src={IMAGES.samsgecProjectCover}
          alt="Samsgec KTU Result parser preview on laptop"
          loading="eager"
          className="h-full w-full object-cover object-[48%_46%] scale-[1.14]"
        />
      ),
    },
  ];

  return (
    <div ref={pageRef} className="min-h-screen bg-white text-[#111212]">
      <SeoHead
        title="Case Studies — UX/UI & Product Design Portfolio by Ronnie Rappai"
        description="Explore UX/UI and Digital Product Design case studies by Ronnie Rappai, including the Desh Keyboard UX audit and Samsgec academic automation platform."
        path="/work"
        pageType="CollectionPage"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Case Studies', path: '/work' },
        ]}
      />
      <SiteHeader />

      <main className="overflow-x-clip w-full max-w-full nudge-grid-canvas pt-12 pb-20">
        <div className="mx-auto max-w-[1260px] px-4 md:px-10">
          <div className="cs-index-reveal mb-12 md:mb-16">
            <h1 className="font-display text-[clamp(3rem,8.2vw,6.8rem)] font-bold uppercase leading-[0.88] tracking-[-0.02em] text-[#111212]">
              CASE STUDIES
              <span className="sr-only">
                {' '}
                — UX/UI &amp; Product Design Portfolio by Ronnie Rappai
              </span>
            </h1>
            <p className="mt-4 max-w-2xl font-editorial text-[18px] text-[#454747]">
              Deep-dive usability audits, accessible onboarding, and product workflow
              automation built for clarity and real-world speed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 grid-flow-dense gap-8 md:gap-10">
            {cards.map((item) => (
              <Link
                key={item.id}
                to={item.route}
                className="cs-index-reveal group block"
              >
                <FolderCard
                  tabLabel={item.tab}
                  tabOffsetIndex={0}
                  bgColor="#F1F2F3"
                  textColor="#111212"
                >
                  <div className="p-5 md:p-7 flex flex-col justify-between">
                    <div className="aspect-square sm:aspect-[4/3] md:aspect-[5/4] w-full overflow-hidden border border-[#111212]/10 bg-white">
                      {item.renderPreview()}
                    </div>

                    <div className="mt-6">
                      <div className="flex items-start justify-between gap-4">
                        <h2 className="font-editorial text-[28px] md:text-[34px] font-medium leading-[1.1] tracking-[-0.03em] text-[#111212]">
                          {item.title}
                        </h2>
                        <ArrowUpRight
                          size={22}
                          weight="bold"
                          className="shrink-0 mt-1 text-[#111212] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </div>

                      <p className="mt-3 font-editorial text-[15px] leading-[1.45] text-[#454747]">
                        {item.summary}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <FolderBadge
                            key={tag}
                            label={tag}
                            bg="#FFFFFF"
                            text="#111212"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </FolderCard>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
