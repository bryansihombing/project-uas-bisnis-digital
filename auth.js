const authModal = document.getElementById("authModal");

function openAuth(){
  authModal.style.display="flex";
}

function closeModal(){
  authModal.style.display="none";
}

function switchAuth(type){
  loginForm.classList.toggle("hidden", type!=="login");
  registerForm.classList.toggle("hidden", type!=="register");
  loginTab.classList.toggle("active", type==="login");
  registerTab.classList.toggle("active", type==="register");
}

function register(){
  localStorage.setItem(regUser.value, regPass.value);
  alert("Register berhasil");
  switchAuth("login");
}

function login(){
  if(localStorage.getItem(loginUser.value)===loginPass.value){
    localStorage.setItem("currentUser", loginUser.value);
    location.reload();
  }else alert("Login gagal");
}

function logout(){
  localStorage.removeItem("currentUser");
  location.reload();
}

const userArea=document.getElementById("userArea");
const user=localStorage.getItem("currentUser");

if(userArea){
  userArea.innerHTML = user
  ? `<span>${user}</span>
     <button onclick="location.href='dashboard.html'">Dashboard</button>
     <button onclick="logout()">Logout</button>`
  : `<button onclick="openAuth()">Login</button>`;
}

function buyRobux(paket,harga){
  if(!user){openAuth();return;}
  localStorage.setItem("paket",paket);
  localStorage.setItem("harga",harga);
  location.href="checkout.html";
}

if(window.paket){
  paket.innerText=localStorage.getItem("paket");
  harga.innerText=localStorage.getItem("harga");
}

function confirmOrder(){
  const orders=JSON.parse(localStorage.getItem("orders"))||[];
  orders.push({
    id:"ORD-"+Date.now(),
    user,
    paket:paket.innerText,
    roblox:robloxUser.value,
    status:"pending",
    date:new Date().toLocaleString()
  });
  localStorage.setItem("orders",JSON.stringify(orders));
  location.href="dashboard.html";
}
