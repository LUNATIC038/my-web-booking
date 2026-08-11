const Room = [
    { roomId:1, name:"ຫ້ອງມາດຕະຖານ (Standard)", img:"/img/man-pan-KTSYy-3XVSo-unsplash.jpg", price:250000, capacity:1 },
 
    { roomId:2, name:"ຫ້ອງດີລຸກ (Deluxe)", img:"/img/rhema-kallianpur-uocSnWMhnAs-unsplash.jpg", price:450000, capacity:3 },
 
    { roomId:3, name:"ຫ້ອງຄູ່ (Twin)", img:"/img/shai-pal-56WKMCORs-0-unsplash.jpg", price:350000, capacity:2 },
 
    { roomId:4, name:"ຫ້ອງດີລຸກຄູ່ (Deluxe Twin)", img:"/img/spacejoy-YI2YkyaREHk-unsplash.jpg", price:400000, capacity:2 },
 
    { roomId:5, name:"ຫ້ອງຄອບຄົວ (Family Room)", img:"/img/erick-chevez-5P7uJOTy_b8-unsplash.jpg", price:650000, capacity:4 },
 
    { roomId:6, name:"ຫ້ອງດີລຸກ (Deluxe Triple)", img:"/img/olexandr-ignatov-w72a24brINI-unsplash.jpg", price:480000, capacity:3 },
 
    { roomId:7, name:"ຫ້ອງແຝດ (Twin Suite)", img:"/img/reisetopia-pSDe7ePo0Tc-unsplash.jpg", price:500000, capacity:3 },
 
    { roomId:8, name:"ຫ້ອງວິວແມ່ນ້ຳ (River View)", img:"/img/andrew-neel-w84MOrTfbdw-unsplash.jpg", price:550000, capacity:3 },
 
    { roomId:9, name:"ວິລລ່າສ່ວນຕົວ (Private Villa)", img:"/img/mark-champs-Id2IIl1jOB0-unsplash.jpg", price:850000, capacity:3 },
]


let check_inn = null;
let check_outt = null;
let nightss = null;
let currentRoom = null;
 
function isRoom(roomid,check_in,check_out){
   return arr.some(booking=>{
    return booking.room.roomId === roomid && booking.status === "confirmed" && booking.check_in < check_out && booking.check_out > check_in;
  })
}


document.querySelector(".search-btn").addEventListener("click", () => {
  const check_in = document.getElementById("check-in").value
  const check_out = document.getElementById("check-out").value
  const guest = document.getElementById("guest").value
  if(!check_in || !check_out || !guest){
    alert("Please fill in the information first.")
    return;
  }


  if(check_out <= check_in){
    alert("ວັນອອກຕ້ອງຫຼັງວັນເຂົ້າ ກະລຸນາເລືອກວັນທີ່ໃໝ່");
    return;
  }


  if (guest <= 0 || guest > 4) {
  alert("ກະລຸນາໃສ່ຈຳນວນຄົນ 1-4 ຄົນ");
  return;
}

  const nights = Math.round((new Date(check_out) - new Date(check_in)) / (1000 * 60 * 60 * 24));

  check_inn = check_in;
  check_outt = check_out;
  nightss = nights;

  const availableRooms = Room.filter(room =>room.capacity >= guest && !isRoom(room.roomId,check_in,check_out));

  if(availableRooms.length === 0){
    alert("ບໍ່ມີຫ້ອງວ່າງ");
    document.getElementById("roomResults").innerHTML = ""
    return
  }

const html = availableRooms.map((room) => {
    const total = room.price * nights;
    return `
    <div class="room-card">
      <div class="room-img">
      <img src="${room.img}" alt="${room.name}">
      <span class="badge">${room.capacity}  ຄົນ</span></div>
      <h3>${room.name}</h3>
      <div class="room-price">${room.price.toLocaleString()} K / night</div>
      <div class="room-total">ລວມ ${nights} ຄືນ: <strong>${total.toLocaleString()} K</strong></div>
      <button data-room="${room.roomId}" class="pay-button">ຈອງຫ້ອງນີ້</button>
    </div>
  `;
}).join("");
  document.getElementById("roomResults").innerHTML = html;
});


document.getElementById("roomResults").addEventListener("click", (e) => {
  if (e.target.classList.contains("pay-button")) {
    const roomID = parseInt(e.target.dataset.room, 10);
    const room = Room.find(r => r.roomId === roomID);
    showformpaymoney(room, check_inn, check_outt, nightss);
  }
});

function showformpaymoney(room, check_in, check_out, nights){
    currentRoom = room;
  const total = room.price * nights;
  const form = `
    <div class="header-form-pay">

  <div class="container-header-form">
      <div class="ninght">
      <h1>ໃສ່ຂໍ້ມູນຜູ້ຈອງ</h1>
      <div class="con">
      ${room.name} - ${room.capacity} ຄົນ
      </div>
      </div>
      <div class="btn-Cancel">
        <button type="button" id="cancelBooking">Cancel</button>
      </div>
  </div>

      <div class="informaiton">
        <div class="name-lastname">
          <label for="custName">Name-Lastname</label>
          <input type="text" id="custName" placeholder="MR LEEBOY">
        </div>

        <div class="PhoneNumber">
          <label for="custPhone">Number</label>
          <input type="text" id="custPhone" placeholder="020 94432875">
        </div>
      </div>

  <div class="product-information">

       <div id="room-name">
            <div>ຫ້ອງ</div> 
            <div> ${room.name} </div>
        </div>
        
      <div id="room-date">
        <div>ວັນເຂົ້າ - ອອກ </div> 
        <div> ${check_in} → ${check_out}</div>
      </div>
     
      <div id="room-night">
        <div>ຈໍານວນຄືນ </div>
        <div> ${nights}</div>
      </div>
      <hr>
      <div id="room-total">
         <div>ລວມ </div>
        <div> ${total.toLocaleString()} K</div>
      </div>
  </div>
    <div class="btn-confim">
        <button class="bttn-confim" id="confirmPay">confirm</button>
      </div>
    </div>
  `;
  const paymoney = document.getElementById("pay-money");
  paymoney.innerHTML = form;
  paymoney.style.display = "block";
  
  document.getElementById("cancelBooking").addEventListener("click", () => {
  paymoney.style.display = "none";
})

document.querySelector("#confirmPay").addEventListener("click",()=>{
  const Name = document.getElementById("custName").value
  const Phone = document.getElementById("custPhone").value

  if (!Name || !Phone){
    alert("ກະລຸນາກອກຂໍ້ມູນກ່ອນ")
    return
  }

  if (isRoom(room.roomId, check_in, check_out)) {
    alert("ຂໍອະໄພ, ຫ້ອງນີ້ຫາກໍ່ຖືກຈອງໄປແລ້ວ ກະລຸນາເລືອກຫ້ອງອື່ນ");
    document.getElementById("pay-money").style.display = "none";
    return;
  }

      renderBookings({
      room: currentRoom,
      check_in: check_inn,
      check_out: check_outt,
      total: currentRoom.price * nightss
    });


  const cn = document.getElementById("confie");
  cn.style.display = "block";
  })
  document.getElementById("closeConfie").addEventListener("click", () => {
  document.getElementById("confie").style.display = "none";
  document.getElementById("pay-money").style.display = "none";
});
  
}
  
const arr = [] ; 

function renderBookings(booking){
  const n = document.getElementById("custName").value;
  const P = document.getElementById("custPhone").value;
  const { room, check_in, check_out, total } = booking;
  arr.push({ name: n, phone: P, room, check_in, check_out, total, status: "confirmed" });

  renderBookingList();
}

function renderBookingList(){
  const html = arr.map((b, index) => `
     <div class="form-booking ${b.status === "cancelled" ? "cancelled" : ""}">
        <div class="contaner-booking">
           <div class="Name-room">
            ${b.name} — ${b.room.name}
          </div>
          <div class="Name-Check">
            ${b.check_in} → ${b.check_out}
            ; ${b.total.toLocaleString()} K
          </div>
        </div>

        <div class="btn">
          <div class="btn-confirmed ${b.status === "cancelled" ? "status-cancelled" : ""}">
            ${b.status === "cancelled" ? "CANCELLED" : "CONFIRMED"}
          </div>
          ${b.status === "confirmed" ? `
          <div class="btn-cancel">
            <button class="Cancel-bookign" data-index="${index}">Cancel</button>
          </div>` : ""}
        </div>
      </div>
  `).join("");

  document.getElementById("pick-2").innerHTML = html;
  document.getElementById("pick-2").style.display = "block";
}

document.getElementById("pick-2").addEventListener("click", (e) => {
  if (e.target.classList.contains("Cancel-bookign")) {
    const isConfirmed = confirm(`ຕ້ອງການຍົກເລີກການຈອງແທ້ບໍ?`);
    if (isConfirmed) {
      const index = parseInt(e.target.dataset.index, 10);
      arr[index].status = "cancelled";
      renderBookingList();
    }
  }
});


