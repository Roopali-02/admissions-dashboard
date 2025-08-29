import axios from "axios";
export const getAdmissionsAnalytics = () => {
  const displayError = false;
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (displayError) {
        reject(new Error("Internal Error! Please try again Later."));
      }else {
         const res = axios.get("/analytics.json");
         resolve(res); 
      }
    }, 500);
  });
};
