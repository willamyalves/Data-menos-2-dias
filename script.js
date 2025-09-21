document.addEventListener('DOMContentLoaded', () => {
    const textInput = document.getElementById('textInput');
    const processButton = document.getElementById('processButton');
    const resultOutput = document.getElementById('resultOutput');

    processButton.addEventListener('click', () => {
        // Remove todos os espaços (antes, depois e no meio)
        const inputText = textInput.value.replace(/\s+/g, '');

        // Regex para dd/mm/yyyy (já sem espaços)
        const dateRegex = /(\d{2})\/(\d{2})\/(\d{4})/;
        const match = inputText.match(dateRegex);

        if (match) {
            const dateString = match[0]; // ex: "01/10/2025"
            const parts = dateString.split('/');
            
            const day = parseInt(parts[0], 10);
            const month = parseInt(parts[1], 10) - 1;
            const year = parseInt(parts[2], 10);

            const originalDate = new Date(year, month, day);

            // Subtrai 2 dias
            originalDate.setDate(originalDate.getDate() - 2);

            // Formata no padrão dd/mm/yyyy
            const newDay = String(originalDate.getDate()).padStart(2, '0');
            const newMonth = String(originalDate.getMonth() + 1).padStart(2, '0');
            const newYear = originalDate.getFullYear();

            const newDateString = `${newDay}/${newMonth}/${newYear}`;
            resultOutput.value = newDateString;
            
        } else {
            resultOutput.value = 'Nenhuma data encontrada.';
        }
    });
});
