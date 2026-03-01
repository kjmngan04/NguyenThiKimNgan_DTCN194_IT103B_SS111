let students = [];
function createStudent() {
    let id = Number(prompt("Nhập ID:"));

    let exists = students.some(st => st.id === id);
    if (exists) {
        alert("ID đã tồn tại!");
        return;
    }

    let name = prompt("Nhập tên:");
    let age = Number(prompt("Nhập tuổi:"));
    let gpa = Number(prompt("Nhập GPA:"));
    let status = prompt("Nhập trạng thái (active/inactive):");

    let student = {
        id: id,
        name: name,
        age: age,
        gpa: gpa,
        status: status
    };

    students.push(student);
    alert("Thêm sinh viên thành công!");
}

function readStudents() {
    if (students.length === 0) {
        console.log("Danh sách sinh viên đang trống.");
        return;
    }

    console.log("===== DANH SÁCH SINH VIÊN =====");
    students.forEach(st => {
        console.log(
            `ID: ${st.id} | Name: ${st.name} | Age: ${st.age} | GPA: ${st.gpa} | Status: ${st.status}`
        );
    });
}

function filterScholarship() {
    let scholarshipStudents = students.filter(st => st.gpa > 8);

    if (scholarshipStudents.length === 0) {
        console.log("Không có sinh viên học bổng.");
    } else {
        console.log("===== SINH VIÊN HỌC BỔNG =====");
        console.log(scholarshipStudents);
    }
}

function updateStudent() {
    let id = Number(prompt("Nhập ID cần cập nhật:"));

    let student = students.find(st => st.id === id);

    if (!student) {
        alert("Không tìm thấy sinh viên!");
        return;
    }

    student.name = prompt("Nhập tên mới:");
    student.gpa = Number(prompt("Nhập GPA mới:"));

    alert("Cập nhật thành công!");
}

function deleteStudent() {
    let id = Number(prompt("Nhập ID cần xoá:"));

    let beforeLength = students.length;

    students = students.filter(st => st.id !== id);

    if (students.length < beforeLength) {
        alert("Đã xoá sinh viên!");
    } else {
        alert("Không tìm thấy sinh viên!");
    }
}

function complianceCheck() {
    let hasUnder18 = students.some(st => st.age < 18);
    let allActive = students.every(st => st.status === "active");

    console.log("Có sinh viên dưới 18 tuổi:", hasUnder18);
    console.log("Tất cả sinh viên đều active:", allActive);
}

function calculateAverageGPA() {
    if (students.length === 0) {
        console.log("Danh sách rỗng.");
        return;
    }

    let total = students.reduce((sum, st) => sum + st.gpa, 0);
    let average = total / students.length;

    console.log("GPA trung bình:", average.toFixed(2));
}

function normalizeData() {
    let newList = students.map(st => {
        return {
            ...st,
            name: st.name.toUpperCase()
        };
    });

    console.log("===== DANH SÁCH IN HOA =====");
    console.log(newList);
}

let choice;

do {
    choice = prompt(`
===== QUẢN LÝ SINH VIÊN =====
1. Thêm sinh viên
2. Hiển thị danh sách
3. Lọc sinh viên học bổng (GPA > 8)
4. Cập nhật sinh viên
5. Xoá sinh viên
6. Kiểm tra điều kiện
7. Tính GPA trung bình
8. Chuẩn hóa tên (UPPERCASE)
0. Thoát
`);

    switch (choice) {
        case "1":
            createStudent();
            break;
        case "2":
            readStudents();
            break;
        case "3":
            filterScholarship();
            break;
        case "4":
            updateStudent();
            break;
        case "5":
            deleteStudent();
            break;
        case "6":
            complianceCheck();
            break;
        case "7":
            calculateAverageGPA();
            break;
        case "8":
            normalizeData();
            break;
        case "0":
            alert("Thoát chương trình.");
            break;
        default:
            alert("Lựa chọn không hợp lệ!");
    }

} while (choice !== "0");