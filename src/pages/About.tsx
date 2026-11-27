import PaperCard from '../components/PaperCard'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import { site } from '../lib/content'

export default function About() {
  const { about } = site

  return (
    <section className="px-5 pb-6 pt-28 md:px-8 md:pt-36">
      <div className="mx-auto max-w-[780px]">
        <Reveal>
          <SectionHead kicker={about.kicker} title={about.title} description={about.sub} />
        </Reveal>

        <Reveal delay={0.08} className="mt-10">
          <PaperCard tape="left" innerClassName="px-6 py-10 md:px-14 md:py-14">
            <div className="space-y-9">
              {about.blocks.map((block) => (
                <div key={block.heading}>
                  <h3 className="mb-4 font-serif text-[21px] tracking-[.1em] text-ink">
                    {block.heading}
                  </h3>
                  {block.paragraphs?.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 24)}
                      className="mb-3.5 text-[14px] leading-[2.1] tracking-[.02em] text-ink-soft md:text-[14.5px]"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {block.list && (
                    <ul className="space-y-2">
                      {block.list.map((item) => (
                        <li
                          key={item}
                          className="relative pl-4 text-[13.5px] leading-[2.05] text-ink-soft"
                        >
                          <span className="absolute left-0 top-[.95em] h-px w-[7px] bg-gold" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-10 border-t border-dashed border-gold/50 pt-7">
              <p className="whitespace-pre-line font-serif text-[14.5px] leading-[2.2] tracking-[.06em] text-ink/70">
                {about.quote}
              </p>
            </div>
          </PaperCard>
        </Reveal>
      </div>
    </section>
  )
}
