const db = require("../config/db");
const ReservationRepository = require("../repositories/reservation.repository");
const EventRepository = require("../repositories/event.repository");

const ReservationService = {

  createReservation: async (userId, eventId) => {
    const connection = await db.getConnection();

    try {
      await connection.beginTransaction();

      const existing = await ReservationRepository.findUserReservation(
        userId,
        eventId,
        connection
      );

      if (existing) {
        await connection.rollback();
        throw new Error("Bu etkinlik için zaten rezervasyonunuz var");
      }

      
      const event = await EventRepository.findEventForUpdate(eventId, connection);
      if (!event) {
        await connection.rollback();
        throw new Error("Etkinlik bulunamadı");
      }

      if (event.remaining_capacity <= 0) {
        await connection.rollback();
        throw new Error("Etkinlikte boş yer kalmadı");
      }

      
      const [rowsTime] = await connection.query(
        "SELECT DATE_ADD(NOW(), INTERVAL 5 MINUTE) AS t"
      );
      const holdExpires = rowsTime[0].t;

      const reservationData = {
        user_id: userId,
        event_id: eventId,
        status: "hold",
        hold_expires_at: holdExpires,
        confirmed_at: null,
      };

      const reservationId =
        await ReservationRepository.createReservation(reservationData, connection);

     
      await EventRepository.updateEventRemaining(
        eventId,
        event.remaining_capacity - 1,
        connection
      );

      await connection.commit();
      return { reservationId };

    } catch (err) {
      await connection.rollback();
      throw err;
    } finally {
      connection.release();
    }
  },

  confirmReservation: async (userId, reservationId) => {
    const connection = await db.getConnection();

    try {
      await connection.beginTransaction();

      
      const reservation = await ReservationRepository.findReservationById(
        reservationId,
        connection
      );
      if (!reservation) throw new Error("Rezervasyon bulunamadı");

      if (reservation.user_id !== userId)
        throw new Error("Bu rezervasyonu onaylama yetkiniz yok");

     if ((reservation.status || "").toLowerCase() !== "hold")
        throw new Error("Sadece HOLD durumundaki rezervasyonlar onaylanabilir");

      if (
        reservation.hold_expires_at &&
        new Date(reservation.hold_expires_at) <= new Date()
      ) {
        throw new Error("Hold süresi dolmuş");
      }

      
      await ReservationRepository.markReservationConfirmed(
        reservationId,
        connection
      );

      await connection.commit();
      return;

    } catch (err) {
      await connection.rollback();
      throw err;
    } finally {
      connection.release();
    }
  },

  cancelReservation: async (userId, reservationId) => {
    const connection = await db.getConnection();

    try {
      await connection.beginTransaction();

      const reservation = await ReservationRepository.findReservationById(
        reservationId,
        connection
      );
      if (!reservation) throw new Error("Rezervasyon bulunamadı");

      if (reservation.user_id !== userId)
        throw new Error("Bu rezervasyonu iptal etme yetkiniz yok");

      const event = await EventRepository.findEventForUpdate(
        reservation.event_id,
        connection
      );

      
      if (["hold", "confirmed"].includes(reservation.status)) {
        await EventRepository.updateEventRemaining(
          reservation.event_id,
          event.remaining_capacity + 1,
          connection
        );
      }

     
      await ReservationRepository.markReservationCancelled(
        reservationId,
        connection
      );

      await connection.commit();
      return;

    } catch (err) {
      await connection.rollback();
      throw err;
    } finally {
      connection.release();
    }
  },

  getUserReservations: async (userId) => {
    const [rows] = await db.query(
      `SELECT r.*, e.title, e.start_date, e.end_date
       FROM reservations r
       JOIN events e ON e.id = r.event_id
       WHERE r.user_id = ?
       ORDER BY r.created_at DESC`,
      [userId]
    );
    return rows;
  },

  
  expireHoldsBatch: async (reservations) => {
    for (const r of reservations) {
      const connection = await db.getConnection();
      try {
        await connection.beginTransaction();

        const reservation = await ReservationRepository.findReservationById(
          r.id,
          connection
        );
        if (!reservation) {
          await connection.rollback();
          continue;
        }

        if (reservation.status !== "hold") {
          await connection.rollback();
          continue;
        }

        if (
          !reservation.hold_expires_at ||
          new Date(reservation.hold_expires_at) > new Date()
        ) {
          await connection.rollback();
          continue;
        }

        const event = await EventRepository.findEventForUpdate(
          reservation.event_id,
          connection
        );

        await EventRepository.updateEventRemaining(
          reservation.event_id,
          event.remaining_capacity + 1,
          connection
        );

        await ReservationRepository.markReservationExpired(
          reservation.id,
          connection
        );

        await connection.commit();
      } catch (err) {
        await connection.rollback();
      } finally {
        connection.release();
      }
    }
  },
};

module.exports = ReservationService;
