import Booking from "./booking.model";
import {
  createBooking,
  getAllBookings,
  updateBookingStatus,
} from "./booking.service";

// USER → create booking
export const create = async (req: any, res: any) => {
  try {
    const booking = await createBooking({
      userId: req.user.id, // from JWT
      serviceId: req.body.serviceId,
      date: req.body.date,
    });

    res.status(201).json({
      message: "Booking created",
      data: booking,
    });
  } catch (error: any) {
     res.status(400).json({ message: error.message });
  }
};

export const getAll = async (req: any, res: any) => {
  try {
    const bookings = await getAllBookings();

    return res.json({
      message: "All bookings fetched",
      data: bookings,
    });
  } catch (error: any) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const getUserBookings = async (req: any, res: any) => {
  try {
    const userId = req.user.id;

    const bookings = await Booking.findAll({
      where: { userId },
      
    });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Error fetching bookings" });
  }
};

export const updateStatus = async (req: any, res: any) => {
  try {
    const bookingId = Number(req.params.id);
    const { status } = req.body;

    const allowedStatus = ["ACCEPTED", "REJECTED", "COMPLETED", "PENDING", " "];

    if (!allowedStatus.includes(status)) {
      return res.status(400).json({
        message: "Invalid status value",
      });
    }

    const booking = await updateBookingStatus(bookingId, status);

    return res.json({
      message: "Booking status updated",
      data: booking,
    });
  } catch (error: any) {
    return res.status(500).json({
      message: error.message,
    });
  }
};