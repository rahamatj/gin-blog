import "./assets/styles.css"

function App() {
  return (
    <>
      <section className="site-container grid gap-10 py-16 lg:grid-cols-[1.15fr_.85fr] lg:items-end lg:py-24">
        <div>
          <p className="eyebrow">Independent journal · Issue 08</p>
          <h1 className="mt-5 max-w-4xl text-5xl leading-[0.94] tracking-tight sm:text-7xl lg:text-8xl">Ideas for a more considered life.</h1>
        </div>
        <div className="border-l border-ink/20 pl-6 lg:mb-2">
          <p className="max-w-md text-lg leading-8 text-ink/70">Stories about creative work, thoughtful spaces, and the quiet choices that shape how we live.</p>
          <a href="#latest" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-moss hover:text-clay">Explore the latest <span aria-hidden="true">↓</span></a>
        </div>
      </section>

      <section className="site-container pb-20" aria-labelledby="featured-heading">
        <article className="group grid overflow-hidden rounded-[2rem] bg-ink text-white shadow-soft lg:grid-cols-[1.15fr_.85fr]">
          <img src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1400&q=85" alt="Sunlit room with a wooden desk and leafy plants" width="1400" height="933" className="h-72 w-full object-cover sm:h-[28rem] lg:h-full" fetchPriority="high" />
          <div className="flex flex-col justify-between p-8 sm:p-12 lg:p-14">
            <div>
              <p className="eyebrow text-[#e9a183]">Field Notes · Design</p>
              <h2 id="featured-heading" className="mt-5 text-4xl leading-tight sm:text-5xl">The rooms that help us think more clearly</h2>
              <p className="mt-6 max-w-lg leading-7 text-white/70">A practical look at light, texture, and the small rituals that turn a workspace into a place of focus.</p>
            </div>
            <div className="mt-10 flex items-center justify-between gap-4 border-t border-white/15 pt-6">
              <span className="text-sm text-white/60">8 min read</span>
              <a href="article.html" className="rounded-full bg-white px-5 py-3 text-sm font-bold text-ink transition-colors hover:bg-sage">Read story <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </article>
      </section>

      <section id="latest" className="bg-white py-20" aria-labelledby="latest-heading">
        <div className="site-container">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow">From the journal</p>
              <h2 id="latest-heading" className="mt-3 text-4xl sm:text-5xl">Latest stories</h2>
            </div>
            <a href="category.html" className="hidden text-sm font-bold text-moss hover:text-clay sm:inline">View all stories →</a>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <article className="card-link">
              <a href="article.html" className="block overflow-hidden rounded-2xl">
                <img src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=85" alt="Geometric concrete building against a blue sky" width="900" height="600" loading="lazy" className="aspect-[3/2] w-full object-cover" />
              </a>
              <p className="eyebrow mt-5">Architecture</p>
              <h3 className="mt-2 text-2xl leading-snug"><a href="article.html" className="hover:text-clay">Why honest materials still matter</a></h3>
              <p className="mt-3 line-clamp-2 leading-7 text-ink/65">The enduring appeal of surfaces that age with grace instead of hiding their history.</p>
              <p className="mt-5 text-sm text-ink/50">June 12, 2026 · 6 min</p>
            </article>

            <article className="card-link">
              <a href="article.html" className="block overflow-hidden rounded-2xl">
                <img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85" alt="Person walking across a misty mountain landscape" width="900" height="600" loading="lazy" className="aspect-[3/2] w-full object-cover" />
              </a>
              <p className="eyebrow mt-5">Wellbeing</p>
              <h3 className="mt-2 text-2xl leading-snug"><a href="article.html" className="hover:text-clay">A slower way to move through the day</a></h3>
              <p className="mt-3 line-clamp-2 leading-7 text-ink/65">What a week of intentional pauses taught us about attention and momentum.</p>
              <p className="mt-5 text-sm text-ink/50">June 4, 2026 · 5 min</p>
            </article>

            <article className="card-link">
              <a href="article.html" className="block overflow-hidden rounded-2xl">
                <img src="https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=900&q=85" alt="Open notebook and coffee on a wooden table" width="900" height="600" loading="lazy" className="aspect-[3/2] w-full object-cover" />
              </a>
              <p className="eyebrow mt-5">Creative Practice</p>
              <h3 className="mt-2 text-2xl leading-snug"><a href="article.html" className="hover:text-clay">The notebook as a place to wander</a></h3>
              <p className="mt-3 line-clamp-2 leading-7 text-ink/65">Five artists share the habits that keep their most useful ideas from slipping away.</p>
              <p className="mt-5 text-sm text-ink/50">May 28, 2026 · 7 min</p>
            </article>
          </div>
          <a href="category.html" className="button-secondary mt-10 sm:hidden">View all stories</a>
        </div>
      </section>

      <section className="site-container py-20" aria-labelledby="newsletter-heading">
        <div className="rounded-[2rem] bg-sage px-7 py-12 sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-16 lg:px-16">
          <div>
            <p className="eyebrow">A letter from Northstar</p>
            <h2 id="newsletter-heading" className="mt-3 text-4xl sm:text-5xl">One thoughtful story, every Sunday.</h2>
          </div>
          <form action="contact.html" method="get" className="mt-8 lg:mt-0 lg:w-full lg:max-w-md">
            <label htmlFor="email" className="text-sm font-bold">Email address</label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" className="field mt-0 min-w-0 flex-1" />
              <button type="submit" className="button-primary shrink-0">Subscribe</button>
            </div>
            <p className="mt-3 text-xs text-ink/55">No noise. No tracking. Unsubscribe anytime.</p>
          </form>
        </div>
      </section>
    </>
  )
}

export default App
