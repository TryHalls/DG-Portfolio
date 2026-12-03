# Rama `evidence`

Rama huérfana (sin historia común con el código) con las evidencias que `.gitignore` excluye de las ramas de trabajo:

- `research/evidence/` — evidencias originales de REA (incluye `SHA256SUMS`).
- `verification/evidence/` — pruebas visuales de verificación.

Privado. No forma parte de la salida pública del sitio.

## Restaurar en una copia de trabajo

```bash
git fetch origin evidence
git restore --source=origin/evidence --worktree -- research/evidence verification/evidence
```

Para añadir evidencias nuevas: copiar al worktree de esta rama, commit y push.
