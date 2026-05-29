const cams = [
  {
    id: "deerfield-underwater",
    name: "Deerfield Pier Underwater",
    place: "Deerfield Beach",
    type: "underwater",
    embed: "https://www.youtube.com/embed/SHfAtWHr9Ks?playsinline=1",
    source: "https://deerfield-beach.com/1474/Livestream-Cameras"
  },
  {
    id: "deerfield-beach",
    name: "Deerfield Beach",
    place: "Deerfield Beach",
    type: "beach",
    embed: "https://www.youtube.com/embed/rdeoEeJ00xA?playsinline=1",
    source: "https://deerfield-beach.com/1474/Livestream-Cameras"
  },
  {
    id: "deerfield-pier",
    name: "Deerfield Pier",
    place: "Deerfield Beach",
    type: "beach",
    embed: "https://www.youtube.com/embed/H33wtprQqSM?playsinline=1",
    source: "https://deerfield-beach.com/1474/Livestream-Cameras"
  },
  {
    id: "deerfield-sport",
    name: "Deerfield Sport Court",
    place: "Deerfield Beach",
    type: "beach",
    embed: "https://www.youtube.com/embed/1PLqzPwXP0c?playsinline=1",
    source: "https://deerfield-beach.com/1474/Livestream-Cameras"
  },
  {
    id: "deerfield-surf",
    name: "Deerfield Surf",
    place: "Deerfield Beach",
    type: "beach",
    embed: "https://www.youtube.com/embed/hIeFPNHfuoY?playsinline=1",
    source: "https://deerfield-beach.com/1474/Livestream-Cameras"
  },
  {
    id: "deerfield-bee-apiary",
    name: "Deerfield Bee Apiary",
    place: "Deerfield Beach",
    type: "beach",
    embed: "https://www.youtube.com/embed/0CbjVrSN2S8?playsinline=1",
    source: "https://deerfield-beach.com/1474/Livestream-Cameras"
  },
  {
    id: "deerfield-zen",
    name: "Deerfield Zen",
    place: "Deerfield Beach",
    type: "beach",
    kind: "external",
    embed: "https://www.youtube.com/embed/ngMbVpBhpe4?playsinline=1",
    source: "https://deerfield-beach.com/1474/Livestream-Cameras"
  },
  {
    id: "pompano-underwater",
    name: "Pompano Pier Underwater",
    place: "Pompano Beach",
    type: "underwater",
    embed: "https://www.youtube.com/embed/mV8zVsX_o_0?playsinline=1",
    source: "https://www.pompanobeachfl.gov/pages/webcam/webcam"
  },
  {
    id: "wahoo-bay",
    name: "Wahoo Bay Underwater",
    place: "Pompano Beach",
    type: "underwater",
    embed: "https://camstreamer.com/embed/kbAcdZyEmGFw45vpYtpfAKIZuuTibKQixZmJ2T72",
    source: "https://www.visitpompanobeach.com/webcams/"
  },
  {
    id: "lbts-anglins-pier",
    name: "Anglin's Pier",
    place: "Lauderdale-By-The-Sea",
    type: "beach",
    kind: "external",
    embed: "",
    source: "https://www.earthcam.com/usa/florida/lauderdalebythesea/town/?cam=lbts_beach"
  },
  {
    id: "lbts-anglins-square",
    name: "Anglin's Square",
    place: "Lauderdale-By-The-Sea",
    type: "beach",
    kind: "external",
    embed: "",
    source: "https://www.earthcam.com/usa/florida/lauderdalebythesea/town/?cam=lbts_town"
  },
  {
    id: "lbts-windjammer",
    name: "Windjammer Beach Club",
    place: "Lauderdale-By-The-Sea",
    type: "beach",
    kind: "external",
    embed: "",
    source: "https://www.earthcam.com/usa/florida/lauderdalebythesea/?cam=windjammer"
  },
  {
    id: "lbts-high-noon",
    name: "High Noon Beach Resort",
    place: "Lauderdale-By-The-Sea",
    type: "beach",
    kind: "external",
    embed: "https://opencctv.org/cameras/united-states/florida/lauderdale-by-the-sea/high-noon-beach-resort-lauderdale-by-the-sea-344991",
    source: "https://www.discoverlbts.com/live-beach-webcam/"
  },
  {
    id: "miami-collins-ave",
    name: "Collins Ave",
    place: "Miami Beach",
    type: "beach",
    embed: "https://www.youtube.com/embed/g5BS95j2rmM?playsinline=1",
    source: "https://worldcams.tv/united-states/miami-beach/traffic"
  },
  {
    id: "miami-ocean-drive",
    name: "Ocean Drive",
    place: "Miami Beach",
    type: "street",
    categories: ["street", "beach"],
    embed: "https://www.youtube.com/embed/lVkJlng3nSs?playsinline=1",
    source: "https://worldcams.tv/united-states/miami-beach/traffic"
  },
  {
    id: "hollywood-broadwalk",
    name: "Hollywood Broadwalk",
    place: "Hollywood",
    type: "street",
    categories: ["street", "beach"],
    embed: "https://www.youtube.com/embed/cmkAbDUEoyA?playsinline=1",
    source: "https://hollywoodfl.org/1047/Hollywood-Beach-Webcams?nid=489"
  },
  {
    id: "hollywood-beach-ocean",
    name: "Hollywood Beach Ocean",
    place: "Hollywood",
    type: "beach",
    categories: ["beach"],
    embed: "https://www.youtube.com/embed/LTqT7IRLO0c?playsinline=1",
    source: "https://hollywoodfl.org/1047/Hollywood-Beach-Webcams?nid=489"
  },
  {
    id: "fort-lauderdale-beach-1",
    name: "Fort Lauderdale Beach North",
    place: "Fort Lauderdale",
    type: "beach",
    categories: ["beach"],
    embed: "https://www.youtube.com/embed/1j1lgppb0PY?playsinline=1",
    source: "https://worldcams.tv/united-states/fort-lauderdale/beach"
  },
  {
    id: "fort-lauderdale-beach-2",
    name: "Fort Lauderdale Beach South",
    place: "Fort Lauderdale",
    type: "beach",
    categories: ["beach"],
    embed: "https://www.youtube.com/embed/UV94XxNvBdw?playsinline=1",
    source: "https://worldcams.tv/united-states/fort-lauderdale/beach"
  },
  {
    id: "elbo-room-band",
    name: "Elbo Room Band",
    place: "Fort Lauderdale",
    type: "bar",
    categories: ["bar"],
    embed: "https://www.youtube.com/embed/YWs0HMRVCBY?playsinline=1",
    source: "https://worldcams.tv/united-states/fort-lauderdale/elbo-room-bar"
  },
  {
    id: "elbo-room-bar",
    name: "Elbo Room Bar",
    place: "Fort Lauderdale",
    type: "bar",
    categories: ["bar"],
    embed: "https://www.youtube.com/embed/bM0GplM_vPY?playsinline=1",
    source: "https://worldcams.tv/united-states/fort-lauderdale/elbo-room-bar"
  },
  {
    id: "elbo-room-patio",
    name: "Elbo Room Patio",
    place: "Fort Lauderdale",
    type: "bar",
    categories: ["bar", "street"],
    embed: "https://www.youtube.com/embed/wVNt3l657X0?playsinline=1",
    source: "https://worldcams.tv/united-states/fort-lauderdale/elbo-room-bar"
  },
  {
    id: "elbo-room-beach",
    name: "Elbo Room Beach",
    place: "Fort Lauderdale",
    type: "beach",
    categories: ["beach", "bar"],
    embed: "https://www.youtube.com/embed/UV94XxNvBdw?playsinline=1",
    source: "https://worldcams.tv/united-states/fort-lauderdale/elbo-room-bar"
  },
  {
    id: "key-west-mallory",
    name: "Mallory Square",
    place: "Key West",
    type: "keys",
    embed: "https://relay.ozolio.com/pub.api?cmd=embed&oid=EMB_CUVK000007A5",
    source: "https://keywest.webcam/cam/ocean-key-mallory"
  },
  {
    id: "key-west-sunset-pier",
    name: "Sunset Pier",
    place: "Key West",
    type: "keys",
    embed: "https://relay.ozolio.com/pub.api?cmd=embed&oid=EMB_LKOU000004E4",
    source: "https://keywest.webcam/cam/ocean-key-sunset-pier"
  },
  {
    id: "key-west-ocean-key-sunset",
    name: "Ocean Key Sunset",
    place: "Key West",
    type: "keys",
    embed: "https://relay.ozolio.com/pub.api?cmd=embed&oid=EMB_RKNO000004F8",
    source: "https://keywest.webcam/cam/ocean-key-sunset"
  },
  {
    id: "key-west-casa-waterwalk",
    name: "Casa Marina Waterwalk",
    place: "Key West",
    type: "keys",
    kind: "external",
    embed: "https://coastalcameranetwork.com/webcams/hilton/casa-marina-webcam.php",
    source: "https://keywest.webcam/cam/casa-marina-waterwalk"
  },
  {
    id: "key-west-casa-marina",
    name: "Casa Marina Beach",
    place: "Key West",
    type: "keys",
    kind: "external",
    embed: "https://coastalcameranetwork.com/webcams/hilton/casa-marina-dorada-webcam.php",
    source: "https://keywest.webcam/cam/casa-marina-beach"
  },
  {
    id: "key-west-reach",
    name: "The Reach Beach",
    place: "Key West",
    type: "keys",
    kind: "external",
    embed: "https://coastalcameranetwork.com/webcams/hilton/reach-resort-webcam.php",
    source: "https://keywest.webcam/cam/the-reach"
  },
  {
    id: "key-west-bight",
    name: "Key West Bight",
    place: "Key West",
    type: "keys",
    embed: "https://www.youtube-nocookie.com/embed/Y5ypYTZs-7o?playsinline=1",
    source: "https://keywest.webcam/cam/key-west-bight"
  },
  {
    id: "irish-kevins-stage",
    name: "Irish Kevin's Stage",
    place: "Key West",
    type: "keys",
    embed: "https://www.youtube-nocookie.com/embed/gJd5BoJ2X0A?playsinline=1",
    source: "https://keywest.webcam/cam/irish-kevins-stage"
  },
  {
    id: "irish-kevins-bar",
    name: "Irish Kevin's Bar",
    place: "Key West",
    type: "keys",
    embed: "https://www.youtube-nocookie.com/embed/lcVm-Izrpa0?playsinline=1",
    source: "https://keywest.webcam/cam/irish-kevins-bar"
  },
  {
    id: "willie-ts",
    name: "Willie T's",
    place: "Key West",
    type: "keys",
    embed: "https://www.youtube-nocookie.com/embed/M70JmLIJ8cw?playsinline=1",
    source: "https://keywest.webcam/cam/willie-ts"
  },
  {
    id: "green-parrot-stage",
    name: "Green Parrot Stage",
    place: "Key West",
    type: "keys",
    kind: "external",
    embed: "https://www.resortcams.com/cams/green-parrot-stage/webcam.php",
    source: "https://keywest.webcam/cam/green-parrot-stage"
  },
  {
    id: "ricks-durty-harrys",
    name: "Rick's & Durty Harry's",
    place: "Key West",
    type: "keys",
    embed: "https://www.youtube-nocookie.com/embed/hpMCcu51m1A?playsinline=1",
    source: "https://keywest.webcam/cam/ricks-durty-harrys"
  },
  {
    id: "hogs-breath-stage",
    name: "Hog's Breath Stage",
    place: "Key West",
    type: "keys",
    embed: "https://www.youtube-nocookie.com/embed/_eE4GBEjjs4?playsinline=1",
    source: "https://keywest.webcam/cam/hogs-breath-stage"
  },
  {
    id: "hogs-breath-little-bar",
    name: "Hog's Breath Little Bar",
    place: "Key West",
    type: "keys",
    embed: "https://www.youtube-nocookie.com/embed/S605ycm0Vlk?playsinline=1",
    source: "https://keywest.webcam/cam/hogs-breath-little-bar"
  },
  {
    id: "hogs-breath-outside",
    name: "Hog's Breath Outside",
    place: "Key West",
    type: "keys",
    embed: "https://www.youtube-nocookie.com/embed/thzfsD7VDFg?playsinline=1",
    source: "https://keywest.webcam/cam/hogs-breath-outside"
  },
  {
    id: "bagatelle",
    name: "Bagatelle",
    place: "Key West",
    type: "keys",
    embed: "https://www.youtube-nocookie.com/embed/BP9AtblEpXE?playsinline=1",
    source: "https://keywest.webcam/cam/bagatelle"
  },
  {
    id: "nine-one-five",
    name: "915 Duval",
    place: "Key West",
    type: "keys",
    embed: "https://www.youtube-nocookie.com/embed/zAXQjQZUhB0?playsinline=1",
    source: "https://keywest.webcam/cam/nine-one-five"
  },
  {
    id: "la-trattoria-duval",
    name: "La Trattoria Old Town Duval",
    place: "Key West",
    type: "keys",
    embed: "https://www.youtube-nocookie.com/embed/3bXyYuk-XK0?playsinline=1",
    source: "https://keywest.webcam/cam/la-trattoria-duval"
  },
  {
    id: "la-trattoria-oceanside",
    name: "La Trattoria Oceanside",
    place: "Key West",
    type: "keys",
    embed: "https://www.youtube-nocookie.com/embed/Vs0eliTSu-A?playsinline=1",
    source: "https://keywest.webcam/cam/la-trattoria-oceanside"
  }
];

const state = {
  selected: new Set(cams.filter(isDefaultSelected).map((cam) => cam.id)),
  category: "all",
  location: "all",
  mode: "wall",
  cols: 3,
  focusId: cams[0].id,
  soundOn: false,
  streamSound: new Set()
};

const camList = document.querySelector("#camList");
const grid = document.querySelector("#grid");
const template = document.querySelector("#camCardTemplate");
const viewTitle = document.querySelector("#viewTitle");
const viewCount = document.querySelector("#viewCount");
const addCamForm = document.querySelector("#addCamForm");
const soundToggle = document.querySelector("#soundToggle");
const typeFilters = document.querySelector("#typeFilters");
const locationFilters = document.querySelector("#locationFilters");
const exitSeamless = document.querySelector("#exitSeamless");
let seamlessExitTimer = null;
const modeClasses = ["wall", "focus", "seamless"];

function visibleInFilter(cam) {
  const categoryMatch = state.category === "all" || getCategories(cam).includes(state.category);
  const locationMatch = state.location === "all" || cam.place === state.location;
  return categoryMatch && locationMatch;
}

function isPlayable(cam) {
  return cam.kind !== "external" && cam.status !== "offline";
}

function isDefaultSelected(cam) {
  return isPlayable(cam);
}

function getStatus(cam) {
  if (cam.status) return cam.status;
  return isPlayable(cam) ? "online" : "offline";
}

function getCategories(cam) {
  if (cam.categories) return cam.categories;
  if (cam.type === "underwater") return ["underwater"];
  if (cam.type === "keys") {
    const lower = cam.name.toLowerCase();
    if (/(irish|willie|rick|hog|bagatelle|915|trattoria|parrot)/.test(lower)) return ["bar"];
    if (/(bight|mallory|pier|sunset|marina|ocean|reach|casa)/.test(lower)) return ["beach"];
    return ["street"];
  }
  return [cam.type];
}

function labelForCategory(category) {
  const labels = {
    all: "All",
    underwater: "Underwater",
    beach: "Beach/Ocean",
    street: "Street",
    bar: "Bar",
    marina: "Marina",
    nature: "Nature"
  };
  return labels[category] || category.replace(/-/g, " ");
}

function getSelectedCams() {
  if (state.mode === "focus") {
    return cams.filter((cam) => cam.id === state.focusId);
  }

  if (state.mode === "seamless") {
    return cams.filter((cam) => state.selected.has(cam.id) && isPlayable(cam));
  }

  return cams
    .filter((cam) => state.selected.has(cam.id))
    .sort((a, b) => Number(getStatus(a) !== "online") - Number(getStatus(b) !== "online"));
}

function getSeamlessGrid(count) {
  if (count <= 1) {
    return { cols: 1, rows: 1 };
  }

  const viewportAspect = window.innerWidth / Math.max(window.innerHeight, 1);
  const videoAspect = 16 / 9;
  let best = { cols: count, rows: 1, score: Infinity };

  for (let cols = 1; cols <= count; cols += 1) {
    const rows = Math.ceil(count / cols);
    const gridAspect = (cols / rows) * videoAspect;
    const emptySlots = cols * rows - count;
    const score = Math.abs(Math.log(gridAspect / viewportAspect)) + emptySlots * 0.08;

    if (score < best.score) {
      best = { cols, rows, score };
    }
  }

  return best;
}

function renderFilters() {
  const categories = [...new Set(cams.flatMap(getCategories))].sort();
  const locations = [...new Set(cams.map((cam) => cam.place))].sort();

  renderFilterButtons(typeFilters, "category", ["all", ...categories], labelForCategory);
  renderFilterButtons(locationFilters, "location", ["all", ...locations], (location) => location);
}

function renderFilterButtons(container, key, values, labeler) {
  container.innerHTML = "";
  values.forEach((value) => {
    const button = document.createElement("button");
    button.className = `filter-button${state[key] === value ? " active" : ""}`;
    button.type = "button";
    button.dataset[key] = value;
    button.textContent = value === "all" ? "All" : labeler(value);
    button.addEventListener("click", () => {
      state[key] = value;
      renderFilters();
      renderList();
      renderGrid();
    });
    container.append(button);
  });
}

function renderList() {
  camList.innerHTML = "";

  const filtered = cams.filter(visibleInFilter);
  const online = filtered.filter((cam) => getStatus(cam) === "online");
  const offline = filtered.filter((cam) => getStatus(cam) !== "online");

  renderListSection("Live", online);
  renderListSection("Offline / Opens Externally", offline);
}

function renderListSection(title, list) {
  if (!list.length) return;

  const heading = document.createElement("div");
  heading.className = "list-section-title";
  heading.textContent = `${title} (${list.length})`;
  camList.append(heading);

  list.forEach((cam) => {
    const label = document.createElement("label");
    label.className = `cam-toggle${getStatus(cam) === "online" ? "" : " offline"}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = state.selected.has(cam.id);
    checkbox.addEventListener("change", () => {
      if (checkbox.checked) {
        state.selected.add(cam.id);
      } else {
        state.selected.delete(cam.id);
      }
      renderGrid();
    });

    const text = document.createElement("div");
    const name = document.createElement("strong");
    const detail = document.createElement("span");
    name.textContent = cam.name;
    detail.textContent = `${cam.place} / ${getCategories(cam).map(labelForCategory).join(", ")}`;
    text.append(name, detail);
    if (getStatus(cam) !== "online") {
      const note = document.createElement("span");
      note.className = "status-note";
      note.textContent = "Opens outside the seamless wall";
      text.append(note);
    }

    label.append(checkbox, text);
    camList.append(label);
  });
}

function hasSound(cam) {
  return state.soundOn || state.streamSound.has(cam.id);
}

function withPlaybackDefaults(src, cam) {
  const url = new URL(src, window.location.href);
  const soundOn = hasSound(cam);
  url.searchParams.set("autoplay", "1");
  url.searchParams.set("mute", soundOn ? "0" : "1");
  url.searchParams.set("muted", soundOn ? "0" : "1");
  url.searchParams.set("playsinline", "1");
  return url.href;
}

function buildFrame(cam) {
  if (cam.kind === "external") {
    const frame = document.createElement("div");
    frame.className = "external-frame";

    const link = document.createElement("a");
    link.href = cam.source;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.textContent = "Open live stream";
    frame.append(link);
    return frame;
  }

  const iframe = document.createElement("iframe");
  iframe.title = cam.name;
  iframe.src = withPlaybackDefaults(cam.embed, cam);
  iframe.loading = "lazy";
  iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen";
  iframe.allowFullscreen = true;
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  return iframe;
}

function setModeClass(mode) {
  document.body.classList.remove(...modeClasses);
  document.body.classList.add(mode);
}

function showFrameError(frameWrap, message) {
  frameWrap.classList.remove("is-loading");
  frameWrap.classList.add("has-error");
  frameWrap.dataset.error = message;
}

function wireFrameLoading(frameWrap, frame) {
  frameWrap.classList.remove("has-error");
  delete frameWrap.dataset.error;

  if (!(frame instanceof HTMLIFrameElement)) {
    frameWrap.classList.remove("is-loading");
    return;
  }

  let settled = false;
  frameWrap.classList.add("is-loading");
  const timeout = window.setTimeout(() => {
    if (!settled) {
      showFrameError(frameWrap, "Stream is taking longer than expected");
    }
  }, 12000);

  frame.addEventListener("load", () => {
    settled = true;
    window.clearTimeout(timeout);
    frameWrap.classList.remove("is-loading", "has-error");
    delete frameWrap.dataset.error;
  }, { once: true });

  frame.addEventListener("error", () => {
    settled = true;
    window.clearTimeout(timeout);
    showFrameError(frameWrap, "Stream failed to load");
  }, { once: true });
}

function renderGrid() {
  const selected = getSelectedCams();
  grid.innerHTML = "";
  grid.style.setProperty("--cols", state.cols);
  const seamlessGrid = getSeamlessGrid(selected.length);
  grid.style.setProperty("--smooth-cols", seamlessGrid.cols);
  grid.style.setProperty("--smooth-rows", seamlessGrid.rows);

  setModeClass(state.mode);
  viewTitle.textContent = state.mode === "focus" ? "Focused camera" : "Selected cams";
  viewCount.textContent = state.mode === "seamless"
    ? `${selected.length} playable stream${selected.length === 1 ? "" : "s"}`
    : `${selected.length} live panel${selected.length === 1 ? "" : "s"}`;

  if (!selected.length) {
    grid.innerHTML = '<div class="empty-state">Choose at least one camera to build your wall.</div>';
    return;
  }

  selected.forEach((cam) => {
    const card = template.content.firstElementChild.cloneNode(true);
    const frameWrap = card.querySelector(".frame-wrap");
    const frame = buildFrame(cam);
    wireFrameLoading(frameWrap, frame);
    frameWrap.append(frame);
    card.querySelector("h3").textContent = cam.name;
    card.querySelector("p").textContent = `${cam.place} / ${getCategories(cam).map(labelForCategory).join(", ")}`;
    card.querySelector(".source-link").href = cam.source;

    const streamSoundButton = card.querySelector(".stream-sound-button");
    if (isPlayable(cam)) {
      const camSoundOn = hasSound(cam);
      streamSoundButton.textContent = camSoundOn ? "Sound On" : "Sound Off";
      streamSoundButton.title = camSoundOn ? "Turn sound off for this stream" : "Turn sound on for this stream";
      streamSoundButton.setAttribute("aria-pressed", String(camSoundOn));
      streamSoundButton.classList.toggle("active", camSoundOn);
      streamSoundButton.addEventListener("click", () => {
        if (state.streamSound.has(cam.id)) {
          state.streamSound.delete(cam.id);
        } else {
          state.streamSound.add(cam.id);
        }
        renderGrid();
      });
    } else {
      streamSoundButton.remove();
    }

    card.querySelector(".focus-button").addEventListener("click", () => {
      state.focusId = cam.id;
      state.mode = "focus";
      updateButtons(".mode-button", "mode", state.mode);
      renderGrid();
    });

    const fullscreenButton = card.querySelector(".fullscreen-button");
    if (card.requestFullscreen) {
      fullscreenButton.addEventListener("click", async () => {
        try {
          await card.requestFullscreen();
        } catch {
          showFrameError(frameWrap, "Fullscreen was blocked by the browser");
        }
      });
    } else {
      fullscreenButton.remove();
    }

    grid.append(card);
  });
}

function updateButtons(selector, key, value) {
  document.querySelectorAll(selector).forEach((button) => {
    button.classList.toggle("active", button.dataset[key] === String(value));
  });
}

function exitSeamlessMode() {
  if (state.mode !== "seamless") return;
  state.mode = "wall";
  document.body.classList.remove("show-exit");
  setModeClass(state.mode);
  updateButtons(".mode-button", "mode", state.mode);
  renderGrid();
}

document.querySelectorAll(".mode-button").forEach((button) => {
  button.addEventListener("click", () => {
    state.mode = button.dataset.mode;
    updateButtons(".mode-button", "mode", state.mode);
    renderGrid();
  });
});

window.addEventListener("resize", () => {
  if (state.mode === "seamless") {
    renderGrid();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && state.mode === "seamless") {
    exitSeamlessMode();
  }
});

document.querySelectorAll(".density-button").forEach((button) => {
  button.addEventListener("click", () => {
    state.cols = Number(button.dataset.cols);
    updateButtons(".density-button", "cols", state.cols);
    renderGrid();
  });
});

document.querySelector("#selectAll").addEventListener("click", () => {
  cams.filter((cam) => visibleInFilter(cam) && isPlayable(cam)).forEach((cam) => state.selected.add(cam.id));
  renderList();
  renderGrid();
});

exitSeamless.addEventListener("pointerdown", (event) => {
  event.preventDefault();
  exitSeamlessMode();
});

exitSeamless.addEventListener("click", exitSeamlessMode);

document.addEventListener("mousemove", () => {
  if (state.mode !== "seamless") return;
  document.body.classList.add("show-exit");
  clearTimeout(seamlessExitTimer);
  seamlessExitTimer = setTimeout(() => {
    document.body.classList.remove("show-exit");
  }, 1800);
});

soundToggle.addEventListener("click", () => {
  state.soundOn = !state.soundOn;
  if (!state.soundOn) {
    state.streamSound.clear();
  }
  soundToggle.textContent = state.soundOn ? "Sound On" : "Sound Off";
  soundToggle.title = state.soundOn ? "Turn camera sound off" : "Turn camera sound on";
  soundToggle.setAttribute("aria-pressed", String(state.soundOn));
  soundToggle.classList.toggle("active", state.soundOn);
  renderGrid();
});

addCamForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.querySelector("#customName").value.trim();
  const url = document.querySelector("#customUrl").value.trim();

  if (!name || !url) return;

  const id = `custom-${Date.now()}`;
  cams.push({
    id,
    name,
    place: "Custom",
    type: "beach",
    categories: ["beach"],
    embed: url,
    source: url
  });

  state.selected.add(id);
  addCamForm.reset();
  renderFilters();
  renderList();
  renderGrid();
});

renderFilters();
renderList();
renderGrid();
