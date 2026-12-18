const readline = require('node:readline')

 

function promptUser(callback) {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });
   
    rl.question('What is your name? ', (name) => {
        callback(name);
        askQuestion(rl)
    
    })
}
function userName(name) {
    console.log(`Welcome ${name} to take the quiz `)

}
promptUser(userName)


const quiz = [
    {
        question: "How many continents are there in the world",
        options: ["7 continents", "6 continents", "10 continents"],
        correctAnswer: "7 continents"
    },
    {
        question: "What is the capital city of Canada",
        options: [ "Washington DC", "Ottawa", "Mexico city"],
        correctAnswer: "Ottawa"
    },
    {
        question: "What is the capital city of Nepal",
        options: ["Kathmandu", "Seoul", "New Delhi"],
        correctAnswer: "Kathmandu"
    },
    {
        question: "What is the capital city of Zambia",
        options: [ "Nairobi", "Kampala","Lusaka"],
        correctAnswer: "Lusaka"
    },
    {
        question: "What is the capital city of Denmark",
        options: ["Copenhagen", "Berlin", "Prague"],
        correctAnswer: "Copenhagen"
    },
    {
        question:"What is the capital city of Cuba",
        options: ["Kingston", "Managua", "Havana"],
        correctAnswer:"Havana"
    }
]

let currentIndex = 0
function askQuestion(rl) {
    
    if(currentIndex<quiz.length) {
        console.log('Question', currentIndex+1, quiz[currentIndex].question)
        let answerOptions = quiz[currentIndex].options.map((option, index) => `${index + 1}. ${option}`).join("\n")
        
        console.log(answerOptions)
        rl.question('Enter your answer ', (answer) => {
            console.log(answer)
            checkAnswer(answer)
            currentIndex++;
            askQuestion(rl)
        })
        
    } else {
        console.log("Quiz completed!")
        rl.close()
    }
}

//function for checking the users answer
function checkAnswer(answer) {
    let correctOption = quiz[currentIndex].correctAnswer
    console.log("correct answer:", correctOption)
    let selectedOption = quiz[currentIndex].options[answer-1]
    console.log("users selected:" , selectedOption)
    if(selectedOption === correctOption) {
        console.log("Correct Answer")
    } else {
        console.log("Incorrect Answer")
    }
}


