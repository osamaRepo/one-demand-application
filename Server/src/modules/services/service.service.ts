import Service from "./service.model";

export const createService = async (data: any) => {
  return await Service.create(data);
};

export const getServices = async () => {
  return await Service.findAll();
};

export const updateService = async (id: number, data: any) => {
  await Service.update(data, { where: { id } });
  return await Service.findByPk(id);
};

export const deleteService = async (id: number) => {
  return await Service.destroy({ where: { id } });
};