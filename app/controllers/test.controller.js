
// Controller: Test

import { render } from "../config/view.js";
import TestService from "../services/test.service.js";

class testController {
  constructor() {
    this.service = TestService;
  }

  index = async (req, res) => {
    const data = await this.service.getAll();
    return render('test/index', { data }, req, res);
  };

  create = async (req, res) => {
    return render('test/create', {}, req, res);
  };

  store = async (req, res) => {
    await this.service.store(req.body);
    return res.json({ message: "Data berhasil disimpan" });
  };

  show = async (req, res) => {
    const item = await this.service.getById(req.params.id);
    return res.json({ item });
  };

  edit = async (req, res) => {
    const item = await this.service.getById(req.params.id);
    return render('test/edit', { item }, req, res);
  };

  update = async (req, res) => {
    await this.service.update(req.params.id, req.body);
    return res.json({ message: "Data berhasil diupdate" });
  };

  destroy = async (req, res) => {
    await this.service.delete(req.params.id);
    return res.json({ message: "Data berhasil dihapus" });
  };
}

export default new testController();
