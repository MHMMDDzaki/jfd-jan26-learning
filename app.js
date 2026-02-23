const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const BiodataModel = require('./model/BioDataModel');

const app = express();

// Middleware
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(bodyParser.urlencoded({ extended: false }));

// --- ROUTES ---

// 1. READ (Home Page)
app.get('/', async (req, res) => {
    try {
        const rows = await BiodataModel.getAll();
        res.render('index', { data: rows });
    } catch (error) {
        console.error(error);
        res.status(500).send("Database Error");
    }
});

// 2. CREATE FORM
app.get('/add', async (req, res) => {
    try {
        // Fetch Agama and Jabatan in parallel for dropdowns
        const [agamaRows, jabatanRows] = await Promise.all([
            BiodataModel.getAgama(),
            BiodataModel.getJabatan()
        ]);
        res.render('create', { agama: agamaRows, jabatan: jabatanRows });
    } catch (error) {
        console.error(error);
        res.status(500).send("Error loading form");
    }
});

// 3. STORE (Process Creation)
app.post('/store', async (req, res) => {
    try {
        const newEmployee = {
            nama: req.body.nama,
            umur: req.body.umur,
            agama_id: req.body.agama_id,
            jabatan_id: req.body.jabatan_id
        };
        await BiodataModel.create(newEmployee);
        res.redirect('/');
    } catch (error) {
        console.error(error);
        res.status(500).send("Error saving data");
    }
});

// 4. EDIT FORM
app.get('/edit/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const [rows, agamaRows, jabatanRows] = await Promise.all([
            BiodataModel.getById(id),
            BiodataModel.getAgama(),
            BiodataModel.getJabatan()
        ]);

        if (rows.length === 0) return res.status(404).send("Employee not found");

        res.render('edit', { 
            data: rows[0], 
            agama: agamaRows, 
            jabatan: jabatanRows 
        });
    } catch (error) {
        console.error(error);
        res.status(500).send("Error loading edit page");
    }
});

// 5. UPDATE (Process Edit)
app.post('/update/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const updateData = {
            nama: req.body.nama,
            umur: req.body.umur,
            agama_id: req.body.agama_id,
            jabatan_id: req.body.jabatan_id
        };
        await BiodataModel.update(id, updateData);
        res.redirect('/');
    } catch (error) {
        console.error(error);
        res.status(500).send("Error updating data");
    }
});

// 6. DELETE
app.get('/delete/:id', async (req, res) => {
    try {
        await BiodataModel.delete(req.params.id);
        res.redirect('/');
    } catch (error) {
        console.error(error);
        res.status(500).send("Error deleting data");
    }
});

// Start Server
app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});