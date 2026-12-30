import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown, ChevronLeft,
  ChevronRight, Download, FileDown, Heart, ImagePlus, LogIn, LogOut,
  Menu, Plus, Printer, Save, ShieldCheck, Sparkles, TreePine, Upload,
  UserRound, X
} from "lucide-react";
import {
  collection, deleteDoc, doc, getDoc, getDocs, setDoc
} from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db, storage, isFirebaseConfigured, signInWithUsername, createBookAccount, signOut } from "./firebase";
import { chapters, totalQuestions } from "./data/chapters";

const brandName = "Az én történetem";

function Ornament({ children }) {
  return <div className="ornament"><span />{children}<span /></div>;
}

function Landing({ onLogin, onRegister }) {
  return (
    <main className="landing">
      <header className="site-header">
        <a className="wordmark" href="#top"><BookOpen size={19} strokeWidth={1.5}/><span>Családkönyv</span></a>
        <a className="header-link" href="#miert">A könyvről</a>
      </header>
      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> EGY ÉLET TÖRTÉNETE</div>
          <h1>Az én<br/><em>történetem.</em></h1>
          <p className="hero-lead">Emlékek. Élmények. Gondolatok.</p>
          <p className="hero-description">
            Minden élet tele van történetekkel. Vannak, amelyeket sokszor
            elmesélünk, és vannak, amelyek valahogy mindig bennünk maradnak.
            Ez a könyv azért született, hogy legyen helyük mindezeknek.
          </p>
          <div className="hero-choices">
            <button className="button button-primary hero-button" onClick={onRegister}>Saját könyv létrehozása <ArrowRight size={17}/></button>
            <button className="button button-outline hero-login" onClick={onLogin}>Már van könyvem – belépés</button>
          </div>
          <div className="hero-note"><ShieldCheck size={15}/> A személyes könyvek csak a tulajdonosuk számára érhetők el.</div>
        </div>
        <div className="hero-art" aria-label="Az én történetem című könyv">
          <div className="book-shadow"/>
          <div className="book-cover">
            <div className="cover-border">
              <div className="cover-top">EGY ÉLET TÖRTÉNETE</div>
              <BookOpen className="cover-icon" size={39} strokeWidth={1}/>
              <div className="cover-title">Az én<br/><i>történetem</i></div>
              <div className="cover-rule"/>
              <div className="cover-subtitle">Emlékek. Élmények. Gondolatok.</div>
              <div className="cover-author">SZEMÉLYES EMLÉKKÖNYV</div>
            </div>
          </div>
          <div className="book-pages"/>
          <div className="hero-flourish">✳</div>
        </div>
      </section>

      <section className="intro-section" id="miert">
        <Ornament>MIÉRT SZÜLETETT EZ A KÖNYV?</Ornament>
        <h2>Egy hely, ahol a történeteid<br/><em>otthonra találnak.</em></h2>
        <p className="intro-text">
          Gyakran csak később jut eszünkbe, mennyi mindent nem kérdeztünk meg,
          és mennyi történetet nem volt még alkalmunk meghallgatni. Ez a könyv
          lehetőséget ad arra, hogy nyugodtan, a saját tempódban mesélj az
          életedről – a kezdetekről, a fontos emberekről, a nagy fordulatokról
          és az apró pillanatokról, amelyek igazán számítanak.
        </p>
        <div className="intro-grid">
          <article><span className="feature-icon"><BookOpen/></span><h3>A te történeted</h3><p>Gyermekkor, család, szerelem, munka, kalandok és minden, amit fontosnak érzel elmesélni.</p></article>
          <article><span className="feature-icon"><Heart/></span><h3>A saját tempódban</h3><p>Nem kell mindent egyszerre megírnod. Visszatérhetsz, javíthatsz, és bármikor folytathatod.</p></article>
          <article><span className="feature-icon"><Sparkles/></span><h3>Megőrizhető emlék</h3><p>A készülő könyvet PDF-ként is letöltheted, hogy a történeteid hosszú időn át megmaradjanak.</p></article>
        </div>
      </section>

      <section className="how-section">
        <div className="how-copy">
          <div className="eyebrow">HOGYAN MŰKÖDIK?</div>
          <h2>Nem kell írónak lenned.<br/><em>Csak mesélj.</em></h2>
          <p>A fejezetek kérdései segítenek felidézni az emlékeket, de nem szabnak határt annak, amit el szeretnél mondani. Egy-egy kérdésre válaszolhatsz néhány mondatban, vagy akár hosszú történetet is írhatsz.</p>
          <ul className="how-list">
            <li><Check size={16}/> Válaszd ki a fejezetet, amelyikhez kedved van.</li>
            <li><Check size={16}/> Írj annyit, amennyi most jólesik.</li>
            <li><Check size={16}/> A válaszaid automatikusan mentésre kerülnek.</li>
            <li><Check size={16}/> Ha elkészültél, töltsd le a könyvedet PDF-ben.</li>
          </ul>
        </div>
        <div className="quote-card">
          <div className="quote-mark">“</div>
          <blockquote>A legértékesebb örökség néha nem egy tárgy, hanem egy történet, amelyet továbbadunk.</blockquote>
          <div className="quote-line"/>
          <span>AZ ÉN TÖRTÉNETEM</span>
        </div>
      </section>

      <section className="closing-section">
        <Ornament>KEZDŐDJÖN A TÖRTÉNETED</Ornament>
        <h2>Minden történet<br/><em>megérdemli, hogy elmeséljék.</em></h2>
        <p>Nyisd meg a saját könyvedet, és folytasd ott, ahol legutóbb abbahagytad.</p>
        <div className="closing-actions"><button className="button button-primary" onClick={onRegister}>Saját könyv létrehozása <ArrowRight size={17}/></button><button className="button button-outline" onClick={onLogin}>Belépés</button></div>
      </section>
      <footer className="site-footer"><span>✳</span> Családkönyv <span className="footer-small">Egy élet története, megőrizve.</span></footer>
    </main>
  );
}

function Login({ onBack, onSuccess, onRegister }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function submit(event) {
    event.preventDefault();
    setBusy(true); setError("");
    try { await signInWithUsername(username, password); onSuccess(); }
    catch (err) {
      const code = err?.code || "";
      setError(code.includes("invalid-credential") || code.includes("user-not-found") || code.includes("wrong-password")
        ? "A felhasználónév vagy a jelszó nem megfelelő."
        : err.message || "Nem sikerült a belépés. Próbáld újra.");
    } finally { setBusy(false); }
  }
  return (
    <main className="login-page">
      <button className="back-link" onClick={onBack}><ArrowLeft size={16}/> Vissza a főoldalra</button>
      <div className="login-card">
        <div className="login-emblem"><BookOpen size={28}/></div>
        <div className="eyebrow">A SAJÁT KÖNYVED</div>
        <h1>Üdvözöllek!</h1>
        <p>Jelentkezz be, hogy folytathasd a történetedet.</p>
        <form onSubmit={submit}>
          <label htmlFor="username">Felhasználónév</label>
          <input id="username" autoComplete="username" value={username} onChange={e=>setUsername(e.target.value)} placeholder="Felhasználónév" required/>
          <label htmlFor="password">Jelszó</label>
          <input id="password" type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Jelszó" required/>
          {error && <div className="form-error" role="alert">{error}</div>}
          <button className="button button-primary full-button" disabled={busy}>{busy ? "Belépés..." : "Belépés"} <ArrowRight size={17}/></button>
        </form>
        <div className="login-privacy"><ShieldCheck size={15}/> A könyved tartalmát csak te láthatod.</div>
        <p className="login-help">Ha nem tudsz belépni, kérj segítséget attól, aki a könyvedet létrehozta.</p>
        <p className="login-switch">Még nincs könyved? <button type="button" onClick={onRegister}>Hozz létre egyet itt.</button></p>
      </div>
    </main>
  );

}

function Register({ onBack, onCreated }) {
  const [displayName,setDisplayName] = useState("");
  const [username,setUsername] = useState("");
  const [password,setPassword] = useState("");
  const [confirmPassword,setConfirmPassword] = useState("");
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    setError("");
    if (password.length < 6) { setError("A jelszó legalább 6 karakter legyen."); return; }
    if (password !== confirmPassword) { setError("A két jelszó nem egyezik."); return; }
    setBusy(true);
    try {
      await createBookAccount({displayName,username,password});
      onCreated();
    } catch (err) {
      const code=err?.code||"";
      setError(code.includes("email-already-in-use")
        ? "Ez a felhasználónév már foglalt. Válassz egy másikat."
        : err.message || "Nem sikerült létrehozni a könyvet. Próbáld újra.");
    } finally { setBusy(false); }
  }

  return (
    <main className="login-page">
      <button className="back-link" onClick={onBack}><ArrowLeft size={16}/> Vissza a főoldalra</button>
      <div className="login-card">
        <div className="login-emblem"><BookOpen size={28}/></div>
        <div className="eyebrow">AZ ELSŐ OLDALAD</div>
        <h1>Hozd létre a könyvedet!</h1>
        <p>Válassz nevet és belépési adatokat. A személyes könyved azonnal elkészül.</p>
        <form onSubmit={submit}>
          <label htmlFor="displayName">A neved</label>
          <input id="displayName" autoComplete="name" value={displayName} onChange={e=>setDisplayName(e.target.value)} placeholder="Például: Kovács Anna" minLength={2} maxLength={60} required/>
          <label htmlFor="newUsername">Felhasználónév</label>
          <input id="newUsername" autoComplete="username" value={username} onChange={e=>setUsername(e.target.value)} placeholder="3–32 karakter, ékezet nélkül" minLength={3} maxLength={32} pattern="[a-zA-Z0-9._-]{3,32}" required/>
          <label htmlFor="newPassword">Jelszó</label>
          <input id="newPassword" type="password" autoComplete="new-password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Legalább 6 karakter" minLength={6} required/>
          <label htmlFor="confirmPassword">Jelszó újra</label>
          <input id="confirmPassword" type="password" autoComplete="new-password" value={confirmPassword} onChange={e=>setConfirmPassword(e.target.value)} placeholder="Írd be újra a jelszót" minLength={6} required/>
          {error && <div className="form-error" role="alert">{error}</div>}
          <button className="button button-primary full-button" disabled={busy}>{busy ? "Könyv létrehozása..." : "Könyv létrehozása"} <ArrowRight size={17}/></button>
        </form>
        <div className="login-privacy"><ShieldCheck size={15}/> A könyved privát, csak a saját belépési adataiddal érhető el.</div>
        <p className="login-help">A felhasználónevedet és jelszavadat őrizd meg. Jelszó-visszaállításhoz jelenleg nincs e-mailes lehetőség.</p>
        <p className="login-switch">Már van könyved? <button type="button" onClick={onBack}>Lépj be itt.</button></p>
      </div>
    </main>
  );
}

function downloadText(filename, text, type = "application/json") {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url; anchor.download = filename; anchor.click();
  URL.revokeObjectURL(url);
}

function formatAnswerDate(value) {
  if (!value) return "Nem ismert";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Nem ismert";
  return new Intl.DateTimeFormat("hu-HU", {
    year: "numeric", month: "2-digit", day: "2-digit"
  }).format(date);
}

function PrintDocument({ mode, chapter, question, answers, book }) {
  const selectedChapters = mode === "book" ? chapters : [chapter];
  return (
    <div className="print-document">
      {mode === "book" && <section className="print-cover">
        <div className="print-cover-frame"><div>EGY ÉLET TÖRTÉNETE</div><BookOpen size={36}/><h1>{book?.title || brandName}</h1><p>{book?.subtitle || "Emlékek. Élmények. Gondolatok."}</p><small>Írta: {book?.authorName || " "}</small></div>
      </section>}
      {mode === "book" && <section className="print-toc"><h1>Tartalomjegyzék</h1>{chapters.map(c=><p key={c.id}>{c.number}　{c.title}</p>)}</section>}
      {selectedChapters.map(c => {
        const qs = [...c.questions.map((q,i)=>({id:`${c.id}-${i+1}`, title:q[0], prompt:q[1], index:i})), ...Object.entries(answers).filter(([,a])=>a.customQuestion && a.chapterId===c.id).map(([id,a])=>({id,title:a.title,prompt:a.prompt||"Saját kérdés",index:0}))];
        const chosen = mode === "page" ? qs.filter(q=>q.id===question?.id) : qs;
        const filled = chosen.filter(q=>answers[q.id]?.text?.trim());
        return <div key={c.id}>
          {mode !== "page" && <section className="print-chapter-title"><small>{c.number}. FEJEZET</small><h1>{c.title}</h1><p>{c.intro}</p></section>}
          {filled.map(q=><section className="print-question" key={q.id}>
            <h2>{q.title}</h2><p className="print-prompt">{q.prompt}</p>
            <div className="print-answer">{answers[q.id].text}</div>
            <div className="answer-dates">
              <span><strong>Eredeti bejegyzés:</strong> {formatAnswerDate(answers[q.id].answerCreatedAt || answers[q.id].createdAt)}</span>
              <span><strong>Utoljára editálva:</strong> {formatAnswerDate(answers[q.id].answerUpdatedAt || answers[q.id].updatedAt)}</span>
            </div>
            {(answers[q.id].photos || []).map((photo,i)=><img className="print-photo" src={photo.url} alt={photo.caption || "Emlékfotó"} key={i}/>)}
          </section>)}
          {mode === "chapter" && filled.length===0 && <p className="print-empty">Ebben a fejezetben még nincs mentett válasz.</p>}
        </div>;
      })}
      <div className="print-end">Az én történetem · Családkönyv</div>
    </div>
  );
}

function BookApp({ user, profile, book, onLogout }) {
  const [answers, setAnswers] = useState({});
  const [pending, setPending] = useState({});
  const [saveState, setSaveState] = useState("saved");
  const [chapterIndex, setChapterIndex] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [customQuestionTitle, setCustomQuestionTitle] = useState("");
  const [customQuestionPrompt, setCustomQuestionPrompt] = useState("");
  const [mode, setMode] = useState("read");
  const [activeTab, setActiveTab] = useState("book");
  const [bookData, setBookData] = useState(book);
  const [tree, setTree] = useState([]);
  const [treeName, setTreeName] = useState("");
  const [treeRelation, setTreeRelation] = useState("");
  const [treeNotes, setTreeNotes] = useState("");
  const [printRequest, setPrintRequest] = useState(null);
  const [message, setMessage] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [coverTitle, setCoverTitle] = useState(book?.title || brandName);
  const [coverSubtitle, setCoverSubtitle] = useState(book?.subtitle || "Emlékek. Élmények. Gondolatok.");

  useEffect(() => {
    let alive = true;
    async function load() {
      const snap = await getDocs(collection(db, "books", book.id, "answers"));
      if (!alive) return;
      const next = {};
      snap.forEach(d => next[d.id] = d.data());
      setAnswers(next);
      const family = await getDocs(collection(db, "books", book.id, "family"));
      if (!alive) return;
      setTree(family.docs.map(d=>({id:d.id,...d.data()})));
    }
    load().catch(err=>setMessage("Nem sikerült betölteni a könyv tartalmát: " + err.message));
    return ()=>{alive=false;};
  }, [book.id]);

  useEffect(() => {
    if (!Object.keys(pending).length) return;
    setSaveState("saving");
    const snapshot = pending;
    const timer = setTimeout(async () => {
      try {
        await Promise.all(Object.entries(snapshot).map(([id,data]) =>
          setDoc(doc(db, "books", book.id, "answers", id), { ...data, updatedAt: new Date().toISOString() }, { merge: true })
        ));
        setPending(current => {
          const remaining = { ...current };
          Object.entries(snapshot).forEach(([id,data]) => {
            if (JSON.stringify(remaining[id]) === JSON.stringify(data)) delete remaining[id];
          });
          return remaining;
        });
        setSaveState("saved");
      } catch (err) {
        setSaveState("error");
        setMessage("A mentés nem sikerült. Ellenőrizd az internetkapcsolatot, majd próbáld újra. " + err.message);
      }
    }, 850);
    return ()=>clearTimeout(timer);
  }, [pending, book.id]);

  useEffect(() => {
    if (!printRequest) return;
    const timer = setTimeout(() => { window.print(); setPrintRequest(null); }, 250);
    return ()=>clearTimeout(timer);
  }, [printRequest]);

  const chapter = chapters[chapterIndex];
  const questions = useMemo(() => {
    const standard = chapter.questions.map((q,i)=>({ id:`${chapter.id}-${i+1}`, title:q[0], prompt:q[1], index:i }));
    const custom = Object.entries(answers).filter(([,a])=>a.customQuestion && a.chapterId===chapter.id).map(([id,a])=>({id,title:a.title,prompt:a.prompt||"Saját kérdés",index:standard.length}));
    return [...standard,...custom];
  }, [chapter, answers]);
  const question = questions[questionIndex];
  const answeredCount = Object.values(answers).filter(a=>a.text?.trim()).length;
  const customQuestionCount = Object.values(answers).filter(a=>a.customQuestion).length;
  const progress = Math.round(answeredCount / (totalQuestions + customQuestionCount) * 100);
  const updateAnswer = (id, patch) => {
    const now = new Date().toISOString();
    const current = { ...(answers[id] || {}), ...(pending[id] || {}) };
    const next = { ...current, ...patch };
    const hasAnswerContent = Boolean(next.text?.trim() || next.photos?.length);
    if (hasAnswerContent) {
      if (!next.answerCreatedAt) next.answerCreatedAt = now;
      next.answerUpdatedAt = now;
    }
    setAnswers(existing => ({ ...existing, [id]: { ...(existing[id] || {}), ...next } }));
    setPending(existing => ({ ...existing, [id]: next }));
  };
  const selectChapter = index => { setChapterIndex(index); setQuestionIndex(0); setActiveTab("book"); setSidebarOpen(false); };
  const addCustomQuestion = async event => {
    event.preventDefault();
    const title=customQuestionTitle.trim();
    if (!title) return;
    const id=`sajat-${crypto.randomUUID()}`;
    const item={customQuestion:true,chapterId:chapter.id,title,prompt:customQuestionPrompt.trim(),text:"",createdAt:new Date().toISOString()};
    try {
      await setDoc(doc(db,"books",book.id,"answers",id),item);
      setAnswers(current=>({...current,[id]:item}));
      setQuestionIndex(questions.length);
      setMode("write");
      setCustomQuestionTitle(""); setCustomQuestionPrompt("");
      setMessage("A saját kérdésed hozzáadva. Már írhatod is a válaszodat.");
    } catch(err) { setMessage("Nem sikerült hozzáadni a kérdést: "+err.message); }
  };
  const moveQuestion = direction => {
    if (questionIndex + direction >= questions.length) {
      if (chapterIndex < chapters.length-1) { setChapterIndex(chapterIndex+1); setQuestionIndex(0); }
    } else if (questionIndex + direction < 0) {
      if (chapterIndex > 0) { const prev=chapters[chapterIndex-1]; setChapterIndex(chapterIndex-1); setQuestionIndex(prev.questions.length-1); }
    } else setQuestionIndex(questionIndex+direction);
  };
  const updateBook = async patch => {
    const next={...bookData,...patch};
    setBookData(next); setCoverTitle(next.title || brandName); setCoverSubtitle(next.subtitle || "");
    await setDoc(doc(db,"books",book.id),patch,{merge:true});
    setMessage("A könyv beállításai mentve.");
  };
  const addFamilyMember = async e => {
    e.preventDefault();
    if (!treeName.trim()) return;
    const id=crypto.randomUUID();
    const item={name:treeName.trim(),relation:treeRelation.trim(),notes:treeNotes.trim(),createdAt:new Date().toISOString()};
    await setDoc(doc(db,"books",book.id,"family",id),item);
    setTree(current=>[...current,{id,...item}]); setTreeName(""); setTreeRelation(""); setTreeNotes("");
  };
  const removeFamilyMember = async id => {
    await deleteDoc(doc(db,"books",book.id,"family",id));
    setTree(current=>current.filter(item=>item.id!==id));
  };
  const uploadPhoto = async (id,file) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) { setMessage("Csak képfájl tölthető fel."); return; }
    if (file.size > 8*1024*1024) { setMessage("A kép legfeljebb 8 MB lehet."); return; }
    const photoRef=ref(storage,`books/${book.id}/memories/${id}/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g,"_")}`);
    const uploaded=await uploadBytes(photoRef,file);
    const url=await getDownloadURL(uploaded.ref);
    const photos=[...(answers[id]?.photos||[]),{url,name:file.name,caption:""}];
    updateAnswer(id,{photos});
  };
  const removePhoto = (id,index) => {
    const photos=(answers[id]?.photos||[]).filter((_,i)=>i!==index);
    updateAnswer(id,{photos});
  };
  const exportAnswers = () => downloadText("az-en-tortenetem-adatok.json",JSON.stringify({title:bookData.title,authorName:bookData.authorName,answers,exportedAt:new Date().toISOString()},null,2));
  const importAnswers = async file => {
    try {
      const data=JSON.parse(await file.text());
      if (!data.answers || typeof data.answers!=="object") throw new Error("A fájl nem tartalmaz válaszokat.");
      const next={...answers,...data.answers}; setAnswers(next);
      setPending(current=>({...current,...data.answers}));
      setMessage("Az importált válaszok mentése elindult.");
    } catch(err) { setMessage("Nem sikerült importálni: "+err.message); }
  };
  const print = (kind, selectedChapter=chapter, selectedQuestion=question) => {
    setPrintRequest({mode:kind,chapter:selectedChapter,question:selectedQuestion});
  };

  return (
    <div className="app-shell">
      {printRequest && <PrintDocument mode={printRequest.mode} chapter={printRequest.chapter} question={printRequest.question} answers={answers} book={bookData}/>}
      <header className="app-header no-print">
        <button className="mobile-menu" onClick={()=>setSidebarOpen(!sidebarOpen)}><Menu/></button>
        <button className="app-brand" onClick={()=>setActiveTab("home")}><BookOpen size={19}/> <span>Családkönyv</span></button>
        <div className="header-author"><span className="author-dot"/>{profile.displayName || bookData.authorName || "Saját könyvem"}</div>
        <button className="icon-button" title="Kijelentkezés" onClick={onLogout}><LogOut size={18}/></button>
      </header>
      <div className="app-layout no-print">
        <aside className={`sidebar ${sidebarOpen?"sidebar-open":""}`}>
          <div className="sidebar-book">
            <div className="mini-book"><BookOpen size={25}/></div>
            <div><small>A SAJÁT KÖNYVED</small><strong>{bookData.title || brandName}</strong></div>
          </div>
          <button className={`nav-item ${activeTab==="home"?"active":""}`} onClick={()=>{setActiveTab("home");setSidebarOpen(false)}}><BookOpen size={17}/> Áttekintés</button>
          <div className="sidebar-label">A KÖNYV FEJEZETEI</div>
          <nav className="chapter-nav">
            {chapters.map((c,i)=><button key={c.id} className={`chapter-nav-item ${activeTab==="book"&&chapterIndex===i?"active":""}`} onClick={()=>selectChapter(i)}>
              <span>{c.number}</span><span>{c.title}</span>
              {c.questions.every((_,qi)=>answers[`${c.id}-${qi+1}`]?.text?.trim()) && <Check size={13} className="chapter-check"/>}
            </button>)}
          </nav>
          <div className="sidebar-bottom">
            <button className={`nav-item ${activeTab==="family"?"active":""}`} onClick={()=>{setActiveTab("family");setSidebarOpen(false)}}><TreePine size={17}/> Családfa</button>
            <button className={`nav-item ${activeTab==="settings"?"active":""}`} onClick={()=>{setActiveTab("settings");setSidebarOpen(false)}}><UserRound size={17}/> Könyv beállításai</button>
            <div className="sidebar-progress"><div className="progress-label"><span>Haladás</span><strong>{progress}%</strong></div><div className="progress-track"><span style={{width:`${progress}%`}}/></div><small>{answeredCount} / {totalQuestions} megválaszolt kérdés</small></div>
          </div>
        </aside>

        <main className="workspace">
          {message && <div className="app-message"><span>{message}</span><button onClick={()=>setMessage("")}><X size={15}/></button></div>}
          {activeTab==="home" && <section className="dashboard">
            <div className="dashboard-welcome"><div className="eyebrow">ÜDVÖZÖLLEK A KÖNYVEDBEN</div><h1>{bookData.authorName ? `Kedves ${bookData.authorName}!` : "A te történeted."}</h1><p>Ez a könyv a tiéd. Írhatsz bele néhány sort, vagy elmesélhetsz egy egész történetet. Haladj a saját tempódban.</p></div>
            <div className="dashboard-grid">
              <div className="dashboard-cover"><div className="dashboard-cover-inner"><small>EGY ÉLET TÖRTÉNETE</small><BookOpen size={29}/><h2>{bookData.title || brandName}</h2><div className="cover-rule"/><p>{bookData.subtitle || "Emlékek. Élmények. Gondolatok."}</p><span>{bookData.authorName || profile.displayName}</span></div></div>
              <div className="dashboard-details">
                <div className="detail-card"><span className="detail-number">{progress}%</span><div><strong>A könyv haladása</strong><small>{answeredCount} kérdésre már válaszoltál.</small></div></div>
                <div className="detail-card"><span className="detail-number">{chapters.length}</span><div><strong>Fejezet</strong><small>Életed különböző állomásai.</small></div></div>
                <div className="detail-card"><span className="detail-number">{totalQuestions}</span><div><strong>Gondolatébresztő kérdés</strong><small>Nem kötelező mindegyikre válaszolnod.</small></div></div>
                <button className="button button-primary" onClick={()=>{setActiveTab("book");setMode("write")}}>Folytatom az írást <ArrowRight size={17}/></button>
                <button className="button button-outline" onClick={()=>print("book")}><FileDown size={17}/> Teljes könyv letöltése PDF-ben</button>
              </div>
            </div>
            <div className="dashboard-lower"><div><Ornament>AHOL TARTASZ</Ornament><h2>Folytasd a történetedet.</h2><p>Válaszd ki azt a fejezetet, amelyikhez most kedved van.</p></div><div className="chapter-cards">{chapters.slice(0,4).map((c,i)=><button className="chapter-card" key={c.id} onClick={()=>selectChapter(i)}><small>{c.number}. FEJEZET</small><strong>{c.title}</strong><span>{c.questions.filter((_,qi)=>answers[`${c.id}-${qi+1}`]?.text?.trim()).length} / {c.questions.length} válasz <ArrowRight size={14}/></span></button>)}</div></div>
          </section>}

          {activeTab==="book" && <section className="reader">
            <div className="reader-top">
              <div><div className="eyebrow">{chapter.number}. FEJEZET</div><h1>{chapter.title}</h1><p>{chapter.intro}</p></div>
              <div className="reader-actions"><button className={`mode-toggle ${mode==="write"?"selected":""}`} onClick={()=>setMode(mode==="write"?"read":"write")}>{mode==="write"?"Olvasás mód":"Írás mód"}</button><button className="icon-button" title="Fejezet PDF" onClick={()=>print("chapter",chapter)}><Download size={17}/></button></div>
            </div>
            <div className="reader-body">
              <div className="reader-page">
                <div className="page-topline"><span>AZ ÉN TÖRTÉNETEM</span><span>{chapter.number} / 14</span></div>
                <div className="question-count">KÉRDÉS {String(questionIndex+1).padStart(2,"0")} / {String(questions.length).padStart(2,"0")}{answers[question.id]?.customQuestion ? " · SAJÁT KÉRDÉS" : ""}</div>
                <h2>{question.title}</h2>
                <p className="question-prompt">{question.prompt}</p>
                {mode==="write" ? <textarea className="answer-editor" value={answers[question.id]?.text||""} onChange={e=>updateAnswer(question.id,{text:e.target.value})} placeholder="Kezdd el a történetedet… Nem kell sietned."/> :
                  <div className="answer-reading">{answers[question.id]?.text || <span className="empty-answer">A történeted itt kezdődik…</span>}</div>}
                {(answers[question.id]?.photos||[]).length>0 && <div className="answer-photos">{answers[question.id].photos.map((photo,i)=><figure key={i}><img src={photo.url} alt={photo.caption||"Emlékfotó"}/><button onClick={()=>removePhoto(question.id,i)} title="Kép eltávolítása"><X size={14}/></button></figure>)}</div>}
                {(answers[question.id]?.text?.trim() || answers[question.id]?.photos?.length>0) && <div className="answer-dates">
                  <span><strong>Eredeti bejegyzés:</strong> {formatAnswerDate(answers[question.id]?.answerCreatedAt || answers[question.id]?.createdAt)}</span>
                  <span><strong>Utoljára editálva:</strong> {formatAnswerDate(answers[question.id]?.answerUpdatedAt || answers[question.id]?.updatedAt)}</span>
                </div>}
                {mode==="write" && <div className="editor-tools"><label className="upload-link"><ImagePlus size={16}/> Fénykép hozzáadása<input type="file" accept="image/*" hidden onChange={e=>uploadPhoto(question.id,e.target.files?.[0])}/></label><span className={`save-indicator ${saveState}`}>{saveState==="saving"?"Mentés…":saveState==="error"?"Mentési hiba":<><Check size={13}/> Mentve</>}</span></div>}
                <div className="page-bottom"><span>{bookData.authorName || profile.displayName}</span><span>{chapter.number} · {questionIndex+1}</span></div>
              </div>
            </div>
            <form className="custom-question-form" onSubmit={addCustomQuestion}>
              <div><strong>Saját kérdés hozzáadása</strong><small>Van még valami, amire kíváncsi vagy, vagy amit szeretnél megőrizni? Írd hozzá ehhez a fejezethez.</small></div>
              <input value={customQuestionTitle} onChange={e=>setCustomQuestionTitle(e.target.value)} placeholder="A kérdésed címe…" maxLength={180} required />
              <input value={customQuestionPrompt} onChange={e=>setCustomQuestionPrompt(e.target.value)} placeholder="Kiegészítő gondolat (nem kötelező)" maxLength={300} />
              <button className="button button-outline" type="submit"><Plus size={16}/> Kérdés hozzáadása és megválaszolása</button>
            </form>
            <div className="reader-navigation">
              <button className="button button-outline" onClick={()=>moveQuestion(-1)} disabled={chapterIndex===0&&questionIndex===0}><ChevronLeft size={17}/> Előző</button>
              <div className="page-dots">{questions.map((q,i)=><button key={q.id} aria-label={`Kérdés ${i+1}`} className={i===questionIndex?"current":answers[q.id]?.text?.trim()?"answered":""} onClick={()=>setQuestionIndex(i)}/>)}</div>
              <button className="button button-primary" onClick={()=>moveQuestion(1)} disabled={chapterIndex===chapters.length-1&&questionIndex===questions.length-1}>Következő <ChevronRight size={17}/></button>
            </div>
            <div className="reader-print"><button onClick={()=>print("page",chapter,question)}><Printer size={15}/> Aktuális oldal PDF-ként</button><button onClick={()=>print("chapter",chapter)}><FileDown size={15}/> Teljes fejezet PDF-ként</button></div>
          </section>}

          {activeTab==="family" && <section className="settings-page">
            <div className="eyebrow">CSALÁDI EMLÉKEK</div><h1>A családom és a gyökereim</h1><p className="settings-intro">Gyűjtsd össze azokat az embereket, akik a családi történeted részei. Később történeteket is kapcsolhatsz hozzájuk.</p>
            <form className="family-form" onSubmit={addFamilyMember}><h2>Új családtag hozzáadása</h2><div className="form-row"><label>Név<input value={treeName} onChange={e=>setTreeName(e.target.value)} placeholder="Például: Nagymama Ilona" required/></label><label>Kapcsolat<input value={treeRelation} onChange={e=>setTreeRelation(e.target.value)} placeholder="Például: édesanyám édesanyja"/></label></div><label>Megjegyzés<textarea value={treeNotes} onChange={e=>setTreeNotes(e.target.value)} placeholder="Születési hely, fontos emlék vagy egy rövid történet…"/></label><button className="button button-primary"><Plus size={16}/> Családtag mentése</button></form>
            <div className="family-list"><h2>Felvett családtagok</h2>{tree.length===0?<p className="muted">Még nem adtál hozzá családtagot.</p>:tree.map(person=><article className="family-person" key={person.id}><div className="family-avatar"><UserRound/></div><div><strong>{person.name}</strong><small>{person.relation}</small>{person.notes&&<p>{person.notes}</p>}</div><button className="icon-button" onClick={()=>removeFamilyMember(person.id)} title="Eltávolítás"><X size={16}/></button></article>)}</div>
          </section>}

          {activeTab==="settings" && <section className="settings-page">
            <div className="eyebrow">SZEMÉLYRE SZABÁS</div><h1>A könyved beállításai</h1><p className="settings-intro">A könyv borítóját és a saját adataidat itt alakíthatod.</p>
            <div className="settings-card"><h2>A borító feliratai</h2><label>A könyv címe<input value={coverTitle} onChange={e=>setCoverTitle(e.target.value)}/></label><label>Alcím<input value={coverSubtitle} onChange={e=>setCoverSubtitle(e.target.value)}/></label><button className="button button-primary" onClick={()=>updateBook({title:coverTitle,subtitle:coverSubtitle})}><Save size={16}/> Beállítások mentése</button></div>
            <div className="settings-card"><h2>Adatok biztonsági mentése</h2><p>A válaszaidról JSON-fájlt tölthetsz le, vagy egy korábban exportált fájlból visszaállíthatod őket.</p><div className="settings-actions"><button className="button button-outline" onClick={exportAnswers}><Download size={16}/> Válaszok exportálása</button><label className="button button-outline"><Upload size={16}/> Válaszok importálása<input type="file" accept="application/json,.json" hidden onChange={e=>e.target.files?.[0]&&importAnswers(e.target.files[0])}/></label></div></div>
            <div className="settings-card"><h2>PDF-könyv készítése</h2><p>A teljes könyvet vagy egy-egy fejezetet PDF-ként mentheted. A nyomtatási ablakban válaszd a „Mentés PDF-ként” lehetőséget.</p><button className="button button-primary" onClick={()=>print("book")}><FileDown size={16}/> Teljes könyv letöltése</button></div>
          </section>}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  const [screen,setScreen]=useState("landing");
  const [user,setUser]=useState(null);
  const [profile,setProfile]=useState(null);
  const [book,setBook]=useState(null);
  const [loading,setLoading]=useState(false);
  const [bootError,setBootError]=useState("");

  useEffect(()=>{
    if (!auth) return;
    return onAuthStateChanged(auth,async current=>{
      setUser(current);
      if (!current) { setProfile(null);setBook(null);setScreen("landing");return; }
      setLoading(true);setBootError("");
      try {
        let profileSnap;
        // Account creation writes the profile immediately after Firebase Auth creates the user.
        // Retry briefly so the auth-state listener does not race those two writes.
        for (let attempt=0; attempt<8; attempt++) {
          profileSnap=await getDoc(doc(db,"users",current.uid));
          if (profileSnap.exists()) break;
          await new Promise(resolve=>setTimeout(resolve,250));
        }
        if (!profileSnap?.exists()) throw new Error("Ehhez a fiókhoz még nincs könyv hozzárendelve.");
        const profileData=profileSnap.data();
        let bookSnap;
        for (let attempt=0; attempt<8; attempt++) {
          bookSnap=await getDoc(doc(db,"books",profileData.bookId));
          if (bookSnap.exists()) break;
          await new Promise(resolve=>setTimeout(resolve,250));
        }
        if (!bookSnap?.exists()) throw new Error("A személyes könyv nem található.");
        const bookData={id:bookSnap.id,...bookSnap.data()};
        // Repair the title if an earlier version stored UTF-8 text with a
        // Windows-1252 decoding error. New books are created with the correct text.
        if (bookData.title === "Az Ã©n tÃ¶rtÃ©netem") {
          bookData.title = "Az én történetem";
          await setDoc(doc(db,"books",profileData.bookId),{title:bookData.title},{merge:true});
        }
        if (bookData.ownerUid!==current.uid) throw new Error("Ehhez a könyvhöz nincs hozzáférésed.");
        setProfile(profileData);setBook(bookData);setScreen("app");
      } catch(err) { setBootError(err.message);setScreen("error"); }
      finally { setLoading(false); }
    });
  },[]);

  const logout=async()=>{if(auth) await signOut(auth);setScreen("landing");};
  if (!isFirebaseConfigured) return <><Landing onLogin={()=>setScreen("login")} onRegister={()=>setScreen("register")}/><div className="setup-notice"><strong>Fejlesztői beállítás szükséges:</strong> másold a .env.example fájlt .env néven, és add meg a Firebase projekt adatait. A beállítási útmutató a GitHub README-ben található.</div></>;
  if (loading) return <div className="loading-screen"><BookOpen/><p>A könyv megnyitása…</p></div>;
  if (screen==="error") return <div className="loading-screen"><ShieldCheck/><h2>Nem sikerült megnyitni a könyvet</h2><p>{bootError}</p><button className="button button-outline" onClick={logout}>Vissza a főoldalra</button></div>;
  if (screen==="login") return <Login onBack={()=>setScreen("landing")} onRegister={()=>setScreen("register")} onSuccess={()=>{}}/>;
  if (screen==="register") return <Register onBack={()=>setScreen("landing")} onCreated={()=>{}}/>;
  if (screen==="app" && user && profile && book) return <BookApp key={book.id} user={user} profile={profile} book={book} onLogout={logout}/>;
  return <Landing onLogin={()=>setScreen("login")} onRegister={()=>setScreen("register")}/>;
}