# Une los PDF compuestos (hoja de gracias, diseños y dossiers) con sus marcadores.
import os, tempfile
from pypdf import PdfReader, PdfWriter
B = os.path.dirname(os.path.abspath(__file__)); L = B + '/lanzamiento'; P = os.environ.get('PARTS', tempfile.gettempdir())
def join(out, parts):
    w = PdfWriter()
    for title, f in parts:
        n = len(w.pages)
        for pg in PdfReader(f).pages: w.add_page(pg)
        if title: w.add_outline_item(title, n)
    w.compress_identical_objects(); w.write(out); print(os.path.relpath(out, B), len(w.pages))
g = [f'{P}/g{i}.pdf' for i in range(1, 5)]
join(L + '/hoja-gracias.pdf', [(None, x) for x in g])
join(L + '/disenos-tarjetas-pegatinas-gracias.pdf', [('Cómo imprimir', P + '/portada-disenos.pdf'), ('Hoja de gracias A4 color', g[0]), ('Hoja de gracias A5 x2 (recomendada)', g[1]), ('Hoja de gracias A4 ahorro de tinta', g[2]), ('Hoja de gracias A5 x2 ahorro de tinta', g[3]), ('Tarjetas de mensaje', L + '/tarjeta-mensaje.pdf'), ('Pegatinas 50 mm', L + '/pegatina-50mm.pdf'), ('Tarjetas de visita', B + '/tarjetas-visita.pdf')])
join(B + '/costa-clean-dossier-completo.pdf', [('Portada e índice', P + '/portada.pdf'), ('1 · Plan operativo y económico', B + '/plan-negocio.pdf'), ('2 · Escenario sin IVA, local ni gestoría', B + '/costes-sin-iva-local-gestoria.pdf'), ('3 · Kit de marca y lanzamiento', B + '/kit-marca.pdf'), ('4 · Material, proveedores y lanzamiento en Málaga', L + '/material-y-lanzamiento-malaga.pdf'), ('5 · Los seis aromas', L + '/aromas.pdf'), ('6.1 · Flyer A5 buzoneo', L + '/flyer-buzoneo-A5.pdf'), ('6.2 · Cartas de presentación', L + '/carta-presentacion.pdf'), ('6.3 · Tarjeta de mensaje', L + '/tarjeta-mensaje.pdf'), ('6.4 · Pegatinas 50 mm', L + '/pegatina-50mm.pdf'), ('6.5 · Tarjetas de visita', B + '/tarjetas-visita.pdf')])
join(B + '/en/costa-clean-complete-dossier.pdf', [('Cover and contents', P + '/cover.pdf'), ('1 · Operations and financial plan', B + '/en/business-plan.pdf'), ('2 · Brand and launch kit', B + '/en/brand-kit.pdf'), ('3 · Business cards', B + '/en/business-cards.pdf')])
