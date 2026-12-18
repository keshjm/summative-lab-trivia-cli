const readline = require('node:readline');


// function to prompt the user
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

//creating an array of objects to place the questions, options and the correctAnswer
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
//Array for storing the user's answers
let usersAnswer = []

let currentIndex = 0
function askQuestion(rl) {
    
    if(currentIndex<quiz.length) {
        //displaying the question
        console.log('Question', currentIndex+1, quiz[currentIndex].question)

        let answerOptions = quiz[currentIndex].options.map((option, index) => `${index + 1}. ${option}`).join("\n")
        
        //displaying the options to select
        console.log(answerOptions)
        rl.question('Enter your answer ', (answer) => {
            console.log(answer)
            
            // placing an input validation to enforce only numbers.
            if(!isNaN(Number(answer))) {
                checkAnswer(answer)
                currentIndex++
            } else {
                console.log("Try again!!")
            }
            //recalling the function when the answer is not a number
            askQuestion(rl)
        })
        
    } else {
        console.log("Quiz completed!")
        displayResults()
        
        rl.close()
    }
  
}

//initializing the user's score to 0
let score = 0

//function for checking the users answer
function checkAnswer(answer) {
    let correctOption = quiz[currentIndex].correctAnswer
    
    let selectedOption = quiz[currentIndex].options[answer-1]
    
    if(selectedOption === correctOption) {
        console.log("Correct Answer")
        //incrementing the user's score everytime there is a correct answer
        score++
    } else {
        console.log("Incorrect Answer")
    }
    //adding the user's answer in the array usersAnswer
    usersAnswer.push(selectedOption)
    
}

//function for displaying the user's results after completing the test
function displayResults() {
    for(let i =0; i<quiz.length; i++) {
        console.log(`Question:`, i+1, quiz[i].question )
        
        console.log('User answer: ', usersAnswer[i])

        if(usersAnswer[i] === quiz[i].correctAnswer) {
            console.log("Correct Answer!")
        } else {
            console.log("Incorrect answer!")
        }
    
    }
    //displaying the final score
    console.log(`Final score: , ${score}/${quiz.length}`)
    
}
