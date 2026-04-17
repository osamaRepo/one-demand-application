import Booking from "./booking.model";
import User from "../users/user.model";
import Service from "../services/service.model";






export const createBooking = async (data: any) => {


  const existingBooking = await Booking.findOne({
    where: {
      userId: data.userId,
      serviceId: data.serviceId,
      status: "PENDING", // or ACTIVE
    },
  });

  if (existingBooking) {
    throw new Error("You already booked this service");
  }

  return await Booking.create({
    userId: data.userId,
    serviceId: data.serviceId,
    date: data.date,
    status: "PENDING",
  });
};

// export const getAllBookings = async () => {
//   return await Booking.findAll();
// };

export const getAllBookings = async () => {
  return await Booking.findAll({
    include: [
      {
        model: User,
        attributes: ["id", "name", "email"],
      },
      {
        model: Service,
        attributes: ["id", "name", "price", "description"],
      },
    ],
  });
};

export const updateBookingStatus = async (id: number, status: string) => {
  await Booking.update({ status }, { where: { id } });
  return await Booking.findByPk(id);
};