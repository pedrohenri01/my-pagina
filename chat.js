/**
 * Chat de Ajuda híbrido: assistente automático de triagem + encaminhamento humano.
 */
window.PortalChat = (function () {
  var initialized = false;
  var messagesEl, windowEl, toggleBtn, inputEl;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function addBubble(text, sender, htmlActions) {
    var div = document.createElement("div");
    div.className = "chat-bubble " + sender;
    div.innerHTML = "<p style='margin:0'>" + escapeHtml(text) + "</p>" + (htmlActions || "");
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function buildHumanActionHtml() {
    var cfg = window.SITE_CONFIG || {};
    var waBtn = "";
    if (cfg.whatsappNumber) {
      var url = "https://wa.me/" + encodeURIComponent(cfg.whatsappNumber) + "?text=" + encodeURIComponent("Olá! Vim pelo chat do site e preciso de orientação.");
      waBtn = '<a class="btn btn-sm btn-accent" style="margin-top:8px" target="_blank" rel="noopener" href="' + url + '">Falar no WhatsApp</a> ';
    }
    return (
      '<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap">' +
      waBtn +
      '<button type="button" class="btn btn-sm btn-primary" data-chat-goto="ajuda">Enviar mensagem na Central</button>' +
      "</div>"
    );
  }

  function respondTo(rawText) {
    var text = rawText.toLowerCase();

    if (/emerg|vomit|vômit|sangue|convuls|venen|intoxic|desmai|respir|atropel|urgenc|não come/.test(text)) {
      addBubble(
        "Se o animal apresenta sintomas graves ou agudos, NÃO espere atendimento online. Procure uma clínica ou pronto-socorro veterinário presencial imediatamente.",
        "bot"
      );
      return;
    }

    if (/vacin|dose|antirrábica|polivalente|carteir/.test(text)) {
      addBubble(
        "Você pode ler sobre o papel de cada vacina na aba 'Vacinação' e anotar as doses na ficha do seu pet em 'Área do Tutor'. Lembre-se: apenas um médico-veterinário define o protocolo ideal para a idade e região do animal.",
        "bot",
        '<div style="margin-top:8px"><button type="button" class="btn btn-sm btn-outline" data-chat-goto="vacinacao">Abrir Guia de Vacinação</button></div>'
      );
      return;
    }

    if (/cadastr|ficha|idade|conta|pet|login/.test(text)) {
      addBubble(
        "Para cadastrar você e seu pet: clique em 'Área do Tutor', crie sua conta (aceitando a LGPD) e depois clique em '+ Cadastrar Novo Animal'. Informando a data de nascimento, o site calcula a idade sozinho!",
        "bot",
        '<div style="margin-top:8px"><button type="button" class="btn btn-sm btn-outline" data-chat-goto="meus-pets">Ir para Área do Tutor</button></div>'
      );
      return;
    }

    if (/trein|adestr|dica|puxa|mord|xixi|caixa/.test(text)) {
      addBubble(
        "Nossos treinos e Dicas Diárias usam apenas métodos positivos e sem punição física. Você pode filtrar por espécie (cães, gatos, aves ou roedores/exóticos) e por nível!",
        "bot",
        '<div style="margin-top:8px"><button type="button" class="btn btn-sm btn-outline" data-chat-goto="dicas-diarias">Ver Dicas Diárias</button></div>'
      );
      return;
    }

    if (/human|atend|whats|falar|pessoa|mensagem/.test(text)) {
      var hours = (window.SITE_CONFIG && window.SITE_CONFIG.serviceHours) ? window.SITE_CONFIG.serviceHours : "";
      addBubble(
        "Claro! Você pode enviar sua dúvida para atendimento humano pela Central de Ajuda" + (hours ? " (horário configurado: " + hours + ")." : "."),
        "bot",
        buildHumanActionHtml()
      );
      return;
    }

    addBubble(
      "Posso te ajudar a navegar pelo Guia de Vacinação, cadastrar seu pet com cálculo de idade, ver Treinamentos Positivos ou encaminhar sua dúvida para atendimento humano.",
      "bot",
      buildHumanActionHtml()
    );
  }

  function handleTopic(topic) {
    var labels = {
      vacinas: "Tenho dúvida sobre vacinas",
      cadastro: "Como cadastro meu pet?",
      treino: "Quero dicas de treinamento",
      emergencia: "Meu pet está passando mal (emergência)",
      humano: "Quero falar com um humano"
    };
    var msg = labels[topic] || topic;
    addBubble(msg, "user");
    setTimeout(function () { respondTo(msg); }, 180);
  }

  function openChat() {
    windowEl.classList.remove("is-hidden");
    toggleBtn.setAttribute("aria-expanded", "true");
    inputEl.focus();
  }

  function closeChat() {
    windowEl.classList.add("is-hidden");
    toggleBtn.setAttribute("aria-expanded", "false");
  }

  function init(navigateFn) {
    if (initialized) return;
    initialized = true;

    messagesEl = document.getElementById("chat-messages");
    windowEl = document.getElementById("chat-window");
    toggleBtn = document.getElementById("chat-toggle-btn");
    inputEl = document.getElementById("chat-input");

    var quickRepliesEl = document.getElementById("chat-quick-replies");
    addBubble(
      "Olá! Bem-vindo(a) ao atendimento do " + (window.SITE_CONFIG ? window.SITE_CONFIG.brandName : "Mundo Animal") + ". Como posso ajudar você e seu pet hoje?",
      "bot"
    );
    if (quickRepliesEl) {
      messagesEl.appendChild(quickRepliesEl);
    }

    toggleBtn.addEventListener("click", function () {
      if (windowEl.classList.contains("is-hidden")) openChat();
      else closeChat();
    });

    document.getElementById("chat-close-btn").addEventListener("click", closeChat);
    var footerBtn = document.getElementById("open-chat-from-footer");
    if (footerBtn) footerBtn.addEventListener("click", openChat);

    document.getElementById("chat-quick-replies").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-chat-topic]");
      if (btn) handleTopic(btn.getAttribute("data-chat-topic"));
    });

    messagesEl.addEventListener("click", function (e) {
      var navBtn = e.target.closest("[data-chat-goto]");
      if (navBtn && typeof navigateFn === "function") {
        navigateFn(navBtn.getAttribute("data-chat-goto"));
        closeChat();
      }
    });

    document.getElementById("chat-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var val = inputEl.value.trim();
      if (!val) return;
      inputEl.value = "";
      addBubble(val, "user");
      setTimeout(function () { respondTo(val); }, 200);
    });
  }

  return { init: init, open: openChat };
})();
