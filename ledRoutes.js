const express = require('express');
const router = express.Router();
const ledService = require('../services/ledService');

module.exports = (io) => {

  // Status atual
  router.get('/status', (req, res) => {
    res.json(ledService.getStatus());
  });

  // Ligar LED
  router.post('/on', (req, res) => {
    const updated = ledService.setStatus("on", req.body.user || "app");
    io.emit('statusUpdate', updated);
    res.json(updated);
  });

  // Desligar LED
  router.post('/off', (req, res) => {
    const updated = ledService.setStatus("off", req.body.user || "app");
    io.emit('statusUpdate', updated);
    res.json(updated);
  });

  return router;
};
