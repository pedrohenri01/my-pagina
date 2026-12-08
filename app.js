/**
 * Controlador principal da aplicação: navegação, vacinação, treinamentos,
 * dicas diárias (com fluxo obrigatório de rascunho/revisão) e Área do Tutor/Pets.
 */
(function () {
  var DATA = window.SITE_DATA;
  var STORE = window.PortalStorage;
  var CFG = window.SITE_CONFIG;

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatDateBR(iso) {
    if (!iso) return "Não informada";
    var parts = iso.split("-");
    if (parts.length !== 3) return iso;
    return parts[2] + "/" + parts[1] + "/" + parts[0];
  }

  function todayISO() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }

  // ==================== NAVEGAÇÃO ====================
  function navigateTo(viewName) {
    var valid = ["inicio", "vacinacao", "treinamentos", "dicas-diarias", "meus-pets", "ajuda"];
    if (valid.indexOf(viewName) === -1) viewName = "inicio";

    document.querySelectorAll(".view").forEach(function (sec) {
      sec.classList.toggle("is-active", sec.id === "view-" + viewName);
    });

    document.querySelectorAll("[data-nav]").forEach(function (link) {
      link.classList.toggle("is-active", link.getAttribute("data-nav") === viewName);
    });

    var mainNav = document.getElementById("main-nav");
    var menuBtn = document.getElementById("mobile-menu-toggle");
    if (mainNav && mainNav.classList.contains("is-open")) {
      mainNav.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    }

    if (window.location.hash !== "#" + viewName) {
      history.replaceState(null, "", "#" + viewName);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==================== MODAIS ====================
  function openModal(title, htmlContent) {
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-body").innerHTML = htmlContent;
    document.getElementById("modal-backdrop").classList.remove("is-hidden");
  }

  function closeModal() {
    document.getElementById("modal-backdrop").classList.add("is-hidden");
    document.getElementById("modal-body").innerHTML = "";
  }

  function openLegalModal(kind) {
    if (kind === "privacy") {
      openModal(
        "Política de Privacidade e LGPD",
        '<p><strong>1. Dados coletados:</strong> apenas as informações que você digita voluntariamente para sua conta de tutor (nome, e-mail e cidade opcional) e para a ficha do seu animal (identificação, data de nascimento, observações e vacinas).</p>' +
        '<p><strong>2. Finalidade:</strong> permitir o gerenciamento organizado das fichas dos pets e exibição automática da idade. Os dados <strong>não</strong> são vendidos nem compartilhados com terceiros.</p>' +
        '<p><strong>3. Armazenamento atual:</strong> nesta versão autônoma, os dados ficam salvos apenas no navegador do seu próprio aparelho (<code>localStorage</code>). Se você publicar em servidor/WordPress no futuro, utilize certificado HTTPS e política atualizada com o controlador dos dados.</p>' +
        '<p><strong>4. Seus direitos (LGPD):</strong> dentro da Área do Tutor você pode exportar todos os seus dados ou excluir sua conta e todas as fichas a qualquer momento.</p>'
      );
      return;
    }
    openModal(
      "Aviso Veterinário e Termos de Uso",
      '<p><strong>Caráter educativo:</strong> as informações sobre vacinas, cuidados e treinamentos têm finalidade exclusivamente educativa e de organização pessoal.</p>' +
      '<p><strong>Não substitui consulta:</strong> nenhum conteúdo ou mensagem automática substitui exame clínico presencial com médico-veterinário (CRMV ativo). Em caso de sintomas ou emergências, procure atendimento presencial imediato.</p>' +
      '<p><strong>Revisão profissional e ética:</strong> protocolos vacinais devem ser definidos caso a caso por médico-veterinário. Todo conteúdo de adestramento segue princípios sem violência ou punição física e deve passar por revisão humana qualificada antes da publicação.</p>'
    );
  }

  // ==================== VACINAÇÃO ====================
  function renderVaccines(speciesKey) {
    var info = DATA.vaccinesBySpecies[speciesKey] || DATA.vaccinesBySpecies.cao;
    var itemsHtml = info.items.map(function (it) {
      return (
        '<div class="vaccine-item">' +
        "<h3>" + esc(it.name) + "</h3>" +
        "<p><strong>Para que serve:</strong> " + esc(it.role) + "</p>" +
        '<p class="muted-text"><strong>Observação:</strong> ' + esc(it.note) + "</p>" +
        "</div>"
      );
    }).join("");

    var careHtml = info.careTips.map(function (tip) {
      return "<li>" + esc(tip) + "</li>";
    }).join("");

    document.getElementById("vaccine-content").innerHTML =
      '<div class="card-panel">' +
      "<h2>" + esc(info.title) + "</h2>" +
      "<p>" + esc(info.intro) + "</p>" +
      itemsHtml +
      "</div>" +
      '<div class="card-panel">' +
      "<h3>Cuidados Antes e Depois</h3>" +
      '<ul class="clean-list">' + careHtml + "</ul>" +
      '<div class="alert-box alert-info" style="margin-top:16px">' +
      "<strong>Dica prática:</strong> já consultou o veterinário? Registre as datas e observações na carteira digital dentro da <em>Área do Tutor</em>." +
      "</div>" +
      '<button type="button" class="btn btn-primary btn-block" id="vac-goto-pets-btn">Ir para Carteira do Pet</button>' +
      "</div>";

    document.getElementById("vac-goto-pets-btn").addEventListener("click", function () {
      navigateTo("meus-pets");
    });
  }

  // ==================== TREINAMENTOS ====================
  function renderTrainings() {
    var species = document.getElementById("train-species-filter").value;
    var level = document.getElementById("train-level-filter").value;
    var query = document.getElementById("train-search").value.trim().toLowerCase();

    var filtered = DATA.trainings.filter(function (tr) {
      if (species !== "todas" && tr.species !== species) return false;
      if (level !== "todos" && tr.level !== level) return false;
      if (query) {
        var hay = (tr.title + " " + tr.summary + " " + tr.species).toLowerCase();
        if (hay.indexOf(query) === -1) return false;
      }
      return true;
    });

    var grid = document.getElementById("training-grid");
    if (!filtered.length) {
      grid.innerHTML = '<div class="card-panel"><p>Nenhum treinamento encontrado para esses filtros. Tente ampliar sua busca.</p></div>';
      return;
    }

    grid.innerHTML = filtered.map(function (tr) {
      return (
        '<article class="content-card">' +
        '<div class="content-card__top">' +
        '<span class="chip">' + esc(tr.species) + "</span>" +
        '<span class="chip chip-soft">' + esc(tr.level) + "</span>" +
        "</div>" +
        "<h3>" + esc(tr.title) + "</h3>" +
        "<p>" + esc(tr.summary) + "</p>" +
        '<small class="muted-text">Duração sugerida: ' + esc(tr.duration) + "</small>" +
        '<button type="button" class="btn btn-outline btn-sm" data-open-train="' + esc(tr.id) + '">Ver passo a passo positivo</button>' +
        "</article>"
      );
    }).join("");
  }

  function openTrainingDetail(id) {
    var found = DATA.trainings.find(function (t) { return t.id === id; });
    if (!found) return;
    var stepsHtml = found.steps.map(function (s) {
      return "<li>" + esc(s) + "</li>";
    }).join("");

    openModal(
      found.title,
      '<div style="display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap">' +
      '<span class="chip">' + esc(found.species) + "</span>" +
      '<span class="chip chip-soft">' + esc(found.level) + "</span>" +
      '<span class="chip chip-soft">' + esc(found.duration) + "</span>" +
      "</div>" +
      "<p>" + esc(found.summary) + "</p>" +
      "<h3>Passo a passo</h3>" +
      '<ol class="clean-list">' + stepsHtml + "</ol>" +
      '<div class="alert-box alert-warning" style="margin-top:16px"><strong>O que evitar (sem punição):</strong> ' + esc(found.avoid) + "</div>"
    );
  }

  // ==================== DICAS DIÁRIAS & REVISÃO HUMANA ====================
  function getPublishedTips() {
    var customPublished = STORE.getCustomTips().filter(function (t) {
      return t.status === "published";
    });
    return customPublished.concat(DATA.dailyTipsSeed);
  }

  function getTodayTip() {
    var published = getPublishedTips();
    var today = todayISO();
    // Se existir dica aprovada agendada exatamente para hoje, prioriza ela
    var scheduledToday = published.find(function (t) { return t.scheduledDate === today; });
    if (scheduledToday) return scheduledToday;

    // Caso contrário, gira automaticamente pela data do calendário
    var d = new Date();
    var dayNumber = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
    var idx = Math.abs(dayNumber) % published.length;
    return published[idx];
  }

  function renderDailyTips() {
    var todayTip = getTodayTip();
    var dateText = new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });

    // Atualiza card da Home também
    document.getElementById("home-tip-date").textContent = dateText;
    document.getElementById("home-tip-title").textContent = todayTip.title;
    document.getElementById("home-tip-summary").textContent = todayTip.content;
    document.getElementById("home-tip-species").textContent = todayTip.species;
    document.getElementById("home-tip-level").textContent = todayTip.level;

    // Destaque na aba de Dicas Diárias
    document.getElementById("daily-featured-box").innerHTML =
      '<div class="content-card__top">' +
      '<span class="badge" style="background:#FFF;color:#148494">Dica de Hoje • ' + esc(dateText) + "</span>" +
      '<div style="display:flex;gap:8px">' +
      '<span class="chip" style="background:rgba(255,255,255,0.92);color:#148494">' + esc(todayTip.species) + "</span>" +
      '<span class="chip" style="background:rgba(255,255,255,0.92);color:#148494">' + esc(todayTip.level) + "</span>" +
      "</div>" +
      "</div>" +
      '<h2 style="margin-top:12px">' + esc(todayTip.title) + "</h2>" +
      '<div class="daily-featured__steps"><p style="margin:0">' + esc(todayTip.content) + "</p></div>" +
      '<p style="margin:12px 0 0;font-size:0.86rem;opacity:0.9">Método 100% positivo, sem violência ou punição física.</p>';

    // Arquivo filtrado
    var sp = document.getElementById("tips-species-filter").value;
    var lv = document.getElementById("tips-level-filter").value;
    var list = getPublishedTips().filter(function (t) {
      if (sp !== "todas" && t.species !== sp) return false;
      if (lv !== "todos" && t.level !== lv) return false;
      return true;
    });

    var archiveEl = document.getElementById("tips-archive-grid");
    if (!list.length) {
      archiveEl.innerHTML = '<div class="card-panel"><p>Nenhuma dica publicada para este filtro ainda.</p></div>';
    } else {
      archiveEl.innerHTML = list.map(function (t) {
        return (
          '<article class="content-card">' +
          '<div class="content-card__top">' +
          '<span class="chip">' + esc(t.species) + "</span>" +
          '<span class="chip chip-soft">' + esc(t.level) + "</span>" +
          "</div>" +
          "<h3>" + esc(t.title) + "</h3>" +
          "<p>" + esc(t.content) + "</p>" +
          '<small class="muted-text">' + (t.scheduledDate ? "Agendada para " + formatDateBR(t.scheduledDate) : "Biblioteca aprovada") + "</small>" +
          "</article>"
        );
      }).join("");
    }

    renderDraftsQueue();
  }

  function renderDraftsQueue() {
    var drafts = STORE.getCustomTips().filter(function (t) { return t.status === "draft"; });
    var el = document.getElementById("drafts-list");
    if (!drafts.length) {
      el.innerHTML = '<p class="muted-text">Nenhum rascunho pendente de revisão humana no momento.</p>';
      return;
    }

    el.innerHTML = drafts.map(function (d) {
      return (
        '<div class="draft-item">' +
        '<div class="content-card__top" style="margin-bottom:6px">' +
        '<span class="badge badge-draft">Aguardando Revisão Humana</span>' +
        '<span class="chip">' + esc(d.species) + " • " + esc(d.level) + "</span>" +
        "</div>" +
        "<strong>" + esc(d.title) + "</strong>" +
        '<p style="margin:6px 0;font-size:0.9rem">' + esc(d.content) + "</p>" +
        (d.scheduledDate ? '<small class="muted-text">Data desejada: ' + formatDateBR(d.scheduledDate) + "</small><br/>" : "") +
        '<div class="btn-row" style="margin-top:8px">' +
        '<button type="button" class="btn btn-sm btn-primary" data-approve-tip="' + esc(d.id) + '">Aprovar e Publicar</button>' +
        '<button type="button" class="btn btn-sm btn-danger-outline" data-delete-tip="' + esc(d.id) + '">Descartar</button>' +
        "</div>" +
        "</div>"
      );
    }).join("");
  }

  // ==================== ÁREA DO TUTOR & MEUS PETS ====================
  function renderTutorArea() {
    var tutor = STORE.getCurrentTutor();
    var authBox = document.getElementById("tutor-auth-container");
    var dashBox = document.getElementById("tutor-dashboard");
    var navBtn = document.getElementById("nav-tutor-btn");

    if (!tutor) {
      authBox.classList.remove("is-hidden");
      dashBox.classList.add("is-hidden");
      navBtn.textContent = "Área do Tutor";
      return;
    }

    authBox.classList.add("is-hidden");
    dashBox.classList.remove("is-hidden");
    navBtn.textContent = "Olá, " + tutor.name.split(" ")[0];

    document.getElementById("tutor-welcome").textContent = "Olá, " + tutor.name + "!";
    document.getElementById("tutor-meta").textContent =
      tutor.email + (tutor.city ? " • " + tutor.city : "");

    var pets = STORE.getPetsByTutor(tutor.id);
    renderVaccineReminders(pets);
    renderPetsList(pets);
  }

  function renderVaccineReminders(pets) {
    var banner = document.getElementById("vaccine-alerts-banner");
    var alerts = [];
    var now = new Date();
    now.setHours(0, 0, 0, 0);

    pets.forEach(function (pet) {
      (pet.vaccines || []).forEach(function (v) {
        if (!v.nextDate) return;
        var p = v.nextDate.split("-");
        var dt = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
        var diffDays = Math.ceil((dt - now) / 86400000);
        if (diffDays >= -7 && diffDays <= 30) {
          alerts.push(pet.name + ": " + v.name + " (prevista para " + formatDateBR(v.nextDate) + ")");
        }
      });
    });

    if (!alerts.length) {
      banner.classList.add("is-hidden");
      return;
    }

    banner.classList.remove("is-hidden");
    banner.innerHTML =
      "<strong>Lembretes anotados por você (confirme sempre com seu veterinário):</strong><ul class='clean-list' style='margin-top:6px'>" +
      alerts.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") +
      "</ul>";
  }

  function renderPetsList(pets) {
    var container = document.getElementById("pets-list-container");
    if (!pets.length) {
      container.innerHTML =
        '<div class="card-panel" style="grid-column:1/-1;text-align:center;padding:34px">' +
        "<h3>Nenhum animal cadastrado ainda</h3>" +
        '<p class="muted-text">Clique em "+ Cadastrar Novo Animal" para criar a ficha completa com cálculo automático de idade e carteira de vacinas.</p>' +
        "</div>";
      return;
    }

    container.innerHTML = pets.map(function (pet) {
      var ageText = STORE.calculateAge(pet.birthDate);
      var vaccinesHtml = (pet.vaccines && pet.vaccines.length)
        ? pet.vaccines.map(function (v) {
            return (
              '<div class="vaccine-row">' +
              "<div>" +
              "<strong>" + esc(v.name) + "</strong> " +
              '<span class="badge ' + (v.status === "Aplicada" ? "badge-ok" : "badge-draft") + '">' + esc(v.status) + "</span><br/>" +
              '<small class="muted-text">Data: ' + formatDateBR(v.dateApplied) +
              (v.nextDate ? " | Próx. anotada: " + formatDateBR(v.nextDate) : "") +
              (v.note ? " • " + esc(v.note) : "") +
              "</small>" +
              "</div>" +
              '<button type="button" class="btn btn-sm btn-danger-outline" data-del-vac="' + esc(v.id) + '" data-pet-id="' + esc(pet.id) + '" title="Remover registro">✕</button>' +
              "</div>"
            );
          }).join("")
        : '<p class="muted-text" style="margin:6px 0 0">Nenhuma vacina registrada ainda.</p>';

      return (
        '<article class="pet-card">' +
        '<div class="pet-card__head">' +
        "<div>" +
        (pet.isFictionalExample ? '<span class="badge badge-draft" style="margin-bottom:6px">Dados Fictícios de Exemplo</span><br/>' : "") +
        '<h3 style="margin-bottom:4px">' + esc(pet.name) + "</h3>" +
        '<span class="chip">' + esc(pet.species) + "</span> " +
        '<span class="chip chip-soft">' + esc(pet.breed || "SRD") + "</span>" +
        "</div>" +
        '<div class="btn-row">' +
        '<button type="button" class="btn btn-sm btn-outline" data-edit-pet="' + esc(pet.id) + '">Editar</button>' +
        '<button type="button" class="btn btn-sm btn-danger-outline" data-del-pet="' + esc(pet.id) + '">Excluir</button>' +
        "</div>" +
        "</div>" +
        '<div class="pet-age-box">' +
        "Idade calculada: <strong>" + esc(ageText) + "</strong>" +
        '<div style="font-size:0.82rem;font-weight:400">Nascimento: ' + formatDateBR(pet.birthDate) + (pet.birthApprox ? " (aproximada)" : "") + "</div>" +
        "</div>" +
        '<div style="font-size:0.92rem">' +
        "<strong>Sexo:</strong> " + esc(pet.sex) + " | <strong>Castrado:</strong> " + esc(pet.neutered) +
        (pet.weightKg ? " | <strong>Peso:</strong> " + esc(pet.weightKg) + " kg" : "") + "<br/>" +
        (pet.allergies ? "<strong>Alergias:</strong> " + esc(pet.allergies) + "<br/>" : "") +
        (pet.conditions ? "<strong>Condições / Saúde:</strong> " + esc(pet.conditions) + "<br/>" : "") +
        (pet.behaviorNotes ? "<strong>Comportamento / Treino:</strong> " + esc(pet.behaviorNotes) : "") +
        "</div>" +
        '<div class="pet-vaccines-box">' +
        '<div class="content-card__top">' +
        "<strong>Carteira de Vacinas</strong>" +
        '<button type="button" class="btn btn-sm btn-primary" data-add-vac="' + esc(pet.id) + '">+ Registrar Vacina</button>' +
        "</div>" +
        vaccinesHtml +
        "</div>" +
        "</article>"
      );
    }).join("");
  }

  function openPetFormModal(existingPet) {
    var pet = existingPet || {
      name: "", species: "Cão", breed: "", sex: "Fêmea", neutered: "Não sei",
      birthDate: "", birthApprox: false, weightKg: "", allergies: "", conditions: "", behaviorNotes: ""
    };

    var speciesOptions = ["Cão", "Gato", "Ave", "Roedor / Exótico"].map(function (sp) {
      return '<option value="' + sp + '"' + (pet.species === sp ? " selected" : "") + ">" + sp + "</option>";
    }).join("");

    var sexOptions = ["Fêmea", "Macho", "Não identificado"].map(function (sx) {
      return '<option value="' + sx + '"' + (pet.sex === sx ? " selected" : "") + ">" + sx + "</option>";
    }).join("");

    var neuterOptions = ["Sim", "Não", "Não sei"].map(function (n) {
      return '<option value="' + n + '"' + (pet.neutered === n ? " selected" : "") + ">" + n + "</option>";
    }).join("");

    openModal(
      existingPet ? "Editar Ficha do Animal" : "Cadastrar Novo Animal",
      '<form id="pet-modal-form">' +
      '<input type="hidden" id="pm-id" value="' + esc(pet.id || "") + '" />' +
      '<div class="form-grid-2">' +
      '<div class="form-row"><label for="pm-name">Nome do animal *</label><input id="pm-name" class="form-control" required value="' + esc(pet.name) + '" /></div>' +
      '<div class="form-row"><label for="pm-species">Espécie *</label><select id="pm-species" class="form-control">' + speciesOptions + "</select></div>" +
      "</div>" +
      '<div class="form-grid-2">' +
      '<div class="form-row"><label for="pm-breed">Raça (ou SRD)</label><input id="pm-breed" class="form-control" placeholder="Ex.: SRD" value="' + esc(pet.breed) + '" /></div>' +
      '<div class="form-row"><label for="pm-weight">Peso atual (kg)</label><input id="pm-weight" type="number" step="0.1" min="0" class="form-control" placeholder="Ex.: 8.5" value="' + esc(pet.weightKg) + '" /></div>' +
      "</div>" +
      '<div class="form-grid-2">' +
      '<div class="form-row"><label for="pm-sex">Sexo</label><select id="pm-sex" class="form-control">' + sexOptions + "</select></div>" +
      '<div class="form-row"><label for="pm-neutered">Castrado?</label><select id="pm-neutered" class="form-control">' + neuterOptions + "</select></div>" +
      "</div>" +
      '<div class="form-row"><label for="pm-birth">Data de nascimento (o site calcula a idade automaticamente) *</label>' +
      '<input id="pm-birth" type="date" class="form-control" required max="' + todayISO() + '" value="' + esc(pet.birthDate) + '" /></div>' +
      '<div class="form-check"><input id="pm-approx" type="checkbox"' + (pet.birthApprox ? " checked" : "") + ' /><label for="pm-approx">Data aproximada (animal adotado ou sem registro exato)</label></div>' +
      '<div class="form-row"><label for="pm-allergies">Alergias ou restrições</label><input id="pm-allergies" class="form-control" placeholder="Ex.: Nenhuma / Alergia a frango" value="' + esc(pet.allergies) + '" /></div>' +
      '<div class="form-row"><label for="pm-conditions">Condições de saúde ou medicamentos</label><input id="pm-conditions" class="form-control" value="' + esc(pet.conditions) + '" /></div>' +
      '<div class="form-row"><label for="pm-behavior">Observações de comportamento / objetivo nos treinos</label><textarea id="pm-behavior" rows="2" class="form-control">' + esc(pet.behaviorNotes) + "</textarea></div>" +
      '<button type="submit" class="btn btn-primary btn-block">Salvar Ficha do Animal</button>' +
      "</form>"
    );

    document.getElementById("pet-modal-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var tutor = STORE.getCurrentTutor();
      if (!tutor) return;
      var payload = {
        id: document.getElementById("pm-id").value || null,
        tutorId: tutor.id,
        name: document.getElementById("pm-name").value.trim(),
        species: document.getElementById("pm-species").value,
        breed: document.getElementById("pm-breed").value.trim(),
        weightKg: document.getElementById("pm-weight").value.trim(),
        sex: document.getElementById("pm-sex").value,
        neutered: document.getElementById("pm-neutered").value,
        birthDate: document.getElementById("pm-birth").value,
        birthApprox: document.getElementById("pm-approx").checked,
        allergies: document.getElementById("pm-allergies").value.trim(),
        conditions: document.getElementById("pm-conditions").value.trim(),
        behaviorNotes: document.getElementById("pm-behavior").value.trim(),
        vaccines: existingPet ? (existingPet.vaccines || []) : [],
        isFictionalExample: false
      };
      STORE.savePet(payload);
      closeModal();
      renderTutorArea();
    });
  }

  function openVaccineModal(petId) {
    openModal(
      "Registrar Vacina na Carteira do Pet",
      '<div class="alert-box alert-info" style="font-size:0.88rem">Anote as datas conforme a carteirinha ou orientação do médico-veterinário. O site não define protocolos médicos.</div>' +
      '<form id="vac-modal-form">' +
      '<div class="form-row"><label for="vm-name">Nome da vacina *</label><input id="vm-name" class="form-control" required placeholder="Ex.: Antirrábica, Múltipla V10, Quádrupla Felina..." /></div>' +
      '<div class="form-grid-2">' +
      '<div class="form-row"><label for="vm-status">Status *</label><select id="vm-status" class="form-control"><option value="Aplicada">Aplicada</option><option value="Prevista">Prevista (agendada)</option></select></div>' +
      '<div class="form-row"><label for="vm-date">Data da aplicação / previsão *</label><input id="vm-date" type="date" class="form-control" required value="' + todayISO() + '" /></div>' +
      "</div>" +
      '<div class="form-row"><label for="vm-next">Próxima dose orientada pelo veterinário (opcional)</label><input id="vm-next" type="date" class="form-control" /></div>' +
      '<div class="form-row"><label for="vm-note">Lote / Clínica / Observação (opcional)</label><input id="vm-note" class="form-control" placeholder="Ex.: Clínica X, lote 123" /></div>' +
      '<button type="submit" class="btn btn-primary btn-block">Salvar na Carteira</button>' +
      "</form>"
    );

    document.getElementById("vac-modal-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var tutor = STORE.getCurrentTutor();
      if (!tutor) return;
      STORE.addVaccineToPet(petId, tutor.id, {
        name: document.getElementById("vm-name").value.trim(),
        status: document.getElementById("vm-status").value,
        dateApplied: document.getElementById("vm-date").value,
        nextDate: document.getElementById("vm-next").value,
        note: document.getElementById("vm-note").value.trim()
      });
      closeModal();
      renderTutorArea();
    });
  }

  // ==================== AJUDA & FAQ ====================
  function renderHelpSection() {
    document.getElementById("faq-list").innerHTML = DATA.faqs.map(function (f, idx) {
      return (
        '<div class="faq-item">' +
        '<button type="button" class="faq-question" data-faq-toggle="' + idx + '">' +
        "<span>" + esc(f.q) + "</span><span>+</span>" +
        "</button>" +
        '<div class="faq-answer is-hidden" id="faq-ans-' + idx + '">' + esc(f.a) + "</div>" +
        "</div>"
      );
    }).join("");

    renderSavedMessages();
  }

  function renderSavedMessages() {
    var msgs = STORE.getHelpMessages();
    var box = document.getElementById("saved-messages-box");
    var list = document.getElementById("saved-messages-list");
    if (!msgs.length) {
      box.classList.add("is-hidden");
      return;
    }
    box.classList.remove("is-hidden");
    list.innerHTML = msgs.slice(0, 5).map(function (m) {
      return (
        '<div class="saved-msg-item">' +
        "<strong>" + esc(m.name) + "</strong> (" + esc(m.species) + ") — <small>" + esc(m.createdAt) + "</small><br/>" +
        esc(m.message) +
        "</div>"
      );
    }).join("");
  }

  // ==================== INICIALIZAÇÃO ====================
  function init() {
    // Aplica marca configurável
    if (CFG && CFG.brandName) {
      document.getElementById("brand-name-header").textContent = CFG.brandName;
      document.getElementById("brand-name-footer").textContent = CFG.brandName;
      document.title = CFG.brandName + " — Saúde Animal, Vacinação e Treinamento Positivo";
    }

    // Navegação global
    document.body.addEventListener("click", function (e) {
      var navTarget = e.target.closest("[data-nav]");
      if (navTarget) {
        e.preventDefault();
        navigateTo(navTarget.getAttribute("data-nav"));
        return;
      }

      var modalTrigger = e.target.closest("[data-open-modal]");
      if (modalTrigger) {
        openLegalModal(modalTrigger.getAttribute("data-open-modal"));
        return;
      }

      var trainBtn = e.target.closest("[data-open-train]");
      if (trainBtn) {
        openTrainingDetail(trainBtn.getAttribute("data-open-train"));
        return;
      }

      var faqBtn = e.target.closest("[data-faq-toggle]");
      if (faqBtn) {
        var ans = document.getElementById("faq-ans-" + faqBtn.getAttribute("data-faq-toggle"));
        if (ans) ans.classList.toggle("is-hidden");
        return;
      }
    });

    // Menu mobile
    document.getElementById("mobile-menu-toggle").addEventListener("click", function () {
      var nav = document.getElementById("main-nav");
      var isOpen = nav.classList.toggle("is-open");
      this.setAttribute("aria-expanded", String(isOpen));
    });

    // Modal fechar
    document.getElementById("modal-close-btn").addEventListener("click", closeModal);
    document.getElementById("modal-backdrop").addEventListener("click", function (e) {
      if (e.target === this) closeModal();
    });

    // Vacinação tabs
    document.getElementById("vaccine-species-tabs").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-vac-species]");
      if (!btn) return;
      document.querySelectorAll("[data-vac-species]").forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      renderVaccines(btn.getAttribute("data-vac-species"));
    });

    // Treinamentos filtros
    ["train-species-filter", "train-level-filter", "train-search"].forEach(function (id) {
      document.getElementById(id).addEventListener("input", renderTrainings);
    });

    // Dicas diárias filtros + Painel do criador
    ["tips-species-filter", "tips-level-filter"].forEach(function (id) {
      document.getElementById(id).addEventListener("change", renderDailyTips);
    });

    document.getElementById("toggle-creator-panel-btn").addEventListener("click", function () {
      document.getElementById("creator-panel").classList.toggle("is-hidden");
    });

    document.getElementById("creator-tip-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var list = STORE.getCustomTips();
      list.unshift({
        id: STORE.uid("tip"),
        title: document.getElementById("draft-title").value.trim(),
        species: document.getElementById("draft-species").value,
        level: document.getElementById("draft-level").value,
        scheduledDate: document.getElementById("draft-date").value || "",
        content: document.getElementById("draft-content").value.trim(),
        status: "draft"
      });
      STORE.saveCustomTips(list);
      this.reset();
      renderDraftsQueue();
    });

    document.getElementById("generate-draft-btn").addEventListener("click", function () {
      var pool = DATA.autoDraftIdeas;
      var pick = pool[Math.floor(Math.random() * pool.length)];
      var list = STORE.getCustomTips();
      list.unshift({
        id: STORE.uid("tip"),
        title: pick.title,
        species: pick.species,
        level: pick.level,
        scheduledDate: todayISO(),
        content: pick.content,
        status: "draft"
      });
      STORE.saveCustomTips(list);
      renderDraftsQueue();
    });

    document.getElementById("drafts-list").addEventListener("click", function (e) {
      var appBtn = e.target.closest("[data-approve-tip]");
      var delBtn = e.target.closest("[data-delete-tip]");
      if (appBtn) {
        var id = appBtn.getAttribute("data-approve-tip");
        var list = STORE.getCustomTips();
        list.forEach(function (t) { if (t.id === id) t.status = "published"; });
        STORE.saveCustomTips(list);
        renderDailyTips();
      } else if (delBtn) {
        var did = delBtn.getAttribute("data-delete-tip");
        var updated = STORE.getCustomTips().filter(function (t) { return t.id !== did; });
        STORE.saveCustomTips(updated);
        renderDraftsQueue();
      }
    });

    // Auth Tabs
    document.querySelectorAll("[data-auth-tab]").forEach(function (tab) {
      tab.addEventListener("click", function () {
        var mode = tab.getAttribute("data-auth-tab");
        document.querySelectorAll("[data-auth-tab]").forEach(function (t) { t.classList.remove("is-active"); });
        tab.classList.add("is-active");
        document.getElementById("tutor-login-form").classList.toggle("is-hidden", mode !== "login");
        document.getElementById("tutor-register-form").classList.toggle("is-hidden", mode !== "register");
      });
    });

    document.getElementById("tutor-register-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var res = STORE.registerTutor({
        name: document.getElementById("reg-name").value,
        email: document.getElementById("reg-email").value,
        city: document.getElementById("reg-city").value,
        password: document.getElementById("reg-password").value
      });
      if (!res.ok) {
        alert(res.error);
        return;
      }
      this.reset();
      renderTutorArea();
    });

    document.getElementById("tutor-login-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var res = STORE.loginTutor(
        document.getElementById("login-email").value,
        document.getElementById("login-password").value
      );
      if (!res.ok) {
        alert(res.error);
        return;
      }
      this.reset();
      renderTutorArea();
    });

    document.getElementById("load-demo-account-btn").addEventListener("click", function () {
      STORE.loginDemoTutor();
      renderTutorArea();
    });

    document.getElementById("logout-btn").addEventListener("click", function () {
      STORE.logout();
      renderTutorArea();
    });

    document.getElementById("open-pet-modal-btn").addEventListener("click", function () {
      openPetFormModal(null);
    });

    document.getElementById("export-data-btn").addEventListener("click", function () {
      var tutor = STORE.getCurrentTutor();
      if (!tutor) return;
      var data = STORE.exportTutorData(tutor.id);
      var blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "meus-dados-mundo-animal.json";
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById("delete-account-btn").addEventListener("click", function () {
      var tutor = STORE.getCurrentTutor();
      if (!tutor) return;
      if (confirm("Tem certeza? Isso apagará sua conta e todas as fichas dos seus animais neste navegador (direito à exclusão LGPD).")) {
        STORE.deleteTutorAccount(tutor.id);
        renderTutorArea();
      }
    });

    // Ações nos cards de pets
    document.getElementById("pets-list-container").addEventListener("click", function (e) {
      var tutor = STORE.getCurrentTutor();
      if (!tutor) return;

      var editBtn = e.target.closest("[data-edit-pet]");
      if (editBtn) {
        var pid = editBtn.getAttribute("data-edit-pet");
        var found = STORE.getPetsByTutor(tutor.id).find(function (p) { return p.id === pid; });
        if (found) openPetFormModal(found);
        return;
      }

      var delBtn = e.target.closest("[data-del-pet]");
      if (delBtn) {
        if (confirm("Deseja remover a ficha deste animal?")) {
          STORE.deletePet(delBtn.getAttribute("data-del-pet"), tutor.id);
          renderTutorArea();
        }
        return;
      }

      var addVacBtn = e.target.closest("[data-add-vac]");
      if (addVacBtn) {
        openVaccineModal(addVacBtn.getAttribute("data-add-vac"));
        return;
      }

      var delVacBtn = e.target.closest("[data-del-vac]");
      if (delVacBtn) {
        STORE.removeVaccineFromPet(
          delVacBtn.getAttribute("data-pet-id"),
          tutor.id,
          delVacBtn.getAttribute("data-del-vac")
        );
        renderTutorArea();
      }
    });

    // Formulário da Central de Ajuda
    document.getElementById("contact-help-form").addEventListener("submit", function (e) {
      e.preventDefault();
      STORE.saveHelpMessage({
        name: document.getElementById("help-name").value.trim(),
        species: document.getElementById("help-pet-species").value,
        message: document.getElementById("help-message").value.trim()
      });
      this.reset();
      renderSavedMessages();
      alert("Mensagem registrada! Em uma publicação online, ela pode ser enviada para seu e-mail ou painel.");
    });

    document.getElementById("help-whatsapp-btn").addEventListener("click", function () {
      var name = document.getElementById("help-name").value.trim() || "Tutor";
      var sp = document.getElementById("help-pet-species").value;
      var msg = document.getElementById("help-message").value.trim() || "Olá, gostaria de tirar uma dúvida.";
      if (!CFG.whatsappNumber) {
        alert("Para ativar o WhatsApp real, adicione seu número em assets/js/config.js (campo whatsappNumber).");
        return;
      }
      var text = "Olá! Sou " + name + " (Espécie: " + sp + "). Dúvida: " + msg;
      window.open("https://wa.me/" + encodeURIComponent(CFG.whatsappNumber) + "?text=" + encodeURIComponent(text), "_blank", "noopener");
    });

    // Cookies / LGPD banner
    if (!STORE.hasCookieConsent()) {
      document.getElementById("cookie-banner").classList.remove("is-hidden");
    }
    document.getElementById("accept-cookies-btn").addEventListener("click", function () {
      STORE.acceptCookies();
      document.getElementById("cookie-banner").classList.add("is-hidden");
    });

    // Renderizações iniciais
    renderVaccines("cao");
    renderTrainings();
    renderDailyTips();
    renderTutorArea();
    renderHelpSection();
    window.PortalChat.init(navigateTo);

    // Respeita hash na URL ao carregar
    var initialHash = (window.location.hash || "#inicio").replace("#", "");
    navigateTo(initialHash);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
