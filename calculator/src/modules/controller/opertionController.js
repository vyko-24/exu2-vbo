const OperationController = {};
const ENV = import.meta.env;
const API_URL = `http://${ENV.VITE_API_HOST}:${ENV.VITE_API_PORT}${ENV.VITE_API_BASE}/`;

OperationController.suma = async(nums) => {
    console.log(API_URL);
    
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(nums), 
  });
  const result = await res.json();
  return result.data || result;
}

export default OperationController;