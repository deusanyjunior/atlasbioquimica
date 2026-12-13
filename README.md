# Atlas Bioquímico

Site visual para estudo de bioquímica, com mapas metabólicos vetoriais em uma interface navegável e responsiva.

## Conteúdo

### Mapas SVG interativos

- Ciclo de Krebs
- Gliconeogênese
- Glicogênese
- Glicogenólise
- β-oxidação
- Ciclo da ureia
- Via das pentoses-fosfato

Cada mapa permite ampliar, reduzir, arrastar e selecionar uma etapa para consultar reação, enzima, regulação e compartimento celular.

### Caderno de estudos

Dez capítulos cobrem enzimologia, titulação, hemoglobina, lipídios, lipoproteínas, hipóxia, controle hormonal, glicogênio, ACC/malonil-CoA e enzimas reguladoras.

## Executar localmente

Requer Node.js 20 ou superior.

```bash
npm install
npm run dev
```

O terminal mostrará o endereço local, normalmente `http://localhost:5173`.

## Verificar a versão de produção

```bash
npm run lint
npm run build
npm run preview
```

## Publicar no GitHub Pages

O workflow `.github/workflows/deploy-pages.yml` publica automaticamente cada push na branch `main`.

1. Crie um repositório no GitHub e envie este projeto para a branch `main`.
2. No GitHub, abra **Settings → Pages**.
3. Em **Build and deployment → Source**, selecione **GitHub Actions**.
4. Abra a aba **Actions** e acompanhe o workflow **Publicar no GitHub Pages**.

O site usa `HashRouter` e caminhos relativos, portanto funciona tanto em um domínio raiz quanto em `usuario.github.io/nome-do-repositorio/`.

## Publicar no Vercel

Importe o repositório no Vercel. O preset Vite costuma ser detectado automaticamente:

- Build command: `npm run build`
- Output directory: `dist`

Não há variáveis de ambiente nem backend.

## Estrutura

```text
src/
├── components/PathwayDiagram.jsx  # SVG, zoom, pan e seleção
├── data/pathways.js                # Dados das sete vias
├── data/topics.js                  # Dados dos dez capítulos
├── App.jsx                         # Rotas e páginas
├── main.jsx                        # Inicialização
└── styles.css                      # Sistema visual responsivo
```

## Fontes internas

O conteúdo didático foi adaptado dos arquivos:

- `passo_a_passo_das_vias_metabolicas_enzimas_e_regulacao.md`
- `guia_completo_de_bioquimica_metabolismo_enzimologia_e_lipidios.md`

Material destinado a estudo. Não substitui orientação médica ou bibliografia acadêmica revisada.
