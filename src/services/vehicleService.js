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
