let students = [
    {id: 1, name: "Nguyễn Văn A", score: 8.5, gender:" nam" },
    {id: 2, name: "Trần Thị B", score: 4.2, gender: "nữ" },
    {id: 3, name: "Lê Văn C", score: 9.0, gender: "nam" },
    {id: 4, name: "Phạm Văn D", score: 5.5, gender: "nữ" },
    {id: 5, name: "Hoàng Văn E", score: 3.8, gender: "nam" },
];

function sinhVienXuatSac(list) {
    return list.filter(st => st.score >= 8);
}

console.log("Sinh viên xuất sắc:");
console.log(sinhVienXuatSac(students));

function checkWeakStudents(list) {
    let hasWeak = list.some(st => st.score < 4);

    if (hasWeak) {
        console.log("Có sinh viên yếu");
    } else {
        console.log("Không có sinh viên yếu");
    }
}

checkWeakStudents(students);

function createStudentLabels(list) {
    return list.map(st => `Tên: ${st.name} - Điểm: ${st.score}`);
}

let studentLabels = createStudentLabels(students);
console.log(studentLabels);