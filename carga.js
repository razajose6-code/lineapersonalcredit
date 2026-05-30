document.addEventListener("DOMContentLoaded", () => {
    startCountdown(20); // duración 30 segundos
    startDynamicText(20); // mensajes adaptados a 30 segundos
});

// --------------------------------------------
// Función de cuenta regresiva y barra de progreso
function startCountdown(seconds) {
    const countdownElement = document.getElementById("countdown");
    const progressBar = document.getElementById("progress-bar");
    let remaining = seconds;

    const interval = setInterval(() => {
        countdownElement.textContent = remaining;

        if (progressBar) {
            const progressPercent = ((seconds - remaining) / seconds) * 100;
            progressBar.style.width = progressPercent + "%";
        }

        remaining--;

        if (remaining < 0) {
            clearInterval(interval);
            verificarRolYRedirigir();
        }
    }, 1000);
}

// --------------------------------------------
// Mensajes dinámicos mejorados con puntos animados
function startDynamicText(totalSeconds) {
    const dynamicElement = document.getElementById("dynamic-text");
    if (!dynamicElement) return;

    const messages = [
        "Analizando perfil",
        "Verificando historial de crédito",
        "Confirmando cliente",
        "Validando información",
        "Finalizando revisión"
    ];

    let index = 0;
    let dots = 0;

    // Intervalo para animar puntos cada 500ms
    const dotInterval = setInterval(() => {
        dots = (dots + 1) % 4;
        const dotStr = ".".repeat(dots);
        dynamicElement.textContent = messages[index] + dotStr;
    }, 500);

    // Intervalo para cambiar mensaje según totalSeconds
    const messageInterval = totalSeconds * 1000 / messages.length;
    const messageTimer = setInterval(() => {
        index++;
        if (index >= messages.length) {
            clearInterval(messageTimer);
            clearInterval(dotInterval);
            dynamicElement.textContent = messages[messages.length - 1]; // último mensaje sin animación de puntos
            return;
        }
    }, messageInterval);

    // Transición suave
    dynamicElement.style.transition = "opacity 0.3s";
}

// --------------------------------------------
// Redirigir al final del countdown
function verificarRolYRedirigir() {
    window.location.href = "index3.html";
}
