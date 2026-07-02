const routine = {
  athlete: "Ariel",
  meta: [
    "60-80 mins aproximados",
    "Corre lunes, miercoles y viernes",
    "Maraton 20 de septiembre",
  ],
  globalNotes: [
    "Tendinitis manguito rotador",
    "Esguince meñisco rodilla derecha ya curado",
    "Objetivo: evitar lesiones",
    "Objetivo: ayudar a la postura y zona media/hombros",
  ],
  weeks: [
    {
      id: "week-1",
      label: "Semana 1",
      days: [
        {
          id: "day-1",
          label: "Dia 1",
          focus: "Torso, hombro y postura",
          exercises: [
            { name: "Manguito Rotador", group: "Hombros", target: "2/3x8", baseWeight: "2,5", note: "" },
            { name: "Rotaciones Toracicas", group: "Movilidad", target: "2x6", baseWeight: "-", note: "Exala en los extremos, es relajado este." },
            { name: "Pullover c pausa al final", group: "Espalda", target: "2x10", baseWeight: "16", note: "" },
            { name: "Press Inclinado c barra", group: "Pecho", target: "3x10", baseWeight: "10 por lado", note: "Hace 2 series de entrada en calor mas livianas hasta llegar al peso de trabajo." },
            { name: "Peck Deck", group: "Pecho", target: "3x12 10 8", baseWeight: "32, 36, 41", note: "Subi el peso en cada serie." },
            { name: "Dorsalera", group: "Espalda", target: "1x8 3x10 8 6", baseWeight: "41, 45, 50, 54", note: "La primera de trabajo tiene que costar un poco. Agarre prono." },
            { name: "Remo bajo", group: "Espalda", target: "3x12", baseWeight: "36", note: "Agarre prono = palmas hacia adelante." },
            { name: "Biceps c mancuerna bajada 3 segs", group: "Biceps", target: "3x10", baseWeight: "10", note: "" },
            { name: "Tricep polea soga", group: "Triceps", target: "3x8 10 12", baseWeight: "11.3, 13.6, 11.3", note: "" },
            { name: "Band Twist", group: "Core/Abs", target: "2x8", baseWeight: "-", note: "Brazos firmes; rota principalmente el tronco." },
            { name: "Inferiores paralela fondos", group: "Core/Abs", target: "2x @1", baseWeight: "-", note: "Si dice @, son las repeticiones que dejas en el tanque." },
          ],
        },
        {
          id: "day-2",
          label: "Dia 2",
          focus: "Movilidad, piernas y estabilidad",
          exercises: [
            { name: "Facepull", group: "Hombros", target: "3x8", baseWeight: "-", note: "Pausa al final. Posicion final como de arriba las manos." },
            { name: "Dorsiflexion", group: "Movilidad", target: "2x10", baseWeight: "-", note: "Rodilla hacia adelante sin levantar el talon." },
            { name: "90 90 cadera", group: "Movilidad", target: "2x10", baseWeight: "-", note: "Rota lo menos posible el tronco." },
            { name: "Spiderman Stretch", group: "Movilidad", target: "2x5", baseWeight: "-", note: "" },
            { name: "Sentadilla bulgara", group: "Cuadriceps", target: "3x6", baseWeight: "-", note: "" },
            { name: "Hiperextensiones", group: "Gluteos", target: "3x10", baseWeight: "-", note: "Animate a sostener un disco con brazos estirados." },
            { name: "Sillon Cuadriceps", group: "Cuadriceps", target: "3x8 10 12", baseWeight: "-", note: "" },
            { name: "Sillon Isquiotibial", group: "Isquiotibiales", target: "3x8", baseWeight: "-", note: "" },
            { name: "Gemelo en prensa", group: "Gemelos", target: "3x10", baseWeight: "-", note: "" },
            { name: "Lateral Raises", group: "Hombros", target: "3x10", baseWeight: "-", note: "" },
            { name: "Posteriores c polea", group: "Hombros", target: "3x10", baseWeight: "-", note: "Si hay maquina, mejor por practicidad." },
          ],
        },
        {
          id: "day-3",
          label: "Dia 3",
          focus: "Espalda, brazos y asistencia",
          exercises: [
            { name: "Facepull", group: "Hombros", target: "2x8", baseWeight: "-", note: "" },
            { name: "Retraccion escapulas", group: "Espalda", target: "2x8", baseWeight: "-", note: "Poco movimiento y poco peso." },
            { name: "Rotaciones Escorpion", group: "Movilidad", target: "2x6/8", baseWeight: "-", note: "" },
            { name: "Aductores", group: "Aductores", target: "2/3x8/10", baseWeight: "-", note: "Estos dos se pueden supersetear." },
            { name: "Abductores", group: "Abductores", target: "2/3x8/10", baseWeight: "-", note: "" },
            { name: "Estocada", group: "Isquiotibiales", target: "3x10", baseWeight: "-", note: "" },
            { name: "Rumano c mancuernas", group: "Isquiotibiales", target: "3x10", baseWeight: "-", note: "Baja controlado hasta donde te sientas comodo." },
            { name: "Dominada supino", group: "Espalda", target: "3x @ 2 1 0", baseWeight: "-", note: "Supino = palma mira hacia vos." },
            { name: "Fondos en paralelas", group: "Pecho", target: "3x @1", baseWeight: "-", note: "" },
            { name: "Press Militar c barra sentado", group: "Hombros", target: "4x8 10 8 6", baseWeight: "-", note: "" },
            { name: "Preacher Curl", group: "Biceps", target: "3x 12 10 8", baseWeight: "-", note: "Si esta ocupado puede ser parado." },
            { name: "Tricep polea agarre recto", group: "Triceps", target: "3x10", baseWeight: "-", note: "Agarre recto." },
          ],
        },
      ],
    },
    {
      id: "week-2",
      label: "Semana 2",
      days: [
        {
          id: "day-1",
          label: "Dia 1",
          focus: "Torso, hombro y postura",
          exercises: [
            { name: "Manguito Rotador", group: "Hombros", target: "2/3x8", baseWeight: "-", note: "" },
            { name: "Rotaciones Toracicas", group: "Movilidad", target: "2x6", baseWeight: "-", note: "" },
            { name: "Pullover c pausa al final", group: "Espalda", target: "2x10", baseWeight: "-", note: "" },
            { name: "Press Inclinado c barra", group: "Pecho", target: "3x10", baseWeight: "-", note: "RPE marcado: 9." },
            { name: "Peck Deck", group: "Pecho", target: "3x12 10 8", baseWeight: "-", note: "RPE marcado: 9." },
            { name: "Dorsalera", group: "Espalda", target: "1x8 3x10 8 6", baseWeight: "-", note: "RPE marcado: 8-9." },
            { name: "Remo bajo", group: "Espalda", target: "3x12", baseWeight: "-", note: "" },
            { name: "Biceps c mancuerna bajada 3 segs", group: "Biceps", target: "3x10", baseWeight: "-", note: "RPE marcado: 10." },
            { name: "Tricep polea", group: "Triceps", target: "3x8 10 12", baseWeight: "-", note: "RPE marcado: 10." },
            { name: "Band Twist", group: "Core/Abs", target: "2x8", baseWeight: "-", note: "" },
            { name: "Inferiores paralela fondos", group: "Core/Abs", target: "2x @1", baseWeight: "-", note: "" },
          ],
        },
        {
          id: "day-2",
          label: "Dia 2",
          focus: "Movilidad, piernas y estabilidad",
          exercises: [
            { name: "Facepull", group: "Hombros", target: "3x8", baseWeight: "-", note: "" },
            { name: "Dorsiflexion", group: "Movilidad", target: "2x10", baseWeight: "-", note: "" },
            { name: "90 90 cadera", group: "Movilidad", target: "2x10", baseWeight: "-", note: "" },
            { name: "Spiderman Stretch", group: "Movilidad", target: "2x5", baseWeight: "-", note: "" },
            { name: "Sentadilla bulgara", group: "Cuadriceps", target: "3x6", baseWeight: "-", note: "" },
            { name: "Hiperextensiones", group: "Gluteos", target: "3x10", baseWeight: "-", note: "" },
            { name: "Sillon Cuadriceps", group: "Cuadriceps", target: "3x8 10 12", baseWeight: "-", note: "" },
            { name: "Sillon Isquiotibial", group: "Isquiotibiales", target: "3x8", baseWeight: "-", note: "" },
            { name: "Gemelo en prensa", group: "Gemelos", target: "3x10", baseWeight: "-", note: "" },
            { name: "Lateral Raises", group: "Hombros", target: "3x10", baseWeight: "-", note: "" },
            { name: "Posteriores c polea", group: "Hombros", target: "3x10", baseWeight: "-", note: "" },
          ],
        },
        {
          id: "day-3",
          label: "Dia 3",
          focus: "Espalda, brazos y asistencia",
          exercises: [
            { name: "Facepull", group: "Hombros", target: "2x8", baseWeight: "-", note: "" },
            { name: "Retraccion escapulas", group: "Espalda", target: "2x8", baseWeight: "-", note: "" },
            { name: "Rotaciones Escorpion", group: "Movilidad", target: "2x6/8", baseWeight: "-", note: "" },
            { name: "Aductores", group: "Aductores", target: "2/3x8/10", baseWeight: "-", note: "" },
            { name: "Abductores", group: "Abductores", target: "2/3x8/10", baseWeight: "-", note: "" },
            { name: "Estocada", group: "Isquiotibiales", target: "3x10", baseWeight: "-", note: "" },
            { name: "Rumano c mancuernas", group: "Isquiotibiales", target: "3x10", baseWeight: "-", note: "" },
            { name: "Dominada supino", group: "Espalda", target: "3x @ 2 1 0", baseWeight: "-", note: "" },
            { name: "Fondos en paralelas", group: "Pecho", target: "3x @1", baseWeight: "-", note: "" },
            { name: "Press Militar c barra sentado", group: "Hombros", target: "4x8 10 8 6", baseWeight: "-", note: "" },
            { name: "Preacher Curl", group: "Biceps", target: "3x 12 10 8", baseWeight: "-", note: "" },
            { name: "Tricep polea agarre recto", group: "Triceps", target: "3x10", baseWeight: "-", note: "" },
          ],
        },
      ],
    },
    {
      id: "week-3",
      label: "Semana 3",
      days: [
        {
          id: "day-1",
          label: "Dia 1",
          focus: "Torso, hombro y postura",
          exercises: [
            { name: "Manguito Rotador", group: "Hombros", target: "2/3x8", baseWeight: "-", note: "" },
            { name: "Rotaciones Toracicas", group: "Movilidad", target: "2x6", baseWeight: "-", note: "" },
            { name: "Pullover c pausa al final", group: "Espalda", target: "2x10", baseWeight: "-", note: "" },
            { name: "Press Inclinado c barra", group: "Pecho", target: "3x10", baseWeight: "-", note: "" },
            { name: "Peck Deck", group: "Pecho", target: "3x12 10 8", baseWeight: "-", note: "" },
            { name: "Dorsalera", group: "Espalda", target: "1x8 3x10 8 6", baseWeight: "-", note: "" },
            { name: "Remo bajo", group: "Espalda", target: "3x12", baseWeight: "-", note: "" },
            { name: "Biceps c mancuerna bajada 3 segs", group: "Biceps", target: "3x10", baseWeight: "-", note: "" },
            { name: "Tricep polea", group: "Triceps", target: "3x8 10 12", baseWeight: "-", note: "" },
            { name: "Band Twist", group: "Core/Abs", target: "2x8", baseWeight: "-", note: "" },
            { name: "Inferiores paralela fondos", group: "Core/Abs", target: "2x @1", baseWeight: "-", note: "" },
          ],
        },
        {
          id: "day-2",
          label: "Dia 2",
          focus: "Movilidad, piernas y estabilidad",
          exercises: [
            { name: "Facepull", group: "Hombros", target: "3x8", baseWeight: "-", note: "" },
            { name: "Dorsiflexion", group: "Movilidad", target: "2x10", baseWeight: "-", note: "" },
            { name: "90 90 cadera", group: "Movilidad", target: "2x10", baseWeight: "-", note: "" },
            { name: "Spiderman Stretch", group: "Movilidad", target: "2x5", baseWeight: "-", note: "" },
            { name: "Sentadilla bulgara", group: "Cuadriceps", target: "3x6", baseWeight: "-", note: "" },
            { name: "Hiperextensiones", group: "Gluteos", target: "3x10", baseWeight: "-", note: "" },
            { name: "Sillon Cuadriceps", group: "Cuadriceps", target: "3x8 10 12", baseWeight: "-", note: "" },
            { name: "Sillon Isquiotibial", group: "Isquiotibiales", target: "3x8", baseWeight: "-", note: "" },
            { name: "Gemelo en prensa", group: "Gemelos", target: "3x10", baseWeight: "-", note: "" },
            { name: "Lateral Raises", group: "Hombros", target: "3x10", baseWeight: "-", note: "" },
            { name: "Posteriores c polea", group: "Hombros", target: "3x10", baseWeight: "-", note: "" },
          ],
        },
        {
          id: "day-3",
          label: "Dia 3",
          focus: "Espalda, brazos y asistencia",
          exercises: [
            { name: "Facepull", group: "Hombros", target: "2x8", baseWeight: "-", note: "" },
            { name: "Retraccion escapulas", group: "Espalda", target: "2x8", baseWeight: "-", note: "" },
            { name: "Rotaciones Escorpion", group: "Movilidad", target: "2x6/8", baseWeight: "-", note: "" },
            { name: "Aductores", group: "Aductores", target: "2/3x8/10", baseWeight: "-", note: "" },
            { name: "Abductores", group: "Abductores", target: "2/3x8/10", baseWeight: "-", note: "" },
            { name: "Estocada", group: "Piernas", target: "3x10", baseWeight: "-", note: "" },
            { name: "Rumano c mancuernas", group: "Isquiotibiales", target: "3x10", baseWeight: "-", note: "" },
            { name: "Dominada supino", group: "Espalda", target: "3x @ 2 1 0", baseWeight: "-", note: "" },
            { name: "Fondos en paralelas", group: "Pecho", target: "3x @1", baseWeight: "-", note: "" },
            { name: "Press Militar c barra sentado", group: "Hombros", target: "4x8 10 8 6", baseWeight: "-", note: "" },
            { name: "Preacher Curl", group: "Biceps", target: "3x 12 10 8", baseWeight: "-", note: "" },
            { name: "Tricep polea agarre recto", group: "Triceps", target: "3x10", baseWeight: "-", note: "" },
          ],
        },
      ],
    },
    {
      id: "week-4",
      label: "Semana 4",
      days: [
        {
          id: "day-1",
          label: "Dia 1",
          focus: "Torso, hombro y postura",
          exercises: [
            { name: "Manguito Rotador", group: "Hombros", target: "2/3x8", baseWeight: "-", note: "" },
            { name: "Rotaciones Toracicas", group: "Movilidad", target: "2x6", baseWeight: "-", note: "" },
            { name: "Pullover c pausa al final", group: "Espalda", target: "2x10", baseWeight: "-", note: "" },
            { name: "Press Inclinado c barra", group: "Pecho", target: "4x10 8 8 6", baseWeight: "-", note: "RPE marcado: 9." },
            { name: "Peck Deck c pausa en el cierre", group: "Pecho", target: "3x12", baseWeight: "-", note: "" },
            { name: "Dorsalera", group: "Espalda", target: "4x10 8 6 12", baseWeight: "-", note: "RPE marcado: 9." },
            { name: "Remo bajo", group: "Espalda", target: "3/4x8/10", baseWeight: "-", note: "" },
            { name: "Biceps c mancuerna bajada 3 segs", group: "Biceps", target: "3x10", baseWeight: "-", note: "" },
            { name: "Tricep polea", group: "Triceps", target: "3x8 10 12", baseWeight: "-", note: "" },
            { name: "Band Twist", group: "Core/Abs", target: "2x8", baseWeight: "-", note: "" },
            { name: "Inferiores paralela fondos", group: "Core/Abs", target: "2x @1", baseWeight: "-", note: "" },
          ],
        },
        {
          id: "day-2",
          label: "Dia 2",
          focus: "Movilidad, piernas y estabilidad",
          exercises: [
            { name: "Facepull", group: "Hombros", target: "3x8", baseWeight: "-", note: "" },
            { name: "Dorsiflexion", group: "Movilidad", target: "2x10", baseWeight: "-", note: "" },
            { name: "90 90 cadera", group: "Movilidad", target: "2x10", baseWeight: "-", note: "" },
            { name: "Spiderman Stretch", group: "Movilidad", target: "2x5", baseWeight: "-", note: "" },
            { name: "Sentadilla bulgara", group: "Cuadriceps", target: "4x6", baseWeight: "-", note: "" },
            { name: "Hiperextensiones", group: "Gluteos", target: "3/4x8/10", baseWeight: "-", note: "" },
            { name: "Sillon Cuadriceps", group: "Cuadriceps", target: "3x12", baseWeight: "-", note: "" },
            { name: "Sillon Isquiotibial", group: "Isquiotibiales", target: "3x10", baseWeight: "-", note: "" },
            { name: "Gemelo en prensa", group: "Gemelos", target: "3x10", baseWeight: "-", note: "" },
            { name: "Lateral Raises", group: "Hombros", target: "3x10", baseWeight: "-", note: "" },
            { name: "Posteriores c polea", group: "Hombros", target: "3x10", baseWeight: "-", note: "" },
          ],
        },
        {
          id: "day-3",
          label: "Dia 3",
          focus: "Espalda, brazos y asistencia",
          exercises: [
            { name: "Facepull", group: "Hombros", target: "2x8", baseWeight: "-", note: "" },
            { name: "Retraccion escapulas", group: "Espalda", target: "2x8", baseWeight: "-", note: "" },
            { name: "Rotaciones Escorpion", group: "Movilidad", target: "2x6/8", baseWeight: "-", note: "" },
            { name: "Aductores", group: "Aductores", target: "2/3x8/10", baseWeight: "-", note: "" },
            { name: "Abductores", group: "Abductores", target: "2/3x8/10", baseWeight: "-", note: "" },
            { name: "Estocada", group: "Isquiotibiales", target: "3x10 8 6", baseWeight: "-", note: "" },
            { name: "Rumano c mancuernas", group: "Isquiotibiales", target: "3x10 8 8", baseWeight: "-", note: "" },
            { name: "Dominada supino", group: "Espalda", target: "4x @1 1 0 1", baseWeight: "-", note: "" },
            { name: "Fondos en paralelas", group: "Pecho", target: "3x @1", baseWeight: "-", note: "" },
            { name: "Press Militar c barra sentado", group: "Hombros", target: "4x8 10 8 6", baseWeight: "-", note: "" },
            { name: "Preacher Curl", group: "Biceps", target: "3x 12 10 8", baseWeight: "-", note: "" },
            { name: "Tricep polea agarre recto", group: "Triceps", target: "3x10", baseWeight: "-", note: "" },
          ],
        },
      ],
    },
  ],
};

const storageKey = "training-tracker-progress-v1";
const savedState = loadState();

const weekCarousel = document.querySelector("#week-carousel");
const dayCarousel = document.querySelector("#day-carousel");
const dayTitle = document.querySelector("#day-title");
const dayFocus = document.querySelector("#day-focus");
const exerciseCount = document.querySelector("#exercise-count");
const completedCount = document.querySelector("#completed-count");
const sessionPercent = document.querySelector("#session-percent");
const sessionReps = document.querySelector("#session-reps");
const sessionDateInput = document.querySelector("#session-date");
const saveSheetsButton = document.querySelector("#save-sheets");
const syncStatus = document.querySelector("#sync-status");
const heroMeta = document.querySelector("#hero-meta");
const exerciseList = document.querySelector("#exercise-list");
const resetDayButton = document.querySelector("#reset-day");
const exerciseTemplate = document.querySelector("#exercise-template");
const repDrivenGroups = new Set(["Core/Abs"]);
const sheetsConfig = {
  webhookUrl: "https://script.google.com/macros/s/AKfycbylA1SCtSyzx1hi5PIDZjr6AFnPQo57HidX0YthffuZ7ONTr4V9Ib5YvgJSf483CWA8TA/exec",
  secret: "ULTRA_SECRET_TRAINING_SECRET",
  spreadsheetId: "112vqsQMTjfqTiTlKkUrLdb2njClewzyhV73mnmIDnGg",
};

let selectedWeekId = routine.weeks[0].id;
let selectedDayId = routine.weeks[0].days[0].id;

init();

function init() {
  renderHeader();
  renderSelectors();
  bindSyncActions();
  renderDay();
  registerServiceWorker();
}

function renderHeader() {
  heroMeta.innerHTML = "";
  routine.meta.forEach((item) => {
    const chip = document.createElement("span");
    chip.textContent = item;
    heroMeta.appendChild(chip);
  });
}

function renderSelectors() {
  renderWeekCarousel();
  renderDayCarousel();
  resetDayButton.addEventListener("click", resetCurrentDayProgress);
}

function bindSyncActions() {
  saveSheetsButton.addEventListener("click", saveSessionToSheets);
}

function renderWeekCarousel() {
  weekCarousel.innerHTML = "";
  routine.weeks.forEach((week) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "carousel-chip";
    button.textContent = week.label;
    button.setAttribute("aria-pressed", String(week.id === selectedWeekId));
    button.classList.toggle("active", week.id === selectedWeekId);
    button.addEventListener("click", () => {
      selectedWeekId = week.id;
      selectedDayId = getCurrentWeek().days[0].id;
      renderWeekCarousel();
      renderDayCarousel();
      renderDay();
    });
    weekCarousel.appendChild(button);
  });
}

function renderDayCarousel() {
  dayCarousel.innerHTML = "";
  getCurrentWeek().days.forEach((day) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "carousel-chip";
    button.textContent = day.label;
    button.setAttribute("aria-pressed", String(day.id === selectedDayId));
    button.classList.toggle("active", day.id === selectedDayId);
    button.addEventListener("click", () => {
      selectedDayId = day.id;
      renderDayCarousel();
      renderDay();
    });
    dayCarousel.appendChild(button);
  });
}

function renderDay() {
  const day = getCurrentDay();
  const dayKey = getDayKey();
  const progress = savedState[dayKey] || {};

  dayTitle.textContent = `${getCurrentWeek().label} · ${day.label}`;
  dayFocus.textContent = day.focus;
  exerciseCount.textContent = String(day.exercises.length);
  completedCount.textContent = String(
    day.exercises.filter((exercise) => progress[exercise.name]?.done).length,
  );
  renderSessionProgress(day.exercises, progress);
  sessionDateInput.value = progress.sessionDate || getTodayDate();
  updateSyncStatus("idle");

  exerciseList.innerHTML = "";
  day.exercises.forEach((exercise, index) => {
    const node = exerciseTemplate.content.firstElementChild.cloneNode(true);
    const state = progress[exercise.name] || {};

    node.querySelector(".exercise-order").textContent = `Ejercicio ${index + 1}`;
    node.querySelector(".exercise-name").textContent = exercise.name;
    node.querySelector(".exercise-group").textContent = exercise.group || "Grupo principal";
    node.querySelector(".exercise-target").textContent = exercise.target;
    node.querySelector(".exercise-note").textContent = exercise.note || "Sin observacion puntual.";
    node.querySelector(".video-link").href = getExerciseVideoUrl(exercise.name);

    const done = node.querySelector(".exercise-done");
    done.checked = Boolean(state.done);
    node.classList.toggle("done", done.checked);

    const rpeField = node.querySelector(".field-rpe");
    const noteField = node.querySelector(".field-note");
    const setLoggerTitle = node.querySelector(".set-logger-title");
    const setInputs = node.querySelector(".set-inputs");
    rpeField.value = state.rpe || "";
    noteField.value = state.note || "";

    const setCount = getSetCount(exercise.target);
    const isRepDriven = repDrivenGroups.has(exercise.group);
    const targetRepsBySet = getTargetRepsBySet(exercise.target, setCount);
    const priorSetValues = Array.isArray(state.sets) ? state.sets : [];
    setLoggerTitle.textContent = "Serie";

    setInputs.innerHTML = "";
    for (let setIndex = 0; setIndex < setCount; setIndex += 1) {
      const wrapper = document.createElement("label");
      const label = document.createElement("span");
      const repTag = document.createElement("span");
      const input = document.createElement("input");
      label.textContent = `#${setIndex + 1}`;
      repTag.className = "set-rep";
      repTag.textContent = targetRepsBySet[setIndex] || "-";
      input.type = "text";
      input.inputMode = "decimal";
      input.value = priorSetValues[setIndex] || "";
      input.placeholder = isRepDriven ? "Reps" : "Peso";
      input.addEventListener("input", () => {
        const nextSets = getNormalizedSetValues(exercise.name, setCount);
        nextSets[setIndex] = input.value;
        updateExerciseState(exercise.name, {
          ...getExerciseState(exercise.name),
          sets: nextSets,
        });
      });
      wrapper.appendChild(label);
      wrapper.appendChild(repTag);
      wrapper.appendChild(input);
      setInputs.appendChild(wrapper);
    }

    done.addEventListener("change", () => {
      updateExerciseState(exercise.name, { ...getExerciseState(exercise.name), done: done.checked });
      node.classList.toggle("done", done.checked);
      renderDay();
    });

    rpeField.addEventListener("input", () => {
      updateExerciseState(exercise.name, { ...getExerciseState(exercise.name), rpe: rpeField.value });
    });

    noteField.addEventListener("input", () => {
      updateExerciseState(exercise.name, { ...getExerciseState(exercise.name), note: noteField.value });
    });

    exerciseList.appendChild(node);
  });

  sessionDateInput.oninput = () => {
    updateSessionDate(sessionDateInput.value || getTodayDate());
  };
}

function getCurrentWeek() {
  return routine.weeks.find((week) => week.id === selectedWeekId);
}

function getCurrentDay() {
  return getCurrentWeek().days.find((day) => day.id === selectedDayId);
}

function getDayKey() {
  return `${selectedWeekId}:${selectedDayId}`;
}

function getExerciseState(exerciseName) {
  const dayKey = getDayKey();
  if (!savedState[dayKey]) {
    savedState[dayKey] = {};
  }
  return savedState[dayKey][exerciseName] || {};
}

function updateExerciseState(exerciseName, nextState) {
  const dayKey = getDayKey();
  if (!savedState[dayKey]) {
    savedState[dayKey] = {};
  }
  savedState[dayKey][exerciseName] = nextState;
  persistState();
}

function updateSessionDate(nextDate) {
  const dayKey = getDayKey();
  if (!savedState[dayKey]) {
    savedState[dayKey] = {};
  }
  savedState[dayKey].sessionDate = nextDate;
  persistState();
}

async function saveSessionToSheets() {
  if (!sheetsConfig.webhookUrl || !sheetsConfig.secret) {
    updateSyncStatus("error", "Configura webhookUrl y secret en app.js.");
    return;
  }

  const payload = buildSessionPayload();
  saveSheetsButton.disabled = true;
  updateSyncStatus("saving");

  try {
    if (window.location.protocol === "file:") {
      await postSessionPayloadNoCors(payload);
      updateSyncStatus("success", "Guardado enviado. Verifica la fila en Sheets.");
      return;
    }

    const response = await fetch(sheetsConfig.webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    let responseBody = {};
    try {
      responseBody = await response.json();
    } catch {
      responseBody = {};
    }

    if (!response.ok || responseBody.ok === false) {
      throw new Error(responseBody.error || `HTTP ${response.status}`);
    }

    updateSyncStatus("success", "Guardado en Sheets.");
  } catch (error) {
    try {
      await postSessionPayloadNoCors(payload);
      updateSyncStatus("success", "Guardado enviado. Verifica la fila en Sheets.");
    } catch (fallbackError) {
      updateSyncStatus("error", `Error al guardar: ${error.message}`);
    }
  } finally {
    saveSheetsButton.disabled = false;
  }
}

async function postSessionPayloadNoCors(payload) {
  await fetch(sheetsConfig.webhookUrl, {
    method: "POST",
    mode: "no-cors",
    headers: {
      "Content-Type": "text/plain;charset=utf-8",
    },
    body: JSON.stringify(payload),
  });
}

function buildSessionPayload() {
  const week = getCurrentWeek();
  const day = getCurrentDay();
  const progress = savedState[getDayKey()] || {};
  const completion = calculateSessionProgress(day.exercises, progress);

  return {
    spreadsheetId: sheetsConfig.spreadsheetId,
    week: week.label,
    day: day.label,
    sessionFocus: day.focus,
    completionPercent: completion.percentage,
    savedAt: new Date().toISOString(),
    secret: sheetsConfig.secret,
    exercises: day.exercises.map((exercise) => {
      const setCount = getSetCount(exercise.target);
      const exerciseState = progress[exercise.name] || {};

      return {
        exerciseName: exercise.name,
        category: exercise.group,
        target: exercise.target,
        done: Boolean(exerciseState.done),
        rpe: exerciseState.rpe || "",
        setTargets: getTargetRepsBySet(exercise.target, setCount),
        setEntries: getNormalizedSetValues(exercise.name, setCount),
        entryMode: repDrivenGroups.has(exercise.group) ? "reps" : "weight",
        notes: exerciseState.note || "",
      };
    }),
  };
}

function updateSyncStatus(state, message = "") {
  const statusByState = {
    idle: "Listo para guardar.",
    saving: "Guardando en Sheets...",
    success: message || "Guardado en Sheets.",
    error: message || "No se pudo guardar.",
  };

  syncStatus.textContent = statusByState[state] || message;
}

function getSetCount(target) {
  const matches = Array.from(target.matchAll(/(\d+)(?:\/(\d+))?x/gi));
  if (matches.length === 0) {
    return 1;
  }
  return matches.reduce((total, match, index) => {
    const segmentCount = Number(match[2] || match[1] || 1);
    const nextMatchIndex = matches[index + 1]?.index ?? target.length;
    const segmentTail = target.slice((match.index || 0) + match[0].length, nextMatchIndex).trim();
    const tailTokens = segmentTail ? segmentTail.split(/\s+/).filter(Boolean) : [];
    if (matches.length === 1 && tailTokens.length > segmentCount) {
      return Math.max(total, tailTokens.length);
    }
    return total + segmentCount;
  }, 0);
}

function getNormalizedSetValues(exerciseName, setCount) {
  const currentState = getExerciseState(exerciseName);
  const nextSets = Array.isArray(currentState.sets)
    ? [...currentState.sets]
    : [];
  while (nextSets.length < setCount) {
    nextSets.push("");
  }
  return nextSets.slice(0, setCount);
}

function getTargetRepsBySet(target, setCount) {
  const compactTarget = target.replace(/\s+/g, " ").trim();
  const tokens = compactTarget.split(" ").filter(Boolean);
  const expanded = [];

  for (let index = 0; index < tokens.length; index += 1) {
    const token = tokens[index];
    const match = token.match(/^(\d+)(?:\/(\d+))?x(@?\S+)?$/i);

    if (!match) {
      expanded.push(token);
      continue;
    }

    const count = Number(match[2] || match[1]);
    const inlineRep = match[3];

    if (inlineRep) {
      expanded.push(...Array.from({ length: count }, () => inlineRep));
      continue;
    }

    const remainingTokens = tokens.length - (index + 1);
    if (remainingTokens >= count) {
      expanded.push(...tokens.slice(index + 1, index + 1 + count));
      index += count;
      continue;
    }

    if (index + 1 < tokens.length) {
      expanded.push(...Array.from({ length: count }, () => tokens[index + 1]));
      index += 1;
      continue;
    }
  }

  if (expanded.length >= setCount) {
    return expanded.slice(0, setCount);
  }

  while (expanded.length < setCount) {
    expanded.push("-");
  }

  return expanded;
}

function resetCurrentDayProgress() {
  delete savedState[getDayKey()];
  persistState();
  renderDay();
}

function renderSessionProgress(exercises, progress) {
  const totals = calculateSessionProgress(exercises, progress);
  sessionPercent.textContent = `${totals.percentage}%`;
  sessionReps.textContent = `${totals.done}/${totals.total || 0} reps`;
}

function calculateSessionProgress(exercises, progress) {
  const totals = exercises.reduce(
    (summary, exercise) => {
      const setCount = getSetCount(exercise.target);
      const targetRepsBySet = getTargetRepsBySet(exercise.target, setCount);
      const isRepDriven = repDrivenGroups.has(exercise.group);
      const state = progress[exercise.name] || {};
      const setValues = Array.isArray(state.sets) ? state.sets : [];

      targetRepsBySet.forEach((targetRep, index) => {
        const targetValue = getNumericRepValue(targetRep);
        summary.total += targetValue;

        if (isRepDriven) {
          summary.done += getNumericRepValue(setValues[index] || "0");
        } else if ((setValues[index] || "").trim() !== "") {
          summary.done += targetValue;
        }
      });

      return summary;
    },
    { done: 0, total: 0 },
  );

  const safeDone = Math.min(totals.done, totals.total || totals.done);
  return {
    done: safeDone,
    total: totals.total || 0,
    percentage: totals.total > 0 ? Math.round((safeDone / totals.total) * 100) : 0,
  };
}

function getNumericRepValue(value) {
  const match = String(value).match(/\d+(?:[.,]\d+)?/);
  if (!match) {
    return 0;
  }
  return Number(match[0].replace(",", "."));
}

function getExerciseVideoUrl(exerciseName) {
  const searchAliases = {
    "Manguito Rotador": "rotator cuff external rotation exercise",
    "Rotaciones Toracicas": "thoracic rotations mobility exercise",
    "Pullover c pausa al final": "dumbbell pullover exercise",
    "Press Inclinado c barra": "incline barbell press exercise",
    "Peck Deck": "pec deck fly exercise",
    "Peck Deck c pausa en el cierre": "pec deck fly exercise",
    "Dorsalera": "lat pulldown exercise",
    "Remo bajo": "seated cable row exercise",
    "Biceps c mancuerna bajada 3 segs": "dumbbell bicep curl slow eccentric exercise",
    "Tricep polea soga": "rope tricep pushdown exercise",
    "Tricep polea": "tricep pushdown exercise",
    "Band Twist": "band twist core exercise",
    "Inferiores paralela fondos": "captain's chair leg raise exercise",
    Facepull: "face pull exercise",
    Dorsiflexion: "ankle dorsiflexion mobility exercise",
    "90 90 cadera": "90 90 hip mobility exercise",
    "Spiderman Stretch": "spiderman stretch exercise",
    "Sentadilla bulgara": "bulgarian split squat exercise",
    Hiperextensiones: "back extension exercise",
    "Sillon Cuadriceps": "leg extension machine exercise",
    "Sillon Isquiotibial": "seated leg curl machine exercise",
    "Gemelo en prensa": "leg press calf raise exercise",
    "Lateral Raises": "lateral raise exercise",
    "Posteriores c polea": "cable rear delt fly exercise",
    "Retraccion escapulas": "scapular retraction exercise",
    "Rotaciones Escorpion": "scorpion stretch exercise",
    Aductores: "adductor machine exercise",
    Abductores: "abductor machine exercise",
    Estocada: "lunge exercise",
    "Rumano c mancuernas": "dumbbell romanian deadlift exercise",
    "Dominada supino": "chin up exercise",
    "Fondos en paralelas": "parallel bar dips exercise",
    "Press Militar c barra sentado": "seated barbell overhead press exercise",
    "Preacher Curl": "preacher curl exercise",
    "Tricep polea agarre recto": "straight bar tricep pushdown exercise",
  };

  const query = searchAliases[exerciseName] || `${exerciseName} exercise`;
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

function getTodayDate() {
  return new Date().toLocaleDateString("en-CA");
}

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(storageKey) || "{}");
  } catch {
    return {};
  }
}

function persistState() {
  localStorage.setItem(storageKey, JSON.stringify(savedState));
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
}
