const ReservationService = require("../services/reservation.service");

const ReservationController = {


  createReservation: async (req, res) => {
    try {
      const userId = req.user.id;
      const { event_id } = req.body;

      if (!event_id) {
        return res.status(400).json({ error: "event_id zorunludur" });
      }

      
      const reservation = await ReservationService.createReservation(userId, event_id);

      return res.status(201).json({
        message: "Hold oluşturuldu",
        reservation
      });

    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  },

  
  confirmReservation: async (req, res) => {
  try {
    const userId = req.user.id;
    const reservationId = req.params.id;

    await ReservationService.confirmReservation(userId, reservationId);

    return res.json({ message: "Rezervasyon onaylandı" });

  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
},

  
  cancelReservation: async (req, res) => {
    try {
      const userId = req.user.id;
      const reservationId = req.params.id;

      await ReservationService.cancelReservation(userId, reservationId);

      return res.json({ message: "Rezervasyon iptal edildi" });

    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  },

  
  getMyReservations: async (req, res) => {
    try {
      const userId = req.user.id;
      const reservations = await ReservationService.getUserReservations(userId);

      return res.json(reservations);

    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

};

module.exports = ReservationController;
