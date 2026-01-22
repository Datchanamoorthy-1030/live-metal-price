const { Server } = require("socket.io");
const { getMetalPrices } = require("../services/priceService");

function initSocket(server) {
  const io = new Server(server, {
    cors: { origin: "*" }
  });

  io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);

    const sendPrices = async () => {
  try {
    const prices = await getMetalPrices();
    socket.emit("metalPrices", prices);
  } catch (error) {
    console.error("Price fetch error:", error.message);
    socket.emit("metalPrices", {
      error: "Unable to fetch metal prices"
    });
  }
};


    // send immediately
    sendPrices();

    // send every 5 seconds
    const interval = setInterval(sendPrices, 5000);

    socket.on("disconnect", () => {
      clearInterval(interval);
      console.log("Client disconnected:", socket.id);
    });
  });
}

module.exports = initSocket;
