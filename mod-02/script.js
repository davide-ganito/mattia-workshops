const debugMode = false;

const config = {
    endpoint: '/api/v1/data',
    timeout: 5000 
};

function elaboraDatiInefficiente(dati, targetId) {
    console.log("Avvio elaborazione inefficiente...");
    let risultato = null;
    
    for (const elemento of dati) {
        if (elemento.id === targetId) {
            risultato = elemento.valore * 2;
        }
    }
    
    return risultato;
}

function pulisciInterfaccia() {
    document.getElementById('risultato-analisi').innerHTML = '';
}


const datiFittizi = [];
for (let i = 1; i <= 10000; i++) {
    datiFittizi.push({ id: i, valore: i * 10 });
}


document.getElementById('bottone-attiva-analisi').addEventListener('click', () => {
    const targetId = 5000; 
    
    const inizio = performance.now();
    const output = elaboraDatiInefficiente(datiFittizi, targetId);
    const fine = performance.now();

    const tempoEsecuzione = (fine - inizio).toFixed(3);
    
    const risultatoElement = document.getElementById('risultato-analisi');
    risultatoElement.innerHTML = `Risultato per ID ${targetId}: ${output}. Tempo di esecuzione: ${tempoEsecuzione} ms.`;
    
    console.log(`Esecuzione completata in ${tempoEsecuzione} ms.`);
});