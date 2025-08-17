 function submitted(event) {
    alert("Form submitted and data cleared!");
  }
   let rows = [];
    document.getElementById("fileInput").addEventListener("change", function(e) {
      let file = e.target.files[0];
      if (!file) return;
      let reader = new FileReader();
      reader.onload = function(event) {
        let lines = event.target.result.split("\n").map(line => line.split(","));
        rows = lines;
        displayTable(lines);
      };
      reader.readAsText(file);
    });
    function displayTable(data) {
      let table = document.getElementById("table");
      table.innerHTML = "";
      if (data.length === 0) return;
      // إنشاء رأس الجدول من أول صف
      let thead = "<thead><tr>";
      data[0].forEach(cell => {
        thead += `<th>${cell}</th>`;
      });
      thead += "</tr></thead>";
      // باقي الصفوف
      let tbody = "<tbody>";
      data.slice(1).forEach(row => {
        tbody += "<tr>";
        row.forEach(cell => {
          tbody += `<td>${cell}</td>`;
        });
        tbody += "</tr>";
      });
      tbody += "</tbody>";
      table.innerHTML = thead + tbody;
    }
    function searchTable() {
      let value = document.getElementById("search").value.toLowerCase();
      let filtered = rows.filter(r => r.some(c => c.toLowerCase().includes(value)));
      displayTable(filtered);
    }