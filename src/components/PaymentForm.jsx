import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getMpesaMessage } from "@/lib/utils";
import axios from "axios";
import { useState } from "react";

export function PaymentForm() {
  const [amount, setAmount] = useState("1");
  const [phone, setPhone] = useState("254741791788");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);

  async function paymentConfirmation(checkoutRequestID) {
    let attempts = 0;
    const interval = setInterval(async () => {
      attempts++;
      try {
        const response = await axios.get(
          `http://localhost:4000/api/v1/payments/${checkoutRequestID}`,
        );
        const data = response.data;
        console.log(data);

        if (data.success) {
          clearInterval(interval);
          setError("");
          setOpen(false);
          return;
        }
        if (!data.success && attempts >= 10) {
          clearInterval(interval);

          const message = getMpesaMessage(
            data?.payment?.ResultCode,
            data?.payment?.resultDesc,
          );
          setError(message);
        }
        if (attempts >= 10) {
          clearInterval(interval);
          setError("payment confirmation is taking longer than expected");
        }
      } catch (error) {
        console.error(error);
      }
    }, 2000);
  }

  async function handlePayment(e) {
    e.preventDefault();
    if (!phone || !amount) return;
    try {
      setIsLoading(true);
      setError("");

      const response = await axios.post(
        "http://localhost:4000/api/v1/stkpush",
        {
          phone,
          amount: Number(amount),
        },
      );

      const data = response.data;
      console.log(data);
      paymentConfirmation(data.data.CheckoutRequestID);
    } catch (err) {
      console.error(err);
      setError("payment failed");
    } finally {
      setIsLoading(false);
    }
  }
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">Make Payment</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Make Payment</DialogTitle>
        </DialogHeader>
        <form id="make-payment" onSubmit={handlePayment}>
          <FieldGroup>
            <Field>
              <Label htmlFor="phone">phone</Label>
              <Input
                id="phone"
                name="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </Field>
            <Field>
              <Label htmlFor="amount">amount</Label>
              <Input
                id="amount"
                name="amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </Field>
          </FieldGroup>
          {error && (
            <p className="text-red-500 text-sm font-semibold">{error}</p>
          )}
        </form>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button type="submit" disabled={isLoading} form="make-payment">
            {isLoading ? "processing..." : "pay"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
