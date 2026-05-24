import { useState } from "react";

export default function App() {
  const [resume, setResume] = useState("");
  const [jd, setJd] = useState("");
  const [prompt, setPrompt] = useState("");

  const generatePrompt = () => {
    const finalPrompt = `
You are an elite ATS resume writer and recruiter.

TASK:
Tailor my resume perfectly for the provided job description.

STRICT RULES:
- Optimize for ATS
- Use CAR format
- Add measurable achievements
- Include exact JD keywords
- Keep formatting ATS friendly
- Add ATS Match Analysis at end
- Use professional language
- Rewrite weak bullets
- Improve impact and clarity

BASE RESUME:
${resume}

JOB DESCRIPTION:
${jd}
`;

    setPrompt(finalPrompt);
  };

  const copyPrompt = async () => {
    await navigator.clipboard.writeText(prompt);
    alert("Prompt copied successfully!");
  };

  return (
    <div
      style={{
        background: "#0b0b0f",
        minHeight: "100vh",
        padding: "40px",
        color: "white",
        fontFamily: "Arial",
      }}
    >
      <h1
        style={{
          fontSize: "42px",
          marginBottom: "10px",
        }}
      >
        ATS Resume Tailor
      </h1>

      <p
        style={{
          color: "#999",
          marginBottom: "30px",
        }}
      >
        Paste your resume and job description to generate a GPT-ready ATS prompt.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
        }}
      >
        <textarea
          value={resume}
          onChange={(e) => setResume(e.target.value)}
          placeholder="Paste your resume here..."
          style={{
            height: "350px",
            padding: "15px",
            background: "#16161d",
            color: "white",
            border: "1px solid #333",
            borderRadius: "10px",
            outline: "none",
            fontSize: "14px",
          }}
        />

        <textarea
          value={jd}
          onChange={(e) => setJd(e.target.value)}
          placeholder="Paste the job description here..."
          style={{
            height: "350px",
            padding: "15px",
            background: "#16161d",
            color: "white",
            border: "1px solid #333",
            borderRadius: "10px",
            outline: "none",
            fontSize: "14px",
          }}
        />
      </div>

      <button
        onClick={generatePrompt}
        style={{
          marginTop: "20px",
          padding: "15px 25px",
          background: "#ffd232",
          color: "#000",
          border: "none",
          borderRadius: "8px",
          fontWeight: "bold",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        Generate GPT Prompt
      </button>

      {prompt && (
        <>
          <button
            onClick={copyPrompt}
            style={{
              marginLeft: "15px",
              padding: "15px 25px",
              background: "#2ecc71",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontWeight: "bold",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Copy Prompt
          </button>

          <pre
            style={{
              marginTop: "30px",
              whiteSpace: "pre-wrap",
              background: "#16161d",
              padding: "25px",
              borderRadius: "10px",
              border: "1px solid #333",
              lineHeight: "1.7",
              overflowX: "auto",
            }}
          >
            {prompt}
          </pre>
        </>
      )}
    </div>
  );
}