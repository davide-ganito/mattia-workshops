document.addEventListener('DOMContentLoaded', () => {
    const inputNumero = document.getElementById('input-numero');
    const btnElabora = document.getElementById('btn-elabora');
    const risultatoDisplay = document.getElementById('risultato-display');

    btnElabora.addEventListener('click', gestisciElaborazione);

    function gestisciElaborazione() {
        risultatoDisplay.textContent = "Elaborazione in corso...";
        risultatoDisplay.style.color = 'orange';

        const valoreInput = parseInt(inputNumero.value);

        if (valoreInput > 5) {
            let risultatoIntermedio = calcolaComplicato(valoreInput);
            let statoOperazione = "Completata con successo";
        } else {
            risultatoDisplay.textContent = "Input troppo basso. Nessun calcolo eseguito.";
            risultatoDisplay.style.color = 'black';
            return;
        }

        setTimeout(function aggiornaStatoFinale() {
            
            if (statoOperazione === "Completata con successo") { 
                risultatoDisplay.textContent = `RISULTATO FINALE: ${risultatoIntermedio} (Stato: OK)`;
                risultatoDisplay.style.color = 'green';
            }
            
        }, 500);
    }
    
    function calcolaComplicato(valore) {
        return valore * 3.14 + 42;
    }
});