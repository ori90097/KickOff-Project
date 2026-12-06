const Pitch = require('../models/pitches');

exports.getAllPitches = async (req, res) => {
  try {
    const pitches = await Pitch.getAll();
    res.status(200).json(pitches);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

exports.getPitchById = async (req, res) => {
  try {
    const pitch = await Pitch.getById(req.params.id);
    if (!pitch) {
      return res.status(404).json({ message: 'מגרש לא נמצא' });
    }
    res.status(200).json(pitch);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

exports.createPitch = async (req, res) => {
  const { name, city, surface_type, price_per_hour } = req.body || {};

  if (!name || !city || !surface_type || price_per_hour === undefined) {
    return res.status(400).json({ message: 'חסרים שדות חובה' });
  }

  try {
    const pitch = new Pitch(name, city, surface_type, price_per_hour);
    const insertedId = await pitch.save();
    res.status(201).json({ message: 'מגרש נשמר בהצלחה', insertedId });
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

exports.updatePitch = (req, res) => {
  const pitchId = parseInt(req.params.id);
  res.json({ message: `מגרש מספר ${pitchId} עודכן בהצלחה (דמי)` });
};

exports.deletePitch = (req, res) => {
  const pitchId = parseInt(req.params.id);
  res.json({ message: `מגרש מספר ${pitchId} נמחק בהצלחה (דמי)` });
};