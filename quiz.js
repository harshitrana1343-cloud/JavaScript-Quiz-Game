
<!DOCTYPE html>
<html>
<head>
    <title>JavaScript Quiz Game</title>
</head>

<body>

    <h2>JavaScript Quiz Game</h2>
    <p>Answer the questions in the popup boxes.</p>

    <script>

        // Quiz Questions and Answers
        const quizQuestions = [
            {
                question: "What does HTML stand for?",
                answer: "hypertext markup language"
            },
            {
                question: "Which language is used for web styling?",
                answer: "css"
            },
            {
                question: "Which keyword is used to declare a variable in JavaScript?",
                answer: "let"
            },
            {
                question: "What is the correct file extension for JavaScript?",
                answer: ".js"
            },
            {
                question: "Which function is used to display a message in JavaScript?",
                answer: "alert"
            }
        ];

        // Function to start the quiz
        function runQuiz() {

            // Initialize score
            let score = 0;

            // Loop through all questions
            for (let i = 0; i < quizQuestions.length; i++) {

                // Ask the question
                let userAnswer = prompt(quizQuestions[i].question);

                // Convert answer to lowercase and remove extra spaces
                userAnswer = userAnswer.toLowerCase().trim();

                // Check the answer
                if (userAnswer === quizQuestions[i].answer) {

                    alert("Correct Answer!");
                    score++;

                } else {

                    alert("Wrong Answer!\nCorrect Answer: " + quizQuestions[i].answer);

                }
            }

            // Display final score
            alert("Quiz Completed!\nYour Final Score is: " + score + " out of " + quizQuestions.length);

        }

        // Start the quiz
        runQuiz();

    </script>

</body>
</html>
