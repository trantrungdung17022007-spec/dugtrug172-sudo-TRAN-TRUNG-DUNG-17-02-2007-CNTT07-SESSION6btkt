let names = "Quý, Nam, Lan, Hùng, Nam";
let students = names.split(", ");
console.log("Mảng ban đầu:", students);

let reversedStudents = [...students].reverse();
console.log("Mảng sau khi đảo:", reversedStudents);

if (students.includes("Lan")) {
    console.log("Tên Lan tồn tại trong mảng");
} else {
    console.log("Tên Lan không tồn tại trong mảng");
}

let indexNam = students.indexOf("Nam");
console.log("Vị trí đầu tiên của Nam:", indexNam);
