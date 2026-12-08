export { cn } from "cn"
const mpesaMessages = {
  0: "Payment successful. Thank you!",
  1: "Insufficient M-Pesa balance.",
  2: "Unable to access your M-Pesa account.",
  3: "M-Pesa account not registered.",
  4: "Your M-Pesa account is blocked.",
  5: "Insufficient M-Pesa balance.",
  6: "Payment could not be completed.",
  1001: "Payment is being processed.",
  1019: "Payment request expired.",
  1025: "Payment could not be completed.",
  1032: "Payment cancelled.",
  1037: "Payment request timed out. Try again."
};

export const getMpesaMessage = (resultCode, resultDesc) => {
  return mpesaMessages[resultCode] ??
    resultDesc ??
    "Something went wrong. Please try again.";
};