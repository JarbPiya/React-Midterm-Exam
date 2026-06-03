import axios from "axios";

//เสมือนว่าเป็น obj สำหรับเรียก send request
export const api = axios.create({
  baseURL:
    "https://nest-js-basic-api.onrender.com/users/9c2e9132-5d0e-4b03-94df-aa3e1308e5fa",
});
