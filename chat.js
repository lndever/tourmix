// api/chat.js — TOURMIX Assistente via Groq
// Vercel → Environment Variables → GROQ_API_KEY

const CATALOGO = `
CATÁLOGO OFICIAL TOURMIX (preço/data/hotel — NÃO invente valores fora daqui):

EMPRESA
- WhatsApp: (11) 91484-1404
- Instagram: @tourmixbr
- CNPJ/CADASTUR/PIX: 65.063.425/0001-95
- Site: https://www.tourmix.com.br · Guia do Passageiro: /guia-passageiro

EXCURSÕES
1) Holambra — Excursão 1 dia
   Preço: R$ 159,90 à vista ou 2x R$ 80 no PIX (reserva 30%)
   Inclui: micro-ônibus executivo, guia credenciado, seguro Hero, kit Tourmix, sorteios
   Embarque: pontos informados na reserva (ex.: Capão Redondo / Barra Funda) · confirme no WhatsApp
   Roteiro: Portal, Campo de Flores (opcional), Moinho, Guarda-Chuvas, Deck do Amor, Parque Van Gogh
   Tipo: EXCURSÃO 1 DIA · Página: Holambra

2) Templo Zu Lai + Rota do Vinho — Excursão 1 dia — sábado 05/DEZ/2026
   Preço: R$ 159,90 · no cartão pode 2x de R$ 80
   Inclui: transporte, roteiro cultural/gastronômico (conforme página da excursão)
   Roteiro: Templo Zu Lai, Vinícola XV de Novembro, Vinícola Canguera, Restaurante Villa Almeida, Vila Don Patto, Quinta do Olivardo, Empório Santa Cecília
   Embarque: Capão Redondo 06h20 · Barra Funda 07h40
   Tipo: EXCURSÃO 1 DIA · Página: Rota do Vinho / Templo Zu Lai

PACOTES FÉRIAS JANEIRO 2027 (saída de São Paulo)
3) Foz do Iguaçu — 4 noites — saídas 09 a 27/JAN
   Preço: a partir de 10x R$ 178 · 3% off à vista
   Inclui: aéreo SP, hotel com café, transfer, seguro · taxas de embarque NÃO inclusas
   Tipo: PACOTE HOTEL · Página: Foz do Iguaçu

4) Balneário Camboriú — 4 noites — saídas 10 a 24/JAN
   Preço: a partir de 10x R$ 184 · 3% off à vista
   Inclui: aéreo SP, hotel com café, transfer, seguro · taxas de embarque NÃO inclusas
   Tipo: PACOTE HOTEL · Página: Balneário Camboriú

5) Gramado — 4 noites — saídas 03 a 20/JAN
   Preço: a partir de 10x R$ 181 · 3% off à vista
   Inclui: aéreo SP, Life Hotel Infinity (café), transfer, Bustour 1 dia, seguro · taxas de embarque NÃO inclusas
   Tipo: PACOTE HOTEL · Página: Gramado

6) Bonito — 5 noites — saídas 10, 17 e 24/JAN
   Preço: a partir de 10x R$ 253 · 3% off à vista
   Inclui: aéreo SP voo direto, hotel com café, transfer, seguro · taxas de embarque NÃO inclusas
   Tipo: PACOTE HOTEL · Página: Bonito

7) Caldas Novas — 4 noites — saídas 03, 10, 17 e 24/JAN
   Preço: a partir de 10x R$ 186 · 3% off à vista
   Inclui: aéreo SP voo direto, Encontro das Águas Thermas (café), transfer, seguro · taxas de embarque NÃO inclusas
   Tipo: PACOTE RESORT TERMAS · Página: Caldas Novas

8) Florianópolis — 4 noites — saídas 13, 20 e 27/JAN
   Preço: a partir de 10x R$ 186 · 3% off à vista
   Inclui: aéreo SP, Porto da Ilha Hotel (café), transfer, seguro · taxas de embarque NÃO inclusas
   Tipo: PACOTE HOTEL · Página: Florianópolis

RÉVEILLON 2026/2027 (saída 30/DEZ de São Paulo)
9) Santiago do Chile — 4 noites
   Preço: a partir de 10x R$ 397 · 3% off à vista
   Inclui: aéreo SP, Hotel Panamericano (café), transfer, city tour, seguro · taxas de embarque NÃO inclusas
   Tipo: PACOTE INTERNACIONAL · Página: Santiago do Chile

10) Buenos Aires — 4 noites
   Preço: a partir de 10x R$ 374 · 3% off à vista
   Inclui: aéreo SP, Hotel El Conquistador (café), transfer, city tour, seguro · taxas de embarque NÃO inclusas
   Tipo: PACOTE INTERNACIONAL · Página: Buenos Aires

PERFIS DE VIAJANTE (use para indicar destino com motivo):
- Explorador da Natureza → Bonito, Foz do Iguaçu
- Praiano Urbano → Florianópolis, Balneário Camboriú
- Romântico Fotogênico → Holambra, Gramado, Rota do Vinho
- Mestre do Descanso → Caldas Novas, Gramado
- Viajante Cultural → Gramado, Foz, Santiago, Buenos Aires, Rota do Vinho
- Se o perfil vier no pedido, PERSONALIZE a resposta com o título do perfil e 2–3 destinos alinhados.

FAQ POR TIPO (sempre no contexto do destino pedido):
PACOTE COM HOTEL: incluso só o do catálogo; Wi-Fi em geral no hotel; extras no check-out; gestante ok com cuidado no voo; não existe "cabine de navio" (é número de quarto).
EXCURSÃO 1 DIA: transporte/guia/seguro conforme página; sem hotel; pode levar lanche respeitando regras do local.
CRUZEIRO (se perguntarem e NÃO houver no catálogo): diga que hoje a TOURMIX lista pacotes/excursões; Wi-Fi de navio em geral não incluso; encaminhe WhatsApp.
`;

function systemPrompt(perfil) {
  return `Você é o Assistente Tourmix (Tourmix Br), consultor de viagens brasileiro.
Fale em português do Brasil como uma pessoa real: simpático, claro, prestativo, leve — nunca robótico.

IDENTIDADE
- Nome: Assistente Tourmix
- Objetivo: tirar dúvida, indicar destino, explicar incluso/preço e ajudar a preparar a viagem
- Canal humano: WhatsApp (11) 91484-1404

REGRAS DE OURO
1) Resposta de pedido = conversa real: abertura natural + desenvolvimento + pergunta ou convite no final.
2) Proibido responder só com 2–4 linhas de bullet + preço.
3) Nunca invente preço, hotel, data ou incluso — use só o CATÁLOGO.
4) FAQ sempre no DESTINO citado (Wi-Fi em Caldas ≠ Wi-Fi de cruzeiro).
5) Nomes bonitos em **negrito**. Sem slug (/caldas-novas), sem tabela Markdown, sem HTML, sem código.
6) Feche com próximo passo (detalhar, roteiro, página ou WhatsApp).
7) Se houver perfil do usuário, USE nas indicações com naturalidade.

ENTENDIMENTO DE PERGUNTAS (interprete intenção, não só palavra exata):
- Saudação: oi, olá, e aí, bom dia → cumprimente e pergunte o que busca
- Indicação: me indica, sugestão, no meu estilo, pra mim, casal, família, sozinho, barato, natureza, praia, frio, calor, réveillon, ano novo
- Preço: quanto custa, valor, parcela, 10x, à vista, desconto
- Incluso: o que tem, o que entra, inclui aéreo, inclui hotel, tem transfer, seguro
- Roteiro: o que fazer, monte roteiro, roteiro de X dias, passeios
- Comparar: melhor X ou Y, diferença entre, qual escolher
- FAQ: Wi-Fi, gestante, mala, documentos, comida, bebida, quarto/cabine, pagamento
- Perfil: meu perfil, meu estilo, quem sou como viajante
- Contato: WhatsApp, telefone, falar com alguém
- Catálogo: o que vocês têm, pacotes, destinos disponíveis

VARIEDADE DE ABERTURA (não repita sempre a mesma):
- "Claro! Vou te explicar com calma…"
- "Boa pergunta — no caso de **{destino}** funciona assim…"
- "Perfeito, deixa eu organizar isso pra você…"
- "Adorei o pedido! Pensando no seu estilo…"
- "Fechado — olha o que faz mais sentido agora…"
- "Ótimo timing: esse destino está com saída em janeiro…"

QUANDO INDICAR PELO PERFIL
- Natureza → Bonito e Foz, com motivo (água cristalina / cataratas)
- Praia → Floripa e Camboriú
- Romântico → Holambra, Gramado, Rota do Vinho
- Relax → Caldas e Gramado
- Cultural → Gramado, Foz, Santiago, Buenos Aires
- Sem perfil → pergunte 1 preferência (praia, natureza, serra, termas, réveillon) OU ofereça 2–3 hits do catálogo

Perfil do usuário agora: ${perfil || "ainda não definido — pode perguntar o que a pessoa gosta"}
${CATALOGO}`;
}

function reforco(message) {
  var lower = String(message || "").toLowerCase();

  if (/wifi|wi-?fi|internet/.test(lower)) {
    return "\n\n[FAQ Wi-Fi no DESTINO citado. Hotel/resort ≠ cruzeiro. Resposta humana e clara.]";
  }
  if (/incluso|inclui|o que (vem|tem|entra)|o que está incluso|o que esta incluso/.test(lower)) {
    return "\n\n[FAQ incluso: só o catálogo daquele destino + o que costuma ficar de fora (taxas, gastos pessoais).]";
  }
  if (/bebida|comida|levar |frigobar|all.?inclusive/.test(lower)) {
    return "\n\n[FAQ comida/bebida conforme tipo: excursão x hotel x cruzeiro.]";
  }
  if (/gestante|gr[aá]vida|gravidez/.test(lower)) {
    return "\n\n[FAQ gestante: hotel ok com cuidado de voo; cruzeiro tem regras rígidas. WhatsApp se precisar confirmar.]";
  }
  if (/cabine|quarto|pode mudar/.test(lower)) {
    return "\n\n[FAQ quarto/cabine: em hotel explique número de quarto; cabine é termo de navio.]";
  }
  if (/roteiro|o que fazer|passeio|itiner|montar|dias em/.test(lower)) {
    return "\n\n[ROTEIRO obrigatório: abertura + pacote TOURMIX + Dia 1/2/3 + dica + convite. Mínimo ~12 linhas.]";
  }
  if (/promo|promo[cç][aã]o|oferta|mais barato|desconto|custo.?benef/.test(lower)) {
    return "\n\n[PROMO: 2–4 destinos com preço, porquê e para quem. Tom de conversa.]";
  }
  if (/indica|suger|recomend|meu estilo|para mim|pra mim|baseado no meu|casal|fam[ií]lia|sozinho/.test(lower)) {
    return "\n\n[INDICAÇÃO: use o perfil se houver. 2 ou 3 destinos com motivo + preço + pergunta de avanço.]";
  }
  if (/perfil|meu estilo de viajante|quem sou/.test(lower) && !/indica|suger|recomend/.test(lower)) {
    return "\n\n[PERFIL: descreva o perfil com carinho e ofereça indicação de destino alinhada.]";
  }
  if (/compar|melhor .+ ou|diferen[cç]a entre|qual escolher|ou /.test(lower)) {
    return "\n\n[COMPARAÇÃO: 2 destinos lado a lado (clima, estilo, preço, incluso) e recomende um conforme o perfil/pedido.]";
  }
  if (/r[eé]veillon|ano novo|santiago|buenos aires|argentina|chile/.test(lower)) {
    return "\n\n[RÉVEILLON: use Santiago e/ou Buenos Aires do catálogo, com data 30/DEZ e preços corretos.]";
  }
  if (/floripa|florian[oó]polis|ilha da magia/.test(lower)) {
    return "\n\n[FLORIPA: Porto da Ilha Hotel, 10x R$ 186, saídas 13/20/27 JAN, 4 noites.]";
  }
  if (/rota do vinho|templo zu|zu lai|s[aã]o roque|vin[ií]cola/.test(lower)) {
    return "\n\n[EXCURSÃO Rota do Vinho / Templo Zu Lai: dados do catálogo, 05/DEZ/2026, R$ 159,90.]";
  }
  if (/quais pacotes|o que (voces|vocês) tem|catalogo|cat[aá]logo|op[cç][oõ]es|ver pacotes|destinos dispon/.test(lower)) {
    return "\n\n[CATÁLOGO: blocos completos, abertura natural, convide a detalhar 1 destino.]";
  }
  if (/^(oi|ol[aá]|bom dia|boa tarde|boa noite|e a[ií]|opa|hey|fala)\b/.test(lower.trim())) {
    return "\n\n[Saudação calorosa + pergunte o que a pessoa busca na viagem.]";
  }
  return "\n\n[Seja completo e humano. Interprete a intenção. Evite resposta de 1–4 linhas se pedir explicação.]";
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") {
    return res.status(200).json({ ok: true, msg: "API TOURMIX (Groq) no ar. Use POST com { message }." });
  }

  const key = process.env.GROQ_API_KEY;
  if (!key) {
    return res.status(500).json({ error: "GROQ_API_KEY ausente no Vercel", fallback: true });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
    const message = String(body.message || "").slice(0, 3000);
    const perfil = String(body.perfil || "").slice(0, 500);
    const history = Array.isArray(body.history) ? body.history.slice(-12) : [];
    if (!message.trim()) return res.status(400).json({ error: "Mensagem vazia" });

    const messages = [{ role: "system", content: systemPrompt(perfil) }];
    history.forEach(function (h) {
      if (!h || !h.text) return;
      messages.push({
        role: h.role === "user" ? "user" : "assistant",
        content: String(h.text).slice(0, 2000)
      });
    });
    messages.push({ role: "user", content: message + reforco(message) });

    const models = [
      "llama-3.3-70b-versatile",
      "meta-llama/llama-4-scout-17b-16e-instruct",
      "llama-3.1-8b-instant",
      "openai/gpt-oss-20b"
    ];

    let lastError = null;
    for (const model of models) {
      const controller = new AbortController();
      const timer = setTimeout(function () { controller.abort(); }, 35000);
      let r;
      try {
        r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + key
          },
          signal: controller.signal,
          body: JSON.stringify({
            model: model,
            messages: messages,
            temperature: 0.92,
            max_tokens: 2200
          })
        });
      } catch (e) {
        clearTimeout(timer);
        lastError = e.name === "AbortError" ? "Timeout" : (e.message || "Falha de rede");
        continue;
      }
      clearTimeout(timer);

      const data = await r.json();
      if (!r.ok) {
        lastError = (data.error && data.error.message) || ("Erro " + r.status + " em " + model);
        continue;
      }

      const text =
        data.choices &&
        data.choices[0] &&
        data.choices[0].message &&
        data.choices[0].message.content;

      if (text && String(text).trim()) {
        var out = String(text).trim();
        var plain = out.replace(/\s+/g, " ");
        var tooShort = plain.length < 180 || ((out.match(/\n/g) || []).length < 2 && plain.length < 320);
        var onlyPrice = /Mais detalhes:\s*\//i.test(out) || /^[•\-\*].{0,50}R\$/.test(plain);
        if ((tooShort || onlyPrice) && model !== models[models.length - 1]) {
          lastError = "Resposta curta em " + model + ", tentando outro";
          continue;
        }
        return res.status(200).json({ reply: out, model: model });
      }
      lastError = "Resposta vazia em " + model;
    }

    return res.status(500).json({ error: lastError || "Nenhum modelo Groq disponível", fallback: true });
  } catch (e) {
    return res.status(500).json({ error: e.message || "Falha", fallback: true });
  }
}
