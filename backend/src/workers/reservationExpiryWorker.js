const ReservationRepository = require("../repositories/reservation.repository");
const ReservationService = require("../services/reservation.service");

const runExpiryCycle = async () => {
  try {
    const expiredHolds = await ReservationRepository.findExpiredHolds(100);
    if (expiredHolds && expiredHolds.length) {
      await ReservationService.expireHoldsBatch(expiredHolds);
    }
  } catch (err) {
    console.error("Expiry worker error:", err);
  }
};

setInterval(runExpiryCycle, 60 * 1000);


