const express = require('express');
const app = express();
const path = require('path');

let messages = [];

app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

app.get('/api/messages', (req, res) => {
    res.json(messages);
});

app.post('/api/messages', (req, res) => {
    const { text } = req.body;
    if (text) {
        messages.push({ text });
    }
    res.json({ success: true });
});

// === โค้ดที่เพิ่มใหม่เพื่อให้เข้าผ่าน localhost:3000/display ได้ ===
app.get('/display', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/display.html'));
});
// ==========================================================

if (require.main === module) {
    app.listen(3000, () => console.log('Server running on port 3000'));
}

module.exports = app;