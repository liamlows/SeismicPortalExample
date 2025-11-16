"use client";

import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { authClient } from "@/lib/auth-client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const formSchema = z.object({
  email: z.email({ message: "Please enter a valid email address" }),
});

export default function UpdateUserEmailCard() {
  const [loading, setLoading] = useState(false);

  const { data: session } = authClient.useSession();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    mode: "onTouched",
    defaultValues: {
      email: "",
    },
  });

  useEffect(() => {
    if (session?.user.name) form.setValue("email", session.user.email);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.user.name]);

  const onSubmit = async (formData: z.infer<typeof formSchema>) => {
    setLoading(true);
    await authClient.changeEmail(
      {
        newEmail: formData.email,
      },
      {
        onRequest: () => {
          toast.loading("Updating user email...", {
            id: "user-email-update-toast",
          });
        },
        onSuccess: () => {
          toast.success("User email updated!", {
            id: "user-email-update-toast",
          });
          setLoading(false);
        },
        onError: (ctx) => {
          setLoading(false);

          console.error(ctx);
          toast.error(
            "Failed to update user email! Please see console for error.",
            {
              id: "user-email-update-toast",
            }
          );
        },
      }
    );
  };

  return (
    <Card className="w-full max-w-md shadow-xl rounded-2xl">
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="joe@doe.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex flex-col justify-center items-center gap-4">
              {loading ? (
                <Button type="submit" disabled>
                  <Loader2 className="animate-spin" />
                  Update User Email
                </Button>
              ) : (
                <Button type="submit">Update User Email</Button>
              )}
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
