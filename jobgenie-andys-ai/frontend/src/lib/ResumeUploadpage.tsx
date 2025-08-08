// src/pages/Resume.tsx
import { useState } from "react";
import { api } from "../lib/api";

export default function ResumePage(){
  const [file,setFile] = useState<File|null>(null);
  const [parsed,setParsed] = useState<any>(null);

  const upload = async ()=>{
    if(!file) return;
    const form = new FormData(); form.append("file", file);
    const {data} = await api.post("/resumes/upload", form, { headers:{ "Content-Type":"multipart/form-data" }});
    setParsed(data);
  };

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Resume</h1>
      <input type="file" accept=".pdf,.doc,.docx" onChange={e=>setFile(e.target.files?.[0]||null)}/>
      <button className="btn" onClick={upload}>Upload & Parse</button>
      {parsed && (
        <div className="mt-4">
          <h2 className="font-medium">Extracted Skills</h2>
          <div className="flex gap-2 flex-wrap">{parsed.skills?.map((s:string)=><span key={s} className="px-2 py-1 bg-slate-200 rounded">{s}</span>)}</div>
        </div>
      )}
    </div>
  );
}