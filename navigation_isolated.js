
document.addEventListener('DOMContentLoaded', () => {
    const predictionPage = document.getElementById('prediction-page');
    const practiceFrame = document.getElementById('practice-frame');
    const practiceButton = document.getElementById('btn-practice');
    const chuoButton = document.getElementById('btn-chuo');
    if (!predictionPage || !practiceFrame || !practiceButton || !chuoButton) return;

    function getAggregationRace() {
        const place = document.getElementById('race-place-1')?.value || '--';
        const selectedNumber = document.querySelector('#race-num-grid-1 .btn-rnum.active')?.dataset.r;
        if (place === '--' || !selectedNumber) {
            return { place: '', raceNumber: null };
        }
        return { place, raceNumber: Number(selectedNumber) };
    }

    practiceButton.addEventListener('click', () => {
        const race = getAggregationRace();
        practiceFrame.contentWindow.postMessage({
            type: 'set-aggregation-race',
            place: race.place,
            raceNumber: race.raceNumber
        }, '*');
        predictionPage.hidden = true;
        practiceFrame.hidden = false;
        practiceButton.classList.add('active');
        chuoButton.classList.remove('active');
    });

    chuoButton.addEventListener('click', () => {
        practiceFrame.hidden = true;
        predictionPage.hidden = false;
        practiceButton.classList.remove('active');
        chuoButton.classList.add('active');
    });
});
