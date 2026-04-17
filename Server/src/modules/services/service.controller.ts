import {
  createService,
  getServices,
  updateService,
  deleteService,
} from "./service.service";

export const create = async (req: any, res: any) => {
  try {
    const service = await createService(req.body);
    res.json(service);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getAll = async (req: any, res: any) => {
  const services = await getServices();
  res.json(services);
};

export const update = async (req: any, res: any) => {
  const service = await updateService(Number(req.params.id), req.body);
  res.json(service);
};

export const remove = async (req: any, res: any) => {
  await deleteService(Number(req.params.id));
  res.json({ message: "Service deleted" });
};