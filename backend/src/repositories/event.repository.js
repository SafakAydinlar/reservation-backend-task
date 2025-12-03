const db = require("../config/db");

const EventRepository = {

  createEvent: async (eventData) => {
    const {
      user_id,
      title,
      description,
      capacity,
      remaining_capacity,
      start_date,
      end_date,
      is_active
    } = eventData;

    const [result] = await db.query(
      `INSERT INTO events 
        (user_id, title, description, capacity, remaining_capacity, start_date, end_date, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        user_id,
        title,
        description,
        capacity,
        remaining_capacity,
        start_date,
        end_date,
        is_active
      ]
    );

    return result.insertId;
  },

  findEventsByUserId: async (userId) => {
    const [rows] = await db.query(
      "SELECT * FROM events WHERE user_id = ?",
      [userId]
    );
    return rows;
  },

  findById: async (eventId) => {
    const [rows] = await db.query(
      "SELECT * FROM events WHERE id = ?",
      [eventId]
    );
    return rows[0];
  },

  updateEvent: async (eventId, updates) => {
    const fields = [];
    const values = [];

    for (const key in updates) {
      fields.push(`${key} = ?`);
      values.push(updates[key]);
    }

    values.push(eventId);

    const [result] = await db.query(
      `UPDATE events SET ${fields.join(", ")} WHERE id = ?`,
      values
    );

    return result.affectedRows;
  },

  deleteEvent: async (eventId) => {
    const [result] = await db.query(
      "DELETE FROM events WHERE id = ?",
      [eventId]
    );
    return result.affectedRows;
  },

  
  findEventForUpdate: async (eventId, connection) => {
    const conn = connection || db;
    const [rows] = await conn.query(
      `SELECT * FROM events WHERE id = ? FOR UPDATE`,
      [eventId]
    );
    return rows[0] || null;
  },

  
  updateEventRemaining: async (eventId, newRemaining, connection = null) => {
    const conn = connection || db;
    const [result] = await conn.query(
      `UPDATE events 
       SET remaining_capacity = ?
       WHERE id = ?`,
      [newRemaining, eventId]
    );
    return result.affectedRows;
  }

};

module.exports = EventRepository;
