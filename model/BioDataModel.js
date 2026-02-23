// models/BiodataModel.js
const db = require('../config/database');

const BiodataModel = {
    // Get all employees (Returns a Promise)
    getAll: async () => {
        const query = `
            SELECT biodata.id, biodata.nama, biodata.umur, 
                   agama.nama AS agama_nama, 
                   jabatan.nama AS jabatan_nama 
            FROM biodata 
            LEFT JOIN agama ON biodata.agama_id = agama.id 
            LEFT JOIN jabatan ON biodata.jabatan_id = jabatan.id
        `;
        // db.query returns [rows, fields], we only want rows
        const [rows] = await db.query(query);
        return rows;
    },

    getById: async (id) => {
        const [rows] = await db.query('SELECT * FROM biodata WHERE id = ?', [id]);
        return rows;
    },

    getAgama: async () => {
        const [rows] = await db.query('SELECT * FROM agama');
        return rows;
    },

    getJabatan: async () => {
        const [rows] = await db.query('SELECT * FROM jabatan');
        return rows;
    },

    create: async (data) => {
        const [result] = await db.query('INSERT INTO biodata SET ?', data);
        return result;
    },

    update: async (id, data) => {
        const [result] = await db.query('UPDATE biodata SET ? WHERE id = ?', [data, id]);
        return result;
    },

    delete: async (id) => {
        const [result] = await db.query('DELETE FROM biodata WHERE id = ?', [id]);
        return result;
    }
};

module.exports = BiodataModel;