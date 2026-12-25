import Dialog from './Dialog.jsx'

export default function QuickView({ product: p, onClose, onInquire }) {
  return (
    <Dialog open={!!p} onClose={onClose} labelledBy="izdelek-naslov" className="max-w-5xl">
      {p && (
        <div className="grid md:grid-cols-[1.1fr_1fr] md:grid-rows-[auto_1fr]">
          <img src={p.image} alt={p.alt} width="1200" height="900" className="aspect-[4/3] w-full object-cover" />
          <div className="px-6 pt-6 md:px-9 md:pt-14">
            <h2 id="izdelek-naslov" className="text-2xl leading-tight font-bold tracking-[-0.025em] md:text-3xl">
              {p.name}
            </h2>
            <p className="mt-2 text-lg font-semibold text-oak-deep">{p.price}</p>
            <p className="mt-4 leading-relaxed text-muted">{p.description}</p>
            <dl className="mt-6 border-t border-line text-[0.9375rem]">
              {[
                ['Les', p.spec],
                ['Dimenzije', p.dimensions],
                ['Rok izdelave', p.lead],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-line py-3">
                  <dt className="text-muted">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="px-6 pt-6 md:p-8">
            <h3 className="text-base font-bold">Materiali in izvedba</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-[0.9375rem] leading-relaxed text-muted marker:text-oak">
              {p.materials.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
          <div className="self-end p-6 md:px-9 md:pb-9">
            <button type="button" onClick={() => onInquire(p.name)} className="btn btn-solid w-full">
              Povprašaj za ta izdelek
            </button>
          </div>
        </div>
      )}
    </Dialog>
  )
}
