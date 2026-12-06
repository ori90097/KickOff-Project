const db = require('../util/database');

module.exports = class Match {
    constructor(title, match_date, match_time, pitch_id, missing_players, level) {
        this.title = title;
        this.match_date = match_date;
        this.match_time = match_time;
        this.pitch_id = pitch_id;
        this.missing_players = missing_players;
        this.level = level;
    }

    async save() {
        const [result] = await db.execute(
            'INSERT INTO matches (title, match_date, match_time, pitch_id, missing_players, level) VALUES (?, ?, ?, ?, ?, ?)',
            [this.title, this.match_date, this.match_time, this.pitch_id, this.missing_players, this.level]
        );
        return result.insertId;
    }

    static async getAll() {
        const [rows] = await db.execute(
            `SELECT matches.*, pitches.name AS pitch_name, pitches.city
             FROM matches
             JOIN pitches ON matches.pitch_id = pitches.id`
        );
        return rows;
    }

    static async getById(id) {
        const [rows] = await db.execute(
            `SELECT matches.*, pitches.name AS pitch_name, pitches.city
             FROM matches
             JOIN pitches ON matches.pitch_id = pitches.id
             WHERE matches.id = ?`,
            [id]
        );
        return rows[0];
    }
};  