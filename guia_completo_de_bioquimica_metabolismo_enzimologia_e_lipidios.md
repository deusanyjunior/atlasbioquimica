# Guia de Estudos Avançado em Bioquímica

Este material foi estruturado para cobrir em detalhes os mecanismos moleculares, a regulação hormonal/alostérica e as propriedades estruturais.

---

## 1. Enzimologia: Conceitos de $K_m$ Baixo e $K_m$ Alto

A constante de Michaelis-Menten ($K_m$) representa a **concentração de substrato ($[S]$) na qual a velocidade da reação enzimática atinge metade da sua velocidade máxima ($\frac{1}{2} V_{máx}$)**. O $K_m$ é uma medida inversa da afinidade da enzima pelo seu substrato (quando a etapa catalítica é limitante).

* **$K_m$ Baixo (Alta Afinidade):**
  * **Significado:** A enzima precisa de uma concentração muito pequena de substrato para atingir $\frac{1}{2} V_{máx}$. Ela "se liga fortemente" ao substrato e trabalha perto da sua capacidade máxima mesmo em baixas concentrações de substrato.
  * **Exemplo Clássico:** **Hexoquinase** (presente nos músculos e maioria dos tecidos). Possui um $K_m$ muito baixo ($\approx 0,1\text{ mM}$) para a glicose. Mesmo quando a glicemia está baixa (jejum), os tecidos periféricos como o cérebro garantem a captação e fosforilação de glicose para sobreviver.

* **$K_m$ Alto (Baixa Afinidade):**
  * **Significado:** A enzima precisa de uma alta concentração de substrato para atingir $\frac{1}{2} V_{máx}$. Sua velocidade de reação varia proporcionalmente à disponibilidade do substrato (funciona como um sensor).
  * **Exemplo Clássico:** **Glicoquinase** (isoenzima da hexoquinase presente no fígado e nas células $\beta$ do pâncreas). Possui $K_m$ alto ($\approx 10\text{ mM}$). No jejum, o fígado não "rouba" glicose do sangue porque a glicoquinase está inativa devido ao $K_m$ alto. Após uma refeição rica em carboidratos, a glicose portal sobe muito, ativando a glicoquinase para estocar glicogênio e liberar insulina.

---

## 2. Protonação e Desprotonação (Análise de Gráficos de Titulação)

Aminoácidos, proteínas e grupos ionizáveis possuem valores de **$pK_a$**, que é o $pH$ exato onde $50\%$ das moléculas estão na forma protonada (com $H^+$) e $50\%$ estão na forma desprotonada (sem $H^+$).

### Como ler no gráfico de titulação ($pH$ no eixo Y vs. Equivalentes de $OH^-$ adicionados no eixo X):
1. **Região Tampão (Platô horizontal no gráfico):** Ocorre ao redor do valor de $pK_a$ ($pK_a \pm 1$). Nessa região, a adição de base ($OH^-$) causa pouca variação de $pH$ porque o grupo ácido está doando prótons para neutralizar a base. O ponto de inflexão exatamente no meio do platô é o **$pK_a$**.
2. **Estado de Protonação vs. $pH$ do meio:**
   * **Se $pH < pK_a$ (Meio mais ácido que o $pK_a$):** Há excesso de $H^+$ no meio. A molécula fica **PROTONADA** (ganha $H^+$).
     * Grupos carboxila ficam neutros: $-COOH$.
     * Grupos amina ficam positivos: $-NH_3^+$.
   * **Se $pH > pK_a$ (Meio mais básico que o $pK_a$):** Há falta de $H^+$ no meio. A molécula doa seu próton e fica **DESPROTONADA** (perde $H^+$).
     * Grupos carboxila ficam negativos: $-COO^-$.
     * Grupos amina ficam neutros: $-NH_2$.
3. **Ponto Isoelétrico ($pI$):** No gráfico, corresponde à subida vertical abrupta entre dois platôs. É o $pH$ em que a carga líquida da molécula é **zero** (forma *zwitterion*). Calcula-se pela média dos dois $pK_a$s que flanqueiam a espécie neutra.

---

## 3. Hemoglobina (Hb) e Mioglobina (Mb): Estrutura e Função

Ambas são hemoproteínas ligadoras de oxigênio contendo o **grupo Heme** (um anel de protoporfirina IX com um átomo de Ferro no estado ferroso, $Fe^{2+}$, no centro). Se o ferro oxidar para $Fe^{3+}$ (metemoglobina), ele não liga $O_2$.

| Característica | Mioglobina (Mb) | Hemoglobina (Hb) |
| :--- | :--- | :--- |
| **Estrutura** | **Terciária** (monômero: 1 cadeia polipeptídica, 8 $\alpha$-hélices de A a H, 1 grupo heme). | **Quaternária** (tetrâmero: 2 cadeias $\alpha$ e 2 cadeias $\beta$, $\alpha_2\beta_2$, 4 grupos heme). |
| **Localização e Função** | Músculo esquelético e cardíaco. **Armazenamento** de $O_2$ e difusão facilitada intracelular. | Hemácias (eritrócitos). **Transporte** de $O_2$ dos pulmões aos tecidos e retorno de $CO_2$/$H^+$. |
| **Curva de Dissociação** | **Hiperbólica** (não apresenta cooperatividade). | **Sigmoide (em S)** (apresenta **cooperatividade positiva**). |
| **Afinidade pelo $O_2$** | Muito alta ($P_{50} \approx 2,8\text{ mmHg}$). Libera $O_2$ apenas em hipóxia severa. | Menor que a Mb ($P_{50} \approx 26\text{ mmHg}$). Satura nos pulmões ($100\text{ mmHg}$) e libera nos tecidos ($40\text{ mmHg}$). |

### Detalhes da Estrutura Tridimensional e Alosteria da Hemoglobina:
* **Estado T (Tenso):** Forma desoxigenada. Possui muitas pontes salinas (interações iônicas) entre as subunidades que restringem o movimento. Tem **baixa afinidade** pelo $O_2$. O átomo de $Fe^{2+}$ fica ligeiramente fora do plano do anel heme (puxado pela histidina proximal F8).
* **Estado R (Relaxado):** Forma oxigenada. Quando o primeiro $O_2$ se liga a um heme, ele puxa o $Fe^{2+}$ para o plano do anel. Isso traciona a histidina F8 e toda a hélice F, rompendo as pontes salinas entre as subunidades e mudando a conformação para o estado R, aumentando drasticamente a afinidade dos outros 3 hemes pelo $O_2$.
* **Efetores Alostéricos Negativos (estabilizam o Estado T e deslocam a curva para a DIREITA, facilitando a entrega de $O_2$ nos tecidos):**
  1. **Efeito Bohr ($H^+$ e $CO_2$):** Tecidos ativos produzem ácido lático ($H^+$) e $CO_2$. A queda do $pH$ protona resíduos de histidina na Hb, formando pontes salinas que estabilizam o estado T e forçam a liberação de $O_2$.
  2. **2,3-Bisfosfoglicerato (2,3-BPG):** Molécula altamente negativa que se encaixa na cavidade central do tetrâmero apenas no estado T (no estado R a cavidade fecha), estabilizando a forma de baixa afinidade.

---

## 4. Composição dos Lipídios e *Lipid Rafts* (Balsas Lipídicas)

### Composição dos Principais Lipídios:
1. **Triacilgliceróis (Triglicerídeos):** Reserva energética. Formados por **1 molécula de glicerol** esterificada a **3 ácidos graxos**. São totalmente apolares (hidrofóbicos).
2. **Glicerofosfolipídios (Fosfolipídios):** Componentes principais das membranas. Formados por **glicerol + 2 ácidos graxos + 1 grupo fosfato + 1 álcool polar** (colina, etanolamina, serina ou inositol). São anfipáticos.
3. **Esfingolipídios:** Baseados no aminoálcool **esfingosina** (em vez de glicerol) + **1 ácido graxo** (formando a *ceramida*).
   * *Esfingomielina:* Ceramida + fosfocolina (abundante na bainha de mielina).
   * *Glicoesfingolipídios (Cerebrosídeos e Gangliosídeos):* Ceramida + açúcares (sem fosfato).
4. **Colesterol:** Pertence aos esteroides. Possui um núcleo rígido de **4 anéis hidrocarbônicos fundidos (núcleo ciclopentanoperidrofenantreno)**, uma cauda hidrocarbônica apolar no C17 e apenas **1 grupo hidroxila ($-OH$)** polar no C3. É precursor de hormônios esteroides, sais biliares e vitamina D.

### *Lipid Rafts* (Balsas Lipídicas):
* **O que são:** Microdomínios especializados, mais espessos e menos fluidos (mais ordenados/rígidos) que flutuam na bicamada lipídica fluida da membrana plasmática.
* **Composição Específica (Muito cobrado!):** São altamente enriquecidos em **COLESTEROL** e **ESFINGOLIPÍDIOS** (especialmente esfingomielina e glicoesfingolipídios), que possuem caudas de ácidos graxos longas e **saturadas** (sem duplas ligações, permitindo empacotamento compacto com os anéis rígidos do colesterol).
* **Função:** Atuam como plataformas de organização para proteínas de membrana envolvidas em **sinalização celular**, tráfego de vesículas (endocitose mediada por cavéolas) e entrada de patógenos.

---

## 5. Transporte de Colesterol e Lipoproteínas

Como os lipídios são insolúveis em água, são transportados no sangue em complexos esféricos: núcleo hidrofóbico (triacilgliceróis e ésteres de colesterol) revestido por uma monocamada anfipática (fosfolipídios, colesterol livre e **apolipoproteínas**).

1. **Quilomícrons:**
   * **Origem:** Intestino (enterócitos).
   * **Composição:** Mais ricos em **Triacilgliceróis exógenos (da dieta)** ($\approx 85-90\%$). Menor densidade de todas.
   * **Função:** Transportar lipídios da dieta via linfa para o sangue. Nos capilares musculares e adiposos, a enzima **Lipoproteína Lipase (LPL)** (ativada pela **ApoC-II**) hidrolisa os TAGs em ácidos graxos livres e glicerol. O *quilomícron remanescente* vai para o fígado.
2. **VLDL (Lipoproteína de Muito Baixa Densidade):**
   * **Origem:** Fígado.
   * **Composição:** Ricos em **Triacilgliceróis endógenos** (sintetizados no fígado a partir do excesso de carboidratos).
   * **Função:** Distribuir TAGs endógenos para tecidos periféricos (adiposo e muscular) pela ação da **LPL**. Ao perder TAGs, transforma-se em IDL e depois em LDL.
3. **LDL (Lipoproteína de Baixa Densidade):**
   * **Origem:** Derivada da VLDL/IDL na circulação.
   * **Composição:** Muito rica em **Colesterol e Ésteres de Colesterol**. Possui exclusivamente a apolipoproteína **ApoB-100**.
   * **Função:** Transportar colesterol do fígado para os tecidos periféricos (membranas, síntese hormonal). Entra nas células por endocitose mediada pelo receptor de LDL (que reconhece a ApoB-100). Em excesso, oxida e deposita nas artérias (aterosclerose).
4. **HDL (Lipoproteína de Alta Densidade):**
   * **Origem:** Fígado e intestino (secretada vazia/discoidal).
   * **Composição:** Mais rica em **Proteínas** (maior densidade). Contém ApoA-I.
   * **Função (Transporte Reverso do Colesterol):** Remove o excesso de colesterol livre das membranas dos tecidos periféricos e das paredes arteriais. A enzima **LCAT** (Lecitina-Colesterol Aciltransferase, ativada pela ApoA-I) esterifica esse colesterol, guardando-o no interior da HDL, que o leva de volta ao **fígado** para ser excretado na bile ou convertido em sais biliares.

---

## 6. Fosforilação Oxidativa e Falta de Oxigênio (Hipóxia/Anoxia)

A fosforilação oxidativa ocorre na **membrana mitocondrial interna** e acopla a Cadeia Transportadora de Elétrons (CTE - Complexos I a IV) à síntese de ATP pela **ATP Sintase (Complexo V)**.

### O que acontece na falta de Oxigênio ($O_2$)?
1. **Parada do Complexo IV:** O $O_2$ é o **aceptor final de elétrons** no Complexo IV (Citocromo c oxidase), sendo reduzido a água ($H_2O$). Sem $O_2$, o Complexo IV não consegue descarregar seus elétrons.
2. **Congestionamento da CTE:** Como o Complexo IV trava, os carreadores anteriores (Citocromo c, Complexo III, Coenzima Q, Complexos I e II) ficam totalmente **reduzidos** (cheios de elétrons) e param de funcionar.
3. **Colapso do Gradiente de Prótons:** Com os Complexos I, III e IV parados, cessa o bombeamento de prótons ($H^+$) da matriz para o espaço intermembranas. A força próton-motriz desaparece e a **ATP Sintase para de produzir ATP**.
4. **Acúmulo de $NADH$ e $FADH_2$ (Queda de $NAD^+$):** Os Complexos I e II não reoxidam o $NADH$ e o $FADH_2$. A razão $NADH / NAD^+$ dispara na matriz mitocondrial.
5. **Parada do Ciclo de Krebs e $\beta$-Oxidação:** As desidrogenases do Ciclo de Krebs (isocitrato desidrogenase, $\alpha$-cetoglutarato desidrogenase, malato desidrogenase) e da $\beta$-oxidação dependem de $NAD^+$ e $FAD$ oxidados. Sem eles, essas vias param completamente.
6. **Ativação da Fermentação Lática:** Para que a glicólise não pare (única fonte restante de ATP), o piruvato é reduzido a **lactato** pela enzima *lactato desidrogenase*, regenerando o $NAD^+$ citosólico às custas do $NADH$. Isso causa **acidose lática**.

---

## 7. Insulina vs. Glucagon: Visão Geral de Ativação e Inibição

A lógica central da sinalização hormonal é a **fosforilação covalente**:
* **INSULINA (Estado Alimentado / Bem-nutrido):** Ativa receptores tirosina-quinase $\rightarrow$ ativa **Fosfatases (Proteína Fosfatase 1 - PP1)** $\rightarrow$ **DESFOSFORILA** as enzimas metabólicas.
* **GLUCAGON e ADRENALINA (Estado de Jejum / Estresse):** Ativam receptores acoplados à proteína $G_s$ $\rightarrow$ aumentam **AMPc** $\rightarrow$ ativam **Proteína Quinase A (PKA)** $\rightarrow$ **FOSFORILA** as enzimas metabólicas.

| Via Metabólica | Insulina (Desfosforilação) | Glucagon (Fosforilação via PKA) |
| :--- | :--- | :--- |
| **Glicólise** (quebra de glicose) | **ATIVA** | **INIBE** (no fígado) |
| **Gliconeogênese** (síntese de glicose) | **INIBE** | **ATIVA** (no fígado) |
| **Glicogênese** (síntese de glicogênio) | **ATIVA** | **INIBE** |
| **Glicogenólise** (quebra de glicogênio) | **INIBE** | **ATIVA** |
| **Lipogênese** (síntese de ác. graxos) | **ATIVA** | **INIBE** |
| **Lipólise e $\beta$-oxidação** | **INIBE** | **ATIVA** |

---

## 8. Metabolismo do Glicogênio: Glicogênese e Glicogenólise

O glicogênio é um polímero ramificado de glicose (ligações $\alpha\text{-}1,4$ na cadeia linear e $\alpha\text{-}1,6$ nas ramificações), estocado principalmente no **fígado** (para manter a glicemia) e no **músculo esquelético** (para energia própria).

### A. Glicogênese (Síntese de Glicogênio)
1. **Fosforilação da Glicose:** Glicose $\rightarrow$ Glicose-6-fosfato (Hexoquinase/Glicoquinase).
2. **Isomerização:** Glicose-6-fosfato $\leftrightarrow$ Glicose-1-fosfato (Enzima: **Fosfoglicomutase**).
3. **Ativação do Substrato:** Glicose-1-fosfato + $UTP$ $\rightarrow$ **UDP-Glicose** + $PP_i$ (Enzima: **UDP-glicose pirofosforilase**).
4. **Iniciação (Primer):** A proteína **Glicogenina** auto-glicosila resíduos de tirosina usando UDP-glicose até formar uma pequena cadeia inicial de ~8 glicoses.
5. **Alongamento (Enzima Reguladora Principal):** A **GLICOGÊNIO SINTASE** transfere a glicose da UDP-glicose para a extremidade não-redutora do glicogênio, formando ligações **$\alpha\text{-}1,4$**.
6. **Ramificação:** A **Enzima Ramificadora** (amilo-$\alpha(1,4)\rightarrow\alpha(1,6)$-transglicosilase) transfere um bloco de ~7 resíduos para o interior da cadeia, criando uma ligação **$\alpha\text{-}1,6$**.

### B. Glicogenólise (Degradação do Glicogênio)
1. **Quebra das ligações $\alpha\text{-}1,4$ (Enzima Reguladora Principal):** A **GLICOGÊNIO FOSFORILASE** usa fosfato inorgânico ($P_i$, fosforólise, não gasta ATP) para clivar ligações $\alpha\text{-}1,4$, liberando **Glicose-1-fosfato**. Ela para quando faltam 4 resíduos antes de uma ramificação (dextrina limite).
2. **Desramificação:** A **Enzima Desramificadora** possui duas atividades:
   * *Transferase:* Move 3 dos 4 resíduos para outra cadeia linear.
   * *$\alpha\text{-}1,6$-glicosidase:* Hidrolisa a ligação $\alpha\text{-}1,6$ restante, liberando **1 glicose livre**.
3. **Conversão para Glicose-6-fosfato:** A **Fosfoglicomutase** converte Glicose-1-fosfato $\rightarrow$ Glicose-6-fosfato.
4. **Destino Final:**
   * *No músculo:* A glicose-6-fosfato entra direto na glicólise (o músculo **não** possui glicose-6-fosfatase).
   * *No fígado:* A enzima **Glicose-6-fosfatase** (no retículo endoplasmático) remove o fosfato, liberando **Glicose livre** para a corrente sanguínea.

---

## 9. Acetil-CoA Carboxilase (ACC) e a Regulação da $\beta$-Oxidação pelo Malonil-CoA

Este é o ponto de conexão mais importante entre a síntese e a degradação de ácidos graxos (impedindo o ciclo fútil).

### Acetil-CoA Carboxilase (ACC):
* **Função:** É a **enzima marca-passo (reguladora principal) da síntese de ácidos graxos (lipogênese)** no citosol. Ela catalisa a carboxilação irreversível da **Acetil-CoA** em **Malonil-CoA**, gastando $1\text{ ATP}$ e utilizando **Biotina (Vitamina B7)** como cofator e $HCO_3^-$ (bicarbonato).
* **Regulação da ACC:**
  * **Hormônio que ATIVA:** **INSULINA**. Ela ativa a proteína fosfatase (PP2A), que **desfosforila** a ACC, fazendo com que os dímeros inativos se polimerizem em filamentos ativos.
  * **Hormônios que INIBEM:** **GLUCAGON e ADRENALINA** (via PKA) e a enzima **AMPK** (sensor de baixa energia celular). Eles **fosforilam** a ACC, desfazendo os polímeros e inativando-a.
  * **Regulação Alostérica:** **Citrato** (sinal de abundância energética/acetil-CoA) **ativa** a ACC; **Palmitoil-CoA** (produto final da síntese de ácidos graxos) **inibe** por feedback negativo.

### O Papel do Malonil-CoA na $\beta$-Oxidação ("Marcação" e Bloqueio da Carnitina):
* Para sofrer $\beta$-oxidação na matriz mitocondrial, os ácidos graxos de cadeia longa precisam atravessar a membrana mitocondrial interna através da **Lançadeira de Carnitina**, cuja enzima limitante é a **Carnitina Aciltransferase I (CAT-I ou CPT-I)**.
* **Mecanismo de Controle:** Quando a insulina está alta e há síntese de ácidos graxos, a ACC produz muito **Malonil-CoA** no citosol. O **Malonil-CoA INIBE ALOSTERICAMENTE a CAT-I (CPT-I)**.
* **Consequência Fisiológica:** Enquanto a célula está sintetizando ácidos graxos (Malonil-CoA alto), os ácidos graxos recém-sintetizados são impedidos de entrar na mitocôndria para serem queimados na $\beta$-oxidação. No jejum, o glucagon inativa a ACC, os níveis de Malonil-CoA caem, a CAT-I é liberada e a $\beta$-oxidação ocorre livremente.
* *(Nota sobre rastreamento/marcação isotópica de Acetil-CoA vs. Malonil-CoA na síntese):* Na Ácido Graxo Sintase, os dois carbonos da **Acetil-CoA** inicial formam a extremidade metila ($\omega$, carbonos 15 e 16 do palmitato), enquanto os sucessivos **Malonil-CoA** adicionam blocos de 2 carbonos (perdendo seu carbono carboxílico livre na forma de $CO_2$ a cada ciclo) até formar a extremidade carboxílica ($C1$).

---

## 10. Tabela Mestra: Enzimas Reguladoras das Vias Metabólicas

Este resumo consolida todas as enzimas-chave, suas reações, regulação hormonal (fosforilação) e alostérica.

### 1. Glicólise (Citosol)
1. **Hexoquinase / Glicoquinase** (Glicose $\rightarrow$ Glicose-6-P):
   * *Hexoquinase:* Inibida pelo próprio produto (Glicose-6-P).
   * *Glicoquinase (Fígado):* Induzida pela **Insulina** (transcrição gênica). Sequestrada no núcleo pela proteína reguladora (GKRP) na presença de Frutose-6-P (jejum) e liberada pela glicose alta.
2. **Fosfofrutoquinase-1 (PFK-1)** (Frutose-6-P $\rightarrow$ Frutose-1,6-bisfosfato) — **Principal ponto de controle da glicólise:**
   * *Ativadores Alostéricos:* **AMP**, **ADP** e **Frutose-2,6-bisfosfato** (o mais potente no fígado).
   * *Inibidores Alostéricos:* **ATP** e **Citrato**.
   * *Controle Hormonal Indireto (via enzima bifuncional PFK-2 / FBPase-2):* A **Insulina** desfosforila o complexo, ativando a **PFK-2**, que produz **Frutose-2,6-bisfosfato** $\rightarrow$ **Ativa a PFK-1** (acelera glicólise). O **Glucagon** fosforila o complexo, ativando a **FBPase-2**, que destrói a Frutose-2,6-bisfosfato $\rightarrow$ **Inibe a PFK-1**.
3. **Piruvato Quinase (PK)** (Fosfoenolpiruvato $\rightarrow$ Piruvato):
   * *Regulação Hormonal (Fígado):* **Insulina** desfosforila (**ATIVA**); **Glucagon** fosforila via PKA (**INIBE**).
   * *Regulação Alostérica:* Ativada por **Frutose-1,6-bisfosfato** (ativação anterógrada); Inibida por **ATP**, **Alanina** e **Acetil-CoA**.

### 2. Gliconeogênese (Mitocôndria e Citosol - Fígado e Rins)
1. **Piruvato Carboxilase** (Piruvato $\rightarrow$ Oxaloacetato, usa Biotina e ATP):
   * *Ativador Alostérico Obrigatório:* **Acetil-CoA** (proveniente da $\beta$-oxidação no jejum). Inibida por ADP.
2. **PEP Carboxiquinase (PEPCK)** (Oxaloacetato $\rightarrow$ Fosfoenolpiruvato, usa GTP):
   * *Regulação Hormonal:* Transcrição gênica aumentada por **Glucagon** e **Cortisol**; reprimida por **Insulina**.
3. **Frutose-1,6-bisfosfatase (FBPase-1)** (Frutose-1,6-bisfosfato $\rightarrow$ Frutose-6-P):
   * *Inibidores Alostéricos:* **AMP** e **Frutose-2,6-bisfosfato**.
   * *Hormônios:* **Glucagon** ativa (ao reduzir F-2,6-BP); **Insulina** inibe (ao aumentar F-2,6-BP).
4. **Glicose-6-fosfatase** (Glicose-6-P $\rightarrow$ Glicose livre):
   * Expressão aumentada pelo **Glucagon**.

### 3. Ciclo de Krebs (Matriz Mitocondrial)
*Regulado pela demanda energética celular (razões $ATP/ADP$ e $NADH/NAD^+$) e pelo cálcio ($Ca^{2+}$) na contração muscular:*
1. **Citrato Sintase:** Inibida por ATP, NADH, Citrato e Succinil-CoA; Ativada por ADP.
2. **Isocitrato Desidrogenase:** Principal marca-passo. Ativada por **ADP** e **$Ca^{2+}$**; Inibida por **ATP** e **NADH**.
3. **$\alpha$-Cetoglutarato Desidrogenase:** Ativada por **$Ca^{2+}$**; Inibida por **Succinil-CoA**, **NADH** e **ATP**.

### 4. Metabolismo do Glicogênio (Citosol)
1. **Glicogênio Sintase** (Síntese):
   * **Insulina:** Desfosforila $\rightarrow$ **ATIVA**.
   * **Glucagon / Adrenalina:** Fosforilam (via PKA e GSK-3) $\rightarrow$ **INIBEM**.
   * *Alosteria:* Ativada por **Glicose-6-fosfato**.
2. **Glicogênio Fosforilase** (Degradação):
   * **Glucagon (fígado) / Adrenalina (fígado e músculo):** Fosforilam (via PKA e Fosforilase Quinase) $\rightarrow$ **ATIVAM**.
   * **Insulina:** Desfosforila $\rightarrow$ **INIBE**.
   * *Alosteria:* No músculo, é ativada por **AMP** e **$Ca^{2+}$** (contração); inibida por **ATP** e **Glicose-6-P**. No fígado, é inibida diretamente pela **Glicose livre**.

### 5. Metabolismo de Lipídios e Colesterol
1. **Lipase Hormônio-Sensível (LHS)** (Tecido Adiposo — quebra de triglicerídeos/lipólise):
   * **Glucagon e Adrenalina:** Fosforilam via PKA $\rightarrow$ **ATIVAM**.
   * **Insulina:** Desfosforila $\rightarrow$ **INIBE**.
2. **Acetil-CoA Carboxilase (ACC)** (Síntese de ácidos graxos):
   * **Insulina:** Desfosforila $\rightarrow$ **ATIVA**.
   * **Glucagon / Adrenalina / AMPK:** Fosforilam $\rightarrow$ **INIBEM**.
3. **Carnitina Aciltransferase I (CAT-I / CPT-I)** (Entrada na $\beta$-oxidação):
   * Inibida alostericamente por **Malonil-CoA** (produzido sob ação da Insulina).
4. **HMG-CoA Redutase** (Enzima marca-passo da **Síntese de Colesterol** no fígado):
   * **Insulina:** Desfosforila $\rightarrow$ **ATIVA** (e aumenta sua transcrição).
   * **Glucagon e AMPK:** Fosforilam $\rightarrow$ **INIBEM**.
   * *Inibição Farmacológica:* **Estatinas** (inibidores competitivos reversíveis que imitam o HMG-CoA).