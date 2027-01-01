# Correções da auditoria SEO (Semrush, 01/01/2027)

## Contexto
Primeira auditoria do Semrush após o site entrar no ar: Site Health 67%, 26 links internos quebrados, títulos/metas duplicados, sem sitemap, robots gerenciado do Cloudflare com erro de formato, www/raiz sem canonical. Pacote aprovado pelo Jean em 01/01/2027.

## Mudanças
- `app/layout.tsx`: metadataBase, canonical e template de título "%s | AIVECA Consultoria" (home mantém o título padrão).
- Título/meta próprios: home, serviços, sobre, blog; contato/login/cadastro via `layout.tsx` do segmento (páginas cliente, sem conversão). Login/cadastro com noindex.
- `app/admin/layout.tsx` e `app/portal/layout.tsx`: robots noindex/nofollow.
- `app/robots.ts`: allow /, disallow /admin /portal /login /cadastro, sitemap declarado. Substitui a dependência do robots gerenciado do Cloudflare.
- `app/sitemap.ts`: rotas públicas + 4 posts mock do blog.
- Links quebrados: removido /educacional do menu, do footer e do CTA do blog (rota inexistente; criar a página é decisão futura). Botões "Novo Material"/"Novo Ticket" do admin apontavam para /admin/conteudo/novo e /admin/tickets/novo (rotas inexistentes) e agora apontam para as listagens correspondentes até as telas de criação existirem.
- Serviços (pedido do Jean em 01/01/2027): valor exibido como "Sob consulta" em todos os cards de /servicos e prazos removidos da exibição; campos price/deadline do mock mantidos sem uso na tela.
- `public/llms.txt`: resumo e links públicos principais.

## Consequências / fora desta PR
- Redirect 301 www → aiveca.com.br é configuração do Coolify/Traefik, fora do repositório.
- Após merge + deploy, rodar nova auditoria no Semrush e comparar com os 67%.
- Avisos de pouco texto nas páginas seguem para uma etapa de conteúdo.
