document.addEventListener('DOMContentLoaded', () => {
    const textInput = document.getElementById('textInput');
    const processButton = document.getElementById('processButton');
    const resultOutput = document.getElementById('resultOutput');

    processButton.addEventListener('click', () => {
        // Remove espaços no início, fim e também entre os caracteres
        const inputText = textInput.value.trim().replace(/\s+/g, '');

        // Expressão regular para encontrar a data no formato dd/mm/yyyy
        const dateRegex = /(\d{2})\/(\d{2})\/(\d{4})/;
        const match = inputText.match(dateRegex);

        if (match) {
            const dateString = match[0]; // e.g., "10/09/2025"
            const parts = dateString.split('/');
            
            // Obs: No Date do JS, o mês é 0-indexado (0-11)
            const day = parseInt(parts[0], 10);
            const month = parseInt(parts[1], 10) - 1;
            const year = parseInt(parts[2], 10);

            const originalDate = new Date(year, month, day);

            // Subtrai 2 dias (o objeto Date lida com virada de mês/ano automaticamente)
            originalDate.setDate(originalDate.getDate() - 2);

            // Formata de volta para dd/mm/yyyy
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
