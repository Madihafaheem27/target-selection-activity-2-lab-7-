const target = document.getElementById('target');
let startTime;

function moveTarget() {
    // Decision: Random placement
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 200);
    target.style.left = x + 'px';
    target.style.top = y + 'px';
    startTime = performance.now();
}

target.addEventListener('mousedown', () => {
    // Motor Execution: Accuracy and time measurement
    const endTime = performance.now();
    const timeTaken = Math.round(endTime - startTime);
    alert(`Target Captured! Execution Time: ${timeTaken}ms`);
    moveTarget();
});

// Start the lab
moveTarget();