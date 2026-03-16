// ================= QUIZ 1 =================
const quiz1 = [
{
question: "1. What section on a task record would you use to see the most recent update made to a record?<br><em>Qual seção em um registro de tarefa você usaria para ver a atualização mais recente feita no registro?</em>",
type: "single",
options: ["Journal","Timeline","update log","audit log","diary","activity"],
correct: [5]
},
{
question: "2. What are examples of UI actions, relating to lists? (Choose four)<br><em>Quais são exemplos de ações de UI relacionadas a listas? (Escolha quatro)</em>",
type: "multiple",
options: ["List buttons","list context menu","list choices","list links","list control","lists overwrite"],
correct: [0,1,3,4]
},
{
question: "3. Which feature allows automation such as approvals and notifications?<br><em>Qual recurso permite automação como aprovações e notificações?</em>",
type: "single",
options: ["Flows","Action sequence","Flow diagrams","action sets","task flows"],
correct: [0]
},
{
question: "4. Runtime value in a Flow is called?<br><em>Como é chamado o valor em tempo de execução em um Flow?</em>",
type: "single",
options: ["data pill runtime value","sequence runtime value","starting runtime value","trigger runtime value","input runtime value"],
correct: [0]
},
{
question: "5. Managers ordering equipment for new employees?<br><em>Gerentes solicitando equipamentos para novos funcionários?</em>",
type: "single",
options: ["create order guide","create requested item","create record producer","create on boarding bot"],
correct: [0]
},
{
question: "6. Resource to determine if user can contribute to knowledge base?<br><em>Qual recurso determina se um usuário pode contribuir para a base de conhecimento?</em>",
type: "single",
options: ["User criteria diagnostics","Sn_kb_author role","User criteria job log","knowledge author group","KB author group"],
correct: [0]
},
{
question: "7. If no access details specified in knowledge base?<br><em>Se nenhum detalhe de acesso for especificado na base de conhecimento?</em>",
type: "single",
options: ["no users","itil users","users with kb_user role","permalink users","any active user"],
correct: [4]
},
{
question: "8. Change field label of Priority? (Choose two)<br><em>Como alterar o rótulo do campo Priority? (Escolha dois)</em>",
type: "multiple",
options: ["configure dictionary","configure label","configure display settings","configure column"],
correct: [0,1]
},
{
question: "9. Access needed to import knowledge articles?<br><em>Qual acesso é necessário para importar artigos da base de conhecimento?</em>",
type: "single",
options: ["Sn_Knowledge_import","Sn_knowledge_contribute","can contribute","sn_knowledge_write","can write","can import"],
correct: [5]
},
{
question: "10. What controls publishing and retiring knowledge articles?<br><em>O que controla a publicação e retirada de artigos da base de conhecimento?</em>",
type: "single",
options: ["workflow designer","workflows","state life cycle","approval policies","approval definitions"],
correct: [1]
}
];

// ================= QUIZ 2 =================
const quiz2 = [
{
question: "11. What is an advantage of defining relationship types between CI classes?<br><em>Qual é uma vantagem de definir tipos de relacionamento entre classes de CI?</em>",
type: "single",
options: [
"Improves data quality automatically",
"Prevents incorrect relationships",
"Automates CI dependency view",
"Makes relating CIs easier with predefined suggestions"
],
correct: [3]
},
{
question: "12. When using the CI dependency view, how would you view the relationship between one CI and another CI?<br><em>Ao usar a visualização de dependência de CI, como visualizar o relacionamento entre dois CIs?</em>",
type: "single",
options: ["Right click view","Expand cluster","Click arrow","Hover on connection line"],
correct: [3]
},
{
question: "13. Base table of CMDB hierarchy?<br><em>Qual é a tabela base da hierarquia da CMDB?</em>",
type: "single",
options: ["ECMDB","Cmdb_rel_ci","Cmdb_ci","cmdb","Ecmdb_rel_ci","Ecmdb_ci"],
correct: [2]
},
{
question: "14. Table used as staging area during imports?<br><em>Qual tabela é usada como área de preparação (staging) durante importações?</em>",
type: "single",
options: ["Staging table","Temp table","Transform table","Import set row table"],
correct: [3]
},
{
question: "15. Unique key during imports?<br><em>Qual campo é usado como chave única durante importações?</em>",
type: "single",
options: ["Sys IDs","Match fields","Coalesce fields","Key fields"],
correct: [2]
},
{
question: "16. Define destination for imported data?<br><em>Qual módulo define o destino dos dados importados?</em>",
type: "single",
options: ["Field transform","Schema map","Import map","Transform map"],
correct: [3]
},
{
question: "17. Grant access to all records in offerings table?<br><em>Como conceder acesso a todos os registros da tabela offerings?</em>",
type: "single",
options: ["Offering.None","None.Offering","Offering.Name","Offering"],
correct: [0]
},
{
question: "18. Trend and forecast performance data?<br><em>Qual recurso permite analisar tendência e prever desempenho futuro?</em>",
type: "single",
options: ["Projection report","Trend report","Performance Analytics","Excel","KPI"],
correct: [2]
},
{
question: "19. Component containing a piece of data in record?<br><em>Qual componente contém um dado dentro de um registro?</em>",
type: "single",
options: ["Field","Factor","Data point","Item","Element"],
correct: [0]
},
{
question: "20. See report results without saving?<br><em>Como visualizar os resultados de um relatório sem salvar?</em>",
type: "single",
options: ["Run","Execute","Test","Preview","Try it"],
correct: [3]
}
];

// ================= QUIZ 3 =================
const quiz3 = [
{
question: "21. The report designer contains different sections for configuring your report. Which section is used to specify grouping and calculations to be run against the data?<br><em>Qual seção é usada para especificar agrupamentos e cálculos?</em>",
type: "single",
options: ["Data","Format","Configure","Style","Group by"],
correct: [0]
},
{
question: "22. What section on the notes tab shows the history of the work documented on the record?<br><em>Qual seção mostra o histórico do trabalho?</em>",
type: "single",
options: ["Journal","Activity","Timeline","Audit log","Diary"],
correct: [1]
},
{
question: "23. Update notification to send to caller and caller’s manager?<br><em>Atualizar notificação para enviar ao solicitante e ao gerente?</em>",
type: "single",
options: [
"Set who will receive to subscribable",
"Send To tab dot-walk",
"Create workflow",
"Copy manager checkbox",
"Who Will Receive tab dot-walk to Manager"
],
correct: [4]
},
{
question: "24. IT user only sees Self-Service. Choose two.<br><em>Usuário só vê Self-Service. Escolha duas.</em>",
type: "multiple",
options: [
"Not approved",
"No group with ITIL role",
"Login issue",
"No ITIL role",
"LDAP failure"
],
correct: [1,3]
},
{
question: "25. Rules specifying responsible groups?<br><em>Regras que definem grupos responsáveis?</em>",
type: "single",
options: ["On call","Assignment","Routing","Calendar","Escalation"],
correct: [1]
},
{
question: "26. Branding options in My Company?<br><em>Opções de branding disponíveis?</em>",
type: "single",
options: [
"Banner image, text, colour",
"Name and logo",
"Banner only",
"Name, logo, colour scheme"
],
correct: [3]
},
{
question: "27. Define section as tab?<br><em>Como exibir seção como aba?</em>",
type: "single",
options: [
"Gear option",
"Configure tabs",
"Add .tab",
"Add _tab",
"Rename section"
],
correct: [2]
},
{
question: "28. Filter list category = hardware?<br><em>Filtrar categoria hardware?</em>",
type: "single",
options: [
"Breadcrumb filter",
"Right click magnifier",
"Funnel icon",
"Right click Hardware > Show Matching",
"Header show"
],
correct: [3]
},
{
question: "29. Groups are defined as?<br><em>Grupos são definidos como?</em>",
type: "single",
options: [
"Escalation pod",
"SME collection",
"Department",
"Team of users",
"Collection of users"
],
correct: [4]
},
{
question: "30. Best way to learn Performance Analytics?<br><em>Melhor forma de aprender Performance Analytics?</em>",
type: "single",
options: [
"Wiki",
"Sales demo",
"Now Learning course",
"Activate plugin in prod"
],
correct: [2]
}
];

// ================= ENGINE =================

let currentQuiz = quiz1;

const quizContainer = document.getElementById("quiz");
const submitBtn = document.getElementById("submit-btn");
const retryBtn = document.getElementById("retry-btn");
const resultContainer = document.getElementById("result");

function loadTab(tab) {

document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));

if(tab === "quiz1"){
    currentQuiz = quiz1;
    document.querySelectorAll(".tab-btn")[0].classList.add("active");
}
else if(tab === "quiz2"){
    currentQuiz = quiz2;
    document.querySelectorAll(".tab-btn")[1].classList.add("active");
}
else if(tab === "quiz3"){
    currentQuiz = quiz3;
    document.querySelectorAll(".tab-btn")[2].classList.add("active");
}

resetQuiz();
loadQuiz();
}

function loadQuiz() {

quizContainer.innerHTML = "";

currentQuiz.forEach((q, index) => {

    const questionDiv = document.createElement("div");
    questionDiv.classList.add("question");
    questionDiv.innerHTML = `<p>${q.question}</p>`;

    q.options.forEach((option, i) => {

        const optionLabel = String.fromCharCode(97 + i);

        const input = document.createElement("input");
        input.type = q.type === "multiple" ? "checkbox" : "radio";
        input.name = "question" + index;
        input.value = i;

        const label = document.createElement("label");
        label.classList.add("option");

        label.appendChild(input);
        label.append(` ${optionLabel}) ${option}`);

        questionDiv.appendChild(label);
    });

    quizContainer.appendChild(questionDiv);
});
}

function resetQuiz(){
resultContainer.innerHTML = "";
submitBtn.style.display = "inline-block";
retryBtn.style.display = "none";
}

submitBtn.addEventListener("click", () => {

let correctCount = 0;

currentQuiz.forEach((q, index) => {

    const selected = document.querySelectorAll(`input[name=question${index}]:checked`);
    const selectedValues = Array.from(selected).map(el => parseInt(el.value)).sort();

    const options = document.querySelectorAll(`input[name=question${index}]`);

    options.forEach(option => {

        const label = option.parentElement;
        const value = parseInt(option.value);

        if (q.correct.includes(value)) label.classList.add("correct");
        if (selectedValues.includes(value) && !q.correct.includes(value)) label.classList.add("wrong");

        option.disabled = true;
    });

    if (JSON.stringify(selectedValues) === JSON.stringify([...q.correct].sort())) {
        correctCount++;
    }

});

const total = currentQuiz.length;
const wrongCount = total - correctCount;
const percentage = ((correctCount / total) * 100).toFixed(1);

resultContainer.innerHTML = `
<span style="color:green">✔ Correct: ${correctCount}</span><br>
<span style="color:red">❌ Wrong: ${wrongCount}</span><br>
📊 Score: ${percentage}%
`;

submitBtn.style.display = "none";
retryBtn.style.display = "inline-block";

});

retryBtn.addEventListener("click", () => {
loadQuiz();
resetQuiz();
});

loadQuiz();