const dayOrder = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];

const weeklyPlan = {
  "Lunes": {
    focus: "Tracción + Core",
    zone: "Espalda / Bíceps / Core",
    warmup: ["2 min cuerda o jumping jacks", "Movilidad de hombros y muñecas x 2 min", "Scapular pull-ups 2x10", "Dead hang suave 2x20 s", "Hollow hold 2x20 s"],
    cooldown: ["Estiramiento dorsal 45 s", "Bíceps y antebrazos 45 s por lado", "Respiración nasal 2 min"],
    exercises: [
      { id: "pullup", name: "Dominadas o progresión", sets: 4, reps: "6-10", rest: "90 s", progression: "Sube 1 rep por serie. Al llegar a 4x10, agrega lastre o reduce asistencia." },
      { id: "row", name: "Remo invertido", sets: 4, reps: "10-12", rest: "60 s", progression: "Eleva pies o aumenta tempo a 3-1-1." },
      { id: "chinhold", name: "Curl isométrico con toalla o anillas", sets: 3, reps: "20-30 s", rest: "60 s", progression: "Sube 5 s por semana hasta 40 s." },
      { id: "facepull", name: "Face pulls con banda", sets: 3, reps: "15-20", rest: "45 s", progression: "Aumenta reps y control escapular." },
      { id: "kneeraises", name: "Elevaciones de rodillas colgado", sets: 3, reps: "10-15", rest: "45 s", progression: "Pasa a piernas estiradas cuando controles 3x15." }
    ]
  },
  "Martes": {
    focus: "Piernas",
    zone: "Cuádriceps / Glúteos / Femoral / Gemelos",
    warmup: ["Caminata o bici suave 3 min", "Movilidad cadera y tobillos 2 min", "Sentadillas aire 2x15", "Puente de glúteo 2x15"],
    cooldown: ["Cuádriceps 45 s por lado", "Glúteos 45 s por lado", "Isquios 45 s por lado"],
    exercises: [
      { id: "squat", name: "Sentadilla profunda", sets: 4, reps: "12-15", rest: "60-75 s", progression: "Mochila o pausa de 2 s abajo al llegar a 4x15." },
      { id: "bulgarian", name: "Zancada búlgara", sets: 4, reps: "8-10 c/lado", rest: "75 s", progression: "Sube 1 rep semanal por lado; luego agrega carga." },
      { id: "pistol", name: "Pistol squat asistida", sets: 3, reps: "5-8 c/lado", rest: "75 s", progression: "Reduce asistencia de apoyo semana a semana." },
      { id: "glute", name: "Puente de glúteo unilateral", sets: 3, reps: "12-15", rest: "45 s", progression: "Pausa 2 s arriba y luego agrega carga." },
      { id: "calves", name: "Gemelos en escalón", sets: 5, reps: "18-25", rest: "30 s", progression: "Hazlos unilaterales o con tempo lento." }
    ]
  },
  "Miércoles": {
    focus: "Push",
    zone: "Pecho / Hombros / Tríceps",
    warmup: ["Jumping jacks 2 min", "Movilidad hombros 2 min", "Scapular push-ups 2x12", "Flexiones inclinadas 2x10"],
    cooldown: ["Pectoral 45 s por lado", "Tríceps 45 s por lado", "Respiración 2 min"],
    exercises: [
      { id: "pushup", name: "Flexiones progresadas", sets: 4, reps: "10-15", rest: "60 s", progression: "Eleva pies, añade pausa o mochila cuando llegues al tope." },
      { id: "dips", name: "Fondos", sets: 4, reps: "6-10", rest: "90 s", progression: "Sube 1 rep semanal; luego agrega lastre." },
      { id: "pike", name: "Pike push-ups", sets: 4, reps: "8-12", rest: "75 s", progression: "Eleva pies o aumenta rango." },
      { id: "planchelean", name: "Pseudo planche lean suave", sets: 4, reps: "20-30 s", rest: "45 s", progression: "Avanza inclinación y tiempo." },
      { id: "diamond", name: "Flexión diamante", sets: 2, reps: "AMRAP técnico", rest: "60 s", progression: "Mejora reps manteniendo forma." }
    ]
  },
  "Jueves": {
    focus: "Cardio Zona 2 + Movilidad",
    zone: "Sistema aeróbico / Recuperación",
    warmup: ["Movilidad global 5 min", "Inicio suave 5 min"],
    cooldown: ["Caminata suave 5 min", "Movilidad cadera, espalda y tobillo 10 min"],
    exercises: [
      { id: "zone2", name: "Cardio Zona 2", sets: 1, reps: "30-45 min", rest: "—", progression: "Sube 5 min cada 2 semanas hasta 45-50 min." },
      { id: "mobility", name: "Bloque de movilidad", sets: 1, reps: "15 min", rest: "—", progression: "Mayor rango y control, no más intensidad." }
    ]
  },
  "Viernes": {
    focus: "Full Body Metabólico",
    zone: "Cuerpo completo / Hipertrofia / Gasto calórico",
    warmup: ["Cuerda 2 min", "Movilidad global 3 min", "Sentadilla + flexión + remo escapular x 2 rondas"],
    cooldown: ["Estiramiento global 5 min", "Respiración nasal 2 min"],
    exercises: [{ id: "circuit", name: "Circuito 4-6 rondas", sets: 1, reps: "Ver detalle", rest: "90 s entre rondas", progression: "Más rondas, menos descanso o variantes más difíciles." }],
    circuit: ["Dominadas x8", "Flexiones x15", "Sentadillas con salto x20", "Remo TRX o invertido x12", "Mountain climbers x30", "Plancha x45 s"]
  },
  "Sábado": {
    focus: "HIIT + Core",
    zone: "Quema grasa / Core / Capacidad anaeróbica",
    warmup: ["5 min suave", "3 aceleraciones progresivas", "Movilidad cadera y tobillos"],
    cooldown: ["Caminata 5 min", "Estiramiento piernas 5 min", "Respiración 2 min"],
    exercises: [
      { id: "hiit", name: "HIIT", sets: 10, reps: "20 s fuerte / 100 s suave", rest: "incluido", progression: "Sube a 12 rondas o baja recuperación a 80 s." },
      { id: "sideplank", name: "Plancha lateral", sets: 3, reps: "30-45 s por lado", rest: "30 s", progression: "Sube 5 s por semana hasta 60 s." },
      { id: "deadbug", name: "Dead bug", sets: 3, reps: "12-15", rest: "30 s", progression: "Más control y tempo lento." },
      { id: "lsit", name: "L-sit asistido", sets: 4, reps: "15-20 s", rest: "45 s", progression: "Sube tiempo o reduce asistencia." }
    ]
  },
  "Domingo": {
    focus: "Descanso total",
    zone: "Recuperación",
    warmup: [],
    cooldown: [],
    exercises: [{ id: "rest", name: "Caminar suave / descanso", sets: 1, reps: "20-40 min opcional", rest: "—", progression: "Mantén actividad ligera, nada intenso." }]
  }
};

const nutritionTips = [
  "Proteína: 1.8-2.2 g/kg de peso. Para 89 kg: 160-195 g diarios.",
  "Déficit calórico moderado: 400-600 kcal/día, no más si quieres sostener fuerza.",
  "Creatina monohidratada: 5 g diarios, todos los días.",
  "Proteína whey: úsala para llegar a la cuota, no como reemplazo de comida real.",
  "Fibra: 25-35 g diarios. Verduras en 2-3 comidas mínimo.",
  "Agua: 2.5-3.5 L diarios, más si entrenas fuerte o haces cardio."
];

const recoveryTips = [
  "Dormir 7-8 horas. Sin eso, el plan pierde potencia.",
  "8.000-10.000 pasos diarios para empujar el gasto calórico.",
  "1 día de descanso real. Recuperar también es entrenar.",
  "Deload opcional en semana 8 o 9 si sientes fatiga excesiva: baja volumen 30-40%.",
  "Si un ejercicio duele en articulación, cambia la variante. No seas bruto."
];

const defaultStats = { heightCm: 180, age: 39, weightKg: 89, bodyFat: 27, targetBodyFat: 15 };
let currentWeek = Number(localStorage.getItem("cal-v3-currentWeek") || 1);
let stats = JSON.parse(localStorage.getItem("cal-v3-stats") || JSON.stringify(defaultStats));
let tracker = JSON.parse(localStorage.getItem("cal-v3-tracker") || "{}");
let bodyLogs = JSON.parse(localStorage.getItem("cal-v3-bodyLogs") || "[]");
let activeTab = "plan";
let timerSeconds = 60;
let timerRemaining = 60;
let timerInterval = null;

function phaseByWeek(week){ if (week <= 4) return "Base"; if (week <= 8) return "Intensificación"; return "Definición"; }
function getWeekAdjustments(week) {
  if (week <= 4) return { phase: "Base", alert: "Enfoque: dominar forma, registrar reps reales y no ir a fallo en todo.", rules:["Mantén el rango base y prioriza técnica.", "Descanso normal.", "Volumen estándar."] };
  if (week <= 8) return { phase: "Intensificación", alert: "Progresión: sube exigencia, no solo repitas la misma semana disfrazada.", rules:["Agrega 1 rep por serie o variante más difícil.", "Reduce descansos 10-15%.", "Agrega 1 serie al primer básico de Lunes, Martes y Miércoles."] };
  return { phase: "Definición", alert: "Aquí se marca el físico: intensidad controlada, dieta apretada y cero excusas.", rules:["Mantén fuerza y sube densidad.", "Reduce descansos a 30-60 s en accesorios.", "Usa superseries y 1 ronda extra si recuperas bien."] };
}
function weekExerciseSets(day, idx, sets){ return weekBonusSeriesApplies(day, idx) ? sets + 1 : sets; }
function weekBonusSeriesApplies(day, idx){ return currentWeek >= 5 && idx === 0 && ["Lunes","Martes","Miércoles"].includes(day); }
function parseRepValue(repText){ const match = String(repText).match(/\d+/); return match ? Number(match[0]) : 0; }
function estimateTargetWeight(weightKg, bodyFat, targetBodyFat){ const leanMass = weightKg * (1 - bodyFat / 100); return leanMass / (1 - targetBodyFat / 100); }
function estimateWeeksToTarget(weightKg, bodyFat, targetBodyFat){ const targetWeight = estimateTargetWeight(weightKg, bodyFat, targetBodyFat); const kgToLose = Math.max(0, weightKg - targetWeight); return Math.ceil(kgToLose / 0.5); }
function estimateGoalDate(weeks){ const d = new Date(); d.setDate(d.getDate() + weeks * 7); return d.toLocaleDateString('es-CL'); }
function saveAll(){
  localStorage.setItem("cal-v3-currentWeek", String(currentWeek));
  localStorage.setItem("cal-v3-stats", JSON.stringify(stats));
  localStorage.setItem("cal-v3-tracker", JSON.stringify(tracker));
  localStorage.setItem("cal-v3-bodyLogs", JSON.stringify(bodyLogs));
}
function totalTrackableItems(){ return dayOrder.reduce((acc, day) => acc + weeklyPlan[day].exercises.length, 0); }
function completedItems(){ return Object.entries(tracker).filter(([k,v]) => k.endsWith("-done") && v).length; }
function compliancePct(){ return Math.round((completedItems() / totalTrackableItems()) * 100); }
function weekEntries(week){ return Object.entries(tracker).filter(([k]) => k.startsWith(`${week}-`)); }
function weekCompliance(week){
  const total = dayOrder.reduce((acc, day) => acc + weeklyPlan[day].exercises.length, 0);
  const done = Object.entries(tracker).filter(([k,v]) => k.startsWith(`${week}-`) && k.endsWith('-done') && v).length;
  return total ? Math.round(done / total * 100) : 0;
}
function weekVolume(week){
  return Object.entries(tracker).filter(([k,v]) => k.startsWith(`${week}-`) && k.endsWith('-reps') && v !== "").reduce((sum,[,v]) => sum + Number(v || 0), 0);
}
function progressionAlerts(){
  const alerts = [];
  ["Lunes", "Martes", "Miércoles"].forEach((day) => {
    weeklyPlan[day].exercises.forEach((ex) => {
      const value = tracker[`${currentWeek}-${day}-${ex.id}-reps`];
      const target = parseRepValue(ex.reps);
      if (value && Number(value) >= target && target > 0) alerts.push({ type:'good', text:`${day} · ${ex.name}: ya estás tocando el objetivo. La próxima semana sube reps, dificultad o carga.` });
    });
  });
  const comp = compliancePct();
  if (comp >= 80) alerts.push({ type:'good', text:"Cumplimiento alto. Puedes apretar progresión la semana siguiente sin inventar excusas." });
  if (comp < 50) alerts.push({ type:'warn', text:"Cumplimiento bajo. Antes de cambiar ejercicios, resuelve adherencia." });
  if (currentWeek >= 5) alerts.push({ type:'warn', text:"Desde semana 5: recorta descansos 10-15% y agrega 1 serie al primer básico del día." });
  if (currentWeek >= 9) alerts.push({ type:'warn', text:"Desde semana 9: usa superseries en accesorios y sube densidad del trabajo." });
  return alerts.slice(0, 8);
}
function renderWeekSelect(){
  const select = document.getElementById("weekSelect");
  select.innerHTML = Array.from({length:12},(_,i)=>`<option value="${i+1}">Semana ${i+1} · ${phaseByWeek(i+1)}</option>`).join("");
  select.value = currentWeek;
  select.onchange = (e)=>{ currentWeek = Number(e.target.value); saveAll(); renderAll(); };
  document.getElementById("weekLabel").textContent = String(currentWeek);
}
function renderPhase(){
  const adj = getWeekAdjustments(currentWeek);
  document.getElementById("phaseLabel").textContent = adj.phase;
  document.getElementById("phaseTitle").textContent = adj.phase;
  document.getElementById("phaseAlert").textContent = adj.alert;
  document.getElementById("phaseRules").innerHTML = adj.rules.map(r=>`<li>${r}</li>`).join("");
}
function renderPlan(){
  const container=document.getElementById("planContainer");
  container.innerHTML = dayOrder.map((day)=>{
    const data=weeklyPlan[day]; const doneKey=`${currentWeek}-${day}-daydone`;
    const warmup=data.warmup.length ? data.warmup.map(i=>`<li>${i}</li>`).join("") : "<li>—</li>";
    const cooldown=data.cooldown.length ? data.cooldown.map(i=>`<li>${i}</li>`).join("") : "<li>—</li>";
    const rows=data.exercises.map((ex,idx)=>`<tr><td data-label="Ejercicio">${ex.name}</td><td data-label="Series">${weekExerciseSets(day,idx,ex.sets)}</td><td data-label="Reps / Tiempo">${ex.reps}</td><td data-label="Descanso">${ex.rest}</td><td data-label="Progresión">${ex.progression}</td></tr>`).join("");
    const circuit = data.circuit ? `<div class="circuit-list">${data.circuit.map(item=>`<div class="circuit-item">${item}</div>`).join("")}</div>` : "";
    return `<article class="card day-card"><div class="day-head"><div><h3>${day} · ${data.focus}</h3><p>Zona muscular: ${data.zone}</p></div><label class="done-toggle"><input type="checkbox" data-day-toggle="${doneKey}" ${tracker[doneKey] ? "checked" : ""}> Día completado</label></div><div class="columns-2"><div class="subcard"><h4>Warm-up</h4><ul>${warmup}</ul></div><div class="subcard"><h4>Enfriamiento</h4><ul>${cooldown}</ul></div></div><table class="exercise-table"><thead><tr><th>Ejercicio</th><th>Series</th><th>Reps / Tiempo</th><th>Descanso</th><th>Progresión</th></tr></thead><tbody>${rows}</tbody></table>${circuit}</article>`;
  }).join("");
  container.querySelectorAll("[data-day-toggle]").forEach((el)=> el.addEventListener("change", (e)=>{ tracker[e.target.dataset.dayToggle]=e.target.checked; saveAll(); renderCompliance(); renderAnalytics(); }));
}
function renderTracker(){
  const container=document.getElementById("trackerContainer");
  container.innerHTML = dayOrder.filter(d=>d!=="Domingo").map((day)=>{
    const data=weeklyPlan[day];
    const items=data.exercises.map((ex)=>{ const doneKey=`${currentWeek}-${day}-${ex.id}-done`; const repsKey=`${currentWeek}-${day}-${ex.id}-reps`; return `<div class="tracker-item"><div class="tracker-item-head"><div><strong>${ex.name}</strong><div class="section-text">Objetivo: ${ex.sets} series · ${ex.reps}</div></div><label class="checkline"><input type="checkbox" data-track-done="${doneKey}" ${tracker[doneKey]?"checked":""}> Hecho</label></div><label>Reps logradas o segundos<input type="number" min="0" data-track-reps="${repsKey}" value="${tracker[repsKey] || ""}"></label></div>`; }).join("");
    return `<section class="card"><h2>${day} · ${data.focus}</h2><div class="tracker-list">${items}</div></section>`;
  }).join("");
  container.querySelectorAll("[data-track-done]").forEach((el)=> el.addEventListener("change", (e)=>{ tracker[e.target.dataset.trackDone]=e.target.checked; saveAll(); renderCompliance(); renderAlerts(); renderAnalytics(); }));
  container.querySelectorAll("[data-track-reps]").forEach((el)=> el.addEventListener("input", (e)=>{ tracker[e.target.dataset.trackReps]=e.target.value; saveAll(); renderAlerts(); renderAnalytics(); }));
}
function renderAlerts(){
  const alerts = progressionAlerts();
  document.getElementById("alertsContainer").innerHTML = alerts.length ? alerts.map((a)=>`<div class="alert-item ${a.type}">${a.text}</div>`).join("") : `<div class="alert-item">Registra reps reales en el tracker para activar recomendaciones.</div>`;
}
function renderCompliance(){
  const total=totalTrackableItems(); const done=completedItems(); const compliance=compliancePct();
  document.getElementById("complianceLabel").textContent=`${compliance}%`;
  document.getElementById("progressBar").style.width=`${compliance}%`;
  document.getElementById("progressText").textContent=`${done} / ${total} items completados`;
}
function renderLists(){ document.getElementById("nutritionList").innerHTML=nutritionTips.map(t=>`<li>${t}</li>`).join(""); document.getElementById("recoveryList").innerHTML=recoveryTips.map(t=>`<li>${t}</li>`).join(""); }
function bindBodyInputs(){
  const map={ weightInput:"weightKg", bfInput:"bodyFat", targetBfInput:"targetBodyFat", heightInput:"heightCm", ageInput:"age"};
  Object.entries(map).forEach(([id,key])=>{ const input=document.getElementById(id); input.value=stats[key]; input.oninput=(e)=>{ stats[key]=Number(e.target.value || 0); saveAll(); renderBodyMetrics(); renderAnalytics(); }; });
}
function drawLineChart(canvasId, labels, datasets){
  const canvas = document.getElementById(canvasId); if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height; ctx.clearRect(0,0,w,h);
  ctx.fillStyle = '#fff'; ctx.fillRect(0,0,w,h);
  const pad = {l:48,r:18,t:20,b:36};
  const allVals = datasets.flatMap(d => d.values).filter(v => typeof v === 'number' && !Number.isNaN(v));
  if (!allVals.length) { ctx.fillStyle='#5e6a7f'; ctx.font='16px sans-serif'; ctx.fillText('Sin datos aún', w/2 - 40, h/2); return; }
  const min = Math.min(...allVals); const max = Math.max(...allVals);
  const range = (max - min) || 1;
  ctx.strokeStyle = '#d9e1ef'; ctx.lineWidth = 1;
  for (let i=0;i<4;i++) { const y = pad.t + ((h-pad.t-pad.b)/3)*i; ctx.beginPath(); ctx.moveTo(pad.l,y); ctx.lineTo(w-pad.r,y); ctx.stroke(); }
  labels.forEach((lab,i)=>{ const x = pad.l + ((w-pad.l-pad.r)/(Math.max(labels.length-1,1)))*i; ctx.fillStyle='#5e6a7f'; ctx.font='12px sans-serif'; ctx.fillText(lab, x-10, h-12); });
  datasets.forEach((ds, dsIndex)=>{
    const colors = ['#2563eb','#ea580c','#16a34a','#7c3aed'];
    ctx.strokeStyle = colors[dsIndex % colors.length]; ctx.lineWidth = 3; ctx.beginPath();
    ds.values.forEach((v,i)=>{ const x = pad.l + ((w-pad.l-pad.r)/(Math.max(ds.values.length-1,1)))*i; const y = h-pad.b - ((v-min)/range)*(h-pad.t-pad.b); if (i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y); }); ctx.stroke();
    ds.values.forEach((v,i)=>{ const x = pad.l + ((w-pad.l-pad.r)/(Math.max(ds.values.length-1,1)))*i; const y = h-pad.b - ((v-min)/range)*(h-pad.t-pad.b); ctx.fillStyle = colors[dsIndex % colors.length]; ctx.beginPath(); ctx.arc(x,y,4,0,Math.PI*2); ctx.fill(); });
  });
}
function renderBodyMetrics(){
  const leanMass=stats.weightKg*(1-stats.bodyFat/100);
  const targetWeight=estimateTargetWeight(stats.weightKg, stats.bodyFat, stats.targetBodyFat);
  const weeks=estimateWeeksToTarget(stats.weightKg, stats.bodyFat, stats.targetBodyFat);
  document.getElementById("leanMassOut").textContent=`${leanMass.toFixed(1)} kg`;
  document.getElementById("targetWeightOut").textContent=`${targetWeight.toFixed(1)} kg`;
  document.getElementById("weeksToGoalOut").textContent=String(weeks);
  document.getElementById("goalDateOut").textContent=estimateGoalDate(weeks);
  const labels = Array.from({length:12}, (_,i)=>`S${i+1}`);
  const weights = labels.map((_,i)=>Number(Math.max(targetWeight, stats.weightKg - 0.5*(i+1)).toFixed(1)));
  const bf = labels.map((_,i)=>Number(Math.max(stats.targetBodyFat, stats.bodyFat - ((stats.bodyFat - stats.targetBodyFat)/12)*(i+1)).toFixed(1)));
  drawLineChart('progressChart', labels, [{label:'Peso', values:weights}, {label:'% grasa', values:bf}]);
}
function bindTabs(){ document.querySelectorAll(".tab-btn").forEach((btn)=> btn.addEventListener("click", ()=>{ activeTab=btn.dataset.tab; document.querySelectorAll(".tab-btn").forEach(b=>b.classList.remove("active")); btn.classList.add("active"); document.querySelectorAll(".tab-panel").forEach(panel=>panel.classList.remove("active")); document.getElementById(`tab-${activeTab}`).classList.add("active"); })); }
function bindReset(){ document.getElementById("resetWeekBtn").onclick=()=>{ Object.keys(tracker).forEach((key)=>{ if(key.startsWith(`${currentWeek}-`)) delete tracker[key]; }); saveAll(); renderAll(); }; }
function formatTime(seconds){ const m=String(Math.floor(seconds/60)).padStart(2,'0'); const s=String(seconds%60).padStart(2,'0'); return `${m}:${s}`; }
function updateTimerUI(){ document.getElementById("timerReadout").textContent = formatTime(timerRemaining); }
function bindTimer(){
  updateTimerUI();
  document.querySelectorAll(".timer-preset").forEach(btn => btn.addEventListener("click", ()=>{ timerSeconds = Number(btn.dataset.seconds); timerRemaining = timerSeconds; updateTimerUI(); }));
  document.getElementById("startTimerBtn").onclick = ()=>{ if (timerInterval) return; timerInterval = setInterval(()=>{ timerRemaining -= 1; updateTimerUI(); if (timerRemaining <= 0){ clearInterval(timerInterval); timerInterval = null; timerRemaining = 0; updateTimerUI(); try { const audioCtx = new (window.AudioContext || window.webkitAudioContext)(); const osc = audioCtx.createOscillator(); const gain = audioCtx.createGain(); osc.type='sine'; osc.frequency.value=880; osc.connect(gain); gain.connect(audioCtx.destination); osc.start(); gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.6); osc.stop(audioCtx.currentTime + 0.6); } catch(e) {} alert('Descanso terminado. Sigue.'); } }, 1000); };
  document.getElementById("pauseTimerBtn").onclick = ()=>{ if (timerInterval){ clearInterval(timerInterval); timerInterval=null; } };
  document.getElementById("resetTimerBtn").onclick = ()=>{ if(timerInterval){ clearInterval(timerInterval); timerInterval=null; } timerRemaining = timerSeconds; updateTimerUI(); };
}
function renderLogs(){
  const wrap = document.getElementById("logsTableWrap");
  const sorted = [...bodyLogs].sort((a,b)=>a.week-b.week);
  if (!sorted.length) { wrap.innerHTML = '<p class="empty-state">Aún no hay registros semanales guardados.</p>'; drawLineChart('actualChart',[],[]); return; }
  wrap.innerHTML = `<table class="logs-table"><thead><tr><th>Semana</th><th>Peso</th><th>% grasa</th><th></th></tr></thead><tbody>${sorted.map(log => `<tr><td>${log.week}</td><td>${log.weight.toFixed(1)} kg</td><td>${log.bf.toFixed(1)}%</td><td><button class="secondary-btn" data-del-log="${log.week}">Eliminar</button></td></tr>`).join('')}</tbody></table>`;
  wrap.querySelectorAll('[data-del-log]').forEach(btn => btn.addEventListener('click', ()=>{ bodyLogs = bodyLogs.filter(x => x.week !== Number(btn.dataset.delLog)); saveAll(); renderLogs(); renderAnalytics(); }));
  drawLineChart('actualChart', sorted.map(x=>`S${x.week}`), [{label:'Peso', values:sorted.map(x=>x.weight)}, {label:'% grasa', values:sorted.map(x=>x.bf)}]);
}
function bindLogs(){
  document.getElementById('logWeekInput').value = currentWeek;
  document.getElementById('saveLogBtn').onclick = ()=>{ const week = Number(document.getElementById('logWeekInput').value || 0); const weight = Number(document.getElementById('logWeightInput').value || 0); const bf = Number(document.getElementById('logBfInput').value || 0); if (!week || !weight || !bf) return alert('Completa semana, peso y % grasa.'); const existing = bodyLogs.find(x => x.week === week); if (existing) { existing.weight = weight; existing.bf = bf; } else bodyLogs.push({ week, weight, bf }); saveAll(); renderLogs(); renderAnalytics(); };
  document.getElementById('clearLogsBtn').onclick = ()=>{ bodyLogs = []; saveAll(); renderLogs(); renderAnalytics(); };
}
function downloadFile(filename, content, type){ const blob = new Blob([content], { type }); const url = URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download=filename; a.click(); URL.revokeObjectURL(url); }
function bindExport(){
  document.getElementById('exportJsonBtn').onclick = ()=>{ const payload = { version: 3, currentWeek, stats, tracker, bodyLogs, exportedAt: new Date().toISOString() }; downloadFile('calistenia_progreso_v3.json', JSON.stringify(payload, null, 2), 'application/json'); };
  document.getElementById('exportCsvBtn').onclick = ()=>{
    const rows = [['week','day','exercise','done','reps_or_seconds']];
    const map = {};
    Object.entries(tracker).forEach(([key,val])=>{
      const parts = key.split('-'); if (parts.length < 4) return;
      const week = parts[0], day = parts[1], exercise = parts[2], field = parts[3];
      const rowKey = `${week}|${day}|${exercise}`; if (!map[rowKey]) map[rowKey] = [week, day, exercise, '', ''];
      if (field === 'done') map[rowKey][3] = val;
      if (field === 'reps') map[rowKey][4] = val;
    });
    Object.values(map).forEach(row => rows.push(row));
    const csv = rows.map(r => r.join(',')).join('\n'); downloadFile('calistenia_tracker_v3.csv', csv, 'text/csv;charset=utf-8');
  };
  document.getElementById('importJsonInput').addEventListener('change', (e)=>{
    const file = e.target.files?.[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (data.stats) stats = { ...defaultStats, ...data.stats };
        if (data.tracker) tracker = data.tracker;
        if (Array.isArray(data.bodyLogs)) bodyLogs = data.bodyLogs;
        if (data.currentWeek) currentWeek = Number(data.currentWeek) || 1;
        saveAll(); renderAll(); alert('JSON importado correctamente.');
      } catch (err) {
        alert('No pude importar ese JSON. Revisa que sea un archivo válido de la app.');
      }
      e.target.value = '';
    };
    reader.readAsText(file);
  });
}
function exerciseProgressData(){
  const exMap = {};
  Object.entries(tracker).forEach(([key,val])=>{
    if (!key.endsWith('-reps') || val === '') return;
    const [week, day, exid] = key.split('-');
    const w = Number(week), reps = Number(val || 0);
    const name = weeklyPlan[day]?.exercises.find(x => x.id === exid)?.name || exid;
    if (!exMap[exid]) exMap[exid] = { id: exid, name, values: [] };
    exMap[exid].values.push({ week: w, reps });
  });
  return Object.values(exMap).map(ex => {
    const sorted = ex.values.sort((a,b)=>a.week-b.week);
    const first = sorted[0]?.reps || 0; const last = sorted[sorted.length-1]?.reps || 0;
    return { name: ex.name, first, last, diff: last-first, logs: sorted.length };
  }).sort((a,b)=>b.diff-a.diff);
}
function analyticsData(){
  const compliance = compliancePct();
  const avgCompliance = Math.round(Array.from({length:12}, (_,i)=>weekCompliance(i+1)).reduce((a,b)=>a+b,0)/12);
  const currentVolume = weekVolume(currentWeek);
  const avgVolume = Math.round(Array.from({length:12}, (_,i)=>weekVolume(i+1)).reduce((a,b)=>a+b,0)/12);
  const weightDelta = bodyLogs.length >= 2 ? Number((bodyLogs[bodyLogs.length-1].weight - bodyLogs[0].weight).toFixed(1)) : 0;
  const bfDelta = bodyLogs.length >= 2 ? Number((bodyLogs[bodyLogs.length-1].bf - bodyLogs[0].bf).toFixed(1)) : 0;
  return { compliance, avgCompliance, currentVolume, avgVolume, weightDelta, bfDelta };
}
function renderAnalytics(){
  const data = analyticsData();
  document.getElementById('summaryMetrics').innerHTML = [
    ['Adherencia actual', `${data.compliance}%`],
    ['Volumen semana', String(data.currentVolume)],
    ['Cambio peso', bodyLogs.length >= 2 ? `${data.weightDelta} kg` : '—'],
    ['Cambio % grasa', bodyLogs.length >= 2 ? `${data.bfDelta}%` : '—']
  ].map(([k,v])=>`<div class="summary-pill"><span>${k}</span><strong>${v}</strong></div>`).join('');

  document.getElementById('kpiGrid').innerHTML = [
    ['Adherencia actual', `${data.compliance}%`],
    ['Adherencia promedio 12 sem.', `${data.avgCompliance}%`],
    ['Volumen semana actual', String(data.currentVolume)],
    ['Volumen promedio', String(data.avgVolume)],
    ['Semanas a meta', String(estimateWeeksToTarget(stats.weightKg, stats.bodyFat, stats.targetBodyFat))],
    ['Fecha estimada 15%', estimateGoalDate(estimateWeeksToTarget(stats.weightKg, stats.bodyFat, stats.targetBodyFat))]
  ].map(([k,v])=>`<div class="kpi-box"><span>${k}</span><strong>${v}</strong></div>`).join('');

  const volumeLabels = Array.from({length:12}, (_,i)=>`S${i+1}`);
  const volumeValues = volumeLabels.map((_,i)=>weekVolume(i+1));
  drawLineChart('volumeChart', volumeLabels, [{label:'Volumen', values:volumeValues}]);

  const progress = exerciseProgressData();
  document.getElementById('exerciseProgressTable').innerHTML = progress.length ? `<table class="simple-table"><thead><tr><th>Ejercicio</th><th>Inicio</th><th>Último</th><th>Mejora</th><th>Registros</th></tr></thead><tbody>${progress.slice(0,10).map(row=>`<tr><td>${row.name}</td><td>${row.first}</td><td>${row.last}</td><td>${row.diff > 0 ? '+' : ''}${row.diff}</td><td>${row.logs}</td></tr>`).join('')}</tbody></table>` : '<p class="empty-state">Aún no hay suficientes datos de reps para medir progreso por ejercicio.</p>';

  const diagnostics = [];
  if (data.compliance >= 80) diagnostics.push({title:'Adherencia fuerte', text:'Vas bien. Aquí sí vale endurecer progresión o bajar descansos.'});
  if (data.compliance < 60) diagnostics.push({title:'Adherencia floja', text:'Tu problema no es el plan. Es ejecución. Sube consistencia antes de cambiar ejercicios.'});
  if (bodyLogs.length >= 2 && data.weightDelta >= 0) diagnostics.push({title:'Peso estancado o subiendo', text:'Si la meta es bajar grasa, revisa calorías reales y pasos diarios.'});
  if (bodyLogs.length >= 2 && data.bfDelta < 0) diagnostics.push({title:'Grasa bajando', text:'Bien. Mantén proteína alta y no destruyas la recuperación por ansiedad.'});
  if (data.currentVolume > data.avgVolume && data.compliance < 70) diagnostics.push({title:'Volumen alto, adherencia baja', text:'Estás apretando demasiado para lo que puedes sostener. Ajusta brutalidad a realidad.'});
  if (!diagnostics.length) diagnostics.push({title:'Faltan datos', text:'Registra reps, peso y % grasa al menos por 2-3 semanas para que la app diagnostique algo serio.'});
  document.getElementById('diagnosticList').innerHTML = diagnostics.map(d => `<div class="diag-item"><h4>${d.title}</h4><p>${d.text}</p></div>`).join('');
}
function renderAll(){ renderWeekSelect(); renderPhase(); renderPlan(); renderTracker(); renderAlerts(); renderCompliance(); bindBodyInputs(); renderBodyMetrics(); renderLists(); bindLogs(); renderLogs(); renderAnalytics(); }

bindTabs(); bindReset(); bindTimer(); bindExport(); renderAll();
