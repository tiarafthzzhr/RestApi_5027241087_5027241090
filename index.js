const express = require('express');
const app = express();
const port = 3000;

// Middleware untuk mem-parsing body dalam format JSON
app.use(express.json());

// Data dummy sementara (disimpan dalam array di memori)
let data = [
    { id: 1, name: "Item Satu", description: "Deskripsi barang pertama" },
    { id: 2, name: "Item Dua", description: "Deskripsi barang kedua" }
];

// 1. GET - Mendapatkan semua data
app.get('/api/items', (req, res) => {
    res.status(200).json({
        message: 'Berhasil mendapatkan semua data',
        data: data
    });
});

// 2. GET by Id - Mendapatkan data berdasarkan ID
app.get('/api/items/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const item = data.find(i => i.id === id);

    if (!item) {
        return res.status(404).json({ message: `Data dengan ID ${id} tidak ditemukan` });
    }

    res.status(200).json({
        message: 'Berhasil mendapatkan data',
        data: item
    });
});

// 3. POST - Menambahkan data baru
app.post('/api/items', (req, res) => {
    const { name, description } = req.body;

    if (!name || !description) {
        return res.status(400).json({ message: 'Nama dan deskripsi wajib diisi' });
    }

    const newItem = {
        id: data.length > 0 ? data[data.length - 1].id + 1 : 1,
        name: name,
        description: description
    };

    data.push(newItem);
    res.status(201).json({
        message: 'Data berhasil ditambahkan',
        data: newItem
    });
});

// 4. PUT - Memperbarui data yang ada berdasarkan ID
app.put('/api/items/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { name, description } = req.body;

    const itemIndex = data.findIndex(i => i.id === id);

    if (itemIndex === -1) {
        return res.status(404).json({ message: `Data dengan ID ${id} tidak ditemukan` });
    }

    // Update data dengan nilai baru (jika tidak ada di body, gunakan nilai lama)
    data[itemIndex] = {
        id: id,
        name: name || data[itemIndex].name,
        description: description || data[itemIndex].description
    };

    res.status(200).json({
        message: 'Data berhasil diperbarui',
        data: data[itemIndex]
    });
});

// 5. DELETE - Menghapus data berdasarkan ID
app.delete('/api/items/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const itemIndex = data.findIndex(i => i.id === id);

    if (itemIndex === -1) {
        return res.status(404).json({ message: `Data dengan ID ${id} tidak ditemukan` });
    }

    // Menghapus item dari array
    const deletedItem = data.splice(itemIndex, 1);

    res.status(200).json({
        message: 'Data berhasil dihapus',
        data: deletedItem[0]
    });
});

// Menjalankan server
app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});
