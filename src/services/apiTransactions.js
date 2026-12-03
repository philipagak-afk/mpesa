
import axios from "axios";

export const getTransactions = async () => {
  try {
    const url = "http://localhost:4000/api/v1/transactions";

    const response = await axios.get(url);

    const data = response.data;

    return data.transactions || [];

  } catch (error) {
    console.error(error);
    return null;
  }
};
