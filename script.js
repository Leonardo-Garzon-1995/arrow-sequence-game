const seqCont = document.getElementById("sequence-container")
const inputCont = document.getElementById("input-container")
const startBtn = document.getElementById("start-button")

let levelSeq = 5
let mainSequence
let count = 0
let userSequence = []


function generateSequence() {
    const keys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];
    const sequence = [];

    for (let i = 1; i <= levelSeq; i++) {
        const randomArrow = Math.floor(Math.random() * 4)
        sequence.push(keys[randomArrow])
    }

    return sequence
}

function textToEmoji() {
    const raw = mainSequence
    const sequence = raw.map(i => {
        if (i === "ArrowUp") return '⬆️'
        if (i === "ArrowDown") return '⬇️'
        if (i === "ArrowRight") return '➡️'
        if (i === "ArrowLeft") return '⬅️'
    })

    return sequence
}

function displaySequence(func) {
    const sequence = func

    sequence.forEach(i => {
        const spanEl = document.createElement('span')
        spanEl.textContent = i
        seqCont.appendChild(spanEl)
    })
}

function UserInputToEmoji(i) {
    if (i === "ArrowUp") return '⬆️'
    if (i === "ArrowDown") return '⬇️'
    if (i === "ArrowRight") return '➡️'
    if (i === "ArrowLeft") return '⬅️'
}

function displayUserInput(el) {
    const spanEl = document.createElement('span')
    spanEl.textContent = el
    inputCont.appendChild(spanEl)
}

function checkSequence(input) {
    const allIncluded = input.every((i, index) => i === mainSequence[index])
    const p = document.createElement('p')
    
    if (allIncluded) {
        p.textContent = "You win"
    } else {
        p.textContent = "You Lose"
    }
    inputCont.appendChild(p)
}


startBtn.addEventListener('click', () => {
    seqCont.removeAttribute("hidden")
    mainSequence = generateSequence()
    seqCont.innerHTML = ""
    inputCont.innerHTML = ""
    userSequence = []
    count = 0
    displaySequence(textToEmoji())
    console.log(mainSequence)

    setTimeout(() => {
        seqCont.setAttribute("hidden", true)
    }, 8000)
    
})

document.addEventListener('keydown', (e) => {
    count++
    if (count > levelSeq) return
    
    const input = UserInputToEmoji(e.key)
    userSequence.push(e.key)
    console.log(userSequence)
    displayUserInput(input)

    if (count === levelSeq) {
        checkSequence(userSequence)
        return
    }

})



