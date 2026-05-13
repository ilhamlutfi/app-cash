
  // Service: Test
  
  import prisma from "../../prisma/client.js";
  
  class TestService {
    getAll = async () => {
      return await prisma.test.findMany();
    };
  
    getById = async (id) => {
      return await prisma.test.findUnique({
        where: { id: parseInt(id) }
      });
    };
  
    store = async (data) => {
      return await prisma.test.create({ data });
    };
  
    update = async (id, data) => {
      return await prisma.test.update({
        where: { id: parseInt(id) },
        data
      });
    };
  
    delete = async (id) => {
      return await prisma.test.delete({
        where: { id: parseInt(id) }
      });
    };
  }
  
  export default new TestService();
  