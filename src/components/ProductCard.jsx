import { useState } from "react"

export default function ProductCard({products}) {

  console.log(products)
  const [countries, setCountries] = useState([])
  const [query, setQuery] = useState("")
  const [region, setRegion] = useState("All")

  const normalized = (s) => s?.toLowerCase?.() ?? ""
  const regions = ["All", ...Array.from(new Set((products || []).map(p => p.region).filter(Boolean)))]
  const filteredProducts = (products || []).filter(p => normalized(p.name.common).includes(normalized(query)) && (region === "All" || p.region === region))
  const flagMap = new Map((products || []).map(p => [p.name.common, p.flags?.svg || p.flags?.png]))

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h2 className="text-white mb-2">Favourites:</h2>
        {countries.length === 0 ? (
          <div className="text-gray-300 italic">Press the Add button on any country to display it here</div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {countries.map((g, i) => (
              <span key={i} className="bg-blue-800 text-white px-3 py-1 rounded text-sm flex items-center gap-2">
                {flagMap.get(g) ? (
                  <img src={flagMap.get(g)} alt={`${g} flag`} className="w-5 h-3 object-cover rounded-sm" />
                ) : null}
                <span>• {g}</span>
                <button
                  aria-label={`Remove ${g} from favourites`}
                  onClick={() => setCountries(prev => prev.filter(c => c !== g))}
                  className="ml-2 text-xs text-gray-200 hover:text-white focus:outline-none"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:gap-4">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search countries..."
          className="flex-1 w-full sm:w-auto px-3 py-2 rounded border focus:outline-none focus:ring-2 focus:ring-blue-600 bg-gray-900"
        />

        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="mt-3 sm:mt-0 px-3 py-2 rounded border bg-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
        >
          {regions.map(r => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-white">No countries found.</div>
      ) : (
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredProducts.map(product => {
            const isAdded = countries.includes(product.name.common)
            return (
              <div key={product.name.common} className="bg-blue-900 p-4 rounded-sm flex flex-col justify-between">
                <div className="flex items-center gap-3">
                  {product.flags?.svg || product.flags?.png ? (
                    <img src={product.flags.svg || product.flags.png} alt={`${product.name.common} flag`} className="w-12 h-8 object-cover rounded-sm" />
                  ) : null}
                  <div className="text-white text-base sm:text-lg">{product.name.common}</div>
                </div>

                <button
                  disabled={isAdded}
                  onClick={() => setCountries(prev => prev.includes(product.name.common) ? prev : [product.name.common, ...prev])}
                  className={`mt-4 self-start px-5 py-1 rounded text-sm ${isAdded ? 'bg-gray-900 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800'}`}>
                  {isAdded ? 'Added' : 'Add'}
                </button>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
