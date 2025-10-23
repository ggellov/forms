function number1() {
    var otvet = confirm("Вы уверены, что хотите выполнить это действие?");
    if (otvet == true) {
        document.getElementById("text1").value = "Действие подтверждено!";
        document.getElementById("check1").checked = true;
    } else {
        document.getElementById("text1").value = "";
        document.getElementById("check1").checked = false;
    }
}

function number2_lock() {
    document.getElementById("text2").disabled = true;
}

function number2_unlock() {
    document.getElementById("text2").disabled = false;
}

var polya = document.querySelectorAll('#pole1, #pole2, #pole3');
polya.forEach(function (pole) {
    pole.addEventListener('mouseover', function () {
        this.value = "ID: " + this.id;
    });

    pole.addEventListener('mouseout', function () {
        this.value = "";
    });
});

document.getElementById("chk1").addEventListener('change', function () {
    var pole = document.getElementById("txt1");
    if (this.checked) {
        pole.style.display = "inline-block";
    } else {
        pole.style.display = "none";
    }
});

document.getElementById("chk2").addEventListener('change', function () {
    var pole = document.getElementById("txt2");
    if (this.checked) {
        pole.style.display = "inline-block";
    } else {
        pole.style.display = "none";
    }
});

window.onload = function () {
    if (!document.getElementById("chk2").checked) {
        document.getElementById("txt2").style.display = "none";
    }
};