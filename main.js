let countQuiz = document.querySelector(".quiz .Count")
let bulletsSpan = document.querySelector(".bullets .spans")
let quizArea = document.querySelector(".quiz-area")
let answerArea = document.querySelector(".answer_area")
let submit = document.querySelector(".Submit")
let theResultTag = document.querySelector(".results")
currentIndex = 0
RightAnswer = 0
function getQuestions() {
    let myRequest = new XMLHttpRequest()

    myRequest.onreadystatechange = function(){
        if(this.readyState === 4 && this.status === 200){
            
            let questionsObject = JSON.parse(this.responseText)
            
            questionscount = questionsObject.length
            
            createBullets(questionscount)

            addQuestionData(questionsObject[currentIndex],questionscount)

            submit.onclick = function () {

            if (currentIndex >= questionscount) {
                return; // وقف التنفيذ
                //هنا معناه لو عدد الاندكس اكبر من او يساوي عدد الاسئله اللي هو طبيعي الاندكس ازيد واحد في الريترن هنا توقف تنفيذ الفنكشن كلها
            }
            //هنا استدعينا الاجابه الصحيحه من السؤال اللي انا فيه دلوقتي 
            let theRightAnswer = questionsObject[currentIndex].right_answer;
            
            
            //هنا لازم اكتب فاكنشن اخيلر الاجابه قبل ما افضي المكان علشان يعرف يلاقي الاجابات
            checkAnswer(theRightAnswer, questionscount)
            //هنا زودنا السؤال واحد مع كل تكه علي الزرار
            currentIndex++;
            //هنا مع كل تكه يفضي مكان الاسئله والاجابه علشان يزود الجديد 
            quizArea.innerHTML = "";
            answerArea.innerHTML = "";
            //ده الفنكشن بتاع البوليت
            bulletsspans()
            
            
            //هنا الاندكس اصغر من عدد الاسئله هيكمل لو مش كده هيوقف استخدام الزرار ويطبع ديه في مكان الاسئله
            if (currentIndex < questionscount) {
                addQuestionData(questionsObject[currentIndex], questionscount);
            } else {
                quizArea.innerHTML = "<h2>انتهى الاختبار ✅</h2>";
                submit.disabled = true; // إيقاف الزرار
                showResults(questionscount)
            }
};

            
        }
    }

    myRequest.open("Get", "quiz.json", true)
    myRequest.send()
}
getQuestions()

//الفانكشن ديه مهمتها اني بكتب العدد دينمك مع عدد الاسئله 
function createBullets(num){
    countQuiz.innerHTML = `Count : ${num}`
    //هنا عملت البولت دينمك مع عدد الاسئله باستخدام الفور لوب
    for(i = 0; i < num; i++){
        let Bullet = document.createElement("span")
        bulletsSpan.appendChild(Bullet)
        if(i == 0){
            Bullet.className = 'on'
        }
    }
}
//ده اضافه السؤال والاجابه وكل ما يخصهم دينمك علشان ميباقش في حاجه ثايته ويتغير مع تغير الاجابه 
function addQuestionData(obj, count){
    let questionTitle = document.createElement("h2")
    let questionText = document.createTextNode(obj.title)
    questionTitle.appendChild(questionText)
    quizArea.appendChild(questionTitle)

    for(let i = 1; i <= 4; i++){
        let mainDiv = document.createElement("div")
        mainDiv.className= "answer"

        let radioInput = document.createElement("input")
        radioInput.type = 'radio'
        radioInput.name = 'questions'
        radioInput.id = `answer_${i}`
        radioInput.dataset.answer = obj[`answer_${i}`]

        if(i === 2){
            radioInput.checked = true
        }

        let theLabel = document.createElement("label")
        theLabel.htmlFor = `answer_${i}`
        let theLabelText = document.createTextNode(obj[`answer_${i}`])
        theLabel.appendChild(theLabelText)

        mainDiv.appendChild(radioInput)
        mainDiv.appendChild(theLabel)
        answerArea.appendChild(mainDiv)

    }
}
// ديه فانكشن بتعمل اتشيك علي الاجابه الاول استدعينا كل الاجابات من الراديو باسمها اللي هوquestions ده
function checkAnswer(ranswer, count) {
    let quanswer = document.getElementsByName("questions");
    //وبعدين عملنا المتغير ده علشان نحط فيه الاجابه اللي انا هخترها 
    let theChoosenAnswer = "";
//وعملنا هنا لوب علي كل الاحابات اللي موجوده واساويها بالاجابه اللي انا مخترها من اجابات اللي موجوده في الداتاست
    for (let i = 0; i < quanswer.length; i++) {
        if (quanswer[i].checked) {
            theChoosenAnswer = quanswer[i].dataset.answer;
            
        }
        
    }
    //وهنا بقول لو الاجابه اللي انا مخترها صح زود الاجابات الصح واحد علشان اعدهم
    if(ranswer === theChoosenAnswer){
            RightAnswer++
            console.log("good")
        } 
}
//هنا فاكنشن علي البلت علشان اشغلها بستدعي كل البولت اللي عندي وبعمل عليهم لوب بالفور ايتش علشان اللي يتعد معايا يبقي عليه الكلاس ده
//وطبعا شغلت الفنكشن فوق في فانكشن الكليك
function bulletsspans(){
    let theBulletSpan = document.querySelectorAll(".bullets .spans span")
    theBulletSpan.forEach((span,index)=>{
        if(currentIndex === index){
            span.className = 'on'
        }
    })
}

function showResults(count){
    let theResults;

    if (RightAnswer === count) {
        theResults = `<span class="perfect">Perfect ✅</span> ${RightAnswer} From ${count}`;
    } else if (RightAnswer > count / 2) {
        theResults = `<span class="good">Good 🙂</span> ${RightAnswer} From ${count}`;
    } else {
        theResults = `<span class="bad">Bad 😢</span> ${RightAnswer} From ${count}`;
    }

    theResultTag.innerHTML = theResults;
    

}

