// Khai báo mảng toàn cục để lưu trữ các số
let arrNumber = [];

// Hàm để hiển thị mảng ra giao diện
function hienThiMang() {
    document.getElementById('txtArray').innerHTML = arrNumber.join(', ');
}

// Hàm thêm số vào mảng
function themSoVaoMang() {
    let input = document.getElementById('inputNum');
    let num = Number(input.value);
    if (input.value === "") {
        alert("Vui lòng nhập một số!");
        return;
    }
    arrNumber.push(num);
    hienThiMang();
    input.value = ""; // Xóa ô nhập sau khi thêm
    input.focus();
}

// Hàm hiển thị kết quả
function hienThiKetQua(noiDung) {
    document.getElementById('txtResult').innerHTML = "-> " + noiDung;
}

// ===========================================================
// CÁC CHỨC NĂNG XỬ LÝ MẢNG (1-10)
// ===========================================================

// 1. Tổng các số dương
function tongSoDuong() {
    let sum = 0;
    for (let i = 0; i < arrNumber.length; i++) {
        if (arrNumber[i] > 0) {
            sum += arrNumber[i];
        }
    }
    hienThiKetQua("Tổng các số dương là: " + sum);
}

// 2. Đếm có bao nhiêu số dương
function demSoDuong() {
    let count = 0;
    for (let i = 0; i < arrNumber.length; i++) {
        if (arrNumber[i] > 0) {
            count++;
        }
    }
    hienThiKetQua("Số lượng số dương là: " + count);
}

// 3. Tìm số nhỏ nhất
function timSoNhoNhat() {
    if (arrNumber.length === 0) {
        hienThiKetQua("Mảng rỗng, không có số nhỏ nhất.");
        return;
    }
    let min = arrNumber[0];
    for (let i = 1; i < arrNumber.length; i++) {
        if (arrNumber[i] < min) {
            min = arrNumber[i];
        }
    }
    hienThiKetQua("Số nhỏ nhất trong mảng là: " + min);
}

// 4. Tìm số dương nhỏ nhất
function timSoDuongNhoNhat() {
    let arrDuong = [];
    for (let i = 0; i < arrNumber.length; i++) {
        if (arrNumber[i] > 0) {
            arrDuong.push(arrNumber[i]);
        }
    }

    if (arrDuong.length === 0) {
        hienThiKetQua("Mảng không có số dương.");
        return;
    }

    let minDuong = arrDuong[0];
    for (let i = 1; i < arrDuong.length; i++) {
        if (arrDuong[i] < minDuong) {
            minDuong = arrDuong[i];
        }
    }
    hienThiKetQua("Số dương nhỏ nhất là: " + minDuong);
}

// 5. Tìm số chẵn cuối cùng
function timSoChanCuoi() {
    let soChanCuoi = -1;
    // Duyệt ngược từ cuối mảng về đầu
    for (let i = arrNumber.length - 1; i >= 0; i--) {
        if (arrNumber[i] % 2 === 0) {
            soChanCuoi = arrNumber[i];
            break; // Tìm thấy thì dừng ngay
        }
    }
    hienThiKetQua("Số chẵn cuối cùng là: " + soChanCuoi);
}

// 6. Đổi chỗ 2 giá trị theo vị trí
function doiCho() {
    let inputStr = document.getElementById('inputDoiCho').value;
    let positions = inputStr.split(',').map(Number); // Tách chuỗi "0, 2" thành mảng [0, 2]

    let idx1 = positions[0];
    let idx2 = positions[1];

    // Kiểm tra vị trí hợp lệ
    if (idx1 < 0 || idx1 >= arrNumber.length || idx2 < 0 || idx2 >= arrNumber.length || isNaN(idx1) || isNaN(idx2)) {
        hienThiKetQua("Vị trí không hợp lệ! Vui lòng nhập đúng định dạng (VD: 0, 2).");
        return;
    }

    // Thuật toán hoán đổi (Swap)
    let temp = arrNumber[idx1];
    arrNumber[idx1] = arrNumber[idx2];
    arrNumber[idx2] = temp;

    hienThiMang(); // Cập nhật lại mảng hiển thị
    hienThiKetQua(`Đã đổi chỗ phần tử ở vị trí ${idx1} và ${idx2}.`);
}

// 7. Sắp xếp tăng dần
function sapXepTang() {
    // Sử dụng hàm sort của JS. Cần cung cấp compareFunction để sắp xếp số đúng
    arrNumber.sort(function (a, b) {
        return a - b;
    });
    hienThiMang();
    hienThiKetQua("Mảng đã được sắp xếp tăng dần.");
}

// 8. Tìm số nguyên tố đầu tiên
// Hàm phụ trợ để kiểm tra 1 số có phải SNT không
function kiemTraSNT(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

function timSNTDauTien() {
    let sntDauTien = -1;
    for (let i = 0; i < arrNumber.length; i++) {
        // Số nguyên tố phải là số nguyên và > 1. 
        // Ở đây ta kiểm tra Number.isInteger để đảm bảo.
        if (Number.isInteger(arrNumber[i]) && kiemTraSNT(arrNumber[i])) {
            sntDauTien = arrNumber[i];
            break;
        }
    }
    hienThiKetQua("Số nguyên tố đầu tiên là: " + sntDauTien);
}

// 9. Nhập thêm 1 mảng số thực, đếm số nguyên
function demSoNguyen() {
    let inputStr = document.getElementById('inputMangThuc').value;
    if (inputStr.trim() === "") {
        hienThiKetQua("Vui lòng nhập mảng số thực trước (VD: 1.5, 2, 3.7).");
        return;
    }
    // Chuyển chuỗi nhập vào thành mảng số thực
    let arrThuc = inputStr.split(',').map(Number);

    let count = 0;
    for (let i = 0; i < arrThuc.length; i++) {
        // Kiểm tra xem có phải là số nguyên hay không
        if (Number.isInteger(arrThuc[i])) {
            count++;
        }
    }
    hienThiKetQua(`Trong mảng thực [${arrThuc.join(', ')}] có <b>${count}</b> số nguyên.`);
}

// 10. So sánh số lượng số dương và số âm
function soSanhAmDuong() {
    let countDuong = 0;
    let countAm = 0;
    for (let i = 0; i < arrNumber.length; i++) {
        if (arrNumber[i] > 0) countDuong++;
        else if (arrNumber[i] < 0) countAm++;
    }

    let ketQua = "";
    if (countDuong > countAm) {
        ketQua = "Số dương nhiều hơn Số âm.";
    } else if (countAm > countDuong) {
        ketQua = "Số âm nhiều hơn Số dương.";
    } else {
        ketQua = "Số lượng Số dương và Số âm bằng nhau.";
    }

    hienThiKetQua(`Dương: ${countDuong}, Âm: ${countAm} => ${ketQua}`);
}