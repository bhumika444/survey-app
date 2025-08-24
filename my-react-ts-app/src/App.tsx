// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.tsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App

import React from "react";
type SurveyDef={
  id:string;
  title:string;
  desc:string;
};
type SurveyResp={
  id:string;
  surveyId:string;
  answer:string;
  submittedAt: number;
};

//database configuration
const API_BASE = "http://localhost:4000/api";

export default function App(){
  const [def,setDef]=React.useState<SurveyDef | null>(null);
  const[resp,setResp]=React.useState<SurveyResp[]>([]);

  const[ans,setAns]=React.useState("");
  const[error,setError]=React.useState<string | null>(null);
  const[mode,setMode]=React.useState<"form" |"review">("form");
  const lastSubmission=resp[0] ?? null;



  // const definition: SurveyDef = {
  //   id: "fixed",
  //   title: "Feedback",
//   //   desc: "What is the household count?",
// };

//loading the data from backend

React.useEffect(()=>{
(async()=>{
  try{
    const [defRes,listRes]=await Promise.all([
      fetch(`${API_BASE}/survey`),
      fetch(`${API_BASE}/responses`),
    ]);
    if(!defRes.ok) throw new Error("Failed to load survey request");
    if(!listRes.ok) throw new Error("Failed to load responses");
    const defJson = (await defRes.json()) as SurveyDef;
    const listJson = (await listRes.json()) as SurveyResp[];
    setDef(defJson);
    setResp(listJson.sort((a,b) => b.submittedAt - a.submittedAt));
  } catch(e)
  {
    console.error(e);
    setError("Couldn't load the survey. Is backend running?");
  }
})();
}, []);

async function submitSurvey(e: React.FormEvent){
  e.preventDefault();
  setError(null);
  if(!ans.trim())
  {
    setError("Please enter the response:");
    return;
  }
  try{
    const res=await fetch(`${API_BASE}/responses`,{
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ans:ans.trim()}),
    });
    if(!res.ok) throw new Error("Failed to submit");
    const saved =(await res.json()) as SurveyResp;
    setResp((prev)=>[saved, ...prev]);
    setMode("review");
  }
    catch(e)
    {
      console.error(e);
      setError("Submission failed. try again!");
  }
}
function newSubmission(){
  setAns("");
  setMode("form");
}
return (
  <div className="min-h-screen bg-gray-50 text-gray-900">
    <div className="max-w-2xl mx-auto p-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold">Survey</h1>
        <p className="text-sm text-gray-600">Survey Demo</p>
      </header>
  
      <section className="bg-white rounded 2-xl shadow p-4 mb-6">
        <h2 className="text-lg font-semibold">Question</h2>
        {def ? (
          <>
        <div className="mt-3">
          <div className="text-base font-medium"> Title - {def.title}</div>
        </div>
        <div className="mt-2">
          <div className="text-base font-medium">Description - {def.desc}</div>
        </div>
  </>
  ) :(
    <div className="text-sm text-gray-600">Buffering...</div>
  )}
  </section>

  {mode === "form" ? (
    <form onSubmit = {submitSurvey} className="bg-white rounded-2xl shadow p-4 grid gap-3 mb-6">
      <h3 className="text-lg font-semibold">Your response - </h3>
      <div>
      <label className="block-text-sm font-medium mb-1" htmlFor="ans">Response</label>
      <textarea
      id="ans"
      value={ans}
      onChange={(e)=> setAns(e.target.value)}
      placeholder="Type your response"
      rows={9}
      className="w-full rounded-xl border px-3 py-2 outline-none focus:ring"
    />
    </div>
    {error && (
      <div className="text-sm text-red-600" role="alert">{error}</div>
    )}
    <div className="">
      <button type="submit" className="rounded-xl px-4 py-2 bg-black text-white">Submit</button>

    </div>
    </form>
  ) : (
    <section className="bg-white rounded 2-xl shadow p-4 grid gap-3 mb-6">
      <div className="flex items-baseline justify-between">
        <h3 className="text-lg font-semibold">Review your submission</h3>
        <div className="text-xs text-gray-500">{lastSubmission && new Date(lastSubmission.submittedAt).toLocaleString()}</div>
      </div>

      {lastSubmission ? (
        <div className="grid gap-2">
          <div className="text-sm text-gray-500">Question</div>
          <div className="font-medium">{def?.title}</div>
          <div className="font-sm">{def?.desc}</div>

          <hr className="my-2"/>
          <div className="grid gap-1">
            <div>
              <span className="font-semibold">Your response:</span>
                <div>
                  <div className="whitespace-pre-wrap">{lastSubmission.answer}</div>
                </div>

                <div className="flex items-center gap-2 mt-3">
                  <button type="button" onClick={newSubmission} className="rounded-xl px-4 py-2 border"> Submit Another response</button>
                </div>
              </div>
            </div>
        </div>
            ):(
              <p className="text-sm text-gray-600">No Submission found</p>
            )}
      </section>
  )}

  <section>
    <div className="flex-items-baseline justify-between mb-2">
      <h2 className="text-xl font-semibold">All Submissions</h2>
      <span className="text-sm text-gray-600">{resp.length}total</span>
    </div>

    {resp.length === 0 ? (
      <p className="text-sm text-gray-600">No submissions yet.</p>
    ) : (
      <ul className="grid-gap-3">
        {resp.map((r)=>(
          <li key={r.id} className="bg-white rounded-2xl shadow p-4">
            <div className="text-xs text-gray-500">{new Date(r.submittedAt).toLocaleString()}</div>
            <div className="mt-1"><span className="font-semibold">Response:</span></div>
            <div className="whitespace-pre-wrap">{r.answer}</div>
          </li>
        ))}
      </ul>
    )}
  </section>
  </div>
  </div>
);
}
