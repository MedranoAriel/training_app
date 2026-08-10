const rawRoutine = {
  athlete: "Ariel",
  meta: [
    "Reforzar rodilla",
    "Trabajo de agarre",
    "Plio",
    "Bloque principal sin DIA ABS",
  ],
  globalNotes: [
    "Rutina tomada de Hoja 2.",
    "Se excluye el bloque accesorio DIA ABS.",
  ],
  weeks: [
    {
      id: "week-1",
      label: "Semana 1",
      days: [
        {
          id: "day-1",
          label: "Dia 1",
          focus: "Torso, empuje, tiron y agarre",
          exercises: [
            { name: "Manguito Rotador", group: "Hombros", target: "2x10", note: "El codo nunca se despega del torso." },
            { name: "Press Pallof", group: "Core/Abs", target: "2x10", note: "Se tiene que ver como si no te empujara hacia un costado." },
            { name: "Facepull", group: "Hombros", target: "2x10", note: "" },
            { name: "Banco Plano c barra", group: "Pecho", target: "4x10 10 8 8", note: "" },
            { name: "Press Inclinado c mancuernas", group: "Pecho", target: "3x12", note: "" },
            { name: "Remo polea", group: "Espalda", target: "3x12 10 8", note: "Concentra al final, mini pausita." },
            { name: "Dorsalera agarre prono", group: "Espalda", target: "4x8", note: "Palma mira hacia adelante." },
            { name: "Triceps polea recta", group: "Triceps", target: "4x8 8 10 12", note: "Bien pegadito a la maquina." },
            { name: "Biceps polea soga", group: "Biceps", target: "4x8 8 10 12", note: "" },
            { name: "Antebrazo flexion polea", group: "Antebrazos", target: "3x8", note: "" },
          ],
        },
        {
          id: "day-2",
          label: "Dia 2",
          focus: "Rodilla, piernas y movilidad",
          exercises: [
            { name: "90 90 cadera", group: "Movilidad", target: "2x10", note: "" },
            { name: "Dorsiflexión", group: "Movilidad", target: "2x10", note: "" },
            { name: "Sentadilla isometrica pared", group: "Cuadriceps", target: "1x30 segs", note: "" },
            { name: "Sillón Isquios", group: "Isquiotibiales", target: "3x8 10 10", note: "" },
            { name: "Sentadilla Smith", group: "Cuadriceps", target: "3x10", note: "Es la maquina guiada de la esquina." },
            { name: "Sillón Cuadriceps bajada lenta", group: "Cuadriceps", target: "4x8", note: "" },
            { name: "Peso Muerto Rumano c mancuernas", group: "Isquiotibiales", target: "3x8 8 6", note: "Rodillas bien fijas. Leve flexion de rodillas." },
            { name: "Gemelo en step", group: "Gemelos", target: "3x @1", note: "" },
            { name: "Abdominales en máquina", group: "Core/Abs", target: "3x12", note: "Busca arrancar estirado. Acerca el esternon a la pelvis." },
            { name: "Inferiores en paralela fondos", group: "Core/Abs", target: "3x @1", note: "" },
          ],
        },
        {
          id: "day-3",
          label: "Dia 3",
          focus: "Hombros, asistencia y plio",
          exercises: [
            { name: "Laterales en maquina de hiperextensiones", group: "Hombros", target: "2x10", note: "Aprovecha a estirar bien abajo. Controlado con pausitas." },
            { name: "90 90 cadera", group: "Movilidad", target: "2x8", note: "" },
            { name: "Tibiales c banda", group: "Tibiales", target: "2x10", note: "" },
            { name: "Estocada corta", group: "Cuadriceps", target: "3x8", note: "Pasito mas corto, la vas a sentir mas en rodillas." },
            { name: "Hiperextensiones", group: "Gluteos", target: "3x10", note: "Podria ser con mancuerna rusa o con peso corporal." },
            { name: "DJ", group: "Pliometria", target: "3x4", note: "Fuerza reactiva, salto maximo, busca altura." },
            { name: "Fondos", group: "Pecho", target: "3x @1", note: "1 de aproximacion de entrada en calor, menos repes." },
            { name: "Press Militar en Smith sentado", group: "Hombros", target: "3x10/12", note: "Podria ser en maquina." },
            { name: "Trapecios en maquina Smith", group: "Trapecios", target: "3x15", note: "Si esta muy jodido el agarre, hace agarre mixto." },
            { name: "Vuelos laterales en polea", group: "Hombros", target: "3x10/12", note: "Tiene que subir el codo mas que la mano." },
            { name: "Isometric Hold Dominada", group: "Espalda", target: "2x40 segs", note: "Colgate en la barra, muy bueno para la columna dejarse estirar." },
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
          focus: "Torso, empuje, tiron y agarre",
          exercises: [
            { name: "Manguito Rotador", group: "Hombros", target: "2x10", note: "" },
            { name: "Press Pallof", group: "Core/Abs", target: "2x10", note: "" },
            { name: "Facepull", group: "Hombros", target: "2x10", note: "" },
            { name: "Banco Plano c barra", group: "Pecho", target: "4x10 10 8 8", note: "" },
            { name: "Press Inclinado c mancuernas", group: "Pecho", target: "3x12", note: "" },
            { name: "Remo polea", group: "Espalda", target: "3x12 10 8", note: "La verdad es que todo ejercicio de espalda trabaja agarre." },
            { name: "Dorsalera agarre prono", group: "Espalda", target: "4x8", note: "" },
            { name: "Triceps polea recta", group: "Triceps", target: "4x8 8 10 12", note: "" },
            { name: "Biceps polea soga", group: "Biceps", target: "4x8 8 10 12", note: "" },
            { name: "Antebrazo flexion polea", group: "Antebrazos", target: "3x8", note: "" },
          ],
        },
        {
          id: "day-2",
          label: "Dia 2",
          focus: "Rodilla, piernas y movilidad",
          exercises: [
            { name: "90 90 cadera", group: "Movilidad", target: "2x10", note: "" },
            { name: "Dorsiflexión", group: "Movilidad", target: "2x10", note: "" },
            { name: "Sentadilla isometrica pared", group: "Cuadriceps", target: "1x30 segs", note: "" },
            { name: "Sillón Isquios", group: "Isquiotibiales", target: "3x8 10 10", note: "" },
            { name: "Sentadilla Smith", group: "Cuadriceps", target: "3x10", note: "Panza bien dura." },
            { name: "Sillón Cuadriceps bajada lenta", group: "Cuadriceps", target: "4x8", note: "" },
            { name: "Peso Muerto Rumano c mancuernas", group: "Isquiotibiales", target: "3x8 8 6", note: "" },
            { name: "Gemelo en step", group: "Gemelos", target: "3x @1", note: "" },
            { name: "Abdominales en máquina", group: "Core/Abs", target: "3x12", note: "" },
            { name: "Inferiores en paralela fondos", group: "Core/Abs", target: "3x @1", note: "" },
          ],
        },
        {
          id: "day-3",
          label: "Dia 3",
          focus: "Hombros, asistencia y plio",
          exercises: [
            { name: "Laterales en maquina de hiperextensiones", group: "Hombros", target: "2x10", note: "" },
            { name: "90 90 cadera", group: "Movilidad", target: "2x8", note: "" },
            { name: "Tibiales c banda", group: "Tibiales", target: "2x10", note: "" },
            { name: "Estocada corta", group: "Cuadriceps", target: "3x8", note: "" },
            { name: "Hiperextensiones", group: "Gluteos", target: "3x10", note: "" },
            { name: "DJ", group: "Pliometria", target: "3x4", note: "" },
            { name: "Fondos", group: "Pecho", target: "3x @1", note: "" },
            { name: "Press Militar en Smith sentado", group: "Hombros", target: "3x10/12", note: "" },
            { name: "Trapecios en maquina Smith", group: "Trapecios", target: "3x15", note: "" },
            { name: "Vuelos laterales en polea", group: "Hombros", target: "3x10/12", note: "" },
            { name: "Isometric Hold Dominada", group: "Espalda", target: "2x40 segs", note: "" },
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
          focus: "Torso, empuje, tiron y agarre",
          exercises: [
            { name: "Manguito Rotador", group: "Hombros", target: "2x10", note: "" },
            { name: "Press Pallof", group: "Core/Abs", target: "2x10", note: "" },
            { name: "Facepull", group: "Hombros", target: "2x10", note: "" },
            { name: "Banco Plano c barra", group: "Pecho", target: "4x10 8 6 5", note: "Anda subiendole el peso, jugatela un poquitito." },
            { name: "Press Inclinado c mancuernas", group: "Pecho", target: "4x10", note: "" },
            { name: "Remo polea", group: "Espalda", target: "3/4x8/10", note: "Si son demasiadas series, podes hacer 3." },
            { name: "Dorsalera agarre prono", group: "Espalda", target: "4x8", note: "" },
            { name: "Triceps polea recta", group: "Triceps", target: "4x8 8 10 12", note: "" },
            { name: "Biceps polea soga", group: "Biceps", target: "4x8 8 10 12", note: "" },
            { name: "Antebrazo flexion polea", group: "Antebrazos", target: "3x8", note: "" },
          ],
        },
        {
          id: "day-2",
          label: "Dia 2",
          focus: "Rodilla, piernas y movilidad",
          exercises: [
            { name: "90 90 cadera", group: "Movilidad", target: "2x10", note: "" },
            { name: "Dorsiflexión", group: "Movilidad", target: "2x10", note: "" },
            { name: "Sentadilla isometrica pared", group: "Cuadriceps", target: "1x30 segs", note: "" },
            { name: "Sillón Isquios", group: "Isquiotibiales", target: "3x8 10 10", note: "" },
            { name: "Sentadilla Smith", group: "Cuadriceps", target: "4x8", note: "" },
            { name: "Sillón Cuadriceps bajada lenta", group: "Cuadriceps", target: "4x8 8 10 10", note: "" },
            { name: "Peso Muerto Rumano c mancuernas", group: "Isquiotibiales", target: "3x8 8 6", note: "" },
            { name: "Gemelo en step", group: "Gemelos", target: "3x @1", note: "" },
            { name: "Abdominales en máquina", group: "Core/Abs", target: "3x12", note: "" },
            { name: "Inferiores en paralela fondos", group: "Core/Abs", target: "3x @1", note: "" },
          ],
        },
        {
          id: "day-3",
          label: "Dia 3",
          focus: "Hombros, asistencia y plio",
          exercises: [
            { name: "Laterales en maquina de hiperextensiones", group: "Hombros", target: "2x10", note: "" },
            { name: "90 90 cadera", group: "Movilidad", target: "2x8", note: "" },
            { name: "Tibiales c banda", group: "Tibiales", target: "2x10", note: "" },
            { name: "Estocada corta", group: "Cuadriceps", target: "3x8 6 6", note: "Sumamos peso." },
            { name: "Hiperextensiones", group: "Gluteos", target: "3x8", note: "Sumamos peso." },
            { name: "DJ", group: "Pliometria", target: "3x5", note: "" },
            { name: "Fondos", group: "Pecho", target: "3x @1", note: "" },
            { name: "Press Militar en Smith sentado", group: "Hombros", target: "4x12", note: "" },
            { name: "Trapecios en maquina Smith", group: "Trapecios", target: "3x15", note: "" },
            { name: "Vuelos laterales en polea", group: "Hombros", target: "3x10/12", note: "" },
            { name: "Isometric Hold Dominada", group: "Espalda", target: "2x40 segs", note: "" },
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
          focus: "Torso, empuje, tiron y agarre",
          exercises: [
            { name: "Manguito Rotador", group: "Hombros", target: "2x10", note: "" },
            { name: "Press Pallof", group: "Core/Abs", target: "2x10", note: "" },
            { name: "Facepull", group: "Hombros", target: "2x10", note: "" },
            { name: "Banco Plano c barra", group: "Pecho", target: "4x10 8 6 5", note: "" },
            { name: "Press Inclinado c mancuernas", group: "Pecho", target: "4x10", note: "" },
            { name: "Remo polea", group: "Espalda", target: "3/4x8/10", note: "" },
            { name: "Dorsalera agarre prono", group: "Espalda", target: "4x8", note: "" },
            { name: "Triceps polea recta", group: "Triceps", target: "4x8 8 10 12", note: "" },
            { name: "Biceps polea soga", group: "Biceps", target: "4x8 8 10 12", note: "" },
            { name: "Antebrazo flexion polea", group: "Antebrazos", target: "3x8", note: "" },
          ],
        },
        {
          id: "day-2",
          label: "Dia 2",
          focus: "Rodilla, piernas y movilidad",
          exercises: [
            { name: "90 90 cadera", group: "Movilidad", target: "2x10", note: "" },
            { name: "Dorsiflexión", group: "Movilidad", target: "2x10", note: "" },
            { name: "Sentadilla isometrica pared", group: "Cuadriceps", target: "1x30 segs", note: "" },
            { name: "Sillón Isquios", group: "Isquiotibiales", target: "3x8 10 10", note: "" },
            { name: "Sentadilla Smith", group: "Cuadriceps", target: "4x8", note: "" },
            { name: "Sillón Cuadriceps bajada lenta", group: "Cuadriceps", target: "4x8 8 10 10", note: "" },
            { name: "Peso Muerto Rumano c mancuernas", group: "Isquiotibiales", target: "4x8", note: "" },
            { name: "Gemelo en step", group: "Gemelos", target: "3x @1", note: "" },
            { name: "Abdominales en máquina", group: "Core/Abs", target: "3x12", note: "" },
            { name: "Inferiores en paralela fondos", group: "Core/Abs", target: "3x @1", note: "" },
          ],
        },
        {
          id: "day-3",
          label: "Dia 3",
          focus: "Hombros, asistencia y plio",
          exercises: [
            { name: "Laterales en maquina de hiperextensiones", group: "Hombros", target: "2x10", note: "" },
            { name: "90 90 cadera", group: "Movilidad", target: "2x8", note: "" },
            { name: "Tibiales c banda", group: "Tibiales", target: "2x10", note: "" },
            { name: "Estocada corta", group: "Cuadriceps", target: "3x8 6 6", note: "" },
            { name: "Hiperextensiones", group: "Gluteos", target: "3x8", note: "" },
            { name: "DJ", group: "Pliometria", target: "3x5", note: "" },
            { name: "Fondos", group: "Pecho", target: "3x @1", note: "" },
            { name: "Press Militar en Smith sentado", group: "Hombros", target: "4x12", note: "" },
            { name: "Trapecios en maquina Smith", group: "Trapecios", target: "3x15", note: "" },
            { name: "Vuelos laterales en polea", group: "Hombros", target: "3x10/12", note: "" },
            { name: "Isometric Hold Dominada", group: "Espalda", target: "2x40 segs", note: "" },
          ],
        },
      ],
    },
  ],
};

const storageKey = "training-tracker-progress-v3";
const legacyStorageKey = "training-tracker-progress-v2";
const olderLegacyStorageKey = "training-tracker-progress-v1";
const repDrivenExerciseKeys = new Set([
  "band-twist",
  "inferiores-paralela-fondos",
  "inferiores-en-paralela-fondos",
]);
const defaultRoutineId = "routine-2026-08-hoja-2";
const embeddedRoutineName = "Rutina agosto 2026";
const knownExerciseGroups = buildKnownExerciseGroups(rawRoutine);
const defaultRoutineRecord = createRoutineRecord(rawRoutine, {
  routineId: defaultRoutineId,
  routineName: embeddedRoutineName,
  importedAt: "",
  sourceSpreadsheetId: "",
  sourceSheetName: "",
});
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
const dayFooterSummary = document.querySelector("#day-footer-summary");
const exerciseTemplate = document.querySelector("#exercise-template");
const routineNameNode = document.querySelector("#routine-name");
const routineMetaNode = document.querySelector("#routine-meta");
const sheetsConfig = {
  saveEndpoint: "/.netlify/functions/save-workout",
};

let syncState = { state: "idle", message: "" };
let selectedWeekId = "";
let selectedDayId = "";

init();

function init() {
  ensureActiveRoutineSelection();
  renderHeader();
  renderRoutineManager();
  renderSelectors();
  bindActions();
  renderDay();
  registerServiceWorker();
}

function buildKnownExerciseGroups(source) {
  return source.weeks.reduce((map, week) => {
    week.days.forEach((day) => {
      day.exercises.forEach((exercise) => {
        map[normalizeExerciseKey(exercise.name)] = exercise.group;
      });
    });
    return map;
  }, {});
}

function createRoutineRecord(source, metadata = {}) {
  const prepared = prepareRoutine(source);
  return {
    routineId: metadata.routineId || createRoutineId(),
    routineName: metadata.routineName || source.routineName || prepared.athlete || "Rutina importada",
    importedAt: metadata.importedAt || new Date().toISOString(),
    sourceSpreadsheetId: metadata.sourceSpreadsheetId || "",
    sourceSheetName: metadata.sourceSheetName || "",
    athlete: prepared.athlete || "",
    meta: Array.isArray(prepared.meta) ? prepared.meta : [],
    globalNotes: Array.isArray(prepared.globalNotes) ? prepared.globalNotes : [],
    weeks: prepared.weeks,
  };
}

function prepareRoutine(source) {
  return {
    athlete: source.athlete || "Rutina",
    meta: Array.isArray(source.meta) ? source.meta.filter(Boolean) : [],
    globalNotes: Array.isArray(source.globalNotes) ? source.globalNotes.filter(Boolean) : [],
    weeks: (source.weeks || []).map((week, weekIndex) => ({
      id: week.id || `week-${weekIndex + 1}`,
      label: week.label || `Semana ${weekIndex + 1}`,
      days: (week.days || []).map((day, dayIndex) => ({
        id: day.id || `day-${dayIndex + 1}`,
        label: day.label || `Dia ${dayIndex + 1}`,
        focus: day.focus || "",
        exercises: (day.exercises || []).map((exercise, exerciseIndex) => ({
          id: exercise.id || slugify(`${exercise.name || `Ejercicio ${exerciseIndex + 1}`}`),
          name: exercise.name || `Ejercicio ${exerciseIndex + 1}`,
          group: normalizeGroup(exercise.group || inferExerciseGroup(exercise.name), exercise.name || ""),
          target: exercise.target || "-",
          note: exercise.note || "",
        })),
      })),
    })),
  };
}

function inferExerciseGroup(exerciseName) {
  return knownExerciseGroups[normalizeExerciseKey(exerciseName)] || "Grupo principal";
}

function normalizeExerciseKey(value) {
  return slugify(value || "");
}

function normalizeGroup(group, exerciseName) {
  if (exerciseName === "Estocada" && group === "Piernas") {
    return "Isquiotibiales";
  }
  if (group === "Pecho Superior") {
    return "Pecho";
  }
  if (group === "Abs" || group === "Core") {
    return "Core/Abs";
  }
  return group || inferExerciseGroup(exerciseName);
}

function slugify(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function createRoutineId() {
  return `routine-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
}

function getActiveRoutine() {
  return savedState.routinesById[savedState.activeRoutineId] || defaultRoutineRecord;
}

function ensureActiveRoutineSelection() {
  const routine = getActiveRoutine();
  if (!routine.weeks.length) {
    selectedWeekId = "";
    selectedDayId = "";
    return;
  }

  const weekExists = routine.weeks.some((week) => week.id === selectedWeekId);
  if (!weekExists) {
    selectedWeekId = routine.weeks[0].id;
  }

  const currentWeek = routine.weeks.find((week) => week.id === selectedWeekId) || routine.weeks[0];
  const dayExists = currentWeek.days.some((day) => day.id === selectedDayId);
  if (!dayExists) {
    selectedDayId = currentWeek.days[0]?.id || "";
  }
}

function renderHeader() {
  const routine = getActiveRoutine();
  heroMeta.innerHTML = "";
  routine.meta.forEach((item) => {
    const chip = document.createElement("span");
    chip.textContent = item;
    heroMeta.appendChild(chip);
  });
}

function renderRoutineManager() {
  const routine = getActiveRoutine();
  const sourceLabel = routine.sourceSpreadsheetId
    ? `Importada ${formatDisplayDate(routine.importedAt)} · ${routine.sourceSheetName || "Primera pestaña"}`
    : "Rutina embebida en la app";

  routineNameNode.textContent = routine.routineName;
  routineMetaNode.textContent = sourceLabel;
}

function renderSelectors() {
  renderWeekCarousel();
  renderDayCarousel();
}

function bindActions() {
  resetDayButton.addEventListener("click", resetCurrentDayProgress);
  saveSheetsButton.addEventListener("click", saveSessionToSheets);
}

function renderWeekCarousel() {
  const routine = getActiveRoutine();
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
      selectedDayId = getCurrentWeek().days[0]?.id || "";
      syncState = { state: "idle", message: "" };
      renderWeekCarousel();
      renderDayCarousel();
      renderDay();
    });
    weekCarousel.appendChild(button);
  });
}

function renderDayCarousel() {
  dayCarousel.innerHTML = "";
  const week = getCurrentWeek();
  if (!week) {
    return;
  }
  week.days.forEach((day) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "carousel-chip";
    button.textContent = day.label;
    button.setAttribute("aria-pressed", String(day.id === selectedDayId));
    button.classList.toggle("active", day.id === selectedDayId);
    button.addEventListener("click", () => {
      selectedDayId = day.id;
      syncState = { state: "idle", message: "" };
      renderDayCarousel();
      renderDay();
    });
    dayCarousel.appendChild(button);
  });
}

function renderDay() {
  ensureActiveRoutineSelection();
  const routine = getActiveRoutine();
  const day = getCurrentDay();
  const week = getCurrentWeek();
  if (!day || !week) {
    dayTitle.textContent = routine.routineName;
    dayFocus.textContent = "Sin dias cargados.";
    exerciseList.innerHTML = "";
    exerciseCount.textContent = "0";
    completedCount.textContent = "0";
    sessionPercent.textContent = "0%";
    sessionReps.textContent = "0/0 series cargadas";
    dayFooterSummary.textContent = "No hay rutina activa cargada.";
    applySyncStatus();
    return;
  }

  const draft = getCurrentDraft();
  const totals = calculateSessionProgress(day.exercises, draft);

  renderDaySummary(day, week, draft, totals);

  exerciseList.innerHTML = "";
  day.exercises.forEach((exercise, index) => {
    const parsedTargets = parseTarget(exercise.target);
    const exerciseDraft = getExerciseDraft(exercise, draft);
    const sameWorkoutReference = findLatestHistoryEntry(exercise.id, {
      routineId: routine.routineId,
      workoutKey: getWorkoutKey(),
      scope: "workout",
    });
    const overallReference = findLatestHistoryEntry(exercise.id, {
      routineId: routine.routineId,
      workoutKey: getWorkoutKey(),
      scope: "overall",
    });
    const exerciseInputMode = getExerciseInputMode(exercise, parsedTargets);
    const node = exerciseTemplate.content.firstElementChild.cloneNode(true);

    node.querySelector(".exercise-order").textContent = `Ejercicio ${index + 1}`;
    node.querySelector(".exercise-name").textContent = exercise.name;
    node.querySelector(".exercise-group").textContent = exercise.group;
    node.querySelector(".exercise-target").textContent = exercise.target;
    node.querySelector(".exercise-note").textContent = exercise.note || "Sin observacion puntual.";
    node.querySelector(".video-link").href = getExerciseVideoUrl(exercise.name);
    node.querySelector(".previous-workout").textContent = formatHistoryReference(
      sameWorkoutReference,
      exerciseInputMode,
    );
    node.querySelector(".previous-overall").textContent = formatHistoryReference(
      overallReference,
      exerciseInputMode,
    );

    const done = node.querySelector(".exercise-done");
    const rpeField = node.querySelector(".field-rpe");
    const noteField = node.querySelector(".field-note");
    const setLoggerTitle = node.querySelector(".set-logger-title");
    const setInputs = node.querySelector(".set-inputs");

    done.checked = exerciseDraft.done;
    node.classList.toggle("done", done.checked);
    node.classList.toggle("collapsed", done.checked);
    rpeField.value = exerciseDraft.rpe;
    noteField.value = exerciseDraft.note;
    setLoggerTitle.textContent = "Serie";

    setInputs.innerHTML = "";
    parsedTargets.forEach((target, setIndex) => {
      const wrapper = document.createElement("label");
      const setNumber = document.createElement("span");
      const targetTag = document.createElement("span");
      const setState = exerciseDraft.sets[setIndex];
      const requiresReps = shouldCollectReps(exerciseInputMode, target);
      const requiresWeight = shouldCollectWeight(exerciseInputMode, target);

      wrapper.className = "set-row";
      setNumber.textContent = `#${setIndex + 1}`;
      targetTag.className = "set-rep";
      targetTag.textContent = target.display;

      wrapper.appendChild(setNumber);
      wrapper.appendChild(targetTag);

      if (requiresReps) {
        const repsInput = document.createElement("input");
        repsInput.type = "text";
        repsInput.inputMode = "decimal";
        repsInput.placeholder = "Reps";
        repsInput.value = setState.actualReps;
        repsInput.addEventListener("input", () => {
          updateExerciseDraft(exercise, (current) => {
            const nextSets = current.sets.map((entry) => ({ ...entry }));
            nextSets[setIndex].actualReps = repsInput.value;
            return { ...current, sets: nextSets };
          });
          refreshDaySummary();
        });
        wrapper.appendChild(repsInput);
      }

      if (requiresWeight) {
        const weightInput = document.createElement("input");
        weightInput.type = "text";
        weightInput.inputMode = "decimal";
        weightInput.placeholder = "Peso";
        weightInput.value = setState.actualWeight;
        weightInput.addEventListener("input", () => {
          updateExerciseDraft(exercise, (current) => {
            const nextSets = current.sets.map((entry) => ({ ...entry }));
            nextSets[setIndex].actualWeight = weightInput.value;
            return { ...current, sets: nextSets };
          });
          refreshDaySummary();
        });
        wrapper.appendChild(weightInput);
      }

      setInputs.appendChild(wrapper);
    });

    done.addEventListener("change", () => {
      updateExerciseDraft(exercise, (current) => ({ ...current, done: done.checked }));
      renderDay();
    });

    node.querySelector(".exercise-top").addEventListener("click", () => {
      if (!node.classList.contains("collapsed")) {
        return;
      }
      node.classList.remove("collapsed");
    });

    rpeField.addEventListener("input", () => {
      updateExerciseDraft(exercise, (current) => ({ ...current, rpe: rpeField.value }));
    });

    noteField.addEventListener("input", () => {
      updateExerciseDraft(exercise, (current) => ({ ...current, note: noteField.value }));
    });

    exerciseList.appendChild(node);
  });

  sessionDateInput.oninput = () => {
    updateSessionDate(sessionDateInput.value || getTodayDate());
    refreshDaySummary();
  };
}

function renderDaySummary(day, week, draft, totals) {
  dayTitle.textContent = `${week.label} · ${day.label}`;
  dayFocus.textContent = day.focus || "Sin foco cargado.";
  exerciseCount.textContent = String(day.exercises.length);
  completedCount.textContent = String(day.exercises.filter((exercise) => getExerciseDraft(exercise, draft).done).length);
  renderSessionProgress(totals);
  sessionDateInput.value = draft.sessionDate || getTodayDate();
  renderDayFooterSummary(totals, day.exercises.length);
  applySyncStatus();
}

function refreshDaySummary() {
  const day = getCurrentDay();
  const week = getCurrentWeek();
  if (!day || !week) {
    return;
  }
  const draft = getCurrentDraft();
  const totals = calculateSessionProgress(day.exercises, draft);
  renderDaySummary(day, week, draft, totals);
}

function renderSessionProgress(totals) {
  sessionPercent.textContent = `${totals.percentage}%`;
  sessionReps.textContent = `${totals.completedSets}/${totals.totalSets} series cargadas`;
}

function renderDayFooterSummary(totals, exerciseTotal) {
  dayFooterSummary.textContent = `${totals.completedSets}/${totals.totalSets} series con dato | ${totals.doneExercises}/${exerciseTotal} ejercicios marcados`;
}

function getCurrentWeek() {
  return getActiveRoutine().weeks.find((week) => week.id === selectedWeekId);
}

function getCurrentDay() {
  const week = getCurrentWeek();
  return week ? week.days.find((day) => day.id === selectedDayId) : null;
}

function getWorkoutKey() {
  return `${selectedWeekId}:${selectedDayId}`;
}

function getDraftKey() {
  return `${savedState.activeRoutineId}:${getWorkoutKey()}`;
}

function getCurrentDraft() {
  const draftKey = getDraftKey();
  if (!savedState.draftsByRoutineAndWorkoutKey[draftKey]) {
    savedState.draftsByRoutineAndWorkoutKey[draftKey] = {
      sessionDate: getTodayDate(),
      exercises: {},
    };
    persistState();
  }
  return savedState.draftsByRoutineAndWorkoutKey[draftKey];
}

function getExerciseDraft(exercise, draft = getCurrentDraft()) {
  const stored = draft.exercises[exercise.id] || {};
  const parsedTargets = parseTarget(exercise.target);
  return normalizeExerciseDraft(stored, parsedTargets);
}

function normalizeExerciseDraft(stored, parsedTargets) {
  return {
    done: Boolean(stored.done),
    rpe: stored.rpe || "",
    note: stored.note || "",
    sets: buildSetStateFromTargets(parsedTargets, Array.isArray(stored.sets) ? stored.sets : []),
  };
}

function buildSetStateFromTargets(parsedTargets, storedSets) {
  return parsedTargets.map((target, index) => {
    const current = storedSets[index] || {};
    return {
      setIndex: index,
      targetKind: target.kind,
      targetDisplay: target.display,
      targetNumeric: target.numeric,
      actualReps: current.actualReps || "",
      actualWeight: current.actualWeight || "",
    };
  });
}

function updateExerciseDraft(exercise, updater) {
  const draft = getCurrentDraft();
  const current = getExerciseDraft(exercise, draft);
  const next = updater(current);
  draft.exercises[exercise.id] = normalizeExerciseDraft(next, parseTarget(exercise.target));
  syncState = { state: "idle", message: "" };
  persistState();
}

function updateSessionDate(nextDate) {
  const draft = getCurrentDraft();
  draft.sessionDate = nextDate;
  syncState = { state: "idle", message: "" };
  persistState();
}

async function saveSessionToSheets() {
  if (!sheetsConfig.saveEndpoint) {
    updateSyncStatus("error", "Configura saveEndpoint en app.js.");
    return;
  }

  if (window.location.protocol === "file:") {
    updateSyncStatus("error", "Abre la app desde Netlify para guardar en Sheets.");
    return;
  }

  const snapshot = buildSessionSnapshot();
  const payload = buildSheetPayload(snapshot);

  saveSheetsButton.disabled = true;
  updateSyncStatus("saving");

  try {
    const response = await fetch(sheetsConfig.saveEndpoint, {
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

    savedState.sessionHistory.push(snapshot);
    persistState();
    updateSyncStatus("success", `Guardado en Sheets (${responseBody.rowsAppended || snapshot.exercises.length} filas).`);
    renderDay();
  } catch (error) {
    updateSyncStatus("error", `Error al guardar: ${error.message}`);
  } finally {
    saveSheetsButton.disabled = false;
  }
}

function buildSessionSnapshot() {
  const routine = getActiveRoutine();
  const week = getCurrentWeek();
  const day = getCurrentDay();
  const workoutKey = getWorkoutKey();
  const draft = getCurrentDraft();
  const progress = calculateSessionProgress(day.exercises, draft);
  const sessionDate = draft.sessionDate || getTodayDate();
  const savedAt = new Date().toISOString();

  return {
    sessionId: createSessionId(),
    routineId: routine.routineId,
    routineName: routine.routineName,
    workoutKey,
    sessionDate,
    savedAt,
    weekId: week.id,
    weekLabel: week.label,
    dayId: day.id,
    dayLabel: day.label,
    sessionFocus: day.focus,
    completionPercent: progress.percentage,
    exercises: day.exercises.map((exercise) => {
      const state = getExerciseDraft(exercise, draft);
      const entryMode = getExerciseInputMode(exercise, parseTarget(exercise.target));
      return {
        exerciseId: exercise.id,
        exerciseName: exercise.name,
        category: exercise.group,
        target: exercise.target,
        done: state.done,
        rpe: state.rpe,
        notes: state.note,
        entryMode,
        sets: state.sets.map((set) => ({ ...set })),
      };
    }),
  };
}

function buildSheetPayload(snapshot) {
  return {
    sessionId: snapshot.sessionId,
    routineId: snapshot.routineId,
    routineName: snapshot.routineName,
    sessionDate: snapshot.sessionDate,
    savedAt: snapshot.savedAt,
    weekId: snapshot.weekId,
    week: snapshot.weekLabel,
    dayId: snapshot.dayId,
    day: snapshot.dayLabel,
    sessionFocus: snapshot.sessionFocus,
    completionPercent: snapshot.completionPercent,
    exercises: snapshot.exercises.map((exercise) => ({
      exerciseId: exercise.exerciseId,
      exerciseName: exercise.exerciseName,
      category: exercise.category,
      target: exercise.target,
      done: exercise.done,
      rpe: exercise.rpe,
      setTargets: exercise.sets.map((set) => set.targetDisplay),
      setEntries: exercise.sets.map((set) => formatSetEntryForSave(set, exercise.entryMode)),
      entryMode: exercise.entryMode,
      notes: exercise.notes,
    })),
  };
}

function updateSyncStatus(state, message = "") {
  syncState = { state, message };
  applySyncStatus();
}

function applySyncStatus() {
  const statusByState = {
    idle: "Listo para guardar.",
    saving: "Guardando en Sheets...",
    success: syncState.message || "Guardado en Sheets.",
    error: syncState.message || "No se pudo guardar.",
  };
  syncStatus.textContent = statusByState[syncState.state] || syncState.message;
}

function parseTarget(target) {
  const normalized = String(target).replace(/\s+/g, " ").trim();
  const tokens = normalized.split(" ").filter(Boolean);
  const parsedTargets = [];
  let tokenIndex = 0;

  while (tokenIndex < tokens.length) {
    const segment = parseSegmentToken(tokens[tokenIndex]);
    if (!segment) {
      tokenIndex += 1;
      continue;
    }

    const lookahead = [];
    let nextIndex = tokenIndex + 1;
    while (nextIndex < tokens.length && !parseSegmentToken(tokens[nextIndex])) {
      lookahead.push(tokens[nextIndex]);
      nextIndex += 1;
    }

    const expandedValues = expandSegmentValues(segment, lookahead);
    parsedTargets.push(...expandedValues);
    tokenIndex = nextIndex;
  }

  if (parsedTargets.length === 0) {
    return [createTargetEntry(normalized)];
  }

  return parsedTargets;
}

function parseSegmentToken(token) {
  const match = String(token).match(/^(\d+)(?:\/(\d+))?x(.+)?$/i);
  if (!match) {
    return null;
  }

  return {
    minCount: Number(match[1]),
    maxCount: Number(match[2] || match[1]),
    inlineValue: match[3] ? match[3].trim() : "",
  };
}

function expandSegmentValues(segment, rawValues) {
  const setCount = segment.maxCount;
  let values = [];

  if (segment.inlineValue) {
    values = normalizeTargetSequence([segment.inlineValue, ...rawValues], setCount);
  } else {
    values = normalizeTargetSequence(rawValues, setCount);
  }

  if (values.length === 0) {
    values = ["-"];
  }

  if (values.length === 1) {
    return Array.from({ length: setCount }, () => createTargetEntry(values[0]));
  }

  if (values.length >= setCount) {
    return values.slice(0, setCount).map((value) => createTargetEntry(value));
  }

  const padded = [...values];
  while (padded.length < setCount) {
    padded.push(values[values.length - 1]);
  }
  return padded.map((value) => createTargetEntry(value));
}

function normalizeTargetSequence(values, setCount) {
  if (!values.length) {
    return [];
  }

  if (values[0] === "@") {
    return values
      .slice(1, setCount + 1)
      .map((value) => normalizeRirValue(value))
      .filter(Boolean);
  }

  if (values[0].startsWith("@")) {
    return values
      .slice(0, setCount)
      .map((value) => normalizeRirValue(value))
      .filter(Boolean);
  }

  return values.slice(0, setCount);
}

function normalizeRirValue(value) {
  if (!value) {
    return "";
  }
  return String(value).startsWith("@") ? String(value) : `@${value}`;
}

function createTargetEntry(value) {
  const display = String(value).trim() || "-";
  if (/^@\d+(?:[.,]\d+)?$/i.test(display)) {
    return {
      display,
      kind: "rir",
      numeric: Number(display.slice(1).replace(",", ".")),
    };
  }

  if (/^\d+(?:[.,]\d+)?$/i.test(display)) {
    return {
      display,
      kind: "reps",
      numeric: Number(display.replace(",", ".")),
    };
  }

  return {
    display,
    kind: "mixed_text",
    numeric: null,
  };
}

function calculateSessionProgress(exercises, draft) {
  const totals = exercises.reduce(
    (summary, exercise) => {
      const state = getExerciseDraft(exercise, draft);
      const inputMode = getExerciseInputMode(exercise, state.sets);

      summary.doneExercises += state.done ? 1 : 0;
      summary.totalSets += state.sets.length;
      summary.completedSets += state.sets.filter((set) => isSetComplete(set, inputMode)).length;
      return summary;
    },
    { totalSets: 0, completedSets: 0, doneExercises: 0 },
  );

  return {
    ...totals,
    percentage: totals.totalSets > 0 ? Math.round((totals.completedSets / totals.totalSets) * 100) : 0,
  };
}

function isSetComplete(set, inputMode) {
  const repsDone = String(set.actualReps || "").trim() !== "";
  const weightDone = String(set.actualWeight || "").trim() !== "";

  if (inputMode === "both") {
    return repsDone && weightDone;
  }
  if (inputMode === "reps") {
    return repsDone;
  }
  return weightDone;
}

function isRepDrivenExercise(exercise) {
  return repDrivenExerciseKeys.has(exercise.id || normalizeExerciseKey(exercise.name));
}

function getExerciseInputMode(exercise, parsedTargets = []) {
  const hasRirTargets = parsedTargets.some((target) => (target.kind || target.targetKind) === "rir");
  if (hasRirTargets) {
    return "both";
  }
  return isRepDrivenExercise(exercise) ? "reps" : "weight";
}

function shouldCollectReps(inputMode, target) {
  return inputMode === "reps" || inputMode === "both" || target.kind === "rir";
}

function shouldCollectWeight(inputMode) {
  return inputMode === "weight" || inputMode === "both";
}

function resetCurrentDayProgress() {
  delete savedState.draftsByRoutineAndWorkoutKey[getDraftKey()];
  syncState = { state: "idle", message: "" };
  persistState();
  renderDay();
}

function findLatestHistoryEntry(exerciseId, options) {
  const preferred = searchHistory(exerciseId, options, true);
  if (preferred) {
    return preferred;
  }
  return searchHistory(exerciseId, options, false);
}

function searchHistory(exerciseId, options, sameRoutineOnly) {
  for (let index = savedState.sessionHistory.length - 1; index >= 0; index -= 1) {
    const session = savedState.sessionHistory[index];
    if (sameRoutineOnly && session.routineId !== options.routineId) {
      continue;
    }
    if (options.scope === "workout" && session.workoutKey !== options.workoutKey) {
      continue;
    }

    const match = session.exercises.find((exercise) => exercise.exerciseId === exerciseId);
    if (match) {
      return {
        sessionDate: session.sessionDate,
        routineId: session.routineId,
        routineName: session.routineName,
        differentRoutine: session.routineId !== options.routineId,
        rpe: match.rpe,
        sets: match.sets,
      };
    }
  }
  return null;
}

function formatHistoryReference(reference, inputMode) {
  if (!reference) {
    return "Sin registro.";
  }

  const setSummary = reference.sets
    .map((set) => {
      return `#${set.setIndex + 1} ${set.targetDisplay} -> ${formatSetEntryForDisplay(set, inputMode)}`;
    })
    .join(" | ");

  const routineSuffix = reference.differentRoutine ? ` | ${reference.routineName}` : "";
  const rpeSuffix = reference.rpe ? ` | RPE ${reference.rpe}` : "";
  return `${reference.sessionDate}: ${setSummary}${rpeSuffix}${routineSuffix}`;
}

function formatSetEntryForDisplay(set, inputMode) {
  if (inputMode === "both") {
    const reps = set.actualReps || "-";
    const weight = set.actualWeight || "-";
    return `${reps} reps | ${weight} kg`;
  }
  if (inputMode === "reps") {
    return `${set.actualReps || "-"} reps`;
  }
  return `${set.actualWeight || "-"} kg`;
}

function formatSetEntryForSave(set, entryMode) {
  if (entryMode === "both") {
    return `reps:${set.actualReps || ""},weight:${set.actualWeight || ""}`;
  }
  return entryMode === "reps" ? set.actualReps : set.actualWeight;
}

function extractSpreadsheetId(value) {
  if (!value) {
    return "";
  }
  const directMatch = String(value).match(/[-\w]{25,}/);
  const urlMatch = String(value).match(/\/spreadsheets\/d\/([-\w]+)/);
  return (urlMatch && urlMatch[1]) || (directMatch && directMatch[0]) || "";
}

function formatDisplayDate(value) {
  if (!value) {
    return "";
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString("es-AR");
}

function createSessionId() {
  if (globalThis.crypto && typeof globalThis.crypto.randomUUID === "function") {
    return globalThis.crypto.randomUUID();
  }
  return `session-${Date.now()}-${Math.random().toString(16).slice(2, 10)}`;
}

function getExerciseVideoUrl(exerciseName) {
  const searchAliases = {
    "Manguito Rotador": "rotator cuff external rotation exercise",
    "Rotaciones Toracicas": "thoracic rotations mobility exercise",
    "Pullover c pausa al final": "dumbbell pullover exercise",
    "Press Inclinado c barra": "incline barbell press exercise",
    "Peck Deck": "pec deck fly exercise",
    "Peck Deck c pausa en el cierre": "pec deck fly exercise",
    Dorsalera: "lat pulldown exercise",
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
    const parsed = JSON.parse(localStorage.getItem(storageKey) || "null");
    if (parsed && parsed.routinesById && parsed.activeRoutineId && parsed.draftsByRoutineAndWorkoutKey) {
      return ensureDefaultRoutine(parsed);
    }
  } catch {
    // ignore
  }

  try {
    const legacy = JSON.parse(localStorage.getItem(legacyStorageKey) || "null");
    if (legacy && typeof legacy === "object") {
      return migrateFromV2(legacy);
    }
  } catch {
    // ignore
  }

  try {
    const olderLegacy = JSON.parse(localStorage.getItem(olderLegacyStorageKey) || "null");
    if (olderLegacy && typeof olderLegacy === "object") {
      return migrateFromV1(olderLegacy);
    }
  } catch {
    // ignore
  }

  return createFreshState();
}

function createFreshState() {
  return {
    routinesById: {
      [defaultRoutineId]: defaultRoutineRecord,
    },
    activeRoutineId: defaultRoutineId,
    draftsByRoutineAndWorkoutKey: {},
    sessionHistory: [],
  };
}

function ensureDefaultRoutine(state) {
  const existingDefaultRoutine = state.routinesById[defaultRoutineId] || {};
  state.routinesById[defaultRoutineId] = {
    ...defaultRoutineRecord,
    importedAt: existingDefaultRoutine.importedAt || defaultRoutineRecord.importedAt,
  };

  Object.entries(state.routinesById).forEach(([routineId, routine]) => {
    if (
      routineId !== defaultRoutineId
      && routine?.routineName === embeddedRoutineName
      && Array.isArray(routine.weeks)
      && routine.weeks.length < defaultRoutineRecord.weeks.length
    ) {
      state.routinesById[routineId] = {
        ...defaultRoutineRecord,
        routineId,
        routineName: routine.routineName || embeddedRoutineName,
        importedAt: routine.importedAt || defaultRoutineRecord.importedAt,
        sourceSpreadsheetId: routine.sourceSpreadsheetId || "",
        sourceSheetName: routine.sourceSheetName || "",
      };
    }
  });

  const activeRoutine = state.routinesById[state.activeRoutineId];
  if (
    activeRoutine
    && activeRoutine.routineId !== defaultRoutineId
    && !activeRoutine.sourceSpreadsheetId
    && activeRoutine.routineName === "Rutina base"
  ) {
    state.activeRoutineId = defaultRoutineId;
  }

  if (!state.activeRoutineId || !state.routinesById[state.activeRoutineId]) {
    state.activeRoutineId = defaultRoutineId;
  }
  state.draftsByRoutineAndWorkoutKey = state.draftsByRoutineAndWorkoutKey || {};
  state.sessionHistory = Array.isArray(state.sessionHistory) ? state.sessionHistory : [];
  return state;
}

function migrateFromV2(legacy) {
  const state = createFreshState();
  Object.entries(legacy.draftsByWorkoutKey || {}).forEach(([workoutKey, draft]) => {
    state.draftsByRoutineAndWorkoutKey[`${defaultRoutineId}:${workoutKey}`] = draft;
  });

  state.sessionHistory = (legacy.sessionHistory || []).map((session) => ({
    ...session,
    routineId: session.routineId || defaultRoutineId,
    routineName: session.routineName || embeddedRoutineName,
  }));
  return state;
}

function migrateFromV1(legacy) {
  const state = createFreshState();
  defaultRoutineRecord.weeks.forEach((week) => {
    week.days.forEach((day) => {
      const workoutKey = `${week.id}:${day.id}`;
      const legacyDayState = legacy[workoutKey];
      if (!legacyDayState || typeof legacyDayState !== "object") {
        return;
      }

      const exercises = {};
      day.exercises.forEach((exercise) => {
        const legacyExercise = legacyDayState[exercise.name];
        if (!legacyExercise) {
          return;
        }

        const parsedTargets = parseTarget(exercise.target);
        const legacySets = Array.isArray(legacyExercise.sets) ? legacyExercise.sets : [];
        exercises[exercise.id] = {
          done: Boolean(legacyExercise.done),
          rpe: legacyExercise.rpe || "",
          note: legacyExercise.note || "",
          sets: parsedTargets.map((target, index) => ({
            setIndex: index,
            targetKind: target.kind,
            targetDisplay: target.display,
            targetNumeric: target.numeric,
            actualReps: isRepDrivenExercise(exercise) ? legacySets[index] || "" : "",
            actualWeight: isRepDrivenExercise(exercise) ? "" : legacySets[index] || "",
          })),
        };
      });

      state.draftsByRoutineAndWorkoutKey[`${defaultRoutineId}:${workoutKey}`] = {
        sessionDate: legacyDayState.sessionDate || getTodayDate(),
        exercises,
      };
    });
  });
  return state;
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
