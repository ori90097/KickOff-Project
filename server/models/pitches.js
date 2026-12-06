const db = require('../util/database');

module.exports = class Pitch {
    constructor(name, city, surface_type, price_per_hour) {
        this.name = name;
        this.city = city;
        this.surface_type = surface_type;
        this.price_per_hour = price_per_hour;
    }

    async save() {
        const [result] = await db.execute(
            'INSERT INTO pitches (name, city, surface_type, price_per_hour) VALUES (?, ?, ?, ?)',
            [this.name, this.city, this.surface_type, this.price_per_hour]
        );
        return result.insertId;
    }

    static async getAll() {
        const [rows] = await db.execute('SELECT * FROM pitches');
        return rows;
    }

    static async getById(id) {
        const [rows] = await db.execute('SELECT * FROM pitches WHERE id = ?', [id]);
        return rows[0];
    }
};  