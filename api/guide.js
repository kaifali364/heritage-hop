const GEMINI_API = 'https://generativelanguage.googleapis.com/v1beta/models';

function json(res, status, payload) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

function pcmToWav(pcm, sampleRate = 24000, channels = 1) {
  const header = Buffer.alloc(44);
  header.write('RIFF', 0); header.writeUInt32LE(36 + pcm.length, 4); header.write('WAVE', 8);
  header.write('fmt ', 12); header.writeUInt32LE(16, 16); header.writeUInt16LE(1, 20);
  header.writeUInt16LE(channels, 22); header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(sampleRate * channels * 2, 28); header.writeUInt16LE(channels * 2, 32);
  header.writeUInt16LE(16, 34); header.write('data', 36); header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

async function gemini(model, apiKey, payload) {
  const response = await fetch(`${GEMINI_API}/${model}:generateContent`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey }, body: JSON.stringify(payload),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error?.message || 'Gemini could not complete the guide request.');
  return result;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return json(res, 405, { error: 'Use POST to talk to the guide.' });
  if (!process.env.GEMINI_API_KEY) return json(res, 503, { error: 'The English AI guide is not configured yet. Add GEMINI_API_KEY to the server environment.' });
  try {
    const { audio, message, mimeType = 'audio/wav', place = {}, history = [] } = req.body || {};
    const hasAudio = typeof audio === 'string';
    const visitorMessage = typeof message === 'string' ? message.trim().slice(0, 700) : '';
    if (hasAudio && audio.length > 4_000_000) return json(res, 400, { error: 'Please record a shorter question and try again.' });
    if (!hasAudio && !visitorMessage) return json(res, 400, { error: 'Type a question or record one for the guide.' });
    const safePlace = {
      name: String(place.name || 'this heritage site').slice(0, 140),
      category: String(place.category || 'heritage site').slice(0, 60),
      district: String(place.district || '').slice(0, 80),
      state: String(place.state || 'India').slice(0, 80),
      era: String(place.era || 'not specified').slice(0, 80),
      note: String(place.note || '').slice(0, 500),
    };
    const priorTurns = Array.isArray(history) ? history.slice(-6).map((turn) => `${turn.role === 'assistant' ? 'Guide' : 'Visitor'}: ${String(turn.content || '').slice(0, 300)}`).join('\n') : '';
    const guideContext = `You are a careful, warm English-speaking heritage guide for ${safePlace.name} (${safePlace.category}), ${safePlace.district}, ${safePlace.state}, India. Known context: era ${safePlace.era}; ${safePlace.note}. ${hasAudio ? 'Listen to the attached recording and transcribe the visitor’s English question faithfully.' : 'Answer the visitor’s typed question.'} Respond in English in a concise, useful way, at most 500 characters. ${priorTurns ? `Recent conversation:\n${priorTurns}\n` : ''}Never invent opening hours, ticket prices, access rules, safety conditions, or historical facts. If unsure, say so briefly and suggest asking on-site staff or checking official information. Return only JSON with string fields question and answer.`;
    const chatResult = await gemini('gemini-3.5-flash-lite', process.env.GEMINI_API_KEY, {
      contents: [{ role: 'user', parts: [
        ...(hasAudio ? [{ inlineData: { mimeType, data: audio } }] : []),
        { text: `${guideContext}${hasAudio ? '' : `\nVisitor question: ${visitorMessage}`}` },
      ] }],
      generationConfig: { responseMimeType: 'application/json', responseSchema: { type: 'OBJECT', properties: { question: { type: 'STRING' }, answer: { type: 'STRING' } }, required: ['question', 'answer'] }, temperature: 0.3, maxOutputTokens: 220 },
    });
    const chatText = chatResult.candidates?.[0]?.content?.parts?.map((part) => part.text || '').join('').trim();
    if (!chatText) throw new Error('Gemini did not return a guide answer. Please try again.');
    const parsed = JSON.parse(chatText);
    const question = String(parsed.question || visitorMessage).trim().slice(0, 700);
    const answer = String(parsed.answer || '').replace(/\s+/g, ' ').trim().slice(0, hasAudio ? 190 : 500);
    if (!question || !answer) throw new Error('I could not understand the question. Please try again.');

    if (!hasAudio) return json(res, 200, { question, answer });

    const speechResult = await gemini('gemini-3.8-flash-tts', process.env.GEMINI_API_KEY, {
      contents: [{ parts: [{ text: `Speak naturally and clearly in English: ${answer}` }] }],
      generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } } } },
    });
    const audioPart = speechResult.candidates?.[0]?.content?.parts?.find((part) => part.inlineData?.data);
    if (!audioPart) throw new Error('Gemini did not return spoken audio. Please try again.');
    const pcm = Buffer.from(audioPart.inlineData.data, 'base64');
    const sampleRate = Number(/rate=(\d+)/i.exec(audioPart.inlineData.mimeType || '')?.[1] || 24000);
    const spokenAudio = pcmToWav(pcm, sampleRate).toString('base64');
    return json(res, 200, { question, answer, audio: spokenAudio, mimeType: 'audio/wav' });
  } catch (error) {
    return json(res, 502, { error: error.message || 'The guide is temporarily unavailable.' });
  }
}
