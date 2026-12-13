export const topics = [
  {
    slug: 'km-enzimologia', number: '01', title: 'Kₘ baixo e Kₘ alto', eyebrow: 'Enzimologia', color: '#7dd3fc',
    intro: 'Kₘ é a concentração de substrato em que a velocidade atinge metade de Vmáx. Quando a etapa catalítica é limitante, um Kₘ menor costuma indicar maior afinidade aparente.',
    takeaways: ['Kₘ baixo → pouca concentração basta para ocupar a enzima', 'Kₘ alto → a velocidade responde a grandes variações de substrato', 'Kₘ não é uma medida universal de afinidade em todo mecanismo enzimático'],
    sections: [
      { title: 'Hexoquinase: prioridade aos tecidos', body: 'A hexoquinase tem Kₘ para glicose em torno de 0,1 mM. Ela trabalha perto da saturação mesmo quando a glicemia cai, garantindo a fosforilação de glicose em tecidos periféricos. A glicose-6-fosfato inibe a enzima por feedback.' },
      { title: 'Glicoquinase: sensor de abundância', body: 'A glicoquinase hepática e pancreática tem Kₘ em torno de 10 mM. Sua atividade aumenta após refeições, quando a glicose portal sobe. No fígado, isso favorece glicogênese; nas células β, ajuda a acoplar glicose à secreção de insulina.' },
      { title: 'Leitura da curva', body: 'Na curva de Michaelis–Menten, localize Vmáx no platô, encontre ½Vmáx no eixo vertical e projete até o eixo de substrato. Essa concentração é o Kₘ.' },
    ],
    compare: [{ label: 'Afinidade aparente', left: 'Alta', right: 'Baixa' }, { label: '[S] para ½Vmáx', left: 'Pequena', right: 'Grande' }, { label: 'Exemplo', left: 'Hexoquinase', right: 'Glicoquinase' }], compareLabels: ['Kₘ baixo', 'Kₘ alto'],
  },
  {
    slug: 'titulacao-protonacao', number: '02', title: 'Protonação e titulação', eyebrow: 'Equilíbrio ácido-base', color: '#c4b5fd',
    intro: 'O pKₐ é o pH em que as formas protonada e desprotonada aparecem em proporções iguais. Comparar pH e pKₐ permite prever a carga de grupos ionizáveis.',
    takeaways: ['pH < pKₐ → predomina a forma protonada', 'pH > pKₐ → predomina a forma desprotonada', 'A melhor região tampão fica aproximadamente em pKₐ ± 1'],
    sections: [
      { title: 'Como ler a titulação', body: 'No gráfico pH × equivalentes de OH⁻, os platôs são regiões tampão. O centro de cada platô corresponde a um pKₐ. As subidas íngremes ficam nos pontos de equivalência.' },
      { title: 'Cargas dos grupos', body: 'Carboxila protonada é –COOH, neutra; desprotonada é –COO⁻. Amina protonada é –NH₃⁺; desprotonada é –NH₂, neutra.' },
      { title: 'Ponto isoelétrico', body: 'O pI é o pH em que a carga líquida é zero. Para um aminoácido sem cadeia lateral ionizável, calcule a média dos dois pKₐ que flanqueiam a forma zwitteriônica.' },
    ],
    formula: 'pH = pKₐ + log([A⁻]/[HA])',
  },
  {
    slug: 'hemoglobina-mioglobina', number: '03', title: 'Hemoglobina e mioglobina', eyebrow: 'Proteínas e transporte de O₂', color: '#fda4af',
    intro: 'As duas proteínas usam heme com Fe²⁺ para ligar oxigênio. A mioglobina armazena O₂ no músculo; a hemoglobina o transporta e ajusta sua afinidade às condições do tecido.',
    takeaways: ['Mioglobina: monômero, curva hiperbólica, P₅₀ ≈ 2,8 mmHg', 'Hemoglobina: α₂β₂, curva sigmoide, P₅₀ ≈ 26 mmHg', 'H⁺, CO₂ e 2,3-BPG estabilizam o estado T e deslocam a curva à direita'],
    sections: [
      { title: 'Cooperatividade', body: 'A ligação do primeiro O₂ move o Fe²⁺ para o plano do heme, traciona a histidina proximal e a hélice F, rompe interações entre subunidades e facilita a ligação dos próximos oxigênios.' },
      { title: 'Estados T e R', body: 'O estado T desoxigenado tem mais pontes salinas e baixa afinidade. O estado R oxigenado tem maior afinidade. A transição entre eles produz a curva sigmoide.' },
      { title: 'Efeito Bohr e 2,3-BPG', body: 'H⁺ e CO₂ aumentam em tecidos ativos e estabilizam T, favorecendo a descarga de O₂. O 2,3-BPG ocupa a cavidade central da desoxi-Hb e também reduz a afinidade.' },
    ],
    compare: [{ label: 'Estrutura', left: 'Monômero', right: 'Tetrâmero α₂β₂' }, { label: 'Curva', left: 'Hiperbólica', right: 'Sigmoide' }, { label: 'Função', left: 'Armazenar O₂', right: 'Transportar O₂' }, { label: 'Cooperatividade', left: 'Não', right: 'Positiva' }], compareLabels: ['Mioglobina', 'Hemoglobina'],
  },
  {
    slug: 'lipidios-e-rafts', number: '04', title: 'Lipídios e lipid rafts', eyebrow: 'Membranas', color: '#a7f3d0',
    intro: 'A estrutura do esqueleto, das caudas e da cabeça polar determina se um lipídio armazena energia, forma membranas ou organiza sinalização.',
    takeaways: ['TAG: glicerol + 3 ácidos graxos; reserva apolar', 'Glicerofosfolipídio: glicerol + 2 caudas + fosfato + cabeça polar', 'Rafts são ricos em colesterol e esfingolipídios de caudas longas e saturadas'],
    sections: [
      { title: 'Famílias principais', body: 'Triacilgliceróis armazenam energia. Glicerofosfolipídios formam a maior parte da bicamada. Esfingolipídios derivam de ceramida. Colesterol tem quatro anéis fundidos, uma cauda apolar e um único –OH polar.' },
      { title: 'Esfingolipídios', body: 'A ceramida combina esfingosina e um ácido graxo. Com fosfocolina forma esfingomielina; com açúcares forma cerebrosídeos e gangliosídeos.' },
      { title: 'Balsas lipídicas', body: 'São microdomínios mais ordenados e espessos. Concentram proteínas de sinalização, participam do tráfego por cavéolas e podem ser explorados por patógenos.' },
    ],
  },
  {
    slug: 'lipoproteinas', number: '05', title: 'Transporte de colesterol', eyebrow: 'Lipoproteínas plasmáticas', color: '#fde68a',
    intro: 'Lipoproteínas carregam lipídios insolúveis no plasma. O núcleo contém TAG e ésteres de colesterol; a superfície contém fosfolipídios, colesterol livre e apolipoproteínas.',
    takeaways: ['Quilomícron leva TAG da dieta; VLDL leva TAG do fígado', 'LDL entrega colesterol aos tecidos por ApoB-100', 'HDL participa do transporte reverso; ApoA-I ativa LCAT'],
    sections: [
      { title: 'Quilomícron', body: 'Nasce no intestino e contém principalmente TAG exógeno. A ApoC-II ativa a LPL nos capilares. O remanescente rico em colesterol segue para o fígado.' },
      { title: 'VLDL → IDL → LDL', body: 'O fígado secreta VLDL com TAG endógeno. A perda de TAG pela LPL produz IDL e depois LDL. A LDL rica em colesterol entra nas células via receptor que reconhece ApoB-100.' },
      { title: 'HDL e retorno ao fígado', body: 'A HDL nascente recebe colesterol dos tecidos. A LCAT, ativada pela ApoA-I, esterifica esse colesterol e o desloca para o núcleo da partícula. O colesterol retorna ao fígado para bile ou sais biliares.' },
    ],
    flow: ['Intestino', 'Quilomícron', 'Tecidos / LPL', 'Fígado', 'VLDL', 'IDL', 'LDL', 'Tecidos'],
  },
  {
    slug: 'hipoxia-fosforilacao', number: '06', title: 'Fosforilação oxidativa e hipóxia', eyebrow: 'Bioenergética mitocondrial', color: '#67e8f9',
    intro: 'O O₂ recebe os elétrons no complexo IV. Sem ele, a cadeia inteira fica reduzida, o bombeamento de prótons cessa e a ATP sintase perde sua força motriz.',
    takeaways: ['Sem O₂, o complexo IV não descarrega elétrons', 'NADH/FADH₂ acumulam; NAD⁺/FAD oxidado ficam escassos', 'A fermentação lática regenera NAD⁺ citosólico, mas rende somente o ATP da glicólise'],
    sections: [
      { title: 'Efeito em cascata', body: 'O bloqueio do complexo IV congestiona citocromo c, complexo III, coenzima Q e complexos I/II. I, III e IV deixam de bombear H⁺; o gradiente se dissipa e o complexo V para.' },
      { title: 'Vias que desaceleram', body: 'A alta razão NADH/NAD⁺ inibe desidrogenases. Ciclo de Krebs, PDH e β-oxidação perdem aceptores oxidados e desaceleram fortemente.' },
      { title: 'Resposta citosólica', body: 'A lactato desidrogenase reduz piruvato a lactato e oxida NADH a NAD⁺. Isso mantém a glicólise, com rendimento de 2 ATP por glicose e risco de acidose lática.' },
    ],
    flow: ['Falta de O₂', 'Complexo IV bloqueia', 'CTE reduzida', 'Gradiente de H⁺ cai', 'ATP sintase para', 'Glicólise + lactato'],
  },
  {
    slug: 'insulina-glucagon', number: '07', title: 'Insulina versus glucagon', eyebrow: 'Integração hormonal', color: '#ffb45b',
    intro: 'A insulina sinaliza abundância e favorece armazenamento. O glucagon sinaliza jejum e mobiliza combustíveis, sobretudo no fígado.',
    takeaways: ['Insulina: receptor tirosina-quinase e predomínio de desfosforilação', 'Glucagon: Gs → AMPc → PKA e predomínio de fosforilação', 'O efeito de fosforilar depende da enzima; não existe uma regra universal de ativação'],
    sections: [
      { title: 'Estado alimentado', body: 'Insulina ativa glicólise hepática, glicogênese e lipogênese. Inibe gliconeogênese, glicogenólise e lipólise. PP1 participa da desfosforilação de enzimas do glicogênio.' },
      { title: 'Jejum', body: 'Glucagon atua principalmente no fígado: aumenta glicogenólise e gliconeogênese, reduz glicólise e lipogênese. PKA fosforila alvos e altera F-2,6-BP pela PFK-2/FBPase-2.' },
      { title: 'Adrenalina', body: 'A adrenalina mobiliza combustível no fígado e no músculo. Diferentemente do glucagon, atua fortemente no músculo esquelético e integra AMPc com Ca²⁺ da contração.' },
    ],
    compare: [{ label: 'Estado', left: 'Alimentado', right: 'Jejum' }, { label: 'Modificação dominante', left: 'Desfosforilação', right: 'Fosforilação/PKA' }, { label: 'Glicogênese', left: 'Ativa', right: 'Inibida' }, { label: 'Gliconeogênese', left: 'Inibida', right: 'Ativa' }, { label: 'Lipogênese', left: 'Ativa', right: 'Inibida' }], compareLabels: ['Insulina', 'Glucagon'],
  },
  {
    slug: 'metabolismo-glicogenio', number: '08', title: 'Metabolismo do glicogênio', eyebrow: 'Reserva de carboidrato', color: '#a7f3d0',
    intro: 'O fígado usa glicogênio para sustentar a glicemia; o músculo o usa para produzir ATP local. Ramificações α-1,6 multiplicam pontas não redutoras e aceleram síntese e degradação.',
    takeaways: ['Sintase cria ligações α-1,4; ramificadora cria α-1,6', 'Fosforilase usa Pi e libera glicose-1-P', 'Só fígado e rim têm glicose-6-fosfatase relevante para liberar glicose'],
    sections: [
      { title: 'Síntese', body: 'Glicose → G6P → G1P → UDP-glicose. A glicogenina cria o primer; a glicogênio sintase alonga; a ramificadora transfere um bloco e cria uma ligação α-1,6.' },
      { title: 'Degradação', body: 'A fosforilase avança até quatro resíduos antes da ramificação. A desramificadora move três resíduos e hidrolisa o quarto, liberando uma pequena fração como glicose livre.' },
      { title: 'Regulação recíproca', body: 'Insulina/PP1 ativa sintase e inibe fosforilase por desfosforilação. Glucagon/adrenalina fazem o oposto via PKA e fosforilase quinase.' },
    ],
  },
  {
    slug: 'acc-malonil-coa', number: '09', title: 'ACC e malonil-CoA', eyebrow: 'Controle do metabolismo lipídico', color: '#c4b5fd',
    intro: 'A acetil-CoA carboxilase produz malonil-CoA, o doador de dois carbonos da síntese de ácidos graxos e o sinal que bloqueia a entrada de acil-CoA na mitocôndria.',
    takeaways: ['ACC: acetil-CoA + HCO₃⁻ + ATP → malonil-CoA', 'Biotina/B7 carrega o CO₂ ativado', 'Malonil-CoA inibe CPT-I e impede um ciclo fútil'],
    sections: [
      { title: 'Regulação da ACC', body: 'Insulina e PP2A desfosforilam e ativam ACC. Glucagon, adrenalina e AMPK favorecem sua forma fosforilada inativa. Citrato ativa; palmitoil-CoA inibe por feedback.' },
      { title: 'Bloqueio da CPT-I', body: 'No estado alimentado, malonil-CoA alto impede acil-CoA de entrar na matriz. No jejum, ACC inativa reduz malonil-CoA e libera a lançadeira de carnitina para β-oxidação.' },
      { title: 'Rastreamento de carbonos', body: 'A acetil-CoA iniciadora forma a extremidade metila do palmitato. Cada malonil-CoA perde seu carbono carboxílico como CO₂ e incorpora os dois carbonos restantes.' },
    ],
    formula: 'Acetil-CoA + HCO₃⁻ + ATP → Malonil-CoA + ADP + Pi',
  },
  {
    slug: 'enzimas-reguladoras', number: '10', title: 'Enzimas reguladoras', eyebrow: 'Tabela mestra', color: '#fda4af',
    intro: 'Os principais pontos de controle ficam em reações afastadas do equilíbrio. Energia celular, produtos, substratos e hormônios coordenam fluxos opostos.',
    takeaways: ['ATP/NADH geralmente sinalizam abundância; AMP/ADP sinalizam baixa energia', 'Ca²⁺ acelera produção de ATP no músculo em contração', 'Insulina e glucagon também controlam expressão gênica, não só fosforilação'],
    sections: [
      { title: 'Glicólise e gliconeogênese', body: 'PFK-1: ↑ AMP, ADP, F-2,6-BP; ↓ ATP, citrato. Piruvato quinase: ↑ F-1,6-BP; ↓ ATP, alanina, acetil-CoA. Piruvato carboxilase: ↑ acetil-CoA. FBPase-1: ↓ AMP e F-2,6-BP.' },
      { title: 'Krebs e glicogênio', body: 'Isocitrato DH: ↑ ADP/Ca²⁺; ↓ ATP/NADH. α-CGDH: ↑ Ca²⁺; ↓ NADH/succinil-CoA/ATP. Sintase do glicogênio é ativa desfosforilada; fosforilase é ativa fosforilada.' },
      { title: 'Lipídios e colesterol', body: 'ACC é ativada por insulina/citrato e inibida por glucagon/AMPK/palmitoil-CoA. CPT-I é inibida por malonil-CoA. HMG-CoA redutase é ativada por insulina e inibida por glucagon, AMPK e estatinas.' },
    ],
  },
]

export const getTopic = (slug) => topics.find((topic) => topic.slug === slug)
