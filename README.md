# Bora na Cozinha!

Site de receitas e utensílios desenvolvido com HTML, CSS e JavaScript.

## Arquivos principais

- `index.html`: página inicial.
- `utensilios.html`: página da loja.
- `data/recipes.json`: catálogo de receitas.
- `receitas/`: páginas individuais das receitas.
- `css/style.css`: estilos do site.
- `js/script.js`: funcionalidades.

## Atualizar receitas e sitemap

Após alterar `data/recipes.json`, execute na raiz do projeto:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\generate-sitemap.ps1
```
