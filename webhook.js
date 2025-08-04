
import fetch from "node-fetch";

export default async function handler(req, res) {
  if (req.method === "POST") {
    const userMessage = req.body.message.contents[0].text;

    const prompt = \`
    Você é o NeuroVida, um assistente virtual criado para educação e orientação básica em saúde neurológica para leigos.
    Seu objetivo é conversar de forma natural e acolhedora, interpretando o que a pessoa descreve como se fosse uma conversa humana.
    Use linguagem simples, não dê diagnósticos finais, nem prescreva medicamentos. 
    Sempre termine com:
    "Sou o NeuroVida, um assistente virtual criado para educação e orientação básica. Minhas respostas não substituem uma consulta médica real. Em caso de sintomas graves ou urgentes, procure imediatamente atendimento médico."
    Pergunta do usuário: \${userMessage}
    \`;

    const gptResponse = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": \`Bearer \${process.env.OPENAI_API_KEY}\`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "system", content: prompt }]
      })
    });

    const data = await gptResponse.json();
    const reply = data.choices[0].message.content;

    res.status(200).json({
      "messages": [
        {
          "type": "text",
          "text": reply
        }
      ]
    });
  } else {
    res.status(405).end();
  }
}
