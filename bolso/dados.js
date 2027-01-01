/* No seu bolso, Ribeirão das Neves. Atualize só com fonte conferida.
   numeros: valor em vigor de cada conta, com a data em "periodo". agenda: data "AAAA-MM-DD" ou "AAAA-MM" (sem dia marcado).
   noticias: só as que NÃO estão em EDICOES (as de lá entram sozinhas); mesmo formato dos itens das edições. */
const BOLSO = {
 "lead": "Ônibus, IPTU, água e combustível na cidade, e o que muda em 2027.",
 "numeros": [
  {"rotulo": "Passagem de ônibus", "valor": "R$ 7,50", "detalhe": "Tarifa das linhas que circulam dentro da cidade, com alta de 7,14%.", "fonte": "Decreto municipal 208/2025", "url": "https://www.otimoonline.com.br/wp-content/uploads/RIBEIR%C3%83O-DAS-NEVES.pdf", "periodo": "Desde 1º/1/2026"},
  {"rotulo": "Reajuste do ônibus metropolitano", "valor": "7,88%", "detalhe": "De Neves a Venda Nova, na linha 6110, vai de R$ 8,95 para R$ 9,65. Nas linhas de Neves a BH, de R$ 11,25 para R$ 12,15.", "fonte": "RibeiraoDasNeves.net", "url": "https://ribeiraodasneves.net/35-noticias/cidade/12626-onibus-metropolitanos-de-ribeirao-das-neves-tem-reajuste-de-7-88-a-partir-de-9-de-janeiro", "periodo": "A partir de 9/1/2027"},
  {"rotulo": "Desconto no IPTU à vista", "valor": "10%", "detalhe": "Foi a regra de 2026. Quem discordou do valor ou da metragem pôde contestar até 15 de junho.", "fonte": "RibeirãodasNeves.net", "url": "https://ribeiraodasneves.net/35-noticias/cidade/11774-contribuinte-de-ribeirao-das-neves-denuncia-aumento-abusivo-e-erro-em-metragem-do-iptu-2026", "periodo": "IPTU 2026"},
  {"rotulo": "Reajuste da conta de água", "valor": "7,74%", "detalhe": "Aumento médio de água e esgoto da Copasa a partir de 22 de janeiro. A inflação do período foi de 4,04%.", "fonte": "Arsae-MG", "url": "https://www.arsae.mg.gov.br/wp-content/uploads/2026/09/243_2026_aprova_reajuste_anual_copasa_2026_2027.pdf", "periodo": "A partir de 22/1/2027"},
  {"rotulo": "Gasolina comum, o litro", "valor": "R$ 6,44", "detalhe": "Preço médio calculado a partir das notas fiscais dos postos.", "fonte": "O Tempo", "url": "https://www.otempo.com.br/autotempo/2026/12/9/gasolina-e-mais-barata-no-interior-de-minas-do-que-em-bh-em-35-de-47-cidades-veja-onde", "periodo": "9/12/2026"}
 ],
 "agenda": [
  {"data": "2027-01-04", "rotulo": "4 jan 2027", "evento": "Bancos começam a aceitar o pagamento do IPVA 2027.", "fonte": "SEF-MG", "url": "https://www.fazenda.mg.gov.br/noticias/2026/2026.12.15_IPVA_2027/"},
  {"data": "2027-01-09", "rotulo": "9 jan 2027", "evento": "Ônibus metropolitanos ficam 7,88% mais caros.", "fonte": "Por Dentro de Minas", "url": "https://pordentrodeminas.com.br/noticias/gerais/2026/12/passagens-de-onibus-da-grande-bh-terao-aumento-em-janeiro-veja-novos-valores/"},
  {"data": "2027-01-22", "rotulo": "22 jan 2027", "evento": "Conta de água e esgoto da Copasa sobe 7,74%, em média.", "fonte": "Arsae-MG", "url": "https://www.arsae.mg.gov.br/wp-content/uploads/2026/09/243_2026_aprova_reajuste_anual_copasa_2026_2027.pdf"},
  {"data": "2027-02-01", "rotulo": "1 fev 2027", "evento": "ICMS da gasolina sobe de R$ 1,57 para R$ 1,64 por litro. O desconto do imposto federal acaba na véspera, se não for prorrogado.", "fonte": "O Tempo", "url": "https://www.otempo.com.br/economia/2026/12/31/gasolina-perde-10-centavos-de-desconto-no-imposto-nesta-sexta-mas-a-alta-maior-pode-vir"},
  {"data": "2027-02-15", "rotulo": "15 fev 2027", "evento": "Começam os vencimentos do IPVA 2027, pelo final da placa, em cota única ou três parcelas.", "fonte": "SEF-MG", "url": "https://www.fazenda.mg.gov.br/noticias/2026/2026.12.15_IPVA_2027/"}
 ],
 "noticias": [
  {"tag": "Combustível", "titulo": "Gasolina perde parte do desconto de imposto federal", "resumo": "O desconto caiu de R$ 0,89 para R$ 0,79 por litro em 1º de janeiro e vale até o dia 31. O etanol segue sem PIS e Cofins no período.", "angulo": "Se os postos repassarem tudo, o litro da gasolina comum sobe perto de 7 centavos.", "fonte": "O Tempo", "url": "https://www.otempo.com.br/economia/2026/12/31/gasolina-perde-10-centavos-de-desconto-no-imposto-nesta-sexta-mas-a-alta-maior-pode-vir", "data": "2026-12-31"},
  {"tag": "Tarifas", "titulo": "Conta da Copasa sobe 7,74% em janeiro", "resumo": "O reajuste médio de água e esgoto foi aprovado pela agência reguladora do estado e vale a partir do dia 22.", "angulo": "O aumento é quase o dobro da inflação de 4,04% usada no cálculo. Incentivos e compensações explicam a diferença.", "fonte": "Diário do Comércio", "url": "https://diariodocomercio.com.br/economia/reajuste-tarifario-copasa-2027/", "data": "2026-12-22"}
 ]
};
