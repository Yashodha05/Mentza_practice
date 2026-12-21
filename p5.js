function isIsogram(phrase) {

    phrase = phrase.toLowerCase();

    for (let i = 0; i < phrase.length; i++) {

        if (phrase[i] === "-" || phrase[i]===" ") {
            continue;
        }

        for (let j = i + 1; j < phrase.length; j++) {

            if (phrase[j] === "-" || phrase[j]=== " ") {
                continue;
            }

            if (phrase[i] === phrase[j]) {
                return false;
            }
        }
    }

    return true;
}
