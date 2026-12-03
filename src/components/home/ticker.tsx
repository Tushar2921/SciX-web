const topics = [
  'Study design',
  'Molecular biology',
  'PCR & qPCR',
  'Diagnostic assay support',
  'NGS & RNA-Seq analysis',
  'Bioinformatics',
  'Biostatistics',
  'Dissertation support',
  'Scientific writing',
]

export function CapabilityTicker() {
  return (
    <div className="border-y border-[#dfe3d8] bg-[#f4f4ef]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-5 gap-y-2 px-5 py-5 sm:px-8">
        {topics.map((topic, index) => (
          <span key={topic} className="inline-flex items-center gap-5 text-xs font-medium tracking-wide text-[#526257] sm:text-sm">
            {topic}
            {index < topics.length - 1 && <span className="h-1 w-1 rounded-full bg-[#9daa91]" aria-hidden="true" />}
          </span>
        ))}
      </div>
    </div>
  )
}
