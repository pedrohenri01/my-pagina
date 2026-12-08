/**
 * Conteúdo educativo de Vacinação, Treinamentos Positivos, Dicas Diárias e FAQ.
 * IMPORTANTE: Todo conteúdo de saúde e comportamento deve ser revisado por
 * médico-veterinário (CRMV) e/ou adestrador qualificado antes de publicação definitiva.
 */
window.SITE_DATA = {
  vaccinesBySpecies: {
    cao: {
      title: "Cães — Guia Educativo de Vacinação",
      intro: "A vacinação ajuda o sistema imunológico do cão a se defender de doenças graves e contagiosas. O protocolo exato (quais vacinas, idades e reforços) deve ser definido presencialmente pelo médico-veterinário conforme região e rotina do animal.",
      items: [
        {
          name: "Vacinas múltiplas (ex.: polivalentes)",
          role: "Auxiliam na proteção contra importantes infecções virais e bacterianas comuns em cães.",
          note: "O número de doses iniciais e os intervalos variam conforme a idade e o histórico do filhote ou adulto."
        },
        {
          name: "Vacina antirrábica",
          role: "Proteção essencial contra a raiva, doença grave que também representa risco à saúde pública.",
          note: "Em diversas regiões possui exigência legal e campanhas periódicas; confirme o intervalo com seu veterinário."
        },
        {
          name: "Vacinas complementares (avaliadas caso a caso)",
          role: "Podem ser indicadas dependendo de passeios, creches, viagens ou risco epidemiológico da cidade.",
          note: "Exemplos incluem proteções respiratórias ou regionais; somente a avaliação veterinária define a necessidade."
        }
      ],
      careTips: [
        "Antes da vacina, o animal precisa passar por exame físico para confirmar que está sem febre ou indisposição.",
        "Evite expor filhotes que ainda não completaram a imunização orientada pelo veterinário a locais com muitos cães desconhecidos.",
        "Após a aplicação, observe o cão nas primeiras 24 horas: sonolência leve pode ocorrer, mas inchaço forte, vômitos ou apatia intensa exigem contato imediato com a clínica."
      ]
    },
    gato: {
      title: "Gatos — Guia Educativo de Vacinação",
      intro: "Mesmo gatos que vivem exclusivamente dentro de casa precisam de avaliação vacinal, pois alguns agentes podem ser levados em roupas, calçados ou no contato com outros animais. O protocolo é individualizado pelo médico-veterinário.",
      items: [
        {
          name: "Vacinas múltiplas felinas (ex.: tríplice, quádrupla ou quíntupla)",
          role: "Ajudam a proteger contra doenças respiratórias e virais felinas de alta transmissão.",
          note: "A escolha entre os tipos depende do ambiente do gato, contato com outros felinos e exames prévios (como FIV/FeLV, quando indicado pelo veterinário)."
        },
        {
          name: "Vacina antirrábica",
          role: "Proteção contra a raiva, indicada conforme legislação local e avaliação clínica.",
          note: "Converse com o veterinário especialista ou clínico sobre a melhor janela de aplicação."
        }
      ],
      careTips: [
        "Transporte o gato sempre em caixa de transporte segura, forrada com um pano com o cheiro dele para reduzir estresse.",
        "Pergunte ao veterinário sobre o local anatômico recomendado para aplicação e o registro completo na carteirinha.",
        "Observe o apetite e o comportamento após o retorno; ofereça ambiente calmo e água fresca."
      ]
    },
    ave: {
      title: "Aves — Prevenção e Cuidados Sanitários",
      intro: "Em aves domésticas ou exóticas, a prevenção envolve principalmente quarentena, higiene, manejo nutricional e avaliação periódica com médico-veterinário especializado em animais silvestres e exóticos.",
      items: [
        {
          name: "Protocolos específicos por espécie e região",
          role: "Ao contrário de cães e gatos, a maioria das aves de companhia não segue um pacote padrão universal de vacinas.",
          note: "Em determinadas espécies, criações ou contextos sanitários específicos, o veterinário de exóticos avalia medidas preventivas ou exames laboratoriais."
        },
        {
          name: "Check-up preventivo e quarentena",
          role: "Exames clínicos e acompanhamento de peso ajudam a detectar alterações cedo, já que aves costumam disfarçar sinais de doença.",
          note: "Sempre mantenha uma ave recém-chegada separada antes de aproximar de outras já residentes, seguindo orientação veterinária."
        }
      ],
      careTips: [
        "Nunca utilize medicamentos ou vacinas de uso em produção rural sem prescrição específica de um veterinário de aves.",
        "Mantenha comedouros, poleiros e água higienizados diariamente.",
        "Anotar peso e mudanças nas fezes na ficha do animal ajuda muito nas consultas."
      ]
    },
    exotico: {
      title: "Roedores e Exóticos — Prevenção e Saúde",
      intro: "Coelhos, porquinhos-da-índia, hamsters, chinchilas e outros pequenos mamíferos ou exóticos têm fisiologia sensível e exigem atendimento de médico-veterinário especializado.",
      items: [
        {
          name: "Avaliação preventiva e regional",
          role: "A necessidade de vacinação ou profilaxia varia muito entre países, regiões e espécies (por exemplo, protocolos específicos em coelhos onde aplicável).",
          note: "Consulte um veterinário de animais silvestres e exóticos da sua região para confirmar o que é indicado e autorizado."
        },
        {
          name: "Controle ambiental, dental e alimentar",
          role: "Grande parte das emergências em roedores e lagomorfos vem de dieta inadequada, estresse térmico ou desgaste dental irregular.",
          note: "Revisões periódicas substituem 'achismos' e previnem quadros graves como parada gastrointestinal."
        }
      ],
      careTips: [
        "Registre na ficha do animal a alimentação base, peso atual e eventuais sensibilidades ambientais.",
        "Se notar falta de apetite ou redução das fezes por poucas horas em coelhos ou roedores, procure atendimento veterinário urgente.",
        "Evite mudanças bruscas de ração ou ambiente."
      ]
    }
  },

  trainings: [
    {
      id: "tr-1",
      title: "Associação Positiva com a Guia e Coleira/Peitoral",
      species: "Cães",
      level: "Iniciante",
      duration: "5 minutos/dia",
      summary: "Ensine o cão a gostar de colocar o peitoral e caminhar sem tensão usando petiscos e pausas.",
      steps: [
        "Mostre o peitoral parado no chão e recompense com um petisco pequeno toda vez que o cão cheirar ou se aproximar calmamente.",
        "Vista o peitoral por poucos segundos, dê carinho ou petisco e retire em seguida antes de o animal ficar desconfortável.",
        "Em casa, dê dois ou três passos com a guia frouxa; sempre que o cão olhar para você ou andar ao lado sem puxar, recompense."
      ],
      avoid: "Nunca dê trancos na guia, não use enforcadores nem arraste o animal pelo pescoço."
    },
    {
      id: "tr-2",
      title: "Caixa de Transporte Sem Medo",
      species: "Gatos",
      level: "Iniciante",
      duration: "5 minutos/dia",
      summary: "Transforme a caixa de transporte em um abrigo seguro antes de consultas e vacinas.",
      steps: [
        "Deixe a caixa aberta em um cômodo calmo da casa com um paninho macio dentro (sem fechar a porta nos primeiros dias).",
        "Coloque petiscos ou sachê próximo à entrada e, gradualmente, mais para o fundo, deixando o gato entrar por vontade própria.",
        "Quando ele entrar tranquilo, feche a porta por 5 segundos, recompense pela grade e abra novamente."
      ],
      avoid: "Evite forçar o gato para dentro às pressas ou sacudir a caixa."
    },
    {
      id: "tr-3",
      title: "Subir no Dedo ou Poleiro (Step Up) com Confiança",
      species: "Aves",
      level: "Iniciante",
      duration: "3 a 5 minutos",
      summary: "Construa confiança para a ave subir voluntariamente no poleiro de mão ou dedo usando reforço positivo.",
      steps: [
        "Aproxime uma semente ou petisco favorito próximo ao poleiro sem invadir o espaço se a ave recuar.",
        "Posicione o dedo ou poleiro firme na altura do peito e recompense assim que ela apoiar uma patinha.",
        "Repita com calma no máximo algumas vezes por sessão, encerrando enquanto a ave ainda estiver interessada."
      ],
      avoid: "Nunca pressione o peito da ave com força, não agarre pelas costas sem necessidade e não corte a confiança com movimentos bruscos."
    },
    {
      id: "tr-4",
      title: "Aproximação Gentil e Aceitação de Toque nas Mãos",
      species: "Roedores e Exóticos",
      level: "Iniciante",
      duration: "5 minutos",
      summary: "Reduza o medo natural de presas acostumando o pequeno animal ao seu cheiro e à sua voz.",
      steps: [
        "Sente-se próximo ao recinto e converse em tom baixo antes de abrir a portinha.",
        "Deixe a mão parada com um pedacinho de verdura segura ou petisco apropriado para a espécie, permitindo que o animal venha cheirar.",
        "Só faça carinho suave quando o animal permanecer relaxado e comendo por conta própria."
      ],
      avoid: "Não pegue o animal dormindo de surpresa nem persiga com a mão por cima, pois imita predadores."
    },
    {
      id: "tr-5",
      title: "Comando 'Fica' com Aumento Gradual de Distância",
      species: "Cães",
      level: "Intermediário",
      duration: "7 minutos",
      summary: "Ajude o cão a manter a calma esperando em um ponto seguro ao abrir portas ou receber visitas.",
      steps: [
        "Peça 'Senta', faça o sinal de mão aberta e conte apenas 2 segundos antes de premiar no local.",
        "Dê um passo para trás mantendo contato visual; se ele permanecer, volte e recompense.",
        "Aumente o tempo e a distância aos poucos e finalize com uma palavra clara de liberação (ex.: 'Ok!')."
      ],
      avoid: "Não puna se o cão levantar antes da hora — apenas reduza a dificuldade na tentativa seguinte."
    },
    {
      id: "tr-6",
      title: "Aceitação Tranquila de Corte de Unhas e Escovação",
      species: "Gatos",
      level: "Intermediário",
      duration: "3 minutos",
      summary: "Dessensibilize o toque nas patinhas e no pelo para tornar os cuidados de higiene tranquilos.",
      steps: [
        "Enquanto o gato estiver relaxado, toque brevemente uma pata e ofereça imediatamente um petisco pastoso.",
        "Em dias seguintes, encoste a escova macia ou o cortador desligado perto da pata, premiando a calma.",
        "Corte ou escove apenas uma pequena parte por vez, respeitando se o gato demonstrar incômodo."
      ],
      avoid: "Nunca imobilize à força ou insista quando o gato rosnar, bater cauda ou tentar sair."
    },
    {
      id: "tr-7",
      title: "Socialização Segura com Novos Sons e Ambientes",
      species: "Cães",
      level: "Avançado",
      duration: "10 minutos",
      summary: "Fortaleça a autoconfiança diante de barulhos urbanos e objetos diferentes sem forçar aproximação.",
      steps: [
        "Mantenha uma distância confortável da novidade (onde o cão percebe o estímulo, mas ainda aceita petiscos).",
        "Sempre que ele observar o som ou objeto com calma, recompense e permita que ele escolha observar ou se afastar.",
        "Mantenha sessões curtas e termine em momento positivo."
      ],
      avoid: "Nunca obrigue o animal a encostar no que ele teme ('enfrentar o medo à força')."
    },
    {
      id: "tr-8",
      title: "Enriquecimento Ambiental e Forrageamento Diário",
      species: "Aves",
      level: "Intermediário",
      duration: "10 minutos",
      summary: "Estimule comportamentos naturais de busca por alimento para reduzir tédio e estresse.",
      steps: [
        "Esconda parte dos alimentos seguros em papéis sem tinta, caixinhas de papelão limpo ou brinquedos próprios.",
        "Comece deixando o alimento parcialmente visível para a ave entender o desafio sem frustração.",
        "Varie texturas e alturas seguras semanalmente."
      ],
      avoid: "Evite materiais com cola tóxica, tintas ou fios soltos que possam enroscar."
    }
  ],

  dailyTipsSeed: [
    {
      id: "tip-1",
      title: "Regra dos 3 minutos no treino diário",
      species: "Cães",
      level: "Iniciante",
      content: "Prefira fazer 2 sessões de 3 minutos por dia do que 20 minutos seguidos. Sessões curtas mantêm o cão motivado, evitam cansaço mental e aceleram o aprendizado com alegria.",
      status: "published",
      dateLabel: "Programada"
    },
    {
      id: "tip-2",
      title: "Brincadeira de caça antes do jantar",
      species: "Gatos",
      level: "Iniciante",
      content: "Simule uma caçada com varinha de penas por 5 a 10 minutos e só depois sirva a refeição. Isso respeita o ciclo natural do gato (caçar → comer → limpar → dormir) e reduz agitação noturna.",
      status: "published",
      dateLabel: "Programada"
    },
    {
      id: "tip-3",
      title: "Olhe a linguagem corporal antes de pedir algo",
      species: "Cães",
      level: "Intermediário",
      content: "Bocejos fora de hora, lamber o focinho rapidamente ou desviar o olhar indicam desconforto. Se perceber esses sinais, faça uma pausa e dê espaço ao animal.",
      status: "published",
      dateLabel: "Programada"
    },
    {
      id: "tip-4",
      title: "Poleiros de texturas variadas para bem-estar",
      species: "Aves",
      level: "Iniciante",
      content: "Ofereça poleiros naturais seguros (limpos e livres de agrotóxicos) em diâmetros diferentes. Isso exercita os músculos dos pés e evita desconforto por apoio repetitivo.",
      status: "published",
      dateLabel: "Programada"
    },
    {
      id: "tip-5",
      title: "Tapete de cheirar caseiro para acalmar a mente",
      species: "Cães",
      level: "Iniciante",
      content: "Enrole alguns grãos da ração em uma toalha limpa e deixe seu cão desenrolar usando o faro. Farejar por 10 minutos cansa mais do que uma caminhada agitada e reduz ansiedade.",
      status: "published",
      dateLabel: "Programada"
    },
    {
      id: "tip-6",
      title: "Múltiplos pontos de água pela casa",
      species: "Gatos",
      level: "Iniciante",
      content: "Espalhe potes largos de água fresca longe da caixa de areia e da vasilha de ração. Muitos gatos bebem mais água quando não precisam encostar os bigodes nas bordas.",
      status: "published",
      dateLabel: "Programada"
    },
    {
      id: "tip-7",
      title: "Túneis de papelão para roedores curiosos",
      species: "Roedores e Exóticos",
      level: "Iniciante",
      content: "Use rolos de papel ou caixinhas sem cola nem tinta para criar túneis no momento de exploração supervisionada. Pequenos mamíferos se sentem mais seguros quando têm esconderijos.",
      status: "published",
      dateLabel: "Programada"
    },
    {
      id: "tip-8",
      title: "Recompense o comportamento calmo espontâneo",
      species: "Cães",
      level: "Intermediário",
      content: "Não espere o comando! Quando seu cão deitar quietinho enquanto você trabalha ou cozinha, entregue calmamente um petisco entre as patas. Ele aprenderá que calma também traz coisas boas.",
      status: "published",
      dateLabel: "Programada"
    },
    {
      id: "tip-9",
      title: "Treine retorno positivo com palavra alegre",
      species: "Aves",
      level: "Intermediário",
      content: "Em ambiente totalmente seguro (janelas e portas fechadas), chame a ave por um nome curto de retorno a poucos centímetros de distância e recompense imediatamente ao chegar.",
      status: "published",
      dateLabel: "Programada"
    },
    {
      id: "tip-10",
      title: "Respeite as caixas de areia (regra N+1)",
      species: "Gatos",
      level: "Intermediário",
      content: "Para evitar conflitos e xixi fora do lugar, mantenha idealmente 1 caixa de areia por gato mais 1 extra, em locais ventilados, silenciosos e fáceis de acessar.",
      status: "published",
      dateLabel: "Programada"
    },
    {
      id: "tip-11",
      title: "Associe a mão humana apenas a momentos previsíveis",
      species: "Roedores e Exóticos",
      level: "Intermediário",
      content: "Antes de tocar em coelhos ou roedores, avise com a voz e deixe que cheirem seus dedos primeiro. Previsibilidade diminui sustos e mordidas defensivas.",
      status: "published",
      dateLabel: "Programada"
    },
    {
      id: "tip-12",
      title: "Generalize comandos em lugares diferentes aos poucos",
      species: "Cães",
      level: "Avançado",
      content: "Um cão que senta na sala pode não conseguir fazer o mesmo na rua por excesso de cheiros. Sempre volte ao nível fácil (mais recompensas) quando mudar de ambiente.",
      status: "published",
      dateLabel: "Programada"
    }
  ],

  autoDraftIdeas: [
    {
      title: "Rotina de descanso após estímulos intensos",
      species: "Cães",
      level: "Iniciante",
      content: "1. Após brincadeiras ou passeios, ofereça água fresca e um local tranquilo. 2. Evite agitar o animal logo antes da hora de dormir. 3. Recompense momentos de relaxamento com voz suave."
    },
    {
      title: "Prateleiras e pontos altos para segurança felina",
      species: "Gatos",
      level: "Intermediário",
      content: "1. Gatos se sentem mais seguros observando o ambiente do alto. 2. Garanta superfícies firmes e antiderrapantes antes de liberar o acesso. 3. Coloque um petisco no novo espaço para incentivar a exploração voluntária."
    },
    {
      title: "Horário fixo para exploração supervisionada",
      species: "Roedores e Exóticos",
      level: "Iniciante",
      content: "1. Confira se fios elétricos e plantas tóxicas estão fora do alcance. 2. Ofereça brinquedos de roer seguros. 3. Retorne o animal ao recinto com uma recompensa alimentar sem persegui-lo."
    }
  ],

  faqs: [
    {
      q: "As vacinas mostradas no site valem para qualquer cidade e idade?",
      a: "Não. O conteúdo do site é educativo. A definição das vacinas, intervalos de doses e necessidade de reforços depende da espécie, idade, região e avaliação presencial do médico-veterinário."
    },
    {
      q: "Como o site calcula a idade do meu animal?",
      a: "Na Área do Tutor, ao preencher a data de nascimento (ou marcar que é uma data aproximada, no caso de animais adotados), o site calcula e atualiza automaticamente a idade em anos, meses e dias."
    },
    {
      q: "Posso usar este cadastro mesmo sem internet ou servidor pago?",
      a: "Sim! Nesta versão pronta, os dados do tutor e das fichas ficam armazenados com segurança no navegador do próprio computador/celular. Ao publicar em servidor ou WordPress no futuro, você pode migrar para um banco de dados."
    },
    {
      q: "Os treinamentos usam coleira de choque, enforcador ou punição?",
      a: "De forma alguma. Todas as orientações seguem métodos baseados em bem-estar animal e reforço positivo, proibindo qualquer violência física ou intimidação."
    },
    {
      q: "Como funciona a renovação das Dicas Diárias?",
      a: "Todos os dias a página destaca automaticamente uma dica diferente da biblioteca aprovada. Além disso, o Painel do Criador permite agendar novas dicas ou gerar rascunhos que passam obrigatoriamente por revisão humana antes de publicar."
    }
  ]
};
