function assignedScore(score) {
    if (score < 0 || score > 100) {
        return ("Bad. Please enter a score between 0 and 100.");
    } else if (score >= 90) {
        return "That's an A";
    } else if (score >= 80) {
        return "That's a B";
    } else if (score >= 70) {
        return "That's a C";
    } else if (score >= 60) {
        return "That's a D";
    } else {
        return "That's an F";
    }
}

let input = prompt("Please enter a score between 0 and 100."); // I want a place to put the input because otherwise it feels wrong
alert(assignedScore(Number(input)));