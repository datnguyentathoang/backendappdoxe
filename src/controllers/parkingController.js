const ParkingSpot = require("../models/ParkingSpot");
const { calculateDistance } = require("../utils/index");

const getAll = async (req, res) => {
  const spots = await ParkingSpot.find().populate("updatedBy", "username");
  res.json(spots);
};

const create = async (req, res) => {
  // Chỉ shop và admin mới có quyền tạo parking spot
  if (!req.userRole || !["shop", "admin"].includes(req.userRole)) {
    return res.status(403).json({
      message:
        "Permission denied. Only shop and admin can create parking spots",
    });
  }

  // Lấy đường dẫn file từ multer
  const images = req.files
    ? req.files.map((file) => `/uploads/parking/${file.filename}`)
    : [];

  const spot = new ParkingSpot({
    ...req.body,
    images,
    updatedBy: req.userId,
  });
  await spot.save();
  res.json(spot);
};

const update = async (req, res) => {
  // Chỉ shop và admin mới có quyền update parking spot
  if (!req.userRole || !["shop", "admin"].includes(req.userRole)) {
    return res.status(403).json({
      message:
        "Permission denied. Only shop and admin can update parking spots",
    });
  }

  // Lấy spot hiện tại
  const currentSpot = await ParkingSpot.findById(req.params.id);
  if (!currentSpot) {
    return res.status(404).json({ message: "Parking spot not found" });
  }

  // Nếu có file upload mới, thêm vào images array
  let images = currentSpot.images;
  if (req.files && req.files.length > 0) {
    const newImages = req.files.map(
      (file) => `/uploads/parking/${file.filename}`,
    );
    images = [...currentSpot.images, ...newImages];
  }

  const spot = await ParkingSpot.findByIdAndUpdate(
    req.params.id,
    {
      ...req.body,
      images,
      updatedAt: Date.now(),
      updatedBy: req.userId,
    },
    { new: true },
  );
  res.json(spot);
};

// Tìm parking spot gần nhất
const findNearest = async (req, res) => {
  const { latitude, longitude } = req.query;

  if (!latitude || !longitude) {
    return res.status(400).json({
      message: "latitude và longitude là bắt buộc",
    });
  }

  const userLat = parseFloat(latitude);
  const userLon = parseFloat(longitude);

  // Kiểm tra giá trị hợp lệ
  if (isNaN(userLat) || isNaN(userLon)) {
    return res.status(400).json({
      message: "latitude và longitude phải là số",
    });
  }

  const spots = await ParkingSpot.find().populate("updatedBy", "username");

  if (spots.length === 0) {
    return res.status(404).json({
      message: "Không có parking spot nào",
    });
  }

  // Tính khoảng cách cho tất cả spots
  const spotsWithDistance = spots.map((spot) => ({
    ...spot.toObject(),
    distance: calculateDistance(
      userLat,
      userLon,
      spot.latitude,
      spot.longitude,
    ),
  }));

  // Sắp xếp theo khoảng cách và lấy gần nhất
  const nearest = spotsWithDistance.sort((a, b) => a.distance - b.distance)[0];

  res.json({
    userLocation: {
      latitude: userLat,
      longitude: userLon,
    },
    nearestSpot: nearest,
    message: `Tìm thấy chỗ đỗ xe gần nhất cách ${nearest.distance.toFixed(2)} km`,
  });
};

module.exports = {
  getAll,
  create,
  update,
  findNearest,
};
