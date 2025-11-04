const teamMembers = [
    {
        name: "Ketrīna",
        age: 20,
        description: "Studē LU Banku augstskolā. Patīk ceļot, mācīties jaunas lietas un programmēt.",
        image: "images/Ketrina.png",
        gender: "F"
    },
    {
        name: "Beatrise",
        age: 20,
        description: "Studē LU Banku augstskolā. Radoša, sabiedriska un intersējas par mārketingu un dizainu.",
        image: "images/Beatrise.png",
        gender: "F"
    }
];

function populateAboutPage() {
    const container = document.getElementById('team-container');
    
    teamMembers.forEach(member => {
        const memberDiv = document.createElement('div');
        memberDiv.className = 'team-member';
        memberDiv.dataset.gender = member.gender;
        memberDiv.innerHTML = `
            <img src="${member.image}" alt="${member.name}" class="member-image">
            <h2>${member.name}</h2>
            <p><strong>Vecums:</strong> ${member.age}</p>
            <p>${member.description}</p>
        `;
        container.appendChild(memberDiv);
    });
}

// Atjaunināta dzimumu diagramma: lielāks rādiuss, bez leģendas/virsraksta, neliels polsterējums
function createGenderChart() {
    const counts = teamMembers.reduce((acc, m) => {
        const g = (m.gender || 'U').toUpperCase();
        acc[g] = (acc[g] || 0) + 1;
        return acc;
    }, {});

    const labels = [];
    const data = [];
    const colorMap = { M: '#b06ea5', F: '#ff8ab8', U: '#e7d9e9' }; // purpura / rozā palette
    ['M','F','U'].forEach(key => {
        if (counts[key]) {
            labels.push(key === 'M' ? 'Male' : key === 'F' ? 'Female' : 'Unknown');
            data.push(counts[key]);
        }
    });

    const ctx = document.getElementById('genderChart').getContext('2d');
    const genderChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels,
            datasets: [{
                data,
                backgroundColor: labels.map(l => {
                    if (l === 'Male') return colorMap.M;
                    if (l === 'Female') return colorMap.F;
                    return colorMap.U;
                }),
                // make doughnut occupy more of the canvas
                radius: '95%',
                cutout: '45%'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            layout: { padding: 4 },
            plugins: {
                legend: { display: false },
                title: { display: false }
            }
        }
    });
}

// Izveido mazu dzimumu diagrammu index.html, ja kanva pastāv
function createSmallGenderChart() {
    const canvas = document.getElementById('genderChartSmall');
    if (!canvas || typeof Chart === 'undefined') return;

    const counts = teamMembers.reduce((acc, m) => {
        const g = (m.gender || 'U').toUpperCase();
        acc[g] = (acc[g] || 0) + 1;
        return acc;
    }, {});

    const labels = [];
    const data = [];
    const backgroundColor = [];
    const colorMap = { M: '#b06ea5', F: '#ff8ab8', U: '#e7d9e9' };
    ['M','F','U'].forEach(key => {
        if (counts[key]) {
            labels.push(key === 'M' ? 'Vīrieši' : key === 'F' ? 'Sievietes' : 'Nezināms');
            data.push(counts[key]);
            backgroundColor.push(colorMap[key]);
        }
    });

    const ctx = canvas.getContext('2d');
    // eslint-disable-next-line no-unused-vars
    const smallGenderChart = new Chart(ctx, {
        type: 'doughnut',
        data: { labels, datasets: [{ data, backgroundColor }] },
        options: { 
            responsive: true,
            maintainAspectRatio: false, // <- ensure it fills the CSS wrapper
            plugins: { legend: { position: 'bottom' }, title: { display: false } } 
        }
    });
}

// Atjaunināta vecuma joslu diagramma: paslēptas ass/leģenda, kompaktāks izkārtojums, biezākas joslas, lai vizuāli atbilstu donut
function createAgeChart() {
    const canvas = document.getElementById('ageChart');
    if (!canvas || typeof Chart === 'undefined') return;

    const labels = teamMembers.map(m => m.name);
    const data = teamMembers.map(m => m.age);
    const maxAge = data.length ? Math.max(...data) : 0;
    const suggestedMax = maxAge > 0 ? maxAge + 1 : 5;

    const ctx = canvas.getContext('2d');
    // eslint-disable-next-line no-unused-vars
    const ageChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels,
            datasets: [{
                label: 'Vecums',
                data,
                backgroundColor: '#ff6fa3', // saskaņots rozā tonis
                barThickness: 'flex',
                maxBarThickness: 80,
                barPercentage: 0.8,
                categoryPercentage: 0.8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            layout: { padding: 4 },
            scales: {
                x: {
                    display: false,
                    grid: { display: false }
                },
                y: {
                    display: false,
                    beginAtZero: true,
                    max: suggestedMax,
                    grid: { display: false }
                }
            },
            plugins: {
                legend: { display: false },
                title: { display: false }
            },
            elements: {
                bar: { borderRadius: 8 }
            }
        }
    });
}

// Izsauc funkcijas lappuses ielādes laikā
document.addEventListener('DOMContentLoaded', () => {
    populateAboutPage();
    createGenderChart(); // existing about.html chart (if present)
    // New small charts for index.html (only render if canvas exists)
    createSmallGenderChart();
    createAgeChart();
});
