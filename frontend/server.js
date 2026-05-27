const express = require("express");
const app = express();
const PORT = 3000;

app.get("/", function(req, res) {
  var html = "<!DOCTYPE html><html lang=en><head><meta charset=UTF-8><title>Microservices App</title>";
  html += "<style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:Arial,sans-serif;background:#0a1628;color:white;min-height:100vh}";
  html += "header{background:#0d2137;padding:20px;text-align:center;border-bottom:3px solid #0ea5e9}";
  html += "h1{color:#0ea5e9;font-size:2rem}header p{color:#94a3b8;margin-top:5px}";
  html += ".container{max-width:1000px;margin:40px auto;padding:0 20px}";
  html += ".cards{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-bottom:40px}";
  html += ".card{background:#112240;border:1px solid #1e3a5f;border-radius:10px;padding:25px;text-align:center}";
  html += ".card h2{font-size:2.5rem;color:#0ea5e9}.card p{color:#94a3b8;margin-top:8px}";
  html += ".status{background:#112240;border:1px solid #1e3a5f;border-radius:10px;padding:25px}";
  html += ".status h3{color:#06b6d4;margin-bottom:15px}";
  html += ".service{display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid #1e3a5f}";
  html += ".service span{color:#94a3b8}.badge{background:#10b981;color:white;padding:3px 12px;border-radius:20px;font-size:0.8rem}";
  html += "footer{text-align:center;padding:20px;color:#94a3b8;margin-top:40px}</style></head><body>";
  html += "<header><h1>Microservices Dashboard</h1><p>CI/CD Pipeline - ArcByte Internship 2026 - Mohan M</p></header>";
  html += "<div class=container><div class=cards>";
  html += "<div class=card><h2>9</h2><p>Containers Running</p></div>";
  html += "<div class=card><h2>100%</h2><p>System Uptime</p></div>";
  html += "<div class=card><h2>3</h2><p>Active Services</p></div>";
  html += "</div><div class=status><h3>Service Status</h3>";
  html += "<div class=service><span>Backend API</span><span class=badge>Running</span></div>";
  html += "<div class=service><span>MongoDB</span><span class=badge>Running</span></div>";
  html += "<div class=service><span>Nginx</span><span class=badge>Running</span></div>";
  html += "<div class=service><span>Grafana</span><span class=badge>Running</span></div>";
  html += "<div class=service><span>Prometheus</span><span class=badge>Running</span></div>";
  html += "<div class=service><span>Loki</span><span class=badge>Running</span></div>";
  html += "<div class=service><span>Portainer</span><span class=badge>Running</span></div>";
  html += "<div class=service><span>Uptime Kuma</span><span class=badge>Running</span></div>";
  html += "</div></div><footer>Built with Docker - Nginx - Node.js - MongoDB | Mohan M</footer></body></html>";
  res.send(html);
});

app.listen(PORT, function() {
  console.log("Frontend running on port " + PORT);
});
