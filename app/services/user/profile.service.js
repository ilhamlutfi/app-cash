
// Service: Profile

import prisma from "../../prisma/client.js";

class ProfileService {
  getAll = async () => {
    return await prisma.profile.findMany();
  };

  getById = async (id) => {
    return await prisma.profile.findUnique({
      where: { id: parseInt(id) }
    });
  };

  store = async (data) => {
    return await prisma.profile.create({ data });
  };

  update = async (id, data) => {
    return await prisma.profile.update({
      where: { id: parseInt(id) },
      data
    });
  };

  delete = async (id) => {
    return await prisma.profile.delete({
      where: { id: parseInt(id) }
    });
  };
}

export default new ProfileService();
