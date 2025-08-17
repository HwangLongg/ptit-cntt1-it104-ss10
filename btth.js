"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const readlineSync = require("readline-sync");
class Passenger {
    static idCounter = 1;
    id;
    name;
    constructor(name) {
        this.id = Passenger.idCounter++;
        this.name = name;
    }
}
class Flight {
    static idCounter = 1;
    id;
    from;
    to;
    type;
    departureTime;
    capacity;
    ticketsSold;
    constructor(from, to, type, departureTime, capacity) {
        this.id = Flight.idCounter++;
        this.from = from;
        this.to = to;
        this.type = type;
        this.departureTime = departureTime;
        this.capacity = capacity;
        this.ticketsSold = 0;
    }
}
class Ticket {
    static idCounter = 1;
    id;
    passengerId;
    flightId;
    price;
    constructor(passengerId, flightId, price) {
        this.id = Ticket.idCounter++;
        this.passengerId = passengerId;
        this.flightId = flightId;
        this.price = price;
    }
}
let passengers = [];
let flights = [];
let tickets = [];
function addPassenger() {
    let name = readlineSync.question("Nhập tên hành khách: ");
    passengers.push(new Passenger(name));
    console.log("Đã thêm hành khách.");
}
function addFlight() {
    let from = readlineSync.question("Điểm đi: ");
    let to = readlineSync.question("Điểm đến: ");
    let type = readlineSync.question("Loại (Noi dia/Quoc te): ");
    let time = readlineSync.question("Giờ khởi hành: ");
    let capacity = readlineSync.questionInt("Số ghế: ");
    flights.push(new Flight(from, to, type, time, capacity));
    console.log("Đã thêm chuyến bay.");
}
function bookTicket() {
    let pid = readlineSync.questionInt("Nhập ID hành khách: ");
    let fid = readlineSync.questionInt("Nhập ID chuyến bay: ");
    let flight = flights.find(f => f.id === fid);
    if (flight && flight.ticketsSold < flight.capacity) {
        let price = readlineSync.questionInt("Giá vé: ");
        tickets.push(new Ticket(pid, fid, price));
        flight.ticketsSold++;
        console.log("Đặt vé thành công.");
    }
    else {
        console.log("Chuyến bay không tồn tại hoặc đã hết chỗ.");
    }
}
function cancelTicket() {
    let tid = readlineSync.questionInt("Nhập ID vé muốn hủy: ");
    let index = tickets.findIndex(t => t.id === tid);
    if (index !== -1) {
        let t = tickets[index];
        let f = flights.find(fl => fl.id === t.flightId);
        if (f)
            f.ticketsSold--;
        tickets.splice(index, 1);
        console.log("Hủy vé thành công.");
    }
    else {
        console.log("Không tìm thấy vé.");
    }
}
function showAvailableFlights() {
    let start = readlineSync.question("Nhập điểm đi: ");
    let end = readlineSync.question("Nhập điểm đến: ");
    let availableFlights = flights.filter(f => f.from === start && f.to === end && f.ticketsSold < f.capacity);
    console.log("Danh sách chuyến bay còn trống:");
    console.log(availableFlights);
}
function showTicketsByPassenger() {
    let pidCheck = readlineSync.questionInt("Nhập ID hành khách: ");
    let bookedTickets = tickets.filter(t => t.passengerId === pidCheck);
    console.log("Vé đã đặt của hành khách:");
    console.log(bookedTickets);
}
function calculateRevenue() {
    let revenue = tickets.reduce((sum, t) => sum + t.price, 0);
    console.log("Tổng doanh thu: " + revenue);
}
function countFlights() {
    let count = flights.reduce((acc, f) => {
        if (f.type.toLowerCase() === "noi dia")
            acc.noidia++;
        else
            acc.quocte++;
        return acc;
    }, { noidia: 0, quocte: 0 });
    console.log("Số chuyến bay nội địa: " + count.noidia);
    console.log("Số chuyến bay quốc tế: " + count.quocte);
}
function updateFlightTime() {
    let fidUpdate = readlineSync.questionInt("Nhập ID chuyến bay: ");
    let flightUpdate = flights.find(f => f.id === fidUpdate);
    if (flightUpdate) {
        let newTime = readlineSync.question("Nhập giờ bay mới: ");
        flightUpdate.departureTime = newTime;
        console.log("Cập nhật thành công.");
    }
    else {
        console.log("Không tìm thấy chuyến bay.");
    }
}
function showPassengersOfFlight() {
    let fidPassenger = readlineSync.questionInt("Nhập ID chuyến bay: ");
    let passengerList = tickets
        .filter(t => t.flightId === fidPassenger)
        .map(t => passengers.find(p => p.id === t.passengerId));
    console.log("Danh sách hành khách của chuyến bay:");
    console.log(passengerList);
}
function menu() {
    while (true) {
        console.log("\n===== QUẢN LÝ HÃNG HÀNG KHÔNG =====");
        console.log("1. Thêm hành khách mới");
        console.log("2. Thêm chuyến bay mới");
        console.log("3. Tạo giao dịch đặt vé");
        console.log("4. Hủy giao dịch đặt vé");
        console.log("5. Hiển thị chuyến bay còn trống theo điểm đi và đến");
        console.log("6. Hiển thị vé đã đặt của một hành khách");
        console.log("7. Tính tổng doanh thu của hãng");
        console.log("8. Đếm số lượng chuyến bay nội địa/quốc tế");
        console.log("9. Cập nhật giờ bay");
        console.log("10. Xem danh sách hành khách của một chuyến bay");
        console.log("11. Thoát chương trình");
        let choice = readlineSync.questionInt("Chọn chức năng: ");
        switch (choice) {
            case 1:
                addPassenger();
                break;
            case 2:
                addFlight();
                break;
            case 3:
                bookTicket();
                break;
            case 4:
                cancelTicket();
                break;
            case 5:
                showAvailableFlights();
                break;
            case 6:
                showTicketsByPassenger();
                break;
            case 7:
                calculateRevenue();
                break;
            case 8:
                countFlights();
                break;
            case 9:
                updateFlightTime();
                break;
            case 10:
                showPassengersOfFlight();
                break;
            case 11:
                console.log("Thoát chương trình.");
                return;
            default:
                console.log("Lựa chọn không hợp lệ.");
        }
    }
}
menu();
//# sourceMappingURL=btth.js.map