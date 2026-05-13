import { useQuery } from '@tanstack/react-query'
import { z } from 'zod'

const stackSchema = z.object({
  name: z.string(),
  status: z.enum(['ready']),
  tools: z.array(z.string()).min(1),
})

const stackQuery = async () => {
  const data = {
    name: 'NetSpecter frontend',
    status: 'ready',
    tools: ['React', 'Vite', 'Tailwind CSS', 'TanStack Query', 'Zod', 'TypeScript'],
  }

  return stackSchema.parse(data)
}

function App() {
  const { data, isLoading } = useQuery({
    queryKey: ['frontend-stack'],
    queryFn: stackQuery,
  })

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(250,204,21,0.2),_transparent_35%),linear-gradient(180deg,_#f6efe3_0%,_#fffdf8_48%,_#f2ede2_100%)] px-6 py-10 text-stone-900 sm:px-10 lg:px-16">
      <section className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-6xl flex-col justify-between overflow-hidden rounded-[2rem] border border-stone-900/10 bg-white/80 shadow-[0_30px_80px_rgba(76,59,36,0.14)] backdrop-blur">
        <div className="grid gap-12 p-8 md:p-12 lg:grid-cols-[1.2fr_0.8fr] lg:p-16">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 rounded-full border border-amber-950/10 bg-amber-100/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-amber-950/70">
              React stack
              <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
            </div>

            <div className="space-y-5">
              <p className="text-sm font-medium uppercase tracking-[0.4em] text-stone-500">
                NetSpecter frontend
              </p>
              <h1 className="max-w-3xl text-5xl leading-none tracking-[-0.06em] text-stone-950 sm:text-6xl lg:text-7xl">
                Vite, Tailwind, Query, and Zod are wired for the UI layer.
              </h1>
              <p className="max-w-2xl text-base leading-8 text-stone-600 sm:text-lg">
                This frontend package now uses React with TypeScript on Vite, Tailwind CSS for styling,
                TanStack Query for async state, and Zod for runtime validation.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {data?.tools.map((tool) => (
                <article
                  key={tool}
                  className="rounded-[1.5rem] border border-stone-900/10 bg-stone-950 px-5 py-5 text-stone-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                >
                  <p className="text-xs uppercase tracking-[0.3em] text-amber-300/80">Enabled</p>
                  <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em]">{tool}</h2>
                </article>
              ))}
            </div>
          </div>

          <aside className="flex flex-col justify-between gap-6 rounded-[1.75rem] border border-stone-900/10 bg-stone-100/80 p-6">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-stone-500">
                Validation sample
              </p>
              <div className="rounded-[1.5rem] bg-white p-5 shadow-sm ring-1 ring-stone-900/5">
                <p className="text-sm text-stone-500">Zod-validated query payload</p>
                <p className="mt-4 text-3xl font-semibold tracking-[-0.05em] text-stone-950">
                  {isLoading ? 'Loading...' : data?.status}
                </p>
                <p className="mt-3 text-sm leading-7 text-stone-600">
                  React Query resolves the initial app state, and Zod enforces the payload shape before the UI reads it.
                </p>
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-dashed border-stone-900/15 bg-white/70 p-5">
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-stone-500">
                Run it
              </p>
              <div className="mt-4 space-y-3 font-mono text-sm text-stone-700">
                <p>bun run frontend:dev</p>
                <p>bun run frontend:build</p>
                <p>bun run frontend:preview</p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  )
}

export default App
