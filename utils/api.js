export async function detectIssue(file) {
  const base64Image = await toBase64(file);

  const response = await fetch(
    "https://prakashds12-problem-identifier.hf.space/run/predict",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: [base64Image] }),
    }
  );

  const result = await response.json();

  // Extract text
  const text = result.data[0];

  return text;
}