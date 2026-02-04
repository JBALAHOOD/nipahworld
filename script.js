// Mock Data
const countryReports = [
    { country: 'Kerala, India', status: 'Active Outbreak', cases: 24, updated: '2026-02-04', risk: 'Critical', color: 'danger' },
    { country: 'West Bengal, India', status: 'Active Outbreak', cases: 8, updated: '2026-02-03', risk: 'High', color: 'danger' },
    { country: 'Selangor, Malaysia', status: 'Surveillance', cases: 0, updated: '2026-02-01', risk: 'Elevated', color: 'warning' },
    { country: 'Dhaka, Bangladesh', status: 'Sporadic Cases', cases: 6, updated: '2026-02-04', risk: 'High', color: 'danger' },
    { country: 'Singapore', status: 'Monitoring', cases: 0, updated: '2026-02-04', risk: 'Low', color: 'info' }
];

const newsArticles = [
    {
        id: 1,
        title: 'Breakthrough in NiV Monoclonal Antibody Research',
        date: 'Feb 4, 2026',
        source: 'Health Intelligence',
        image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=90',
        content: `
            <p>A significant milestone in the fight against Nipah Virus (NiV) has been reached as international research teams report successful Phase II clinical trial results for the monoclonal antibody m102.4.</p>
            <div class="article-body-img">
                <img src="https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=800&q=80" alt="Scientific Research Lab">
                <p class="img-caption">Specialized containment units where clinical trials for NiV antibodies are currently being monitored.</p>
            </div>
            <h3>Clinical Efficacy</h3>
            <p>The study, involving specialized containment units in three countries, shows that the antibody effectively neutralizes the viral load when administered within the first 72 hours of symptom onset. This treatment targets the G protein of the virus, preventing it from attaching to host cells.</p>
            <p>Researchers are now looking to streamline production for rapid deployment in future outbreak scenarios. "This is not just a treatment; it's a strategic defense mechanism against one of the world's deadliest pathogens," stated Dr. Sarah Chen, lead investigator.</p>
            <h3>Global Logistics</h3>
            <p>Strategic stockpiles are being planned for regional health hubs in South Asia and Southeast Asia to minimize response time during critical windows.</p>
        `
    },
    {
        id: 2,
        title: 'Kerala Health Department Sets Up Buffer Zones',
        date: 'Feb 1, 2026',
        source: 'Regional Surveillance',
        image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&w=800&q=80',
        content: `
            <p>Following the detection of two confirmed cases in the Kozhikode district, the Kerala Health Department has officially established designated buffer zones spanning a 3km radius from the epicenters.</p>
            <h3>Containment Strategy</h3>
            <p>Strict surveillance protocols are now in place, including house-to-house visitations and monitoring of high-risk contacts. Local authorities have advised citizens to avoid consuming raw date palm sap and to be wary of fruits that show signs of bat bites.</p>
            <p>Integrated mobile testing labs have been deployed to the region, allowing for PCR results within 6 hours. "Our primary goal is to break the chain of transmission immediately," said the State Health Minister during a press briefing.</p>
            <h3>Public Cooperation</h3>
            <p>The community has shown high levels of cooperation, with volunteer networks assisting in the distribution of essential supplies within restricted zones.</p>
        `
    },
    {
        id: 3,
        title: 'WHO Releases Updated Nipah Virus Prevention Guidelines',
        date: 'Jan 28, 2026',
        source: 'WHO Press',
        image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
        content: `
            <p>The World Health Organization (WHO) has published a comprehensive update to its technical guidelines for Nipah Virus prevention, specifically addressing the changing migratory patterns of Pteropus bats.</p>
            <h3>One Health Approach</h3>
            <p>The new guidelines emphasize an integrated "One Health" approach, linking environmental changes, animal health, and human surveillance. Data suggests that deforestation and climate fluctuations are pushing fruit bats closer to human settlements.</p>
            <p>Key recommendations include the installation of protective bamboo skirts for date palm trees and enhanced biometric monitoring of livestock in high-risk zones.</p>
            <h3>International Training</h3>
            <p>Virtual training modules for healthcare workers are being distributed globally to ensure early recognition of NiV symptoms, which can often be mistaken for other febrile illnesses or encephalitis.</p>
        `
    }
];


// Initialize Charts
function initCharts() {
    // Trend Chart
    const ctxTrend = document.getElementById('trendChart').getContext('2d');
    new Chart(ctxTrend, {
        type: 'line',
        data: {
            labels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb'],
            datasets: [{
                label: 'Global Cases',
                data: [45, 32, 28, 65, 124],
                borderColor: '#38bdf8',
                backgroundColor: 'rgba(56, 189, 248, 0.1)',
                fill: true,
                tension: 0.4,
                borderWidth: 2,
                pointBackgroundColor: '#38bdf8'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#94a3b8' }
                },
                x: {
                    grid: { display: false },
                    ticks: { color: '#94a3b8' }
                }
            }
        }
    });

    // Risk Radar Chart
    const ctxRadar = document.getElementById('riskRadarChart').getContext('2d');
    new Chart(ctxRadar, {
        type: 'radar',
        data: {
            labels: ['Transmission', 'Fatality', 'Regional Spreading', 'Detection Speed', 'Containment'],
            datasets: [{
                label: 'Current Risk Profile',
                data: [85, 95, 45, 75, 60],
                backgroundColor: 'rgba(239, 68, 68, 0.2)',
                borderColor: '#ef4444',
                pointBackgroundColor: '#ef4444',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                r: {
                    angleLines: { color: 'rgba(255, 255, 255, 0.05)' },
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    pointLabels: { color: '#94a3b8', font: { size: 10 } },
                    ticks: { display: false }
                }
            }
        }
    });
}

// Populate Table
function populateTable() {
    const tableBody = document.getElementById('country-data');
    tableBody.innerHTML = countryReports.map(item => `
        <tr>
            <td><strong>${item.country}</strong></td>
            <td>${item.status}</td>
            <td>${item.cases}</td>
            <td>${item.updated}</td>
            <td><span class="badge badge-${item.color}">${item.risk}</span></td>
            <td><button class="btn-text">View Report</button></td>
        </tr>
    `).join('');
}

// Populate News
function populateNews() {
    const newsFeed = document.getElementById('news-feed');
    newsFeed.innerHTML = newsArticles.map((article, index) => `
        <article class="news-card ${index === 0 ? 'featured-card' : ''}">
            <div class="news-image-wrapper">
                <img src="${article.image}" alt="${article.title}" class="main-news-img">
            </div>
            <div class="news-content">
                <div class="news-meta">
                    <span>${article.date}</span>
                    <span>${article.source}</span>
                </div>
                <h4>${article.title}</h4>
                ${article.surfaceImg ? `<img src="${article.surfaceImg}" class="surface-img" alt="Surface highlight">` : ''}
                <p>${article.content.replace(/<[^>]*>/g, '').substring(0, 100)}...</p>
                <button onclick="openArticle(${article.id})" class="btn-text" style="margin-top: 1rem; display: inline-block;">Read Intelligence Report &rarr;</button>
            </div>
        </article>
    `).join('');
}

// Article Modal Logic
function openArticle(id) {
    const article = newsArticles.find(a => a.id === id);
    if (!article) return;

    const modal = document.getElementById('article-modal');
    const modalBody = document.getElementById('modal-body');

    modalBody.innerHTML = `
        <div class="article-header">
            <h2>${article.title}</h2>
            <div class="article-meta">
                <span><i data-lucide="calendar" style="width:14px"></i> ${article.date}</span>
                <span><i data-lucide="shield" style="width:14px"></i> ${article.source}</span>
            </div>
        </div>
        <div class="article-hero-wrapper">
            <img src="${article.image}" alt="${article.title}" class="modal-hero-img">
        </div>
        <div class="article-body">
            ${article.content}
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scrolling
    lucide.createIcons(); // Refresh icons for modal
}

function closeModal() {
    const modal = document.getElementById('article-modal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Modal Event Listeners
document.getElementById('close-modal')?.addEventListener('click', closeModal);
window.addEventListener('click', (e) => {
    const modal = document.getElementById('article-modal');
    if (e.target === modal) closeModal();
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });

        // Update active link
        document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
        this.classList.add('active');
    });
});

// App initialization
document.addEventListener('DOMContentLoaded', () => {
    initCharts();
    populateTable();
    populateNews();

    // Add simple hover effect for hotspots
    const hotspots = document.querySelectorAll('.hotspot');
    hotspots.forEach(spot => {
        spot.addEventListener('mouseenter', (e) => {
            const tooltip = document.createElement('div');
            tooltip.className = 'map-tooltip';
            tooltip.innerText = spot.getAttribute('data-tooltip');
            tooltip.style.position = 'absolute';
            tooltip.style.background = 'rgba(0,0,0,0.8)';
            tooltip.style.padding = '5px 10px';
            tooltip.style.borderRadius = '4px';
            tooltip.style.fontSize = '12px';
            tooltip.style.top = (e.pageY - 40) + 'px';
            tooltip.style.left = (e.pageX + 10) + 'px';
            tooltip.style.zIndex = '1000';
            tooltip.id = 'active-tooltip';
            document.body.appendChild(tooltip);
        });

        spot.addEventListener('mouseleave', () => {
            const tooltip = document.getElementById('active-tooltip');
            if (tooltip) tooltip.remove();
        });
    });
});
