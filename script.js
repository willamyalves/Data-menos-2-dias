document.addEventListener('DOMContentLoaded', () => {
    const textInput = document.getElementById('textInput');
    const processButton = document.getElementById('processButton');
    const resultOutput = document.getElementById('resultOutput');

    processButton.addEventListener('click', () => {
        const inputText = textInput.value;

        // Regular expression to find a date in dd/mm/yyyy format
        const dateRegex = /(\d{2})\/(\d{2})\/(\d{4})/;
        const match = inputText.match(dateRegex);

        if (match) {
            const dateString = match[0]; // e.g., "10/09/2025"
            const parts = dateString.split('/');
            
            // Note: In JavaScript's Date constructor, the month is 0-indexed (0-11)
            const day = parseInt(parts[0], 10);
            const month = parseInt(parts[1], 10) - 1;
            const year = parseInt(parts[2], 10);

            const originalDate = new Date(year, month, day);

            // Subtract 2 days. The Date object handles month/year rollovers automatically.
            originalDate.setDate(originalDate.getDate() - 2);

            // Format the new date back to dd/mm/yyyy
            const newDay = String(originalDate.getDate()).padStart(2, '0');
            const newMonth = String(originalDate.getMonth() + 1).padStart(2, '0'); // Add 1 back to the month
            const newYear = originalDate.getFullYear();

            const newDateString = `${newDay}/${newMonth}/${newYear}`;
            resultOutput.value = newDateString;
            
        } else {
            resultOutput.value = 'Nenhuma data encontrada.';
        }
    });
});

