"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import SiteNav from "@/components/SiteNav";

const questions=[
 {key:"skin",title:"How does your skin usually feel by midday?",options:["Shiny all over","Dry or tight","Oily in some areas, dry in others","Comfortable and balanced"]},
 {key:"concern",title:"What would you most like to focus on?",options:["Breakouts and blemishes","Dryness and dehydration","Dark spots and uneven tone","Dullness and texture"]},
 {key:"sensitivity",title:"How does your skin react to new products?",options:["Often gets red or irritated","Sometimes feels sensitive","Rarely reacts","I'm not sure yet"]},
 {key:"afterWash",title:"How does your skin feel after cleansing?",options:["Tight or flaky","Fresh but a little shiny","Clean, with some dry areas","Soft and comfortable"]},
 {key:"goal",title:"What is your main skincare goal?",options:["A clearer-looking complexion","Long-lasting hydration","A more even-looking tone","A healthy everyday glow"]},
 {key:"routine",title:"How much time do you like to spend on skincare?",options:["Just a few minutes","Around 5–10 minutes","I enjoy a longer routine","It depends on the day"]},
 {key:"texture",title:"Which product texture do you usually enjoy?",options:["Lightweight gel","Silky serum","Rich cream","Simple lotion"]},
 {key:"climate",title:"How does your skin feel in hot weather?",options:["Gets extra oily","Feels dehydrated","A mix of oily and dry","Mostly stays the same"]},
 {key:"spf",title:"How often do you use sunscreen?",options:["Every morning","Only when I go outside","Sometimes","I'm still building the habit"]},
 {key:"experience",title:"How would you describe your skincare experience?",options:["I'm just getting started","I know a few basics","I already follow a routine","I like exploring new products"]}
];

export default function Quiz(){
 const router=useRouter();const [answers,setAnswers]=useState({});const [saving,setSaving]=useState(false);const [message,setMessage]=useState("");
 function choose(key,value){setAnswers(prev=>({...prev,[key]:value}));setMessage("");}
 function skinType(){if(answers.skin==="Shiny all over"||answers.climate==="Gets extra oily")return "oily";if(answers.skin==="Dry or tight"||answers.afterWash==="Tight or flaky")return "dry";if(answers.skin==="Oily in some areas, dry in others"||answers.climate==="A mix of oily and dry")return "combination";if(answers.sensitivity==="Often gets red or irritated"||answers.sensitivity==="Sometimes feels sensitive")return "sensitive";return "normal";}
 async function submit(){if(questions.some(q=>!answers[q.key])){setMessage("Please answer all 10 questions before discovering your routine.");return;}setSaving(true);setMessage("");try{const type=skinType();const response=await fetch("/api/quiz",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({skin_type:type,skin_concerns:answers.concern,sensitivity:answers.sensitivity,habits:JSON.stringify(answers)})});const data=await response.json();if(!response.ok)throw new Error(data.error||"Please sign in before saving your quiz.");router.push("/routine");}catch(error){setMessage(error.message);}finally{setSaving(false);}}
 return <><SiteNav/><main className="container"><header className="page-title quiz-intro"><div className="eyebrow">✦ Your personal skin analysis ✦</div><h1>Let's get to know your skin</h1><p className="muted">Answer 10 thoughtful questions and SkinSync will build a routine and product shortlist around your skin.</p><div className="quiz-progress"><span style={{width:(Object.keys(answers).length/questions.length*100)+"%"}}/></div><small className="muted">{Object.keys(answers).length} of {questions.length} answered</small></header><section className="quiz-wrap">{questions.map((q,i)=><article className="quiz-question" key={q.key}><div className="question-count">✦ QUESTION {String(i+1).padStart(2,"0")} / {questions.length}</div><h2>{q.title}</h2><div className="quiz-options">{q.options.map(option=><button type="button" key={option} className={answers[q.key]===option?"quiz-option selected":"quiz-option"} onClick={()=>choose(q.key,option)}><span className="option-dot">{answers[q.key]===option?"✓":""}</span>{option}</button>)}</div></article>)}<div className="quiz-submit"><span className="muted">{Object.keys(answers).length} / 10 answers completed</span><button type="button" onClick={submit} disabled={saving}>{saving?"Creating your routine...":"Discover My Routine ✨"}</button></div>{message&&<p className="notice" role="status">{message}{message.toLowerCase().includes("sign in")&&<> <Link href="/login">Login</Link> or <Link href="/create-account">create an account</Link>.</>}</p>}</section></main></>;
}
