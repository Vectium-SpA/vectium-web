"""Compara dos mediciones de medir.py. Uso: comparar.py <antes> <después> [<antes otra vez>]

Con la tercera (el mismo sitio de antes, medido de nuevo) descarta lo que cambia solo: adornos
que flotan y se miden en otro punto de su animación.
"""
import json, sys

m = [json.load(open(f"{x}/medidas.json")) for x in sys.argv[1:4]]
a, b, a2 = m[0], m[1], (m[2] if len(m) > 2 else m[0])
mal = 0
for k in sorted(a):
    x, y, z = a[k], b[k], a2[k]
    flota = {i for i, (p, q) in enumerate(zip(x["el"], z["el"])) if p != q}
    dif = [i for i, (p, q) in enumerate(zip(x["el"], y["el"])) if p != q and i not in flota]
    # lo que flota solo puede diferir en posición, no en letra, color ni estructura
    estilo = [i for i, (p, q) in enumerate(zip(x["el"], y["el"])) if p.split("|")[0::1][5:] != q.split("|")[5:]]
    otros = [c for c in ("estado", "url", "titulo", "html", "alto", "body") if x[c] != y[c] and x[c] == z[c]]
    if dif or estilo or otros or len(x["el"]) != len(y["el"]):
        mal += 1
        print("DISTINTO", k, len(x["el"]), len(y["el"]), len(dif), len(estilo), otros, [(x["el"][i], y["el"][i]) for i in (estilo or dif)[:2]])
print(len(a), "comparadas;", mal, "distintas")
