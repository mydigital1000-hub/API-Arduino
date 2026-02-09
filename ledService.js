let ledState = {
  status: "off",
  lastUpdated: new Date(),
  updatedBy: "system"
};

function getStatus() {
  return ledState;
}

function setStatus(newStatus, user = "unknown") {
  if (newStatus !== "on" && newStatus !== "off") {
    throw new Error("Status inválido");
  }

  ledState.status = newStatus;
  ledState.lastUpdated = new Date();
  ledState.updatedBy = user;

  return ledState;
}

module.exports = {
  getStatus,
  setStatus
};
