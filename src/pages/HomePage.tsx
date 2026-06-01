import type { Page } from '@/types'
import { Button } from '@/components/ui/Button'
import { categories, ASSETS } from '@/data/store'

interface HomePageProps {
  onNavigate: (page: Page) => void
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <section className="space-y-16">
      <div className="overflow-hidden rounded-[2rem] bg-[#60371b] text-white shadow-2xl">
        <div className="relative px-6 py-16 sm:px-10 lg:px-14">
          <div className="absolute inset-0 opacity-20">
            <img src={ASSETS.hero} alt="Jawbone hero" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-slate-950/60" />
          </div>
          <div className="relative mx-auto max-w-3xl space-y-6 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-[#dcb375]">Wholesale distribution</p>
            <h1 className="text-4xl font-semibold sm:text-5xl">Reliable materials and logistics for modern contractors</h1>
            <p className="mx-auto max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
              Jawbone combines curated wholesale supply with streamlined ordering and transparent delivery so teams can focus on building.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Button onClick={() => onNavigate('shop')}>Browse products</Button>
              <Button variant="outline" onClick={() => onNavigate('cart')}>
                View cart
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="rounded-3xl bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">Designed for professional buyers</h2>
          <p className="mt-4 text-slate-600 leading-7">
            Jawbone offers a clear product catalogue, trusted stock availability, and a frictionless checkout workflow that supports both contractors and retail partners.
          </p>
          <ul className="mt-8 space-y-4 text-slate-700">
            <li className="rounded-2xl border border-slate-200 bg-slate-50 p-4">Fast access to curated construction and landscaping supplies.</li>
            <li className="rounded-2xl border border-slate-200 bg-slate-50 p-4">Real-time stock status and contractor pricing previews.</li>
            <li className="rounded-2xl border border-slate-200 bg-slate-50 p-4">Easy order review with cart summaries and cost projections.</li>
          </ul>
        </div>
        <div className="grid gap-4">
          {categories.map((category) => (
            <article key={category.id} className="group overflow-hidden rounded-3xl shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <img src={category.image} alt={category.name} className="h-48 w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="bg-white p-6">
                <h3 className="text-xl font-semibold text-slate-900">{category.name}</h3>
                <p className="mt-3 text-slate-600 text-sm">Browse product bundles and materials tailored for {category.name.toLowerCase()}.</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
