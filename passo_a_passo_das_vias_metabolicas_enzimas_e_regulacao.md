# Passo a Passo Detalhado das Vias Metabólicas

Este guia apresenta cada reação, enzima, cofator, produto intermediário e ponto de regulação (alostérico e hormonal) das principais vias do metabolismo intermediário.

---

## 1. Ciclo de Krebs (Ciclo do Ácido Cítrico / TCA)
* **Localização:** Matriz mitocondrial (exceto a *succinato desidrogenase*, que fica na membrana mitocondrial interna).
* **Preparação (Complexo Piruvato Desidrogenase - PDH):** Piruvato + $CoA\text{-}SH$ + $NAD^+$ $\rightarrow$ $\text{Acetil-CoA}$ + $CO_2$ + $NADH$. (Cofatores: TPP, Lipoato, FAD, $NAD^+$, CoA. **Inibida** por Acetil-CoA, NADH, ATP e fosforilação pela PDH quinase; **Ativada** por Insulina, $Ca^{2+}$, Piruvato e ADP).

### Etapas do Ciclo:
1. **Condensação (Irreversível):**
   * **Reação:** $\text{Oxaloacetato } (4C) + \text{Acetil-CoA } (2C) + H_2O \rightarrow \text{Citrato } (6C) + CoA\text{-}SH$
   * **Enzima:** **Citrato Sintase**
   * **Regulação:** **Inibida** por ATP, NADH, Citrato (inibição pelo produto) e Succinil-CoA. **Estimulada** por ADP.
2. **Isomerização:**
   * **Reação:** $\text{Citrato } (6C) \leftrightarrow \text{cis-Aconitato} \leftrightarrow \text{Isocitrato } (6C)$ (desidratação seguida de reidratação).
   * **Enzima:** **Aconitase** (contém centro Ferro-Enxofre; inibida pelo veneno fluoroacetato).
3. **1ª Descarboxilação Oxidativa (Irreversível / Etapa Marca-Passo):**
   * **Reação:** $\text{Isocitrato } (6C) + NAD^+ \rightarrow \alpha\text{-Cetoglutarato } (5C) + CO_2 + NADH + H^+$
   * **Enzima:** **Isocitrato Desidrogenase**
   * **Regulação:** Principal ponto de controle do ciclo. **Estimulada** por **ADP** e **$Ca^{2+}$** (contração muscular). **Inibida** por **ATP** e **NADH**.
4. **2ª Descarboxilação Oxidativa (Irreversível):**
   * **Reação:** $\alpha\text{-Cetoglutarato } (5C) + NAD^+ + CoA\text{-}SH \rightarrow \text{Succinil-CoA } (4C) + CO_2 + NADH + H^+$
   * **Enzima:** **Complexo $\alpha$-Cetoglutarato Desidrogenase** (usa os mesmos 5 cofatores da PDH: TPP, Lipoato, FAD, $NAD^+$, CoA).
   * **Regulação:** **Estimulada** por **$Ca^{2+}$**. **Inibida** por **Succinil-CoA**, **NADH** e **ATP**.
5. **Fosforilação ao Nível do Substrato:**
   * **Reação:** $\text{Succinil-CoA } (4C) + GDP \text{ (ou } ADP\text{)} + P_i \leftrightarrow \text{Succinato } (4C) + GTP \text{ (ou } ATP\text{)} + CoA\text{-}SH$
   * **Enzima:** **Succinil-CoA Sintetase** (ou Succinato Tioquinase).
6. **Oxidação (Geração de $FADH_2$):**
   * **Reação:** $\text{Succinato } (4C) + FAD \leftrightarrow \text{Fumarato } (4C) + FADH_2$
   * **Enzima:** **Succinato Desidrogenase** (é o próprio **Complexo II** da Cadeia Transportadora de Elétrons).
   * **Regulação:** **Inibida** competitivamente por Malonato e por Oxaloacetato.
7. **Hidratação:**
   * **Reação:** $\text{Fumarato } (4C) + H_2O \leftrightarrow \text{L-Malato } (4C)$
   * **Enzima:** **Fumarase** (Fumarato hidratase).
8. **Oxidação Final (Regeneração do Oxaloacetato):**
   * **Reação:** $\text{L-Malato } (4C) + NAD^+ \leftrightarrow \text{Oxaloacetato } (4C) + NADH + H^+$
   * **Enzima:** **Malato Desidrogenase** (reação muito endergônica; é puxada para frente pelo rápido consumo do oxaloacetato pela citrato sintase).

* **Balanço por Acetil-CoA:** $3\text{ NADH}$, $1\text{ FADH}_2$, $1\text{ GTP (ou ATP)}$ e $2\text{ CO}_2$ ($\approx 10\text{ ATP}$ totais na fosforilação oxidativa).

---

## 2. Gliconeogênese (Síntese de Glicose a partir de Precursores Não-Glicídicos)
* **Localização:** Fígado ($\approx 90\%$) e córtex renal ($\approx 10\%$). Ocorre dividida entre **Mitocôndria** e **Citosol**.
* **Precursores principais:** Lactato (Ciclo de Cori), Aminoácidos glicogênicos (ex: Alanina - Ciclo Glicose-Alanina) e Glicerol (vindo da lipólise). *Nota: Ácidos graxos de cadeia par NÃO geram glicose líquida.*
* **Conceito-chave:** Compartilha 7 enzimas reversíveis da glicólise, mas precisa de **4 enzimas exclusivas** para contornar as 3 etapas irreversíveis da glicólise.

### Etapas e Contornos (Bypasses):
1. **1º Contorno (Piruvato $\rightarrow$ Fosfoenolpiruvato - substitui a Piruvato Quinase):**
   * **Passo 1A (Mitocôndria):** $\text{Piruvato} + HCO_3^- + ATP \rightarrow \text{Oxaloacetato} + ADP + P_i$
     * **Enzima:** **Piruvato Carboxilase** (requer **Biotina / Vit. B7**).
     * **Regulação:** **Ativador alostérico obrigatório: Acetil-CoA** (garante que o piruvato só vire glicose se houver gordura sendo queimada para gerar energia). **Inibida** por ADP.
   * **Transporte (Lançadeira do Malato):** Como o oxaloacetato não atravessa a membrana mitocondrial, é reduzido a **Malato** pela *malato desidrogenase mitocondrial* (gastando NADH), sai para o citosol e é reoxidado a **Oxaloacetato** pela *malato desidrogenase citosólica* (gerando o NADH necessário para a gliconeogênese no citosol). *(Se o precursor for Lactato, o NADH citosólico já foi gerado na conversão Lactato $\rightarrow$ Piruvato, então sai como Aspartato).*
   * **Passo 1B (Citosol):** $\text{Oxaloacetato} + GTP \rightarrow \text{Fosfoenolpiruvato (PEP)} + CO_2 + GDP$
     * **Enzima:** **Fosfoenolpiruvato Carboxiquinase (PEPCK)**.
     * **Regulação:** Controle transcricional (síntese da enzima). **Estimulada** por **Glucagon**, **Adrenalina** e **Cortisol**; **Inibida** por **Insulina**.
2. **Etapas Reversíveis da Glicólise (Citosol):**
   * $\text{PEP} \leftrightarrow \text{2-Fosfoglicerato}$ (*Enolase*)
   * $\text{2-Fosfoglicerato} \leftrightarrow \text{3-Fosfoglicerato}$ (*Fosfoglicerato mutase*)
   * $\text{3-Fosfoglicerato} + ATP \leftrightarrow \text{1,3-Bisfosfoglicerato} + ADP$ (*Fosfoglicerato quinase*)
   * $\text{1,3-Bisfosfoglicerato} + NADH + H^+ \leftrightarrow \text{Gliceraldeído-3-fosfato (G3P)} + NAD^+ + P_i$ (*Gliceraldeído-3-P desidrogenase*)
   * $\text{G3P} \leftrightarrow \text{Di-hidroxiacetona fosfato (DHAP)}$ (*Triose fosfato isomerase*) — *Nota: O glicerol entra aqui via glicerol quinase e glicerol-3-P desidrogenase.*
   * $\text{G3P} + \text{DHAP} \leftrightarrow \text{Frutose-1,6-bisfosfato}$ (*Aldolase*)
3. **2º Contorno (Substitui a PFK-1 - Etapa Marca-Passo):**
   * **Reação:** $\text{Frutose-1,6-bisfosfato} + H_2O \rightarrow \text{Frutose-6-fosfato} + P_i$
   * **Enzima:** **Frutose-1,6-bisfosfatase (FBPase-1)**
   * **Regulação:** **Inibida** alostericamente por **AMP** e **Frutose-2,6-bisfosfato**. **Estimulada** por **Citrato** e indiretamente pelo **Glucagon** (que reduz a Frutose-2,6-bisfosfato). **Inibida** pela **Insulina** (que eleva a Frutose-2,6-bisfosfato).
4. **Isomerização:**
   * $\text{Frutose-6-fosfato} \leftrightarrow \text{Glicose-6-fosfato}$ (*Fosfoglicose isomerase*)
5. **3º Contorno (Substitui a Hexoquinase/Glicoquinase):**
   * **Reação:** $\text{Glicose-6-fosfato} + H_2O \rightarrow \text{Glicose Livre} + P_i$
   * **Enzima:** **Glicose-6-fosfatase** (localizada no lúmen do Retículo Endoplasmático do fígado e rins; ausente no músculo e cérebro).
   * **Regulação:** Transcrição **estimulada** pelo **Glucagon** e substrato (Glicose-6-P).

* **Custo Energético:** Para formar 1 Glicose a partir de 2 Piruvatos, gastam-se **$4\text{ ATP} + 2\text{ GTP} + 2\text{ NADH}$**.

---

## 3. Glicogênese (Síntese de Glicogênio)
* **Localização:** Citosol (principalmente Fígado e Músculo Esquelético).

### Etapas:
1. **Fosforilação da Glicose:**
   * $\text{Glicose} + ATP \rightarrow \text{Glicose-6-fosfato} + ADP$
   * **Enzima:** **Glicoquinase** (fígado, $K_m$ alto, estimulada por Insulina) ou **Hexoquinase** (músculo, $K_m$ baixo, inibida por Glicose-6-P).
2. **Isomerização:**
   * $\text{Glicose-6-fosfato} \leftrightarrow \text{Glicose-1-fosfato}$
   * **Enzima:** **Fosfoglicomutase**.
3. **Ativação da Glicose (Formação do Doador):**
   * $\text{Glicose-1-fosfato} + UTP \rightarrow \text{UDP-Glicose} + PP_i$ (o pirofosfato $PP_i$ é hidrolisado pela *pirofosfatase inorgânica* em $2\text{ P}_i$, tornando a reação irreversível).
   * **Enzima:** **UDP-glicose pirofosforilase**.
4. **Iniciação da Cadeia (Primer):**
   * A proteína **Glicogenina** liga covalentemente a primeira glicose (vinda da UDP-glicose) a um resíduo de Tirosina próprio e adiciona mais ~7 glicoses em ligações $\alpha\text{-}1,4$.
5. **Alongamento da Cadeia Linear (Etapa Reguladora Principal):**
   * **Reação:** $\text{UDP-Glicose} + \text{Glicogênio}_{(n)} \rightarrow \text{Glicogênio}_{(n+1)} \text{ (ligação } \alpha\text{-}1,4\text{)} + UDP$
   * **Enzima:** **Glicogênio Sintase**
   * **Regulação:**
     * **Insulina:** Ativa a Proteína Fosfatase 1 (PP1), que **desfosforila** a Glicogênio Sintase $\rightarrow$ **ATIVA** (forma *a*). Também inibe a quinase GSK-3.
     * **Glucagon e Adrenalina:** Ativam PKA, que **fosforila** a Glicogênio Sintase $\rightarrow$ **INIBE** (forma *b*).
     * **Alosteria:** **Estimulada** por altas concentrações de **Glicose-6-fosfato**.
6. **Ramificação:**
   * Quando a cadeia atinge ~11 resíduos, a **Enzima Ramificadora** (*amilo-$\alpha(1,4)\rightarrow\alpha(1,6)$-transglicosilase*) quebra uma ligação $\alpha\text{-}1,4$, remove um bloco de ~7 glicoses e o transfere para o interior da cadeia formando uma **ligação $\alpha\text{-}1,6$**. Isso aumenta a solubilidade e cria mais pontas não-redutoras.

---

## 4. Glicogenólise (Degradação do Glicogênio)
* **Localização:** Citosol (Fígado e Músculo Esquelético).

### Etapas:
1. **Clivagem Fosforolítica das Ligações $\alpha\text{-}1,4$ (Etapa Reguladora Principal):**
   * **Reação:** $\text{Glicogênio}_{(n)} + P_i \rightarrow \text{Glicose-1-fosfato} + \text{Glicogênio}_{(n-1)}$ *(Usa fosfato inorgânico, economizando 1 ATP!)*
   * **Enzima:** **Glicogênio Fosforilase** (usa **Piridoxal Fosfato - PLP / Vit. B6** como cofator). Para de agir quando restam 4 resíduos antes de uma ramificação $\alpha\text{-}1,6$ (formando a *dextrina limite*).
   * **Regulação:**
     * **Glucagon (fígado) e Adrenalina (fígado e músculo):** Via AMPc $\rightarrow$ PKA $\rightarrow$ Fosforilase Quinase $\rightarrow$ **fosforila** a Glicogênio Fosforilase $\rightarrow$ **ATIVA** (forma *a*).
     * **Insulina:** Via PP1 $\rightarrow$ **desfosforila** $\rightarrow$ **INIBE** (forma *b*).
     * **Alosteria no Músculo:** **Estimulada** por **AMP** (baixa energia) e **$Ca^{2+}$** (ativa a fosforilase quinase durante a contração); **Inibida** por **ATP** e **Glicose-6-P**.
     * **Alosteria no Fígado:** **Inibida** diretamente pela **Glicose livre**.
2. **Desramificação (Remoção dos 4 resíduos restantes):**
   * **Enzima:** **Enzima Desramificadora** (bifuncional):
     * *Atividade Transferase ($\alpha\text{-}1,4 \rightarrow \alpha\text{-}1,4$):* Move 3 dos 4 resíduos para a ponta de outra cadeia linear.
     * *Atividade $\alpha\text{-}1,6$-Glicosidase:* Hidrolisa a ligação $\alpha\text{-}1,6$ do último resíduo, liberando **1 molécula de Glicose Livre** ($\approx 8\text{ a }10\%$ do glicogênio vira glicose livre aqui).
3. **Conversão para Glicose-6-Fosfato:**
   * $\text{Glicose-1-fosfato} \leftrightarrow \text{Glicose-6-fosfato}$ (*Fosfoglicomutase*).
4. **Destino Final:**
   * **No Músculo:** Entra direto na glicólise para gerar ATP.
   * **No Fígado:** A **Glicose-6-fosfatase** (no RE) converte $\text{Glicose-6-P} \rightarrow \text{Glicose Livre}$ para manter a glicemia.

---

## 5. $\beta$-Oxidação dos Ácidos Graxos (Saturados de Cadeia Par)
* **Localização:** Ativação no Citosol; Transporte pela Membrana Mitocondrial Interna; Oxidação na **Matriz Mitocondrial**.

### Fase 1: Ativação e Transporte (Lançadeira de Carnitina)
1. **Ativação no Citosol:**
   * $\text{Ácido Graxo} + CoA\text{-}SH + ATP \rightarrow \text{Acil-CoA Graxo} + AMP + PP_i$ (equivale ao gasto de **2 ATP**).
   * **Enzima:** **Acil-CoA Sintetase** (Tiocinase, na membrana mitocondrial externa).
2. **Transporte para a Matriz Mitocondrial (Etapa Limitante / Reguladora):**
   * **Passo A (CAT-I / CPT-I):** $\text{Acil-CoA} + \text{Carnitina} \rightarrow \text{Acil-Carnitina} + CoA\text{-}SH$. Enzima: **Carnitina Aciltransferase I** (membrana externa).
   * **Passo B (Translocase):** A *carnitina-acilcarnitina translocase* troca Acil-Carnitina (entra) por Carnitina livre (sai).
   * **Passo C (CAT-II / CPT-II):** $\text{Acil-Carnitina} + CoA\text{-}SH \rightarrow \text{Acil-CoA} + \text{Carnitina}$. Enzima: **Carnitina Aciltransferase II** (membrana interna).
   * **Regulação:** A **CAT-I** é **INIBIDA** alostericamente pelo **Malonil-CoA** (produzido pela Acetil-CoA Carboxilase sob estímulo da **Insulina**). No jejum, o **Glucagon** inibe a ACC, o Malonil-CoA cai e a CAT-I é liberada.

### Fase 2: Os 4 Passos Cíclicos na Matriz (Espiral de Lynen)
*Cada volta encurta o ácido graxo em **2 carbonos** (liberando $1\text{ Acetil-CoA}$) e gera **$1\text{ FADH}_2$** e **$1\text{ NADH}$**:*
1. **Oxidação (Formação de dupla ligação trans-$\Delta^2$):**
   * $\text{Acil-CoA} + FAD \rightarrow \text{trans-}\Delta^2\text{-Enoil-CoA} + FADH_2$
   * **Enzima:** **Acil-CoA Desidrogenase** (existem isoenzimas para cadeias muito longa, longa, média e curta).
2. **Hidratação:**
   * $\text{trans-}\Delta^2\text{-Enoil-CoA} + H_2O \rightarrow \text{L-}\beta\text{-Hidroxiacil-CoA}$
   * **Enzima:** **Enoil-CoA Hidratase**.
3. **Oxidação (Formação de grupo ceto no carbono $\beta$):**
   * $\text{L-}\beta\text{-Hidroxiacil-CoA} + NAD^+ \rightarrow \beta\text{-Cetoacil-CoA} + NADH + H^+$
   * **Enzima:** **$\beta$-Hidroxiacil-CoA Desidrogenase**.
   * **Regulação:** **Inibida** por alta razão $NADH / NAD^+$.
4. **Tiólise (Clivagem pela CoA):**
   * $\beta\text{-Cetoacil-CoA} + CoA\text{-}SH \rightarrow \text{Acil-CoA (encurtado em 2C)} + \text{Acetil-CoA}$
   * **Enzima:** **$\beta$-Cetotiolase** (Tiolase).
   * **Regulação:** **Inibida** por altas concentrações de **Acetil-CoA**.

* **Exemplo (Palmitato - C16):** Passa por **7 ciclos**, gerando **$8\text{ Acetil-CoA} + 7\text{ FADH}_2 + 7\text{ NADH}$**. Descontando os 2 ATP da ativação, rende **$106\text{ ATP}$ líquidos**.

---

## 6. Ciclo da Ureia (Ciclo da Ornitina)
* **Localização:** Exclusivamente no **Fígado** (e mínima atividade nos rins). Ocorre dividido entre **Mitocôndria** (passos 1 e 2) e **Citosol** (passos 3, 4 e 5).
* **Função:** Converter a amônia ($NH_4^+$), altamente neurotóxica, em **Ureia** (não-tóxica e hidrossolúvel) para excreção renal.
* **Origem dos 2 Nitrogênios da Ureia:** Um vem da **Amônia livre ($NH_4^+$)** (trazida pelo glutamato/glutamina) e o outro vem do **Aspartato**. O carbono vem do **$HCO_3^-$ ($CO_2$)**.

### Etapas do Ciclo:
1. **Síntese de Carbamoil-Fosfato (Mitocôndria - Etapa Marca-Passo):**
   * **Reação:** $NH_4^+ + HCO_3^- + 2\text{ ATP} \rightarrow \text{Carbamoil-Fosfato} + 2\text{ ADP} + P_i$
   * **Enzima:** **Carbamoil-Fosfato Sintetase I (CPS-I)**
   * **Regulação:** **Ativador alostérico obrigatório: N-Acetilglutamato (NAG)**. O NAG é sintetizado pela *N-acetilglutamato sintase*, que é **estimulada por Arginina** (sinal de abundância de aminoácidos) e por dieta rica em proteínas/jejum prolongado (proteólise).
2. **Formação de Citrulina (Mitocôndria):**
   * **Reação:** $\text{Carbamoil-Fosfato} + \text{Ornitina} \rightarrow \text{Citrulina} + P_i$
   * **Enzima:** **Ornitina Transcarbamoilase (OTC)**. *(A citrulina sai para o citosol em troca da entrada de ornitina via transportador ORNT1).*
3. **Condensação com Aspartato (Citosol - Entrada do 2º Nitrogênio):**
   * **Reação:** $\text{Citrulina} + \text{Aspartato} + ATP \rightarrow \text{Argininossuccinato} + AMP + PP_i$ (equivale ao gasto de **2 ATP**).
   * **Enzima:** **Argininossuccinato Sintetase**.
4. **Clivagem do Argininossuccinato (Citosol):**
   * **Reação:** $\text{Argininossuccinato} \rightarrow \text{Arginina} + \text{Fumarato}$
   * **Enzima:** **Argininossuccinato Liase**. *(O Fumarato entra no Ciclo de Krebs, formando o "Biciclo de Krebs", onde é convertido a malato e oxaloacetato, regenerando o aspartato).*
5. **Hidrólise da Arginina (Citosol - Liberação da Ureia):**
   * **Reação:** $\text{Arginina} + H_2O \rightarrow \textbf{Ureia} + \text{Ornitina}$
   * **Enzima:** **Arginase** (presente apenas no fígado). A ornitina volta para a mitocôndria para reiniciar o ciclo.

* **Custo Energético Total:** **$4\text{ ligações de alta energia (ATP)}$** por molécula de ureia sintetizada ($2\text{ ATP}$ no passo 1 + $2\text{ ATP}$ equivalentes no passo 3).

---

## 7. Via das Pentoses-Fosfato (Shunt da Hexose Monofosfato)
* **Localização:** **Citosol** de todos os tecidos (especialmente ativa no fígado, tecido adiposo, córtex adrenal, glândula mamária lactante, hemácias e células em rápida divisão).
* **Funções Principais (NÃO produz nem consome ATP):**
  1. Gerar **NADPH** (poder redutor para síntese de ácidos graxos, colesterol, hormônios esteroides e proteção antioxidante via Glutationa Redutase nas hemácias).
  2. Gerar **Ribose-5-fosfato** (para síntese de nucleotídeos: DNA, RNA, ATP, NADH, FAD, CoA).

### Fase 1: Fase Oxidativa (Irreversível — Gera NADPH e Ribulose-5-P)
1. **1ª Oxidação (Etapa Marca-Passo / Reguladora):**
   * **Reação:** $\text{Glicose-6-fosfato} + NADP^+ \rightarrow \text{6-Fosfoglicono-}\delta\text{-lactona} + \textbf{NADPH} + H^+$
   * **Enzima:** **Glicose-6-fosfato Desidrogenase (G6PD)**
   * **Regulação:**
     * **Inibida** alostericamente por altas concentrações de **NADPH** (inibição pelo produto).
     * **Estimulada** por altos níveis de **$NADP^+$** (consumo rápido de NADPH em biossínteses ou estresse oxidativo) e **induzida pela Insulina** (transcrição gênica).
2. **Hidrólise:**
   * $\text{6-Fosfoglicono-}\delta\text{-lactona} + H_2O \rightarrow \text{6-Fosfogliconato} + H^+$
   * **Enzima:** **6-Fosfogliconolactonase**.
3. **Descarboxilação Oxidativa:**
   * **Reação:** $\text{6-Fosfogliconato} + NADP^+ \rightarrow \text{Ribulose-5-fosfato} + CO_2 + \textbf{NADPH} + H^+$
   * **Enzima:** **6-Fosfogliconato Desidrogenase**.

### Fase 2: Fase Não-Oxidativa (Reversível — Interconversão de Açúcares)
*Permite converter pentoses (5C) de volta em intermediários da glicólise — **Frutose-6-fosfato (6C)** e **Gliceraldeído-3-fosfato (3C)** — quando a célula precisa de NADPH, mas não precisa de Ribose-5-P (ou vice-versa).*
1. **Isomerização e Epimerização:**
   * $\text{Ribulose-5-P} \leftrightarrow \textbf{Ribose-5-fosfato}$ (*Ribose-5-fosfato isomerase* — vai para síntese de DNA/RNA).
   * $\text{Ribulose-5-P} \leftrightarrow \text{Xilulose-5-fosfato}$ (*Ribulose-5-fosfato epimerase*).
2. **Rearranjos de Carbonos (3 moléculas de 5C $\leftrightarrow$ 2 Frutose-6-P + 1 Gliceraldeído-3-P):**
   * **Transcetolase** (transfere blocos de **2 carbonos**; requer **Tiamina Pirofosfato - TPP / Vit. B1** como cofator obrigatório):
     * $\text{Xilulose-5-P (5C)} + \text{Ribose-5-P (5C)} \leftrightarrow \text{Sedo-heptulose-7-P (7C)} + \text{Gliceraldeído-3-P (3C)}$
     * $\text{Xilulose-5-P (5C)} + \text{Eritrose-4-P (4C)} \leftrightarrow \text{Frutose-6-P (6C)} + \text{Gliceraldeído-3-P (3C)}$
   * **Transaldolase** (transfere blocos de **3 carbonos**; não usa cofator):
     * $\text{Sedo-heptulose-7-P (7C)} + \text{Gliceraldeído-3-P (3C)} \leftrightarrow \text{Frutose-6-P (6C)} + \text{Eritrose-4-P (4C)}$