


const express = require('express');
const app = express();
app.use(express.json());
let employees = require('../employees.json');
// POST /api/employees - Añadir un empleado
app.post('/api/employees', (req, res) => {
  const newEmployee = req.body;
  // Validar que el body tiene las mismas claves que un empleado existente
  const sample = employees[0];
  const isValid = sample && Object.keys(sample).every(key => key in newEmployee);
  if (!isValid) {
    return res.status(400).json({ code: 'bad_request' });
  }
  employees.push(newEmployee);
  res.status(201).json(newEmployee);
});

app.get('/', (req, res) => {
  res.send('Hola desde el servidor!');
});


app.get('/api/employees', (req, res) => {
  const { page, user, badges } = req.query;
  const pageNum = parseInt(page);
  const pageSize = 2;
  let result = employees;

  if (user === 'true') {
    result = result.filter(emp => emp.privileges === 'user');
  }

  if (badges) {
    result = result.filter(emp => Array.isArray(emp.badges) && emp.badges.includes(badges));
  }

  if (!isNaN(pageNum) && pageNum > 0) {
    const start = (pageNum - 1) * pageSize;
    const end = start + pageSize;
    return res.json(result.slice(start, end));
  }

  res.json(result);
});


app.get('/api/employees/oldest', (req, res) => {
  const oldest = employees.reduce((max, emp) => (emp.age > max.age ? emp : max), employees[0]);
  res.json(oldest);
});

app.listen(8000, () => {
  console.log('Servidor escuchando en http://localhost:8000');
});
