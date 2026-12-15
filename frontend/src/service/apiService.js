
import axios from "axios";

const API_URL = "http://localhost:5001";

export const checkStatus = () => {
  return axios.get(`${API_URL}/`);
};

export const addTask = (newTask) => {
  return axios.post(`${API_URL}/tasks`, newTask);
};

export const getTasks = () => {
  return axios.get(`${API_URL}/tasks`);
};
