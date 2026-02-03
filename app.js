const PRICES = {
    checkbox_web: 400000,
    checkbox_design: 300000,
    select_ads: 250000,
    checkbox_social: 280000,
    checkbox_email: 150000
};

// Market prices are usually 20-30% higher for B2B specialized services
const MARKET_PRICES = {
    checkbox_web: 520000,
    checkbox_design: 410000,
    select_ads: 330000,
    checkbox_social: 380000,
    checkbox_email: 210000
};

const SERVICE_NAMES = {
    checkbox_web: 'Mantenimiento Web',
    checkbox_design: 'Diseño Gráfico',
    select_ads: 'Gestión Ads',
    checkbox_social: 'Social Media',
    checkbox_email: 'Email Marketing'
};

const JUSTIFICATIONS = [
    "Optimización de captura de leads para fábrica y escala comercial.",
    "Fortalecimiento de la confianza institucional mediante identidad visual coherente.",
    "Maximización del ROI mediante segmentación precisa en canales B2B.",
    "Posicionamiento de marca y autoridad en el sector industrial.",
    "Automatización de procesos de venta y nutrición de prospectos calificados."
];

const elements = {
    checkboxes: document.querySelectorAll('input[type="checkbox"]:not(#toggle_saturday)'),
    saturdayToggle: document.getElementById('toggle_saturday'),
    comparisonBody: document.getElementById('comparison-body'),
    totalFinal: document.getElementById('total_final'),
    savingsContainer: document.getElementById('savings-container'),
    activeCount: document.getElementById('active-services-count'),
    noteValor: document.getElementById('note_valor'),
    progressBar: document.getElementById('discount-progress'),
    progressText: document.getElementById('progress-text')
};

function formatCurrency(amount) {
    return new Intl.NumberFormat('es-AR', {
        style: 'currency',
        currency: 'ARS',
        maximumFractionDigits: 0
    }).format(amount);
}

function updateBudget() {
    let subtotal = 0;
    let marketSubtotal = 0;
    let selectedCount = 0;
    const activeServices = [];

    // Reset view
    elements.comparisonBody.innerHTML = '';

    elements.checkboxes.forEach(cb => {
        const card = cb.closest('.service-card');
        if (cb.checked) {
            card.classList.add('selected');
            const price = PRICES[cb.id];
            const marketPrice = MARKET_PRICES[cb.id];

            subtotal += price;
            marketSubtotal += marketPrice;
            selectedCount++;
            activeServices.push(SERVICE_NAMES[cb.id]);

            // Add table row
            const row = document.createElement('tr');
            row.className = 'animate-fade';
            row.innerHTML = `
                <td>${SERVICE_NAMES[cb.id]}</td>
                <td class="propuesta-value">${formatCurrency(price)}</td>
                <td class="mercado-value">${formatCurrency(marketPrice)}</td>
            `;
            elements.comparisonBody.appendChild(row);
        } else {
            card.classList.remove('selected');
        }
    });

    // Apply Saturday Surcharge
    if (elements.saturdayToggle.checked && subtotal > 0) {
        const surcharge = subtotal * 0.15;
        subtotal += surcharge;
        marketSubtotal += surcharge * 1.1; // Market usually charges more for urgency too

        const row = document.createElement('tr');
        row.className = 'animate-fade';
        row.style.borderTop = '1px dashed var(--glass-border)';
        row.innerHTML = `
            <td><span style="color: var(--accent)">Consultoría Sábados (+15%)</span></td>
            <td class="propuesta-value">${formatCurrency(surcharge)}</td>
            <td class="mercado-value">${formatCurrency(surcharge * 1.2)}</td>
        `;
        elements.comparisonBody.appendChild(row);
    }

    // Apply Pack Discount
    let discount = 0;
    if (selectedCount > 3) {
        discount = subtotal * 0.10;
        subtotal -= discount;

        elements.savingsContainer.innerHTML = `<span class="saving-badge animate-fade">Ahorro por Pack Integral (10% OFF)</span>`;
    } else {
        elements.savingsContainer.innerHTML = '';
    }

    // Update UI
    elements.totalFinal.innerText = formatCurrency(subtotal);
    elements.activeCount.innerText = `${selectedCount} servicio${selectedCount !== 1 ? 's' : ''} seleccionado${selectedCount !== 1 ? 's' : ''}`;

    // Update Progress Bar
    const progress = Math.min((selectedCount / 4) * 100, 100);
    elements.progressBar.style.width = `${progress}%`;
    if (selectedCount < 4) {
        elements.progressText.innerText = `Seleccioná ${4 - selectedCount} servicios más para activar el 10% OFF`;
        elements.progressBar.style.background = 'var(--primary)';
    } else {
        elements.progressText.innerText = `¡Pack Integral Activo! Has optimizado tu inversión.`;
        elements.progressBar.style.background = 'var(--accent)';
    }

    // Update Note
    if (selectedCount === 0) {
        elements.noteValor.innerText = "Seleccioná servicios para ver la justificación estratégica.";
        elements.progressText.innerText = "Seleccioná servicios para ver ahorros.";
    } else {
        const justification = selectedCount >= 3
            ? "El modelo B2B requiere una presencia omnicanal. Este pack integral asegura que cada punto de contacto con el cliente esté optimizado para la conversión industrial."
            : "Optimización de captura de leads para fábrica y escala comercial mediante procesos de marketing digital profesional.";
        elements.noteValor.innerText = justification;
    }
}

// Event Listeners
elements.checkboxes.forEach(cb => {
    cb.addEventListener('change', updateBudget);
});

elements.saturdayToggle.addEventListener('change', updateBudget);

// Initialize
updateBudget();
