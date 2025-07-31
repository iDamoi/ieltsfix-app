import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function getIELTSFeedback(essay) {
  const chatCompletion = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      {
        role: "system",
        content: "You are an IELTS examiner. The user will send you a Task 2 essay. Provide detailed feedback as if scoring them for IELTS Writing Task 2. Focus on task response, coherence and cohesion, lexical resource, and grammatical range and accuracy. End your feedback with an approximate band score from 1 to 9.",
      },
      {
        role: "user",
        content: essay,
      },
    ],
    temperature: 0.7,
  });

  return chatCompletion.choices[0].message.content;
}

export default getIELTSFeedback;
