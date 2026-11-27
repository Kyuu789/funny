import { imageUrl } from '../lib/content'

export default function Background() {
  return (
    <>
      <div
        className="fixed inset-0 -z-20 overflow-hidden"
        style={{
          background:
            'radial-gradient(125% 95% at 50% 0%, #FAFDF7 0%, #EDF5E5 40%, #DCEBD1 100%)',
        }}
      >
        <div
          className="absolute -inset-[3%] bg-cover bg-center opacity-20 mix-blend-multiply"
          style={{
            backgroundImage: `url(${imageUrl('forest-fog.webp')})`,
            filter: 'blur(2px) saturate(.7) brightness(1.45) contrast(.88)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(50% 42% at 18% 16%, rgba(255,255,255,.75), transparent 70%), radial-gradient(45% 38% at 84% 28%, rgba(203,217,224,.42), transparent 72%), radial-gradient(42% 40% at 52% 94%, rgba(235,211,214,.34), transparent 75%), linear-gradient(180deg, rgba(250,253,246,.6) 0%, rgba(247,251,241,.14) 34%, rgba(220,235,209,.8) 100%)',
          }}
        />
      </div>
      <div className="grain-layer" />
    </>
  )
}
