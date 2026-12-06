const Match = require('../models/matches');

exports.getAllMatches = async (req, res) => {
  try {
    const matches = await Match.getAll();
    res.status(200).json(matches);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

exports.getMatchById = async (req, res) => {
  try {
    const match = await Match.getById(req.params.id);
    if (!match) {
      return res.status(404).json({ message: 'משחק לא נמצא' });
    }
    res.status(200).json(match);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

exports.createMatch = async (req, res) => {
  const { title, match_date, match_time, pitch_id, missing_players, level } = req.body || {};

  if (!title || !match_date || !match_time || !pitch_id) {
    return res.status(400).json({ message: 'חסרים שדות חובה' });
  }

  try {
    const match = new Match(title, match_date, match_time, pitch_id, missing_players ?? 0, level ?? null);
    const insertedId = await match.save();
    res.status(201).json({ message: 'משחק נשמר בהצלחה', insertedId });
  } catch (error) {
    if (error.code === 'ER_NO_REFERENCED_ROW_2') {
      return res.status(400).json({ message: 'המגרש שנבחר לא קיים' });
    }
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'המגרש כבר תפוס בתאריך ובשעה האלה' });
    }
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

exports.updateMatch = (req, res) => {
  const matchId = parseInt(req.params.id);
  res.json({ message: `משחק מספר ${matchId} עודכן בהצלחה (דמי)` });
};

exports.deleteMatch = (req, res) => {
  const matchId = parseInt(req.params.id);
  res.json({ message: `משחק מספר ${matchId} נמחק בהצלחה (דמי)` });
};