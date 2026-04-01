document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('healthForm');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const age = document.getElementById('age').value;
            const weight = document.getElementById('weight').value;
            const height = document.getElementById('height').value;
            const sleep = document.getElementById('sleep').value;

            const bmi = (weight / ((height / 100) ** 2)).toFixed(2);

            localStorage.setItem('age', age);
            localStorage.setItem('weight', weight);
            localStorage.setItem('height', height);
            localStorage.setItem('sleep', sleep);
            localStorage.setItem('bmi', bmi);

            window.location.href = 'dashboard.html';
        });
    }

    if (window.location.pathname.includes('results.html')) {
        const bmi = localStorage.getItem('bmi');
        const sleep = localStorage.getItem('sleep');

        let message = `<h3>Your BMI: ${bmi}</h3>`;
        message += sleep < 7 ? "<p>Try to get at least 7-8 hours of sleep!</p>" : "<p>Your sleep hours are good!</p>";

        // Placeholder until AWS Lambda is integrated
        message += "<p><strong>Obesity Level:</strong> Data from AWS Lambda will display here.</p>";
        message += "<p><strong>Hypertension Risk:</strong> Data from AWS Lambda will display here.</p>";

        message += "<p><em>'A healthy body holds a healthy mind.'</em></p>";

        document.getElementById('resultsOutput').innerHTML = message;
    }
});
