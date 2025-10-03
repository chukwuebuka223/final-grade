function submit() {
    console.log("Hello!")
    let studentName;
        studentName = document.getElementById("student").value;
    let assignment1 =Number(document.getElementById("one").value) ;
    let assignment2 =Number( document.getElementById("two").value);
    let finalExam = Number (document.getElementById("final").value);

    //arithmetic 
    let A = assignment1 + assignment2;
    let assignmentAverage =  A/2;

    let B = parseInt (assignmentAverage) ;
    let C = finalExam * 0.6;
    let finalGrade =   B + C; 
    

    //comparison
    const hasPassed = finalGrade >= 70;
    const isExcellent = finalGrade >= 90;
    console.log("student Name:", studentName);
    console.log("finalGrade: ", finalGrade);
    console.log("Assignment Average:", assignmentAverage);

    //logical
    if(hasPassed) { 
        console.log("Passed")
    }
    else{
        console.log("Try again")
    }
    if(isExcellent) { 
        console.log("Excellent")
    }
    else{
        console.log("Room for improvement")
    }

}