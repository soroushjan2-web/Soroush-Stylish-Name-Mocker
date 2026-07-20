
const textBox = document.getElementById("textBox");



// نوشتن حروف

function writeText(letter){

    textBox.value += letter;

}



// حذف آخرین حرف

function deleteText(){

    textBox.value = textBox.value.slice(0,-1);

}



// تغییر فونت

function changeFont(fontName){


    textBox.classList.remove(
        "iosFont",
        "persianFont",
        "arabicFont",
        "englishFont"
    );


    if(fontName === "ios"){

        textBox.classList.add("iosFont");

    }


    if(fontName === "persian"){

        textBox.classList.add("persianFont");

    }


    if(fontName === "arabic"){

        textBox.classList.add("arabicFont");

    }


    if(fontName === "english"){

        textBox.classList.add("englishFont");

    }



    // ذخیره انتخاب کاربر

    localStorage.setItem(
        "keyboardFont",
        fontName
    );


}



// وقتی برنامه باز شد فونت قبلی را لود کن

window.onload = function(){


let savedFont = localStorage.getItem(
    "keyboardFont"
);



if(savedFont){

    changeFont(savedFont);

}


};




// پاک کردن کامل متن

function clearText(){

    textBox.value="";

}



// تغییر حالت فارسی و انگلیسی

let englishMode=false;


function switchLanguage(){


englishMode = !englishMode;


if(englishMode){

alert("English Mode");

}

else{

alert("Persian Mode");

}


}
