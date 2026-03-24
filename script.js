let chart;

function criarGrafico() {
    const ctx = document.getElementById('chart').getContext('2d');

    chart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Com conhecimento', 'Sem conhecimento'],
            datasets: [{
                data: [22, 28],
                backgroundColor: ['#22c55e', '#ef4444']
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    labels: {
                        color: 'black'
                    }
                }
            }
        }
    });
}


// Scroll suave
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href'))
            .scrollIntoView({ behavior: 'smooth' });
    });
});

window.onload = criarGrafico;

function mostrarSWOT(tipo) {
    const conteudo = {
        forcas: `
            <h3>Forças</h3>
            <ul>
                <li>Equipe com 7 integrantes</li>
                <li>Professor orientador</li>
                <li>Uso de apresentações e projetor</li>
                <li>Projeto simples de executar</li>
                <li>Tema relevante</li>
            </ul>
        `,
        fraquezas: `
            <h3>Fraquezas</h3>
            <ul>
                <li>Falta de experiência da equipe</li>
                <li>Tempo limitado</li>
                <li>Pouco conhecimento inicial</li>
                <li>Falta de planejamento inicial</li>
            </ul>
        `,
        oportunidades: `
            <h3>Oportunidades</h3>
            <ul>
                <li>Alta demanda por informação</li>
                <li>Impacto positivo nos alunos</li>
                <li>Possibilidade de expansão</li>
                <li>Parcerias educacionais</li>
            </ul>
        `,
        ameacas: `
            <h3>Ameaças</h3>
            <ul>
                <li>Falta de financiamento</li>
                <li>Descontinuidade do projeto</li>
                <li>Mudanças institucionais</li>
            </ul>
        `
    };

    const box = document.getElementById("swot-content");
    box.innerHTML = conteudo[tipo];

    // animação
    box.style.opacity = 0;
    setTimeout(() => {
        box.style.opacity = 1;
    }, 100);
}