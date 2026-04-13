# EcoAlerta 🌿

Uma plataforma web para denúncias de crimes ambientais, permitindo que cidadãos contribuam ativamente na proteção do meio ambiente.

## 📋 Sobre o Projeto

O **EcoAlerta** é um sistema web que facilita o registro e acompanhamento de denúncias relacionadas a crimes e irregularidades ambientais. A plataforma conecta cidadãos conscientes com autoridades ambientais competentes, criando um canal direto para proteger florestas, rios, fauna e flora.

### Objetivos

- Facilitar o registro de denúncias ambientais
- Permitir acompanhamento do status das denúncias
- Informar sobre como reportar crimes ambientais
- Centralizar informações e notícias sobre meio ambiente
- Fornecer canais de contato com órgãos ambientais

## ✨ Funcionalidades Principais

### Para Usuários

- 📝 **Registrar Denúncia**: Formulário intuitivo para reportar crimes ambientais com detalhes e localização
- 📊 **Acompanhar Status**: Visualizar denúncias abertas e seus respectivos status
- 📖 **Como Denunciar**: Guia completo sobre o processo de denúncia
- 📰 **Notícias**: Acompanhar notícias sobre temas ambientais
- 📱 **Contatos**: Listagem de canais de contato com autoridades ambientais
- 🔐 **Autenticação**: Sistema de login e cadastro para usuários

### Para Administradores

- 🎛️ **Painel Administrativo**: Gerenciar denúncias e usuários
- ✏️ **Editar Status**: Atualizar o status das denúncias
- 👥 **Gerenciar Dados**: Controle completo das denúncias registradas

## 🛠️ Tecnologias Utilizadas

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Arquitetura**: Componentes reutilizáveis (Nav, Footer)
- **Design**: Responsivo e mobile-first
- **Ícones e Favicon**: Otimizados para múltiplas plataformas

## 📁 Estrutura do Projeto

```
eco-alert/
├── index.html              # Página inicial
├── componentes/            # Componentes reutilizáveis
│   ├── components.js
│   ├── nav/               # Navegação reutilizável
│   │   ├── nav.html
│   │   ├── nav.css
│   │   └── nav.js
│   └── footer/            # Rodapé reutilizável
│       ├── footer.html
│       └── footer.css
├── pages/                 # Páginas da aplicação
│   ├── admin.html         # Painel administrativo
│   ├── cad.html           # Cadastro de usuários
│   ├── login.html         # Login
│   ├── novaDenuncia.html  # Registrar nova denúncia
│   ├── denunciasEmAberto.html  # Listar denúncias abertas
│   ├── denunciaDetalhada.html  # Visualizar denúncia
│   ├── noticias.html      # Notícias
│   ├── comoDenunciar.html # Guia de denúncias
│   └── contato-ambiental.html  # Canais de contato
├── css/                   # Estilos
│   ├── style.css          # Estilos globais
│   ├── admin.css
│   ├── cadastro.css
│   ├── login.css
│   ├── RegistrarDenuncia.css
│   ├── denunciasEmAberto.css
│   ├── denunciaDetalhada.css
│   ├── comoDenunciar.css
│   ├── contato-ambiental.css
│   └── noticias.css
├── js/                    # Scripts JavaScript
│   ├── script.js          # Script global
│   ├── login.js           # Lógica de autenticação
│   ├── admin.js           # Lógica do painel admin
│   ├── denunciaDetalhada.js
│   ├── denunciasEmAberto.js
│   └── scriptDenuncia.js
└── img/                   # Imagens e ícones
    ├── LOGO.svg
    ├── logoLogin.svg
    ├── descarte-irregular.avif
    └── favicon/           # Ícones para múltiplas plataformas
```

## 🚀 Como Usar

### Acessar a Plataforma

1. Abra `index.html` no seu navegador
2. Navegue pelas diferentes seções usando o menu superior

### Registrar uma Denúncia

1. Clique em "DENUNCIAR" ou acesse "Registrar Denúncia"
2. Preencha o formulário com detalhes sobre o crime ambiental
3. Envie para processamento pelas autoridades ambientais

### Acompanhar Status

1. Vá até "Denúncias" no menu
2. Visualize as denúncias abertas
3. Clique em uma denúncia para ver detalhes e status atualizado

### Acessar Painel Administrativo

1. Faça login com as credenciais de administrador
   - **Email**: `admin@admin.com`
   - **Senha**: `admin`
2. Acesse o painel para gerenciar denúncias e usuários

## 🎨 Design e Responsividade

- Interface amigável e intuitiva
- Totalmente responsiva para dispositivos móveis
- Menu móvel com toggle facilitado
- Imagens otimizadas (AVIF, SVG)
- Tema verde/ecológico condizente com a proposta

## 🔐 Segurança

- Sistema de login simples para usuários
- Formulários com validação do lado do cliente
- Dados de denúncias protegidos no painel admin
- Separação clara entre acesso de usuários e administradores

## 📝 Próximos Passos (Sugestões)

- [ ] Implementar backend com banco de dados
- [ ] Validação mais robusta de formulários
- [ ] Sistema de autenticação com hash de senhas
- [ ] Email de confirmação de denúncias
- [ ] Sistema de categorização de denúncias
- [ ] Geolocalização automática
- [ ] Upload de imagens/documentos
- [ ] Dashboard de estatísticas de denúncias
- [ ] Integração com órgãos ambientais

## 👨‍💻 Desenvolvimento

### Modificar Componentes

Os componentes (Nav e Footer) são carregados dinamicamente via JavaScript e podem ser atualizados em:
- `componentes/nav/nav.html`
- `componentes/footer/footer.html`

### Adicionar Novas Páginas

1. Crie o arquivo HTML em `pages/`
2. Crie o arquivo CSS correspondente em `css/`
3. Adicione links na navegação em `componentes/nav/nav.html`
4. Crie script específico em `js/` se necessário

### Estilos Globais

Modifique `css/style.css` para alterar o tema geral da plataforma.

## 📱 Compatibilidade

- ✅ Chrome, Firefox, Safari, Edge (últimas versões)
- ✅ Smartphones e tablets (iOS e Android)
- ✅ Resoluções a partir de 320px (mobile)

## 📄 Licença

Este projeto é de código aberto e pode ser utilizado livremente para fins ambientais e de interesse público.

## 🤝 Contribuintes

Projeto desenvolvido com enfoque em proteção ambiental e cidadania.

## 📞 Contato e Suporte

Para mais informações sobre como denunciar crimes ambientais, consulte a página "Canais de Contato" na plataforma.

---

**EcoAlerta** - *Nosso patrimônio, nossa responsabilidade* 🌍♻️
