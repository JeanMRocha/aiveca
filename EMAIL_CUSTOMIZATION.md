# 📧 Customização de Emails - Supabase & AIVECA

## Status Atual

Os emails do Supabase estão em **inglês genérico**. Precisamos customizá-los para português e branded AIVECA.

---

## 🔧 Opções de Customização

### Opção 1: Email Templates no Dashboard Supabase (FREE)
**Limitado, mas funciona**

1. Acesse: https://app.supabase.com
2. Projeto → Authentication → Email Templates
3. Customize:
   - `Confirm signup` - Email de confirmação
   - `Magic Link` - Link mágico
   - `Reset Password` - Recuperação de senha
   - `Invite User` - Convite

**Limitações:**
- ❌ Sem HTML completo (só variáveis)
- ❌ Design limitado
- ✅ Tradução para PT-BR funciona

---

### Opção 2: SendGrid Integration (RECOMENDADO)
**Controle total, $20/mês ou free tier com limite**

**Passos:**
1. Criar conta em [SendGrid](https://sendgrid.com) (free: 100 emails/dia)
2. Gerar API Key
3. No Supabase:
   - Authentication → Email Settings
   - Selecionar "SendGrid" como provider
   - Colar API Key
4. Customizar templates no SendGrid com HTML/CSS completo

**Vantagens:**
- ✅ HTML customizado
- ✅ Branding AIVECA completo
- ✅ Rastreamento de aberturas
- ✅ Templates profissionais

---

### Opção 3: Stripe Email + Custom Webhook
**Avançado, máximo controle**

Usar serviço próprio de email + webhook para interceptar eventos Supabase.

---

## 📝 O Que Customizar

### 1️⃣ **Email de Confirmação de Cadastro**
```
Assunto: Bem-vindo à AIVECA! 🌾 Confirme seu email
De: Supabase Auth <noreply@mail.app.supabase.io>

Conteúdo esperado:
- Logo AIVECA
- "Bem-vindo!"
- "Para confirmar seu email, clique no link abaixo"
- Botão com link de confirmação
- Informações sobre AIVECA (o que fazemos)
- Link para contato
```

### 2️⃣ **Email de Recuperação de Senha**
```
Assunto: Redefinir sua senha AIVECA 🔐

Conteúdo:
- Logo AIVECA
- "Esqueceu sua senha?"
- "Clique no link para redefinir"
- Botão com link de reset
- "Este link expira em 1 hora"
- Suporte: support@aiveca.com
```

### 3️⃣ **Email de Link Mágico** (se usar)
```
Assunto: Seu link de acesso AIVECA

Conteúdo:
- Logo
- "Clique para entrar"
- Botão mágico
- Segurança: "Você não pediu? Ignore este email"
```

---

## 🚀 Implementação Recomendada

### **Curto Prazo (Agora)**
1. Customizar templates básicos no dashboard Supabase
2. Adicionar tradução PT-BR
3. Adicionar link "Saiba mais sobre AIVECA"

### **Médio Prazo (Semana que vem)**
1. Integrar SendGrid (free tier)
2. Criar templates HTML branded
3. Adicionar logo AIVECA
4. Personalizar de cada email

### **Longo Prazo (Antes de launch)**
1. Domínio de email próprio (@aiveca.com.br)
2. Whitelabel em SendGrid
3. Rastreamento de engajamento

---

## 📋 Checklist

- [ ] Acessar Supabase Email Templates
- [ ] Traduzir emails para PT-BR
- [ ] Adicionar informações AIVECA
- [ ] Testar enviando emails
- [ ] (Opcional) Migrar para SendGrid
- [ ] Criar templates branded com logo

---

## 🔗 Links Úteis

- [Supabase Email Templates Docs](https://supabase.com/docs/guides/auth/auth-smtp)
- [SendGrid Setup](https://supabase.com/docs/guides/auth/auth-smtp)
- [Email Best Practices](https://mailchimp.com/resources/email-marketing-basics/)

---

## 💬 Próximos Passos

Você quer que eu:
1. ✅ Crie templates HTML branded para SendGrid?
2. ✅ Documente o processo de integração SendGrid passo a passo?
3. ✅ Configure no painel Supabase (requer acesso)?
