const db = require("../config/db");

const ReservationRepository = {

  findUserReservation: async (userId, eventId, connection = null) => {
    const conn = connection || db;
    const [rows] = await conn.query(
      `SELECT *
       FROM reservations
       WHERE user_id = ?
       AND event_id = ?
       AND status IN ('hold', 'confirmed')
       LIMIT 1`,
      [userId, eventId]
    );
    return rows[0] || null;
  },

  findReservationById: async (reservationId, connection = null) => {
    const conn = connection || db;
    const [rows] = await conn.query(
      `SELECT * FROM reservations WHERE id = ? LIMIT 1`,
      [reservationId]
    );
    return rows[0] || null;
  },

  createReservation: async (data, connection = null) => {
    const conn = connection || db;
    const sql = `
      INSERT INTO reservations
      (user_id, event_id, status, hold_expires_at, created_at, confirmed_at)
      VALUES (?, ?, ?, ?, NOW(), ?)
    `;
    const params = [
      data.user_id,
      data.event_id,
      data.status,
      data.hold_expires_at,
      data.confirmed_at
    ];
    const [result] = await conn.query(sql, params);
    return result.insertId;
  },

  markReservationConfirmed: async (reservationId, connection = null) => {
    const conn = connection || db;
    const [result] = await conn.query(
      `UPDATE reservations
       SET status = 'confirmed',
           confirmed_at = NOW()
       WHERE id = ?`,
      [reservationId]
    );
    return result.affectedRows;
  },

  markReservationCancelled: async (reservationId, connection = null) => {
    const conn = connection || db;
    const [result] = await conn.query(
      `UPDATE reservations
       SET status = 'cancelled'
       WHERE id = ?`,
      [reservationId]
    );
    return result.affectedRows;
  },

  findExpiredHolds: async (limit = 100) => {
    const [rows] = await db.query(
      `SELECT *
       FROM reservations
       WHERE status = 'hold'
       AND hold_expires_at IS NOT NULL
       AND hold_expires_at <= NOW()
       LIMIT ?`,
      [limit]
    );
    return rows;
  },

  markReservationExpired: async (reservationId, connection = null) => {
    const conn = connection || db;
    const [result] = await conn.query(
      `UPDATE reservations
       SET status = 'expired'
       WHERE id = ?`,
      [reservationId]
    );
    return result.affectedRows;
  }

};

module.exports = ReservationRepository;
