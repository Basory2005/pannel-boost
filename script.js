function show(data){
  document.getElementById("output").textContent = JSON.stringify(data,null,2);
}

function loadServices(){ fetch("/api/services").then(r=>r.json()).then(show); }
function loadBalance(){ fetch("/api/balance").then(r=>r.json()).then(show); }

function createOrder(){
  const service = document.getElementById("service").value;
  const link = document.getElementById("link").value;
  const quantity = document.getElementById("quantity").value;
  const clientName = document.getElementById("clientName").value;
  
  fetch("/api/order",{
    method:"POST",
    headers:{ "Content-Type":"application/json" },
    body: JSON.stringify({service,link,quantity})
  }).then(r=>r.json()).then(data=>{
    show(data);
    const whatsappMsg = `Bonjour, je souhaite payer ma commande BoostPanel\nNom: ${clientName}\nService: ${service}\nLien: ${link}\nQuantité: ${quantity}`;
    const whatsappURL = `https://wa.me/22363180585?text=${encodeURIComponent(whatsappMsg)}`;
    window.open(whatsappURL,"_blank");
  });
}

function checkStatus(){
  const id = document.getElementById("orderId").value;
  fetch(`/api/status/${id}`).then(r=>r.json()).then(show);
}

function validateOrder(){
  const id = document.getElementById("orderId").value;
  fetch(`/api/validate/${id}`,{ method:"POST" }).then(r=>r.json()).then(show);
}