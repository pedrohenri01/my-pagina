/**
 * Camada de armazenamento local (localStorage) e utilitários de segurança/idade.
 */
window.PortalStorage = (function () {
  var KEYS = {
    tutors: "portalPet_tutors_v1",
    session: "portalPet_session_v1",
    pets: "portalPet_pets_v1",
    customTips: "portalPet_customTips_v1",
    messages: "portalPet_helpMessages_v1",
    cookie: "portalPet_cookieConsent_v1"
  };

  function readJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function uid(prefix) {
    return (prefix || "id") + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6);
  }

  function simpleHash(text) {
    var hash = 0;
    for (var i = 0; i < text.length; i++) {
      hash = (hash << 5) - hash + text.charCodeAt(i);
      hash |= 0;
    }
    return "h" + Math.abs(hash).toString(16);
  }

  function getTutors() {
    return readJson(KEYS.tutors, []);
  }

  function saveTutors(list) {
    writeJson(KEYS.tutors, list);
  }

  function getCurrentTutor() {
    var id = localStorage.getItem(KEYS.session);
    if (!id) return null;
    var tutors = getTutors();
    for (var i = 0; i < tutors.length; i++) {
      if (tutors[i].id === id) return tutors[i];
    }
    return null;
  }

  function setSession(tutorId) {
    if (tutorId) {
      localStorage.setItem(KEYS.session, tutorId);
    } else {
      localStorage.removeItem(KEYS.session);
    }
  }

  function registerTutor(payload) {
    var tutors = getTutors();
    var emailNorm = payload.email.trim().toLowerCase();
    for (var i = 0; i < tutors.length; i++) {
      if (tutors[i].email === emailNorm) {
        return { ok: false, error: "Já existe uma conta cadastrada com este e-mail." };
      }
    }
    var tutor = {
      id: uid("tutor"),
      name: payload.name.trim(),
      email: emailNorm,
      city: (payload.city || "").trim(),
      passwordHash: simpleHash(payload.password),
      lgpdAcceptedAt: new Date().toISOString()
    };
    tutors.push(tutor);
    saveTutors(tutors);
    setSession(tutor.id);
    return { ok: true, tutor: tutor };
  }

  function loginTutor(email, password) {
    var tutors = getTutors();
    var emailNorm = email.trim().toLowerCase();
    var passHash = simpleHash(password);
    for (var i = 0; i < tutors.length; i++) {
      if (tutors[i].email === emailNorm && tutors[i].passwordHash === passHash) {
        setSession(tutors[i].id);
        return { ok: true, tutor: tutors[i] };
      }
    }
    return { ok: false, error: "E-mail ou senha incorretos." };
  }

  function loginDemoTutor() {
    var demoEmail = "exemplo@mundoanimal.local";
    var tutors = getTutors();
    var demo = null;
    for (var i = 0; i < tutors.length; i++) {
      if (tutors[i].email === demoEmail) {
        demo = tutors[i];
        break;
      }
    }
    if (!demo) {
      demo = {
        id: "tutor-demo",
        name: "Tutor(a) de Exemplo",
        email: demoEmail,
        city: "Exemplo Fictício",
        passwordHash: simpleHash("demo123"),
        lgpdAcceptedAt: new Date().toISOString()
      };
      tutors.push(demo);
      saveTutors(tutors);

      var allPets = readJson(KEYS.pets, []);
      allPets.push({
        id: "pet-demo-1",
        tutorId: demo.id,
        name: "Pipoca (Exemplo Fictício)",
        species: "Cão",
        breed: "SRD",
        sex: "Fêmea",
        neutered: "Sim",
        birthDate: "2025-07-10",
        birthApprox: true,
        weightKg: "11.5",
        allergies: "Nenhuma alergia registrada",
        conditions: "Sensibilidade leve a barulhos altos",
        behaviorNotes: "Aprender passeio com guia frouxa (nível iniciante)",
        isFictionalExample: true,
        vaccines: [
          {
            id: "vac-demo-1",
            name: "Vacina Múltipla (registro ilustrativo)",
            dateApplied: "2025-11-15",
            nextDate: "2026-12-10",
            status: "Aplicada",
            note: "Confirmar reforço anual em consulta veterinária"
          }
        ]
      });
      writeJson(KEYS.pets, allPets);
    }
    setSession(demo.id);
    return demo;
  }

  function getPetsByTutor(tutorId) {
    var all = readJson(KEYS.pets, []);
    return all.filter(function (p) { return p.tutorId === tutorId; });
  }

  function savePet(pet) {
    var all = readJson(KEYS.pets, []);
    if (pet.id) {
      for (var i = 0; i < all.length; i++) {
        if (all[i].id === pet.id) {
          all[i] = pet;
          writeJson(KEYS.pets, all);
          return pet;
        }
      }
    }
    pet.id = uid("pet");
    pet.vaccines = pet.vaccines || [];
    all.push(pet);
    writeJson(KEYS.pets, all);
    return pet;
  }

  function deletePet(petId, tutorId) {
    var all = readJson(KEYS.pets, []);
    var filtered = all.filter(function (p) {
      return !(p.id === petId && p.tutorId === tutorId);
    });
    writeJson(KEYS.pets, filtered);
  }

  function addVaccineToPet(petId, tutorId, vaccine) {
    var all = readJson(KEYS.pets, []);
    for (var i = 0; i < all.length; i++) {
      if (all[i].id === petId && all[i].tutorId === tutorId) {
        all[i].vaccines = all[i].vaccines || [];
        vaccine.id = uid("vac");
        all[i].vaccines.push(vaccine);
        writeJson(KEYS.pets, all);
        return true;
      }
    }
    return false;
  }

  function removeVaccineFromPet(petId, tutorId, vacId) {
    var all = readJson(KEYS.pets, []);
    for (var i = 0; i < all.length; i++) {
      if (all[i].id === petId && all[i].tutorId === tutorId) {
        all[i].vaccines = (all[i].vaccines || []).filter(function (v) { return v.id !== vacId; });
        writeJson(KEYS.pets, all);
        return true;
      }
    }
    return false;
  }

  function exportTutorData(tutorId) {
    var tutor = getCurrentTutor();
    if (!tutor || tutor.id !== tutorId) return null;
    var safeTutor = {
      name: tutor.name,
      email: tutor.email,
      city: tutor.city,
      lgpdAcceptedAt: tutor.lgpdAcceptedAt
    };
    return {
      exportedAt: new Date().toISOString(),
      tutor: safeTutor,
      pets: getPetsByTutor(tutorId)
    };
  }

  function deleteTutorAccount(tutorId) {
    var tutors = getTutors().filter(function (t) { return t.id !== tutorId; });
    saveTutors(tutors);
    var pets = readJson(KEYS.pets, []).filter(function (p) { return p.tutorId !== tutorId; });
    writeJson(KEYS.pets, pets);
    setSession(null);
  }

  function getCustomTips() {
    return readJson(KEYS.customTips, []);
  }

  function saveCustomTips(list) {
    writeJson(KEYS.customTips, list);
  }

  function getHelpMessages() {
    return readJson(KEYS.messages, []);
  }

  function saveHelpMessage(msg) {
    var list = getHelpMessages();
    list.unshift({
      id: uid("msg"),
      name: msg.name,
      species: msg.species,
      message: msg.message,
      createdAt: new Date().toLocaleString("pt-BR")
    });
    writeJson(KEYS.messages, list);
    return list;
  }

  function hasCookieConsent() {
    return localStorage.getItem(KEYS.cookie) === "accepted";
  }

  function acceptCookies() {
    localStorage.setItem(KEYS.cookie, "accepted");
  }

  function calculateAge(birthDateStr) {
    if (!birthDateStr) return "Data não informada";
    var parts = birthDateStr.split("-");
    if (parts.length !== 3) return "Data inválida";
    var birth = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    var today = new Date();
    today.setHours(0, 0, 0, 0);

    if (isNaN(birth.getTime()) || birth > today) {
      return "Data futura ou inválida";
    }

    var years = today.getFullYear() - birth.getFullYear();
    var months = today.getMonth() - birth.getMonth();
    var days = today.getDate() - birth.getDate();

    if (days < 0) {
      months -= 1;
      var prevMonthDays = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
      days += prevMonthDays;
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    var segments = [];
    if (years > 0) segments.push(years + (years === 1 ? " ano" : " anos"));
    if (months > 0) segments.push(months + (months === 1 ? " mês" : " meses"));
    if (years === 0 && months === 0) segments.push(days + (days === 1 ? " dia" : " dias"));
    return segments.join(" e ");
  }

  return {
    uid: uid,
    getCurrentTutor: getCurrentTutor,
    registerTutor: registerTutor,
    loginTutor: loginTutor,
    loginDemoTutor: loginDemoTutor,
    logout: function () { setSession(null); },
    getPetsByTutor: getPetsByTutor,
    savePet: savePet,
    deletePet: deletePet,
    addVaccineToPet: addVaccineToPet,
    removeVaccineFromPet: removeVaccineFromPet,
    exportTutorData: exportTutorData,
    deleteTutorAccount: deleteTutorAccount,
    getCustomTips: getCustomTips,
    saveCustomTips: saveCustomTips,
    getHelpMessages: getHelpMessages,
    saveHelpMessage: saveHelpMessage,
    hasCookieConsent: hasCookieConsent,
    acceptCookies: acceptCookies,
    calculateAge: calculateAge
  };
})();
