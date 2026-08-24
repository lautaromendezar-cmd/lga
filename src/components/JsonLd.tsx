/**
 * Inyecta un bloque JSON-LD. Server Component: no suma un byte al bundle.
 * El contenido sale de `src/data/`, no de input de usuario; el escape de `<`
 * es la precaución estándar para no poder cerrar el <script> desde el JSON.
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
