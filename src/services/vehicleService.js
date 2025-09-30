import axios from 'axios';

export const createDailyVehicleInfo = async (data) => {
  return axios.post('http://localhost:5211/vehicle/createDailyVehicleInfo', data);
};

export const getVehicleInfoByDate = async (vehicleNumber, date) => {
  return axios.get(`http://localhost:5211/vehicle/by-vehicle-date?vehicleNumber=${encodeURIComponent(vehicleNumber)}&date=${encodeURIComponent(date)}`);
};

export const getVehicleInfoByDateRange = async (vehicleNumber, startDate, endDate) => {
  return axios.get(`http://localhost:5211/vehicle/by-date-range?vehicleNumber=${encodeURIComponent(vehicleNumber)}&startDate=${encodeURIComponent(startDate)}&endDate=${encodeURIComponent(endDate)}`);
};

// New Vehicle Management APIs
export const createVehicle = async (data) => {
  return axios.post('http://localhost:5211/vehicle/create-vehicle', data);
};

export const updateVehicleByNumber = async (vehicleNumber, data) => {
  return axios.put(`http://localhost:5211/vehicle/update-vehicle-by-number/${vehicleNumber}`, data);
};

export const getVehicleByNumber = async (vehicleNumber) => {
  return axios.get(`http://localhost:5211/vehicle/get-vehicle-by-number?vehicleNumber=${encodeURIComponent(vehicleNumber)}`);
};

export const getAllVehicles = async () => {
  return axios.get('http://localhost:5211/vehicle/get-list-of-vehicles');
};

// Default export for compatibility
const vehicleService = {
  createDailyVehicleInfo,
  getVehicleInfoByDate,
  getVehicleInfoByDateRange,
  createVehicle,
  updateVehicleByNumber,
  getVehicleByNumber,
  getAllVehicles
};

export default vehicleService;
