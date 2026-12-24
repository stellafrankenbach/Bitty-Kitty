const pet = document.querySelector('#pet');
const message = document.querySelector('#message');
const nameInput = document.querySelector('#pet-name');
const feedButton = document.querySelector('#btn-feed');
const playButton = document.querySelector('#btn-play');
const sleepButton = document.querySelector('#btn-sleep');
const buttons = [feedButton, playButton, sleepButton];

const bars = {
    fullness: document.querySelector('#bar-fullness'),
    energy: document.querySelector('#bar-energy'),
    mood: document.querySelector('#bar-mood')
};
const levels = Object.fromEntries(
    Object.entries(bars).map(([stat, bar]) => [stat, Number(bar.getAttribute('aria-valuenow'))])
);

let sleeping = false;

function petName() {
    return nameInput.value.trim() || nameInput.defaultValue;
}

function updateFace() {
    if (sleeping) {
        pet.className = 'sleeping';
    } else if (levels.fullness <= 25) {
        pet.className = 'hungry';
    } else if (levels.energy <= 25) {
        pet.className = 'tired';
    } else {
        pet.className = 'happy';
    }
}

function changeLevels(changes) {
    for (const [stat, change] of Object.entries(changes)) {
        const value = Math.min(100, Math.max(0, levels[stat] + change));
        levels[stat] = value;
        bars[stat].setAttribute('aria-valuenow', value);
        bars[stat].firstElementChild.style.width = value + '%';
    }
    updateFace();
}

feedButton.addEventListener('click', () => {
    changeLevels({ fullness: 25, mood: 5 });
    message.textContent = petName() + ' enjoyed a snack!';
});

playButton.addEventListener('click', () => {
    if (levels.fullness < 8) {
        message.textContent = petName() + ' needs a snack before playing.';
        return;
    }
    if (levels.energy < 15) {
        message.textContent = petName() + ' needs a nap before playing.';
        return;
    }
    changeLevels({ fullness: -8, energy: -15, mood: 20 });
    message.textContent = petName() + ' had fun playing!';
});

sleepButton.addEventListener('click', () => {
    sleeping = true;
    updateFace();
    buttons.forEach((button) => { button.disabled = true; });
    message.textContent = petName() + ' is taking a nap...';

    setTimeout(() => {
        sleeping = false;
        changeLevels({ energy: 45 });
        buttons.forEach((button) => { button.disabled = false; });
        message.textContent = petName() + ' is awake again!';
    }, 3000);
});

nameInput.addEventListener('change', () => {
    nameInput.value = petName();
    if (!sleeping) {
        message.textContent = 'Your pet is named ' + petName() + '.';
    }
});

setInterval(() => {
    if (!sleeping) {
        changeLevels({ fullness: -4, energy: -3, mood: -2 });
    }
}, 15000);
